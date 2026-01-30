<?php
session_start();
date_default_timezone_set('America/Mexico_City');
require_once 'config.php';

$user_info = []; // Inicializa la información del usuario como un array vacío

// 1. **Verificar si el usuario está realmente logueado a través de la sesión.**
//    Comprobamos si $_SESSION['user'] existe, es un array y contiene la clave 'id'.
if (!isset($_SESSION['user']) || !is_array($_SESSION['user']) || !isset($_SESSION['user']['id'])) {
    $_SESSION['error'] = "Debes iniciar sesión para acceder a tu cuenta."; // Mensaje de error para el usuario
    header('Location: login.php'); // Redirige a la página de login
    exit();
}

// 2. **Si el usuario está logueado, recupera su información de la sesión.**
//    Asume que $_SESSION['user'] contiene el array de datos del usuario, incluyendo el 'id'.
$user_info = $_SESSION['user'];

// 3. **Recargar los datos del usuario de la DB (opcional pero recomendado para asegurar datos frescos).**
//    Esto es útil si los datos del perfil pueden cambiar frecuentemente.
try {

    // Recupera los datos completos del usuario usando el ID almacenado en la sesión
    $stmt = $pdo->prepare("SELECT id, username, email, name, apellido_paterno, apellido_materno FROM usuario WHERE id = :id");
    // La línea 31 estaba aquí, usando $user_info['id']
    $stmt->bindParam(':id', $user_info['id']); //
    $stmt->execute();
    $user_data_from_db = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user_data_from_db) {
        // Actualiza $user_info con los datos más recientes de la base de datos
        $user_info = $user_data_from_db;
        // Opcional: también actualiza la sesión con los datos más frescos
        $_SESSION['user'] = $user_data_from_db;
    } else {
        // Si el usuario de la sesión no se encuentra en la DB, es un problema serio (sesión inválida o usuario eliminado).
        // Forzar el cierre de sesión y redirigir al login.
        unset($_SESSION['user']);
        session_destroy();
        $_SESSION['error'] = "Tu sesión no es válida. Por favor, inicia sesión de nuevo.";
        header('Location: login.php');
        exit();
    }

} catch (PDOException $e) {
    // Registra el error real en los logs del servidor (no lo muestres directamente al usuario en producción)
    error_log("Error de base de datos en my_account.php: " . $e->getMessage());
    $_SESSION['error'] = "Ocurrió un error al cargar tu información de perfil. Por favor, intenta de nuevo más tarde.";
    header('Location: login.php'); // Redirige a login con un error genérico
    exit();
}

// Datos de órdenes simulados (pueden cargarse desde la base de datos para el usuario real)
$downloads_data = [];

