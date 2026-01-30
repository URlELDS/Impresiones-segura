<?php session_start(); ?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Registrar - IMPRESIONES "SEGURA"</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&family=Oswald:wght@500&display=swap" rel="stylesheet">
    
    <link rel="stylesheet" href="css/login.css"> 
</head>
<body>
    <div class="login-container">
        <img class="cabecera-logo" src="imagenes/logos/Impresiones Segura.png" alt="Logo de Imprenta">
        <h2>Registro de usuario</h2>

        <?php
        if (!empty($_SESSION['register_error'])) {
            echo "<p class='error-message'>" . htmlspecialchars($_SESSION['register_error']) . "</p>";
            unset($_SESSION['register_error']);
        }
        if (!empty($_SESSION['register_success'])) {
            echo "<p style='color: green; background-color: rgba(46, 204, 113, 0.1); border: 1px solid green; padding: 10px; border-radius: 5px; margin-bottom: 20px; font-size: 0.95em; text-align: center;'>" . htmlspecialchars($_SESSION['register_success']) . "</p>";
            unset($_SESSION['register_success']);
        }
        ?>

        <form method="post" action="process_register.php" id="registerForm">
            <div class="form-group">
                <label for="username">Usuario:</label>
                <input type="text" id="username" name="username" required autocomplete="username">
            </div>
            <div class="form-group">
                <label for="nombre">Nombre:</label>
                <input type="text" id="nombre" name="nombre" required autocomplete="given-name">
            </div>
            <div class="form-group">
                <label for="apellido_paterno">Apellido Paterno:</label>
                <input type="text" id="apellido_paterno" name="apellido_paterno" required autocomplete="family-name">
            </div>
            <div class="form-group">
                <label for="apellido_materno">Apellido Materno:</label>
                <input type="text" id="apellido_materno" name="apellido_materno" autocomplete="additional-name">
            </div>
            <div class="form-group">
                <label for="telefono">Teléfono:</label>
                <input type="tel" id="telefono" name="telefono" required autocomplete="tel">
            </div>
            <div class="form-group">
                <label for="email">Email:</label>
                <input type="email" id="email" name="email" required autocomplete="email">
            </div>
            <div class="form-group">
                <label for="password">Contraseña:</label>
                <input type="password" id="password" name="password" required autocomplete="new-password">
            </div>
            <div class="form-group">
                <label for="confirm_password">Confirmar contraseña:</label>
                <input type="password" id="confirm_password" name="confirm_password" required autocomplete="new-password">
            </div>
            <input type="submit" value="Registrar">

            <p style="margin-top: 15px; text-align: center; font-size: 0.9em;">
                ¿Ya tienes una cuenta? <a href="login.php">Inicia sesión aquí</a>.
            </p>
        </form>
    </div>

    <script>
        const form = document.getElementById('registerForm');
        const password = document.getElementById('password');
        const confirm_password = document.getElementById('confirm_password');

        form.addEventListener('submit', function(event) {
            if (password.value !== confirm_password.value) {
                event.preventDefault();
                alert('Las contraseñas no coinciden. Por favor, verifica.');
                confirm_password.focus();
            }
        });
    </script>
</body>
</html>