<?php
session_start();
$usuario_logueado = isset($_SESSION['user']);
require_once 'config.php';
?>



<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sellos - IMPRESIONES "SEGURA"</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&family=Oswald:wght@500&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/productos.css"> 
</head>

<body class="bg-light">

    <!-- Botón flotante de WhatsApp -->
    <a href="https://wa.me/527223482704" class="btn-wsp" target="_blank" aria-label="Contactar por WhatsApp">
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
                    <li><a href="perfil.php">Mi Perfil</a></li>
                    <li><a href="logout.php">Cerrar sesión</a></li>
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

<!-- Contenido principal -->
   <main class="main-content">
    <div class="container py-5">
        <h1 class="section-title">Sellos</h1>
        <p class="section-description">Fabricamos sellos personalizados en distintos formatos y materiales, ideales para oficinas, escuelas y negocios.</p>

        <!-- Productos en grilla -->
        <div class="grid-container">

            <!-- Sello de madera -->
            <div class="grid-item">
                <div class="service-box">
                    <img class="img_clasificacion" src="imagenes/productos/sello_de_madera.png" alt="Sello de madera personalizado">
                    <h3 class="service-title">Sellos de madera</h3>
                    <p class="service-text">Sellos de madera elegantes y duraderos, ideales para oficina o uso personal. Personalízalos con tu logo, nombre o diseño único.</p>
                    <a href="solicitudes/sellos/solicitud_sel_madera.php" class="btn-service">Generar solicitud</a>
                </div>
            </div>

            <!-- Sello automático -->
            <div class="grid-item">
                <div class="service-box">
                    <img class="img_clasificacion" src="imagenes/productos/sello_automatico.png" alt="Sello automático personalizado">
                    <h3 class="service-title">Sellos automáticos</h3>
                    <p class="service-text">Sellos automáticos prácticos y resistentes, con impresión rápida y precisa. Perfectos para oficinas, negocios o documentación frecuente.</p>
                    <a href="solicitudes/sellos/solicitud_sel_automatico.php" class="btn-service">Generar solicitud</a>
                </div>
            </div>

            <!-- Tinta para sellos -->
            <div class="grid-item">
                <div class="service-box">
                    <img class="img_clasificacion" src="imagenes/productos/tinta.png" alt="Tinta para sellos">
                    <h3 class="service-title">Tinta para sellos</h3>
                    <p class="service-text">Tintas de alta calidad para sellos, disponibles en varios colores. Garantizan impresiones claras y duraderas en cualquier superficie.</p>
                    <a href="solicitudes/sellos/solicitud_sel_tinta.php" class="btn-service">Generar solicitud</a>
                </div>
            </div>

            <!-- Cojín -->
            <div class="grid-item">
                <div class="service-box">
                    <img class="img_clasificacion" src="imagenes/productos/cojin.png" alt="Cojín para sellos">
                    <h3 class="service-title">Cojín</h3>
                    <p class="service-text">Cojines para sellos, asegurando una tinta uniforme y duradera en cada uso. Disponibles para distintos tamaños y modelos.</p>
                    <a href="solicitudes/sellos/solicitud_sel_cojin.php" class="btn-service">Generar solicitud</a>
                </div>
            </div>

        </div>
    </div>
</main>
    <!-- footer  -->
    <footer class="footer">
        <p>Carr. Fed. Toluca Ixtapan de la Sal Km.60 No. 14 San francisco.</p>
        <p>Villa Guerrero Edo. de México</p>
        <p>Tel. (01714) 146-30-28 Tel. cel 72 23 48 27 04 </p>
        <p>&copy; 2025 IMPRESIONES "SEGURA". Todos los derechos reservados.</p>
    </footer>
</body>
</html>
