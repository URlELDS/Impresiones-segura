<?php

ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

session_start();
date_default_timezone_set('America/Mexico_City');
require_once 'config.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'vendor/autoload.php';

$ip = $_SERVER['REMOTE_ADDR'];
$now = new DateTime(); // Define $now here for consistent use

try {
    // 1. Eliminar IPs cuyo bloqueo ya expiró o que tienen intentos bajos y están inactivas
    // Limpiar IPs con intentos bajos después de 15 minutos sin actividad
    $pdo->prepare("DELETE FROM ips_bloqueadas WHERE bloqueado_hasta IS NULL AND fecha_ultimo_intento < (NOW() - INTERVAL 15 MINUTE)")->execute();
    // Limpiar IPs cuyo bloqueo ya expiró
    $pdo->prepare("DELETE FROM ips_bloqueadas WHERE bloqueado_hasta IS NOT NULL AND bloqueado_hasta < NOW()")->execute();

    // 2. Consultar si la IP sigue bloqueada
    $stmt = $pdo->prepare("SELECT * FROM ips_bloqueadas WHERE ip = ?");
    $stmt->execute([$ip]);
    $ip_data = $stmt->fetch(PDO::FETCH_ASSOC); // Fetch as associative array for easier access

    if ($ip_data && $ip_data['bloqueado_hasta'] && $now < new DateTime($ip_data['bloqueado_hasta'])) {
        $_SESSION['error'] = "IP bloqueada hasta " . $ip_data['bloqueado_hasta'];
        header("Location: login.php");
        exit;
    }

    // 3. Procesar login
    // Use FILTER_UNSAFE_RAW instead of FILTER_SANITIZE_STRING as it's deprecated
    $user = trim(filter_input(INPUT_POST, 'username', FILTER_UNSAFE_RAW, FILTER_FLAG_STRIP_LOW | FILTER_FLAG_STRIP_HIGH));
    $pass = $_POST['password'];

    $stmt = $pdo->prepare("SELECT * FROM usuario WHERE username=?");
    $stmt->execute([$user]);
    $u = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$u) {
        $_SESSION['error'] = "Usuario no existe.";
        header("Location: login.php");
        exit;
    }

    // Bloqueo por intentos fallidos de usuario
    if (!empty($u['lock_until']) && $now < new DateTime($u['lock_until'])) {
        $diff = (new DateTime($u['lock_until']))->getTimestamp() - $now->getTimestamp();
        $_SESSION['error'] = "Tu cuenta está bloqueada. Intenta en " . gmdate("i:s", $diff);
        header("Location: login.php");
        exit;
    }

    // 4. Verificar contraseña
    if (password_verify($pass, $u['password'])) {

        // Limpiar intentos de IP y fecha de último intento
        $pdo->prepare("DELETE FROM ips_bloqueadas WHERE ip = ?")->execute([$ip]);

        // Limpiar intentos de usuario
        $pdo->prepare("UPDATE usuario SET login_attempts = 0, lock_until = NULL WHERE id = ?")->execute([$u['id']]);

        // Generar token
        $token = bin2hex(random_bytes(16));
        $expires = (new DateTime('+5 minutes'))->format('Y-m-d H:i:s');

        $pdo->prepare("UPDATE usuario SET token = ?, token_expiration = ?, token_attempts = 0, token_lock_until = NULL WHERE id = ?")
            ->execute([$token, $expires, $u['id']]);

        // En lugar de solo el ID, guarda todos los datos del usuario
        $_SESSION['pending_user'] = $u['id'];

        // Enviar token por correo
        $mail = new PHPMailer(true);
        try {
            $mail->isSMTP();
            $mail->Host = 'smtp.gmail.com';
            $mail->SMTPAuth = true;
            $mail->Username = 'malborito155@gmail.com';
            $mail->Password = 'zgkf yada laor vrbx'; // Usa contraseña de app
            $mail->SMTPSecure = 'tls';
            $mail->Port = 587;

            $mail->setFrom('malborito155@gmail.com', 'Sistema de Login');
            $mail->addAddress($u['email']);
            $mail->isHTML(false);
            $mail->Subject = 'Tu codigo de acceso';
            $mail->Body = "Tu token es: $token\nExpira en 5 minutos.\nhttp://localhost/log/SSH/verify_token.php";

            $mail->send();
            header("Location: verify_token.php");
            exit;
        } catch (Exception $e) {
            // Log the error instead of exposing details to the user in production
            error_log("Error al enviar correo: {$mail->ErrorInfo}");
            $_SESSION['error'] = "Error al enviar el código de acceso. Por favor, intenta de nuevo.";
            header("Location: login.php"); // Redirect back to login with a generic error
            exit;
        }

    } else {
        // Contraseña incorrecta

        // Aumentar intento de IP y actualizar fecha_ultimo_intento
        if ($ip_data) {
            $intentos = $ip_data['intentos'] + 1;
            $bloqueo = ($intentos >= 5) ? (new DateTime('+10 minutes'))->format('Y-m-d H:i:s') : null;

            $stmt = $pdo->prepare("UPDATE ips_bloqueadas SET intentos = ?, bloqueado_hasta = ?, fecha_ultimo_intento = NOW() WHERE ip = ?");
            $stmt->execute([$intentos, $bloqueo, $ip]);
        } else {
            // Insertar nueva IP con el primer intento y fecha_ultimo_intento
            $stmt = $pdo->prepare("INSERT INTO ips_bloqueadas (ip, intentos, bloqueado_hasta, fecha_ultimo_intento) VALUES (?, 1, NULL, NOW())");
            $stmt->execute([$ip]);
        }

        // Aumentar intento del usuario
        $attempts = $u['login_attempts'] + 1;
        $lock = null;

        if ($attempts >= 3) {
            $lock = (new DateTime('+5 minutes'))->format('Y-m-d H:i:s');
            $_SESSION['error'] = "3 intentos fallidos. Tu cuenta ha sido bloqueada por 5 minutos.";
        } else {
            $_SESSION['error'] = "Credenciales incorrectas. Te quedan " . (3 - $attempts) . " intentos antes de que tu cuenta sea bloqueada.";
        }

        $pdo->prepare("UPDATE usuario SET login_attempts = ?, lock_until = ? WHERE id = ?")
            ->execute([$attempts, $lock, $u['id']]);

        header("Location: login.php");
        exit;
    }

} catch (PDOException $e) {
    // En producción, solo registra el error y muestra un mensaje genérico.
    error_log("Error de BD: " . $e->getMessage());
    die("Ocurrió un error inesperado en la base . Por favor, inténtalo de nuevo más tarde.");
} catch (Exception $e) {
    error_log("Error general: " . $e->getMessage());
    die("Ocurrió un error inesperado en general. Por favor, inténtalo de nuevo más tarde.");
}