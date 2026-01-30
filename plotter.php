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
    <title>PLOTTER - IMPRESIONES "SEGURA"</title>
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

<main class="main-content">
    <div class="container py-5">
        
        <h1 class="section-title">PLOTTER</h1>
        <p class="section-description">
            Realizamos impresiones en gran formato con plotter de alta calidad, perfectas para publicidad, señalización y decoración. 
            Trabajamos con materiales duraderos como lonas, viniles adhesivos, microperforados, estireno y coroplast, adaptándonos a cada necesidad.
        </p>

        <div class="grid-container">

            <!-- Lonas -->
            <div class="grid-item">
                <div class="service-box">
                    <img class="img_clasificacion" src="imagenes/productos/lonas.png" alt="Lonas impresas">
                    <h3 class="service-title">Lonas</h3>
                    <p class="service-text">Resistentes y de gran visibilidad. Ideales para anuncios exteriores, promociones y publicidad de gran formato.</p>
                    <a href="solicitudes/plotter/solicitud_plotter_lonas.php" class="btn-service">Generar solicitud</a>
                </div>
            </div>

            <!-- Adhesivo -->
            <div class="grid-item">
                <div class="service-box">
                    <img class="img_clasificacion" src="imagenes/productos/adhesivo.png" alt="Vinil adhesivo">
                    <h3 class="service-title">Adhesivo</h3>
                    <p class="service-text">Vinil autoadherible para decorar vidrios, paredes, vehículos o cualquier superficie lisa. Versátil y personalizable.</p>
                    <a href="solicitudes/plotter/solicitud_plotter_adhesivo.php" class="btn-service">Generar solicitud</a>
                </div>
            </div>

            <!-- Microperforados -->
            <div class="grid-item">
                <div class="service-box">
                    <img class="img_clasificacion" src="imagenes/productos/microperforado.png" alt="Vinil microperforado">
                    <h3 class="service-title">Microperforados</h3>
                    <p class="service-text">Permite visibilidad desde el interior y exhibe publicidad en el exterior. Ideal para ventanas y cristales de vehículos.</p>
                    <a href="solicitudes/plotter/solicitud_plotter_microperforado.php" class="btn-service">Generar solicitud</a>
                </div>
            </div>

            <!-- Estireno -->
            <div class="grid-item">
                <div class="service-box">
                    <img class="img_clasificacion" src="imagenes/productos/estireno.png" alt="Estireno impreso">
                    <h3 class="service-title">Estireno</h3>
                    <p class="service-text">Material rígido y ligero, ideal para señalética, displays y anuncios interiores o exteriores de larga duración.</p>
                    <a href="solicitudes/plotter/solicitud_plotter_estireno.php" class="btn-service">Generar solicitud</a>
                </div>
            </div>

            <!-- Coroplast -->
            <div class="grid-item">
                <div class="service-box">
                    <img class="img_clasificacion" src="imagenes/productos/coroplast.png" alt="Coroplast impreso">
                    <h3 class="service-title">Coroplast</h3>
                    <p class="service-text">Plástico corrugado muy resistente y económico. Perfecto para anuncios provisionales, señalización y campañas publicitarias.</p>
                    <a href="solicitudes/plotter/solicitud_plotter_coroplast.php" class="btn-service">Generar solicitud</a>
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
