<?php
session_start();
require_once 'config.php';

try {
    // Conexión a la base de datos

    // Verificar si hay usuario pendiente
    if (!isset($_SESSION['pending_user'])) {
        echo "<p style='color:red'>No hay un usuario pendiente de verificación.</p>";
        exit;
    }

    $user_id = $_SESSION['pending_user'];

    // Consultar el token actual
    $stmt = $pdo->prepare("SELECT token FROM usuario WHERE id = ?");
    $stmt->execute([$user_id]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    $token = ($user && $user['token']) ? $user['token'] : 'No hay token asignado';

} catch (PDOException $e) {
    echo "<p style='color:red'>Error de conexión: " . htmlspecialchars($e->getMessage()) . "</p>";
    exit;
}
?>
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Verificar Token - Venta de Manuales de Motocicletas</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&family=Oswald:wght@500&display=swap" rel="stylesheet">
    
    <link rel="stylesheet" href="css/login.css">
</head>
<body>
<div class="login-container"> 
        <h2>Introduce tu token</h2>

        <?php
        // Display error/success messages
        if (!empty($_SESSION['t_error'])) {
            echo "<p class='error-message'>" . htmlspecialchars($_SESSION['t_error']) . "</p>";
            unset($_SESSION['t_error']);
        }
        if (!empty($_SESSION['t_success'])) {
             echo "<p class='success-message'>" . htmlspecialchars($_SESSION['t_success']) . "</p>";
            unset($_SESSION['t_success']);
        }
        ?>

        <form method="post" action="process_token.php">
            <div class="form-group">
                <label for="token">Token:</label>
                <input type="text" id="token" name="token" required>
            </div>
            <input type="submit" value="Verificar">
        </form>

        <p class="return-link">¿Problemas con el token? <a href="login.php">Volver al inicio de sesión</a></p>
    </div>
</body>
</html>


