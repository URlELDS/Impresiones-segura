<?php
session_start();

// 🔐 INICIALIZAR VARIABLES
$error = '';
$username = '';

// 🔐 PROCESAR FORMULARIO DE LOGIN
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['login'])) {
    $username = trim($_POST['username']); // Cambiado de 'usuario' a 'username'
    $password = trim($_POST['password']);
    
    // Validar que no estén vacíos
    if (empty($username) || empty($password)) {
        $error = 'Usuario y contraseña son requeridos';
    } else {
        // Conexión a la base de datos
        require_once __DIR__ . '/../config.php';
        
        try {
            $pdo = new PDO("mysql:host=" . DB_HOST . ";dbname=impsegura", DB_USER, DB_PASS);
            $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            
            // Buscar usuario en la base de datos
            $stmt = $pdo->prepare("SELECT id, usuario, password FROM usuarios WHERE usuario = ?");
            $stmt->execute([$username]);
            $user = $stmt->fetch(PDO::FETCH_ASSOC);
            
            // 🔐 VALIDAR CREDENCIALES
            if ($user && password_verify($password, $user['password'])) {
                // Login exitoso
                $_SESSION['user'] = $user['usuario'];
                $_SESSION['user_id'] = $user['id'];
                $_SESSION['logged_in'] = true; // ← AGREGAR ESTO
                
                // Debug log
                error_log("Login exitoso para usuario: " . $user['usuario']);
                error_log("Session user set: " . $_SESSION['user']);
                
                // Redirigir a la URL guardada o al dashboard por defecto
                if (isset($_SESSION['redirect_url'])) {
                    $redirect_url = $_SESSION['redirect_url'];
                    unset($_SESSION['redirect_url']);
                    header('Location: ' . $redirect_url);
                } else {
                    header('Location: ../dashboard.php');
                }
                exit();
            } else {
                $error = 'Usuario o contraseña incorrectos';
                error_log("Login fallido para usuario: " . $username);
            }
        } catch (PDOException $e) {
            $error = 'Error al conectar con la base de datos';
            error_log("Error BD login: " . $e->getMessage());
        }
    }
}

// Mostrar mensaje de error de sesión si existe
if (!empty($_SESSION['error_message'])) {
    $error = $_SESSION['error_message'];
    unset($_SESSION['error_message']);
}
?>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Iniciar Sesión - IMPRESIONES "SEGURA"</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&family=Oswald:wght@500&display=swap" rel="stylesheet">
    
    <link rel="stylesheet" href="css/login.css"> 
    
</head>
<body>
    <div class="login-container">

        <img class="cabecera-logo" src="imagenes/logos/Impresiones Segura.png" alt="Logo de Imprenta">
        <h2>Iniciar Sesión</h2>

        <?php
        if (!empty($_SESSION['error'])) {
            echo "<p class='error-message'>" . htmlspecialchars($_SESSION['error']) . "</p>";
            unset($_SESSION['error']);
        }
        ?>

        <form method="post" action="process_login.php">
            <div class="form-group">
                <label for="username">Usuario:</label>
                <input type="text" id="username" name="username" required>
            </div>
            <div class="form-group">
                <label for="password">Contraseña:</label>
                <input type="password" id="password" name="password" required>
            </div>
            <input type="submit" value="Entrar">
        </form>
         <p class="register-link">¿No tienes cuenta? <a href="register.php">Regístrate aquí</a></p>
    </div>

        </body>
</html>