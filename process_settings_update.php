<?php
session_start();
date_default_timezone_set('America/Mexico_City');
require_once 'config.php';

if (!isset($_SESSION['user']) || !is_array($_SESSION['user']) || !isset($_SESSION['user']['id'])) {
    $_SESSION['error_message'] = "Debes iniciar sesión para actualizar tu configuración.";
    header('Location: login.php');
    exit();
}

$user_id = $_SESSION['user']['id'];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $new_password = $_POST['new_password'] ?? '';
    $confirm_password = $_POST['confirm_password'] ?? '';

    if (empty($new_password) || empty($confirm_password)) {
        $_SESSION['error_message'] = "Ambos campos de contraseña son obligatorios.";
        header('Location: perfil.php?section=settings');
        exit();
    }

    if ($new_password !== $confirm_password) {
        $_SESSION['error_message'] = "Las contraseñas no coinciden.";
        header('Location: perfil.php?section=settings');
        exit();
    }

    if (strlen($new_password) < 8) {
        $_SESSION['error_message'] = "La contraseña debe tener al menos 8 caracteres.";
        header('Location: perfil.php?section=settings');
        exit();
    }

    $hashed_password = password_hash($new_password, PASSWORD_DEFAULT);

    try {
        $stmt = $pdo->prepare("UPDATE usuario SET password = :password WHERE id = :id");
        $stmt->bindParam(':password', $hashed_password);
        $stmt->bindParam(':id', $user_id);

        if ($stmt->execute()) {
            $_SESSION['success_message'] = "Contraseña actualizada exitosamente.";
        } else {
            $_SESSION['error_message'] = "Error al actualizar la contraseña. Por favor, intenta de nuevo.";
        }

    } catch (PDOException $e) {
        error_log("Error de base de datos al actualizar contraseña: " . $e->getMessage());
        $_SESSION['error_message'] = "Ocurrió un error en la base de datos. Por favor, intenta de nuevo más tarde.";
    }
} else {
    $_SESSION['error_message'] = "Acceso inválido a la página de procesamiento.";
}

header('Location: perfil.php?section=settings');
exit();
