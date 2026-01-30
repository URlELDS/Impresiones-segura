<?php
session_start();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $manual_id = isset($_POST['manual_id']) ? intval($_POST['manual_id']) : 0;
    $quantity = isset($_POST['quantity']) ? intval($_POST['quantity']) : 1;

    if ($manual_id > 0 && isset($_SESSION['cart'][$manual_id])) {
        $_SESSION['cart'][$manual_id]['quantity'] = max($quantity, 1); // mínimo 1
        echo json_encode(['success' => true]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Manual no encontrado.']);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Método no permitido.']);
}
