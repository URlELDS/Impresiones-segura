<?php
session_start();
date_default_timezone_set('America/Mexico_City');
require_once 'config.php';

$user_info = [];

if (!isset($_SESSION['user']) || !is_array($_SESSION['user']) || !isset($_SESSION['user']['id'])) {
    $_SESSION['error_message'] = "Debes iniciar sesión para acceder a tu cuenta.";
    header('Location: login.php');
    exit();
}

$user_info = $_SESSION['user'];

try {
    $stmt = $pdo->prepare("SELECT id, username, email, name, apellido_paterno, apellido_materno, cel FROM usuario WHERE id = :id");
    $stmt->bindParam(':id', $user_info['id']);
    $stmt->execute();
    $user_data_from_db = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user_data_from_db) {
        $user_info = $user_data_from_db;
        $_SESSION['user'] = $user_data_from_db;
    } else {
        unset($_SESSION['user']);
        session_destroy();
        $_SESSION['error_message'] = "Tu sesión no es válida. Por favor, inicia sesión de nuevo.";
        header('Location: login.php');
        exit();
    }

} catch (PDOException $e) {
    error_log("Error de base de datos en perfil.php: " . $e->getMessage());
    $_SESSION['error_message'] = "Ocurrió un error al cargar tu información de perfil. Por favor, intenta de nuevo más tarde.";
    header('Location: login.php');
    exit();
}

$downloads_data = [];
// DEFINIR $section CON VALOR POR DEFECTO
$section = isset($_GET['section']) ? $_GET['section'] : 'profile';
?>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Perfil - IMPRESIONES "SEGURA"</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&family=Oswald:wght@500&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/dashboard.css"> 
</head> 