if ($section === 'descarga') {
    try {
        $stmt_downloads = $pdo->prepare("
            SELECT d.id_descarga, d.fecha_descarga, m.titulo, m.archivo 
            FROM descarga d
            JOIN manual m ON d.id_manual = m.id_manual
            WHERE d.id_usuario = :id_usuario
            ORDER BY d.fecha_descarga DESC
        ");
        $stmt_downloads->bindValue(':id_usuario', (int)$user_info['id'], PDO::PARAM_INT);
        $stmt_downloads->execute();
        $downloads_data = $stmt_downloads->fetchAll(PDO::FETCH_ASSOC);
    } catch (PDOException $e) {
        error_log("Error al cargar historial de descargas: " . $e->getMessage());
        $downloads_data = [];
    }
}


// Determinar la sección activa (perfil, pedidos, configuración)
$section = isset($_GET['section']) ? $_GET['section'] : 'profile'; // 'profile' por defecto
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mi Cuenta - BikeManuals</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&family=Oswald:wght@500&display=swap" rel="stylesheet">
    
    <link rel="stylesheet" href="css/index.css"> 
</head>
<body>

    <header class="header">
        <a href="index.php" class="logo">BikeManuals</a>
        <nav>
            <a href="dashboard.php">Manuales</a>
            <a href="cart.php">Carrito (0)</a>
            <div class="dropdown">
                <a href="#" class="dropbtn" onclick="toggleDropdown()">Mi Cuenta &#9662;</a>
                <div id="myDropdown" class="dropdown-content">
                    <a href="my_account.php?section=profile">Mi Perfil</a>
                    <a href="my_account.php?section=orders">Mis Pedidos</a>
                    <a href="my_account.php?section=settings">Configuración</a>
                    <a href="logout.php">Cerrar Sesión</a>
                </div>
            </div>
        </nav>
    </header>

    <main class="account-container">
        <h2>Mi Cuenta</h2>

        <?php if (isset($_SESSION['success_message'])): ?>
            <div id="sessionMessage" class="account-message success">
                <p><?php echo htmlspecialchars($_SESSION['success_message']); ?></p>
                <button class="close-message-btn" onclick="closeMessage()">x</button>
            </div>
            <?php unset($_SESSION['success_message']); // Limpiar el mensaje después de mostrarlo ?>
        <?php elseif (isset($_SESSION['error_message'])): ?>
            <div id="sessionMessage" class="account-message error">
                <p><?php echo htmlspecialchars($_SESSION['error_message']); ?></p>
                <button class="close-message-btn" onclick="closeMessage()">x</button>
            </div>
            <?php unset($_SESSION['error_message']); // Limpiar el mensaje después de mostrarlo ?>
        <?php endif; ?>

        <nav class="account-nav">
            <a href="my_account.php?section=profile" class="<?php echo ($section === 'profile' ? 'active' : ''); ?>">Mi Perfil</a>
            <a href="my_account.php?section=orders" class="<?php echo ($section === 'orders' ? 'active' : ''); ?>">Mis Pedidos</a>
            <a href="my_account.php?section=settings" class="<?php echo ($section === 'settings' ? 'active' : ''); ?>">Configuración</a>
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
                        <input type="submit" value="Actualizar Perfil">
                    </form>
                </section>
            <?php elseif ($section === 'orders'): ?>
                <section class="account-section orders-list">
                    <h3>Mis Pedidos</h3>
                    <?php if (empty($orders_data)): ?>
                        <p class="account-message info">Aún no tienes pedidos realizados.</p>
                    <?php else: ?>
                        <table class="orders-table">
                            <thead>
                                <tr>
                                    <th>ID Pedido</th>
                                    <th>Fecha</th>
                                    <th>Total</th>
                                    <th>Estado</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                <?php foreach ($orders_data as $order): ?>
                                    <tr>
                                        <td data-label="ID Pedido"><?php echo htmlspecialchars($order['id']); ?></td>
                                        <td data-label="Fecha"><?php echo htmlspecialchars($order['date']); ?></td>
                                        <td data-label="Total">$<?php echo htmlspecialchars(number_format($order['total'], 2)); ?></td>
                                        <td data-label="Estado"><?php echo htmlspecialchars($order['status']); ?></td>
                                        <td data-label="Acciones"><a href="order_details.php?id=<?php echo $order['id']; ?>">Ver Detalles</a></td>
                                    </tr>
                                <?php endforeach; ?>
                            </tbody>
                        </table>
                    <?php endif; ?>
                </section>
            <?php elseif ($section === 'settings'): ?>
                <section class="account-section settings-form">
                    <h3>Configuración de Cuenta</h3>
                    <p class="account-message info">Aquí puedes gestionar la configuración de tu cuenta.</p>
                    <form action="process_settings_update.php" method="post">
                        <div class="form-group">
                            <label for="new_password">Nueva Contraseña:</label>
                            <input type="password" id="new_password" name="new_password">
                        </div>
                        <div class="form-group">
                            <label for="confirm_password">Confirmar Nueva Contraseña:</label>
                            <input type="password" id="confirm_password" name="confirm_password">
                        </div>
                        <input type="submit" value="Guardar Cambios">
                    </form>
                </section>
            <?php endif; ?>
        </div>
        
        <div class="return-button-container">
            <a href="dashboard.php" class="return-button">Regresar a Manuales</a>
        </div>

    </main>

    <footer class="footer">
        <p>&copy; <?php echo date("Y"); ?> BikeManuals. Todos los derechos reservados.</p>
    </footer>

    <script>
        // Función para el dropdown del menú
        function toggleDropdown() {
            document.getElementById("myDropdown").classList.toggle("show");
        }

        // Cierra el dropdown si el usuario hace clic fuera de él
        window.onclick = function(event) {
            if (!event.target.matches('.dropbtn')) {
                var dropdowns = document.getElementsByClassName("dropdown-content");
                for (var i = 0; i < dropdowns.length; i++) {
                    var openDropdown = dropdowns[i];
                    if (openDropdown.classList.contains('show')) {
                        openDropdown.classList.remove('show');
                    }
                }
            }
        }

        // --- Funcionalidad de los mensajes interactivos ---

        // Función para cerrar el mensaje (llamada por el botón 'x')
        function closeMessage() {
            const messageDiv = document.getElementById('sessionMessage');
            if (messageDiv) {
                messageDiv.classList.add('hidden'); // Añade la clase 'hidden' para la transición CSS
                // Opcional: Eliminar el elemento del DOM después de la transición
                setTimeout(() => {
                    messageDiv.remove();
                }, 500); // Coincide con la duración de la transición CSS
            }
        }

        // Función para hacer que el mensaje se desvanezca automáticamente después de un tiempo
        document.addEventListener('DOMContentLoaded', function() {
            const messageDiv = document.getElementById('sessionMessage');
            if (messageDiv) {
                // Si el mensaje no es el mensaje informativo estático "Aquí puedes actualizar..."
                // y es un mensaje de éxito o error de la sesión
                if (messageDiv.classList.contains('success') || messageDiv.classList.contains('error')) {
                    setTimeout(() => {
                        closeMessage(); // Llama a la función de cierre automático
                    }, 5000); // El mensaje desaparecerá después de 5 segundos (5000 milisegundos)
                }
            }
        });
    </script>

</body>
</html>