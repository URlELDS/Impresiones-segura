<?php
session_start();
date_default_timezone_set('America/Mexico_City');
require_once 'config.php';

// Si no hay un usuario pendiente para verificar el token, redirige al login
if (empty($_SESSION['pending_user'])) {
    $_SESSION['error'] = "No hay una solicitud de verificación de token pendiente."; // Mensaje más descriptivo
    header("Location: login.php");
    exit;
}
$user_id = $_SESSION['pending_user']; // Obtiene el ID del usuario pendiente de verificación

try {
    // Selecciona TODOS los datos del usuario, ya que los necesitarás para la sesión
    $stmt = $pdo->prepare("SELECT id, username, email, name, apellido_paterno, apellido_materno, cel, token, token_expiration, token_attempts, token_lock_until FROM usuario WHERE id = ?");
    $stmt->execute([$user_id]);
    $u = $stmt->fetch(PDO::FETCH_ASSOC);

    // Si no se encuentra el usuario (quizás la sesión 'pending_user' es inválida o el usuario fue eliminado)
    if (!$u) {
        unset($_SESSION['pending_user']); // Limpia la sesión pendiente
        $_SESSION['error'] = "Error de usuario. Por favor, intenta iniciar sesión de nuevo.";
        header("Location: login.php");
        exit;
    }

    $now = new DateTime();

    // ¿Bloqueado por demasiados intentos de token?
    if (!empty($u['token_lock_until']) && $now < new DateTime($u['token_lock_until'])) {
        $diff = (new DateTime($u['token_lock_until']))->getTimestamp() - $now->getTimestamp();
        $_SESSION['t_error'] = "Has excedido el número de intentos. Tu acceso por token está bloqueado. Intenta en " . gmdate("i:s",$diff) . " minutos.";
        header("Location: verify_token.php"); // Redirige de nuevo al formulario de token con el error
        exit;
    }

    // ¿Token expirado?
    if ($now > new DateTime($u['token_expiration'])) {
        // El token expiró. Destruye la sesión actual y redirige al login para que empiece de nuevo.
        session_destroy();
        // También es buena idea limpiar los datos de token en la DB si expiró, para no dejar residuos
        $pdo->prepare("UPDATE usuario SET token=NULL, token_expiration=NULL, token_attempts=0, token_lock_until=NULL WHERE id=?")
            ->execute([$user_id]);
        
        $_SESSION['error'] = "Tu código de verificación ha expirado. Por favor, inicia sesión de nuevo.";
        header("Location: login.php");
        exit;
    }

    $input = trim($_POST['token']); // El token ingresado por el usuario en el formulario
    if (hash_equals($u['token'], $input)) {
        // --- ¡Éxito total! Token correcto y no expirado ---

        // 1. Limpia los datos del token en la base de datos (y resetea intentos/bloqueo)
        $pdo->prepare("UPDATE usuario SET token=NULL, token_expiration=NULL, token_attempts=0, token_lock_until=NULL WHERE id=?")
            ->execute([$user_id]);

        // 2. Limpia la variable de sesión para el usuario pendiente de verificación
        unset($_SESSION['pending_user']);

        // 3. **¡CORRECCIÓN CLAVE! Establece $_SESSION['user'] como un ARRAY con la información del usuario.**
        //    Esto es lo que 'my_account.php' y 'shop.php' esperan.
        $_SESSION['user'] = [
            'id' => $u['id'],
            'username' => $u['username'],
            'email' => $u['email'],
            'name' => $u['name'],
            'apellido_paterno' => $u['apellido_paterno'],
            'apellido_materno' => $u['apellido_materno'],
            'cel' => $u['cel'] ?? '' // Nuevo campo añadido
        ];

        // 4. Redirige al usuario a la página de la tienda o a tu dashboard principal
        header("Location: dashboard.php"); // O a "dashboard.php" si lo prefieres como punto de entrada post-login.
        exit;

    } else {
        // --- Fallo de token: token incorrecto ---

        $ta = $u['token_attempts'] + 1; // Incrementa el contador de intentos fallidos
        $lock = null; // Inicializa el bloqueo a nulo

        // Si se alcanzan 3 intentos fallidos, bloquea el token por 5 minutos
        if ($ta >= 3) {
            $lock = (new DateTime('+5 minutes'))->format('Y-m-d H:i:s');
            $_SESSION['t_error'] = "Código de verificación incorrecto. Has fallado 3 veces. Tu acceso por token está bloqueado por 5 minutos.";
        } else {
            $_SESSION['t_error'] = "Código de verificación incorrecto. Te quedan " . (3 - $ta) . " intento(s).";
        }

        // Actualiza los intentos y el bloqueo en la base de datos
        $pdo->prepare("UPDATE usuario SET token_attempts=?, token_lock_until=? WHERE id=?")
            ->execute([$ta,$lock,$user_id]);

        header("Location: verify_token.php"); // Redirige de nuevo al formulario de verificación de token
        exit;
    }

} catch (PDOException $e) {
    // Manejo de errores de base de datos
    
    error_log("Error de BD en verify_token.php: " . $e->getMessage()); // Registra el error para depuración
    $_SESSION['error'] = "Ocurrió un error inesperado al procesar tu solicitud. Por favor, inténtalo de nuevo más tarde. base de datos"; // Mensaje genérico para el usuario
    header("Location: login.php"); // Redirige al login con un error general
    exit;
} catch (Exception $e) {
    // Manejo de otros errores generales (ej. errores de DateTime)
    error_log("Error general en verify_token.php: " . $e->getMessage());
    $_SESSION['error'] = "Ocurrió un error inesperado. Por favor, inténtalo de nuevo más tarde. generales";
    header("Location: login.php");
    exit;
}
?>