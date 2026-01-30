<?php
session_start();
date_default_timezone_set('America/Mexico_City');
require_once 'config.php';

// Debug: Verificar sesión
error_log("=== INICIANDO ACTUALIZACIÓN DE PERFIL ===");
error_log("Sesión user: " . print_r($_SESSION['user'] ?? 'No hay sesión', true));

if (!isset($_SESSION['user']) || !is_array($_SESSION['user']) || !isset($_SESSION['user']['id'])) {
    $_SESSION['error_message'] = "Debes iniciar sesión para actualizar tu perfil.";
    header('Location: login.php');
    exit();
}

$user_id = $_SESSION['user']['id'];
error_log("User ID: " . $user_id);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Debug: Verificar datos POST
    error_log("Datos POST recibidos: " . print_r($_POST, true));
    
    $name = trim($_POST['name'] ?? '');
    $apellido_paterno = trim($_POST['apellido_paterno'] ?? '');
    $apellido_materno = trim($_POST['apellido_materno'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $cel = trim($_POST['cel'] ?? '');

    // Debug: Verificar valores
    error_log("Valores procesados:");
    error_log(" - name: " . $name);
    error_log(" - apellido_paterno: " . $apellido_paterno);
    error_log(" - apellido_materno: " . $apellido_materno);
    error_log(" - email: " . $email);
    error_log(" - cel: " . $cel);

    // Validación de campos obligatorios
    $camposObligatorios = [
        'nombre' => $name,
        'apellido paterno' => $apellido_paterno,
        'apellido materno' => $apellido_materno,
        'email' => $email,
        'celular' => $cel
    ];

    $camposVacios = [];
    foreach ($camposObligatorios as $campo => $valor) {
        if (empty($valor)) {
            $camposVacios[] = $campo;
        }
    }

    if (!empty($camposVacios)) {
        $_SESSION['error_message'] = "❌ Los siguientes campos son obligatorios: " . implode(', ', $camposVacios);
        error_log("Campos vacíos: " . implode(', ', $camposVacios));
        header('Location: perfil.php?section=profile');
        exit();
    }

    // Validación de email
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $_SESSION['error_message'] = "❌ El formato del email no es válido.";
        error_log("Email inválido: " . $email);
        header('Location: perfil.php?section=profile');
        exit();
    }

    // Validación de celular
    if (!preg_match('/^[0-9]{10,15}$/', $cel)) {
        $_SESSION['error_message'] = "❌ El formato del celular no es válido. Debe contener entre 10 y 15 dígitos.";
        error_log("Celular inválido: " . $cel);
        header('Location: perfil.php?section=profile');
        exit();
    }

    try {
        // Verificar conexión PDO
        if (!$pdo) {
            throw new Exception("Conexión a la base de datos no disponible");
        }

        // Variables para tracking de duplicados
        $email_duplicado = false;
        $celular_duplicado = false;
        $usuario_email_duplicado = null;
        $usuario_cel_duplicado = null;

        // Verificar si el email ya existe en otra cuenta
        $stmt_check_email = $pdo->prepare("SELECT id, name, email FROM usuario WHERE email = ? AND id != ?");
        $stmt_check_email->execute([$email, $user_id]);
        $usuarioConEmail = $stmt_check_email->fetch();
        
        if ($usuarioConEmail) {
            $email_duplicado = true;
            $usuario_email_duplicado = $usuarioConEmail;
            error_log("⚠️ Email duplicado: " . $email . " pertenece a: " . $usuarioConEmail['name']);
        }

        // Verificar si el celular ya existe en otra cuenta
        $stmt_check_cel = $pdo->prepare("SELECT id, name, cel FROM usuario WHERE cel = ? AND id != ?");
        $stmt_check_cel->execute([$cel, $user_id]);
        $usuarioConCel = $stmt_check_cel->fetch();
        
        if ($usuarioConCel) {
            $celular_duplicado = true;
            $usuario_cel_duplicado = $usuarioConCel;
            error_log("⚠️ Celular duplicado: " . $cel . " pertenece a: " . $usuarioConCel['name']);
        }

        // Manejar casos de duplicados
        if ($email_duplicado && $celular_duplicado) {
            $_SESSION['error_message'] = "❌ Tanto el email como el celular ya están registrados.<br>
                                         • Email: <strong>{$email}</strong> está registrado por: <strong>{$usuario_email_duplicado['name']}</strong><br>
                                         • Celular: <strong>{$cel}</strong> está registrado por: <strong>{$usuario_cel_duplicado['name']}</strong>";
            header('Location: perfil.php?section=profile');
            exit();
        }

        if ($email_duplicado) {
            $_SESSION['error_message'] = "❌ El email <strong>{$email}</strong> ya está registrado por el usuario: <strong>{$usuario_email_duplicado['name']}</strong><br>
                                         Por favor, utiliza un email diferente.";
            header('Location: perfil.php?section=profile');
            exit();
        }

        if ($celular_duplicado) {
            $_SESSION['error_message'] = "❌ El celular <strong>{$cel}</strong> ya está registrado por el usuario: <strong>{$usuario_cel_duplicado['name']}</strong><br>
                                         Por favor, utiliza un número de celular diferente.";
            header('Location: perfil.php?section=profile');
            exit();
        }

        // Si no hay duplicados, proceder con la actualización
        $sql = "UPDATE usuario SET name = ?, apellido_paterno = ?, apellido_materno = ?, email = ?, cel = ? WHERE id = ?";
        error_log("Ejecutando SQL: " . $sql);
        error_log("Parámetros: " . print_r([$name, $apellido_paterno, $apellido_materno, $email, $cel, $user_id], true));
        
        $stmt_update = $pdo->prepare($sql);
        $resultado = $stmt_update->execute([$name, $apellido_paterno, $apellido_materno, $email, $cel, $user_id]);
        
        error_log("Resultado de la actualización: " . ($resultado ? "ÉXITO" : "FALLÓ"));
        error_log("Filas afectadas: " . $stmt_update->rowCount());

        if ($resultado && $stmt_update->rowCount() > 0) {
            // Actualizar los datos en la sesión
            $_SESSION['user']['name'] = $name;
            $_SESSION['user']['apellido_paterno'] = $apellido_paterno;
            $_SESSION['user']['apellido_materno'] = $apellido_materno;
            $_SESSION['user']['email'] = $email;
            $_SESSION['user']['cel'] = $cel;

            $_SESSION['success_message'] = "✅ ¡Tu perfil ha sido actualizado exitosamente!";
            error_log("✅ Perfil actualizado exitosamente para usuario ID: " . $user_id);
            
        } else {
            $_SESSION['warning_message'] = "⚠️ No se realizaron cambios en el perfil. Los datos pueden ser los mismos.";
            error_log("⚠️ No se realizaron cambios - posiblemente los datos son iguales");
        }

        header('Location: perfil.php?section=profile');
        exit();

    } catch (PDOException $e) {
        error_log("❌ Error de base de datos al actualizar perfil: " . $e->getMessage());
        error_log("❌ Código de error: " . $e->getCode());
        $_SESSION['error_message'] = "❌ Ocurrió un error al actualizar tu perfil. Por favor, intenta de nuevo.";
        header('Location: perfil.php?section=profile');
        exit();
    } catch (Exception $e) {
        error_log("❌ Error general: " . $e->getMessage());
        $_SESSION['error_message'] = "❌ Ocurrió un error inesperado. Por favor, intenta de nuevo.";
        header('Location: perfil.php?section=profile');
        exit();
    }
} else {
    $_SESSION['error_message'] = "❌ Acceso no permitido.";
    header('Location: perfil.php?section=profile');
    exit();
}
?>