<?php
session_start();
$usuario_logueado = isset($_SESSION['user']);
require_once 'config.php'; // Archivo de conexión a la BD

$busqueda_activa = false;
$termino_busqueda = '';
$resultados = [];
$mensaje = '';

// 1. Procesar la búsqueda
if (isset($_GET['q'])) {
    $termino_busqueda = trim($_GET['q']);
    $busqueda_activa = true;

    if (!empty($termino_busqueda)) {
        // Preparar el término de búsqueda para la consulta LIKE
        $param_busqueda = '%' . $termino_busqueda . '%';

        try {
            // Asumiendo una tabla 'productos' con campos 'nombre', 'descripcion' y 'pagina_enlace'
            $sql = "SELECT nombre, descripcion, pagina_enlace 
                    FROM productos 
                    WHERE nombre LIKE :term OR descripcion LIKE :term";
            
            $stmt = $pdo->prepare($sql);
            $stmt->bindParam(':term', $param_busqueda, PDO::PARAM_STR);
            $stmt->execute();
            
            $resultados = $stmt->fetchAll(PDO::FETCH_ASSOC);

            if (count($resultados) == 0) {
                $mensaje = "No se encontraron resultados para: **" . htmlspecialchars($termino_busqueda) . "**.";
            } else {
                $mensaje = "Se encontraron **" . count($resultados) . "** resultados para: **" . htmlspecialchars($termino_busqueda) . "**.";
            }

        } catch (PDOException $e) {
            error_log("Error de búsqueda en DB: " . $e->getMessage());
            $mensaje = "Ocurrió un error en la base de datos. Intente más tarde.";
            $resultados = [];
        }
    } else {
        $mensaje = "Por favor, ingrese un término de búsqueda.";
    }
}
?>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>IMPRESIONES "SEGURA" - Dashboard</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">">
    <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&family=Oswald:wght@500&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/dashboard.css">
</head>

<body>
    <!-- Botón flotante de WhatsApp -->
    <a href="https://wa.me/527223482704" class="btn-wsp" target="_blank">
        <img src="https://cdn-icons-png.flaticon.com/512/733/733585.png" alt="WhatsApp">
    </a>

    <!-- Cabecera principal -->
    <header class="header">
        <div class="cabecera">
            <img src="imagenes/logos/Impresiones Segura.png" alt="Logo de Imprenta">
        </div>
        <nav class="main-nav">
            <ul>
                <li><a href="dashboard.php">Inicio</a></li>
                <?php if($usuario_logueado): ?>
                    <li><a href="dashboard.php">Cerrar sesión</a></li>
                    <li><a href="perfil.php">Mi Perfil</a></li>
                <?php else: ?>
                    <li><a href="login.php">Iniciar sesión</a></li>
                    <li><a href="register.php">Registrarse</a></li>
                <?php endif; ?>
                <li><a href="busqueda.php">Búsqueda de productos</a></li>
            </ul>
        </nav>
    </header>

    <!-- Sidebar -->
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
        <section class="search-section">
            <h1>Búsqueda de Productos</h1>
            
            <form action="busqueda.php" method="GET" class="search-form">
                <input type="text" name="q" placeholder="Ej. Lonas, Tarjetas de presentación, Bordado..." 
                       value="<?php echo htmlspecialchars($termino_busqueda); ?>" required>
                <button type="submit">
                    <i class="fas fa-search"></i> Buscar
                </button>
            </form>

            <?php if ($busqueda_activa): ?>
                <div class="search-results-summary">
                    <p><?php echo $mensaje; ?></p>
                </div>

                <?php if (!empty($resultados)): ?>
                    <div class="results-grid">
                        <?php foreach ($resultados as $producto): ?>
                            <div class="result-card">
                                <h3><?php echo htmlspecialchars($producto['nombre']); ?></h3>
                                <p><?php echo htmlspecialchars(substr($producto['descripcion'], 0, 150)) . '...'; ?></p>
                                <a href="<?php echo htmlspecialchars($producto['pagina_enlace']); ?>" class="view-details-btn">Ver Detalles</a>
                            </div>
                        <?php endforeach; ?>
                    </div>
                <?php endif; ?>

            <?php else: ?>
                <p class="initial-message">Utiliza el cuadro de búsqueda para encontrar cualquier producto o servicio que ofrezcamos.</p>
            <?php endif; ?>
        </section>
    </main>

    <footer class="footer">
        <p>Carr. Fed. Toluca Ixtapan de la Sal Km.60 No. 14 San francisco.</p>
        <p>Villa Guerrero Edo. de México</p>
        <p>Tel. (01714) 146-30-28 Tel. cel 72 23 48 27 04 </p>
        <p>&copy; 2025 IMPRESIONES "SEGURA". Todos los derechos reservados.</p>
    </footer>

</body>
</html>