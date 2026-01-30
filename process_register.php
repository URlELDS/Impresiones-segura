<?php
session_start();
date_default_timezone_set('America/Mexico_City');
require_once 'config.php';

try {
    // Recolección y saneamiento de datos
    $username = trim(filter_input(INPUT_POST, 'username', FILTER_SANITIZE_STRING));
    $nombre = trim(filter_input(INPUT_POST, 'nombre', FILTER_SANITIZE_STRING));
    $apellido_paterno = trim(filter_input(INPUT_POST, 'apellido_paterno', FILTER_SANITIZE_STRING));
    $apellido_materno = trim(filter_input(INPUT_POST, 'apellido_materno', FILTER_SANITIZE_STRING));
    $telefono = trim(filter_input(INPUT_POST, 'telefono', FILTER_SANITIZE_STRING));
    $email = trim(filter_input(INPUT_POST, 'email', FILTER_VALIDATE_EMAIL));
    $password = $_POST['password'] ?? '';
    $confirm_password = $_POST['confirm_password'] ?? '';

    // Validaciones básicas de campos obligatorios
    if (empty($username) || empty($nombre) || empty($apellido_paterno) || 
        empty($telefono) || empty($email) || empty($password) || empty($confirm_password)) {
        $_SESSION['register_error'] = "Los campos marcados como obligatorios son requeridos.";
        header('Location: register.php');
        exit();
    }

    if (!$email) {
        $_SESSION['register_error'] = "Formato de email inválido.";
        header('Location: register.php');
        exit();
    }

    // Validación de contraseña
    if ($password !== $confirm_password) {
        $_SESSION['register_error'] = "Las contraseñas no coinciden.";
        header('Location: register.php');
        exit();
    }

    if (strlen($password) < 6) {
        $_SESSION['register_error'] = "La contraseña debe tener al menos 6 caracteres.";
        header('Location: register.php');
        exit();
    }

    // Validar formato de teléfono (opcional pero recomendado)
    if (!preg_match('/^[0-9]{10,15}$/', $telefono)) {
        $_SESSION['register_error'] = "El teléfono debe contener solo números y tener entre 10 y 15 dígitos.";
        header('Location: register.php');
        exit();
    }

    // Verificar usuario/email existentes
    $stmt = $pdo->prepare("SELECT COUNT(*) FROM usuario WHERE username = ? OR email = ?");
    $stmt->execute([$username, $email]);

    if ($stmt->fetchColumn() > 0) {
        $_SESSION['register_error'] = "El nombre de usuario o email ya está registrado. Por favor, elige otro.";
        header('Location: register.php');
        exit();
    }

    // Hash contraseña
    $hashed_password = password_hash($password, PASSWORD_DEFAULT);

    // Insertar usuario en la base de datos
    // Asegúrate de que tu tabla 'usuario' tenga estas columnas
    $stmt = $pdo->prepare("INSERT INTO usuario (username, nombre, apellido_paterno, apellido_materno, telefono, email, password, fecha_registro) 
                           VALUES (?, ?, ?, ?, ?, ?, ?, NOW())");
    
    $stmt->execute([
        $username, 
        $nombre, 
        $apellido_paterno, 
        $apellido_materno, 
        $telefono, 
        $email, 
        $hashed_password
    ]);

    // Obtener el ID del usuario recién registrado (opcional)
    $user_id = $pdo->lastInsertId();

    // Configurar mensaje de éxito
    $_SESSION['register_success'] = "¡Registro exitoso! Ya puedes iniciar sesión.";
    
    // Opcional: iniciar sesión automáticamente después del registro
    // $_SESSION['user_id'] = $user_id;
    // $_SESSION['username'] = $username;
    // $_SESSION['user_role'] = 'cliente'; // Asignar rol por defecto

    header('Location: login.php');
    exit();

} catch (PDOException $e) {
    error_log("Error de BD en registro: " . $e->getMessage());
    $_SESSION['register_error'] = "Ocurrió un error al intentar registrar el usuario. Por favor, inténtalo de nuevo más tarde.";
    header('Location: register.php');
    exit();
} catch (Exception $e) {
    error_log("Error general en registro: " . $e->getMessage());
    $_SESSION['register_error'] = "Ocurrió un error inesperado. Por favor, inténtalo de nuevo.";
    header('Location: register.php');
    exit();
}
?>