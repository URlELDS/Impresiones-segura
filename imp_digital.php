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
    <title>Impresión Laser Digital - IMPRESIONES "SEGURA"</title>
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
            <h1 class="section-title">Impresión Laser Digital</h1>
            <p class="section-description">Productos de papelería profesional y de alta calidad para tu negocio.</p>
            
            <div class="grid-container">
                <!-- Adhesivos -->
                <div class="grid-item">
                    <div class="service-box">
                        <img class="img_clasificacion" src="imagenes/laser/Papel Adhesivos.png" alt="Impresión en papel adhesivo tabloide">
                        <h3 class="service-title">Papel Adhesivos</h3>
                        <p class="service-text">Impresiones nítidas y resistentes en papel adhesivo tamaño tabloide, ideales para etiquetas o pegatinas.</p>
                        <a href="solicitudes/imp_laser/solicitud_dig_adhesivos.php" class="btn-service">Generar solicitud</a>
                    </div>
                </div>

                <!-- Papel Opalina -->
                <div class="grid-item">
                    <div class="service-box">
                        <img class="img_clasificacion" src="imagenes/laser/Papel Opalina.png" alt="Impresión en papel opalina">
                        <h3 class="service-title">Papel Opalina</h3>
                        <p class="service-text">Papel fino y elegante, perfecto para diplomas, invitaciones, tarjetas o documentos corporativos.</p>
                        <a href="solicitudes/imp_laser/solicitud_dig_opalina.php" class="btn-service">Generar solicitud</a>
                    </div>
                </div>

                <!-- Papel Couche -->
                <div class="grid-item">
                    <div class="service-box">
                        <img class="img_clasificacion" src="imagenes/laser/Papel Couche.png" alt="Impresión en papel couche">
                        <h3 class="service-title">Papel Couche</h3>
                        <p class="service-text">Impresión en papel couche brillante o mate, ideal para flyers, trípticos y catálogos de alta calidad.</p>
                        <a href="solicitudes/imp_laser/solicitud_dig_couche.php" class="btn-service">Generar solicitud</a>
                    </div>
                </div>
                
                <!-- Stickers -->
                <div class="grid-item">
                    <div class="service-box">
                        <img class="img_clasificacion" src="imagenes/laser/sticker.png" alt="Impresión de stickers adhesivos personalizados">
                        <h3 class="service-title">Stickers Adhesivos</h3>
                        <p class="service-text">Diseña y personaliza tus stickers en diferentes tamaños y acabados, perfectos para promoción o branding.</p>
                        <a href="solicitudes/imp_laser/solicitud_dig_stickers.php" class="btn-service">Generar solicitud</a>
                    </div>
                </div>

                <!-- Tarjetas -->
                <div class="grid-item">
                    <div class="service-box">
                        <img class="img_clasificacion" src="imagenes/laser/tarjetas.png" alt="Impresión de tarjetas personales">
                        <h3 class="service-title">Tarjetas Adhesivas</h3>
                        <p class="service-text">Tarjetas de presentación o adhesivas impresas con acabado profesional en papel grueso o brillante.</p>
                        <a href="solicitudes/imp_laser/solicitud_dig_tarjetas.php" class="btn-service">Generar solicitud</a>
                    </div>
                </div>

                <!-- Invitaciones -->
                <div class="grid-item">
                    <div class="service-box">
                        <img class="img_clasificacion" src="imagenes/laser/invitaciones.png" alt="Impresión de invitaciones personalizadas">
                        <h3 class="service-title">Invitaciones</h3>
                        <p class="service-text">Crea invitaciones elegantes para eventos sociales, bodas o cumpleaños con diseños exclusivos.</p>
                        <a href="solicitudes/imp_laser/solicitud_dig_invitaciones.php" class="btn-service">Generar solicitud</a>
                    </div>
                </div>
            </div>
        </div>
    </main>

    <!-- Footer -->
    <footer class="footer">
        <p>Carr. Fed. Toluca Ixtapan de la Sal Km.60 No. 14 San francisco.</p>
        <p>Villa Guerrero Edo. de México</p>
        <p>Tel. (01714) 146-30-28 Tel. cel 72 23 48 27 04 </p>
        <p>&copy; 2025 IMPRESIONES "SEGURA". Todos los derechos reservados.</p>
    </footer>

    <!-- Script para funcionalidades -->
    <script src="javascript/productos.js"></script>
</body>
</html>
