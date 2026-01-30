<?php
session_start();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $manual_id = isset($_POST['manual_id']) ? intval($_POST['manual_id']) : 0;

    if ($manual_id && isset($_SESSION['cart'][$manual_id])) {
        unset($_SESSION['cart'][$manual_id]);
        echo json_encode(['success' => true]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Manual no encontrado en el carrito.']);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Método no permitido.']);
}