<body class="bg-light">

    <a href="https://wa.me/527223482704" class="btn-wsp" target="_blank" aria-label="Contactar por WhatsApp">
        <img src="https://cdn-icons-png.flaticon.com/512/733/733585.png" alt="WhatsApp">
    </a>

    <header class="header">
        <div class="cabecera">
            <img src="imagenes/logos/Impresiones Segura.png" alt="Logo de Imprenta">
        </div>
        <nav class="main-nav">
            <ul>
                <li><a href="dashboard.php">Inicio</a></li>
                <li><a href="logout.php">Cerrar sesión</a></li>
                <li><a href="busqueda.php">Búsqueda de productos</a></li>
            </ul>
        </nav>
    </header>

    <aside class="sidebar">
        <h2>Categorías</h2>
        <ul>
            <li><a href="serigrafia.php">Serigrafía</a></li>
            <li><a href="imp_offset.php">Impresión OFFSET</a></li>
            <li><a href="imp_digital.php">Impresión Laser Digital</a></li>
            <li><a href="sublimacion.php">Sublimación</a></li>
            <li><a href="imp_dtf.php">Impresión de DTF</a></li>
            <li><a href="plotter.php">PLOTTER</a></li>
            <li><a href="bordado.php">Bordado</a></li>
            <li><a href="sellos.php">Sellos</a></li>
            <li><a href="imp_dtf_uv.php">Impresión DTF UV</a></li>
            <li><a href="corte_vinil.php">Corte de vinil</a></li>
            <li><a href="boletos.php">Boletos</a></li>
            <li><a href="Volantes_Tripticos_Tarjetas.php">Volantes, Trípticos y Tarjetas</a></li>
            <li><a href="llaveros.php">Llaveros</a></li>
        </ul>
    </aside>

    <main class="main-content">
        <div class="container py-5">
            <h2>Mi Cuenta</h2>
            
            <?php if (isset($_SESSION['success_message'])): ?>
                <div id="sessionMessage" class="account-message success">
                    <p><?php echo $_SESSION['success_message']; ?></p>
                    <button class="close-message-btn" onclick="closeMessage()">×</button>
                </div>
                <?php unset($_SESSION['success_message']); ?>
            <?php endif; ?>

            <?php if (isset($_SESSION['error_message'])): ?>
                <div id="sessionMessage" class="account-message error">
                    <p><?php echo $_SESSION['error_message']; ?></p>
                    <button class="close-message-btn" onclick="closeMessage()">×</button>
                </div>
                <?php unset($_SESSION['error_message']); ?>
            <?php endif; ?>

            <?php if (isset($_SESSION['warning_message'])): ?>
                <div id="sessionMessage" class="account-message warning">
                    <p><?php echo $_SESSION['warning_message']; ?></p>
                    <button class="close-message-btn" onclick="closeMessage()">×</button>
                </div>
                <?php unset($_SESSION['warning_message']); ?>
            <?php endif; ?>

            <nav class="account-nav">
                <a href="perfil.php?section=profile" class="<?php echo ($section === 'profile' ? 'active' : ''); ?>">Mi Perfil</a>
                <a href="perfil.php?section=settings" class="<?php echo ($section === 'settings' ? 'active' : ''); ?>">Configuración</a>
            </nav>

            <div class="account-content">
                <?php if ($section === 'profile'): ?>
                    <section class="account-section profile-form">
                        <h3>Información de Perfil</h3>
                        <p class="account-message info">Aquí puedes actualizar tu información personal.</p>
                        <form action="process_profile_update.php" method="post">
                            <div class="form-group">
                                <label for="username">Usuario:</label>
                                <input type="text" id="username" name="username" value="<?php echo htmlspecialchars($user_info['username'] ?? ''); ?>" disabled>
                            </div>
                            <div class="form-group">
                                <label for="name">Nombre:</label>
                                <input type="text" id="name" name="name" value="<?php echo htmlspecialchars($user_info['name'] ?? ''); ?>" required>
                            </div>
                            <div class="form-group">
                                <label for="apellido_paterno">Apellido paterno:</label>
                                <input type="text" id="apellido_paterno" name="apellido_paterno" value="<?php echo htmlspecialchars($user_info['apellido_paterno'] ?? ''); ?>" required>
                            </div>
                            <div class="form-group">
                                <label for="apellido_materno">Apellido materno:</label>
                                <input type="text" id="apellido_materno" name="apellido_materno" value="<?php echo htmlspecialchars($user_info['apellido_materno'] ?? ''); ?>" required>
                            </div>
                            <div class="form-group">
                                <label for="email">Email:</label>
                                <input type="email" id="email" name="email" value="<?php echo htmlspecialchars($user_info['email'] ?? ''); ?>" required>
                            </div>
                            <div class="form-group">
                                <label for="cel">Celular:</label>
                                <input type="tel" id="cel" name="cel" 
                                    class="form-control"
                                    pattern="[0-9]{10,15}" 
                                    title="Por favor ingresa un número de celular válido (10-15 dígitos)"
                                    value="<?php echo htmlspecialchars($user_info['cel'] ?? ''); ?>" 
                                    required>
                            </div>
                            <input type="submit" value="Actualizar Perfil">
                        </form>
                    </section>
                <?php elseif ($section === 'settings'): ?>
                    <section class="account-section settings-form">
                        <h3>Configuración de Cuenta</h3>
                        <p class="account-message info">Aquí puedes gestionar la configuración de tu cuenta.</p>
                        <form action="process_settings_update.php" method="post">
                            <div class="form-group">
                                <label for="new_password">Nueva Contraseña:</label>
                                <input type="password" id="new_password" name="new_password" placeholder="Dejar en blanco para no cambiar">
                            </div>
                            <div class="form-group">
                                <label for="confirm_password">Confirmar Nueva Contraseña:</label>
                                <input type="password" id="confirm_password" name="confirm_password" placeholder="Confirmar nueva contraseña">
                            </div>
                            <input type="submit" value="Guardar Cambios">
                        </form>
                    </section>
                <?php else: ?>
                    <section class="account-section">
                        <h3>Sección no encontrada</h3>
                        <p>La sección solicitada no existe. <a href="perfil.php?section=profile">Volver al perfil</a></p>
                    </section>
                <?php endif; ?>
            </div>
            
            <div class="return-button-container">
                <a href="dashboard.php" class="return-button">Regresar al inicio</a>
            </div>
        </div>
    </main>

    <script>
        function closeMessage() {
            const messageDiv = document.getElementById('sessionMessage');
            if (messageDiv) {
                messageDiv.classList.add('hidden');
                setTimeout(() => {
                    messageDiv.remove();
                }, 500);
            }
        }

        document.addEventListener('DOMContentLoaded', function() {
            const messageDiv = document.getElementById('sessionMessage');
            if (messageDiv) {
                if (messageDiv.classList.contains('success') || messageDiv.classList.contains('error') || messageDiv.classList.contains('warning')) {
                    setTimeout(() => {
                        closeMessage();
                    }, 5000);
                }
            }
        });
    </script>

</body>
</html>