<?php
// logout.php

// Inicia la sesión. Es crucial llamar a session_start()
// al principio de cualquier script PHP que interactúe con sesiones,
// incluso si solo vas a destruirla.
session_start();

// Destruye todas las variables de sesión.
$_SESSION = array();

// Si se desea destruir la sesión completamente, borre también la cookie de sesión.
// Nota: ¡Esto destruirá la sesión, y no solo los datos de sesión!
if (ini_get("session.use_cookies")) {
    $params = session_get_cookie_params();
    setcookie(session_name(), '', time() - 42000,
        $params["path"], $params["domain"],
        $params["secure"], $params["httponly"]
    );
}

// Finalmente, destruye la sesión.
session_destroy();

// Redirige al usuario a la página de inicio de sesión o a la página principal.
// Puedes cambiar 'login.php' por 'index.php' si prefieres que vaya a la página de inicio.
header('Location: login.php');
exit(); // Es importante usar exit() después de un header() para asegurar que no se ejecute más código.
?>