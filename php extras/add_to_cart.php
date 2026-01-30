<?php
session_start();

// Incluye tu archivo de configuración de base de datos
require_once 'config.php'; // Asegúrate que aquí defines $pdo

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $manual_id = isset($_POST['manual_id']) ? intval($_POST['manual_id']) : 0;

    if ($manual_id > 0) {
        try {
            // Consulta para obtener el manual
            $stmt = $pdo->prepare("SELECT id_manual, titulo, precio, imagen, archivo FROM manual WHERE id_manual = ?");
            $stmt->execute([$manual_id]);
            $manual_data = $stmt->fetch(PDO::FETCH_ASSOC);

            if ($manual_data) {
                if (!isset($_SESSION['cart'])) {
                    $_SESSION['cart'] = [];
                }

                // Si ya está en el carrito, aumenta la cantidad
                if (isset($_SESSION['cart'][$manual_id])) {
                    $_SESSION['cart'][$manual_id]['quantity'] += 1;
                } else {
                    $_SESSION['cart'][$manual_id] = [
                        'title' => $manual_data['titulo'],
                        'price' => $manual_data['precio'],
                        'image_path' => $manual_data['imagen'],
                        'file_path' => $manual_data['archivo'],
                        'quantity' => 1
                    ];
                }

                $_SESSION['success_message'] = "Manual '" . htmlspecialchars($manual_data['titulo']) . "' añadido al carrito.";
            } else {
                $_SESSION['error_message'] = "El manual seleccionado no existe.";
            }

        } catch (PDOException $e) {
            error_log("Error al añadir al carrito: " . $e->getMessage());
            $_SESSION['error_message'] = "Error interno al añadir el manual.";
        }

    } else {
        $_SESSION['error_message'] = "ID de manual inválido.";
    }
} else {
    $_SESSION['error_message'] = "Método de solicitud no permitido.";
}

// Redirigir a la tienda
header('Location: shop.php');
exit;
?>
