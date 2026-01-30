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
    <title>Impresión DTF UV - IMPRESIONES "SEGURA"</title>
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
        <div class="product-page-container">
            <h1 class="section-title">Impresión DTF UV</h1>
            <p class="section-description">
                La solución de impresión más moderna para la personalización de objetos rígidos y superficies planas. 
                El transfer de DTF UV se adhiere a materiales como metal, vidrio, acrílico, madera y plásticos sin necesidad de calor.
            </p>

            <section class="dtf-info">  
                <h2>Caracteristicas DTF UV</h2>
                <div class="dtf-content-wrap">
                    <ul>
                        <li><strong>Calidad Fotográfica (1440 Dpi's)</strong></li>
                        <li><strong>Colores Vivos (CMYK + W + B).</strong></li>
                        <li><strong>Tinta Base UV.</strong></li>
                    </ul>
                    <div class="slideshow-container">
                        <div class="mySlides fade">
                            <img src="imagenes/productos/dtf uv1.jpg" alt="Muestras de stickers DTF UV con diseños de banderas y logos">
                        </div>
                        <div class="mySlides fade">
                            <img src="imagenes/productos/dtf uv2.jpg" alt="Detalle de logo DTF UV en relieve sobre un termo">
                        </div>
                        <div class="mySlides fade">
                            <img src="imagenes/productos/dtf uv3.jpg" alt="Variedad de diseños DTF UV listos para transferir">
                        </div>
                    </div> 
                </div>
            </section>
            
            <div class="grid-container">    
                <div class="grid-item">
                    <div class="service-box">
                        <img class="img_clasificacion_dtf" src="imagenes/productos/maquina dtf.png" alt="Transferencia DTF UV aplicada a un vaso o botella">
                        <h3 class="service-title">Transfer DTF UV</h3>
                        <p class="service-text">Impresión de etiquetas duraderas con acabado barnizado o de relieve. Perfecto para logos, marcas, y decoraciones con alta resistencia al agua y rayaduras.</p>
                        <a href="solicitudes/imp_dtf_uv/solicitud_dtf_uv.php" class="btn-service">Generar solicitud</a>
                    </div>
                </div>
            </div>

            <section class="dtf-info">
                <h2>Ventajas de la Impresión DTF UV</h2>
                <ul>
                    <li><strong>Adhesión Universal:</strong> Decora superficies no porosas como vidrio, metal, cerámica, acrílico y más.</li>
                    <li><strong>Alta Resistencia:</strong> El curado UV ofrece una durabilidad superior contra rayones, agua y disolventes.</li>
                    <li><strong>Acabado Premium:</strong> Permite acabados con barniz (gloss) y efectos de relieve para un tacto 3D.</li>
                    <li><strong>Aplicación Instantánea:</strong> El transfer se aplica en frío, sin necesidad de planchas de calor ni complejos procesos.</li>
                </ul>
            </section>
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


