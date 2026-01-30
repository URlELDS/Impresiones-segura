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
    <title>Impresión DTF textil - IMPRESIONES "SEGURA"</title>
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
            <h1 class="section-title">Impresión DTF Textil</h1>
            <p class="section-description">
                Soluciones de transferencia de alta calidad y durabilidad para textiles de cualquier color y composición. 
                Perfecto para algodón, poliéster, mezclas y más.
            </p>

            <section class="dtf-info">  
                <h2>Caracteristicas DTF Textil </h2>
                <div class="dtf-content-wrap">
                    <ul>
                    <li><strong>Calidad Fotográfica (1440 Dpi's)</strong></li>    
                    <li><strong>Colores Vivos (CMYK + W).</strong></li>
                    <li><strong>Tinta Base Agua.</strong></li>
                    <li><strong>Tacto Suave.</strong></li>
                    <li><strong>Alta Duración + de 50 Lavadas.</strong></li>
                </ul>
                <div class="slideshow-container">
                    <div class="mySlides fade">
                        <img src="imagenes/productos/dtf textil 1.png" alt="Muestras de stickers DTF UV con diseños de banderas y logos">
                    </div>
                    <div class="mySlides fade">
                        <img src="imagenes/productos/dtf textil 2.png" alt="Detalle de logo DTF UV en relieve sobre un termo">
                    </div>
                    <div class="mySlides fade">
                        <img src="imagenes/productos/dtf textil 3.png" alt="Variedad de diseños DTF UV listos para transferir">
                    </div>
                </div>
                </div>
            </section>
            
            
            <div class="grid-container">
                
                <div class="grid-item">
                    <div class="service-box">
                        <img class="img_clasificacion_dtf" src="imagenes/productos/maquina dtf textil.png" alt="Transferencia DTF en tela">
                        <h3 class="service-title">DTF Textil(58cm de ancho max.)</h3>
                        <p class="service-text">
                            Impresión de logos y diseños en film PET, listos para planchar. Ideal para tirajes cortos o altos detalles. 
                            Colores vibrantes y gran elasticidad.
                        </p>
                        <a href="solicitudes/imp_dtf/solicitud_dtf_textil.php" class="btn-service">Generar solicitud</a>
                    </div>
                </div>
            </div>

            <section class="dtf-info">
                <h2>Ventajas de la Impresión DTF</h2>
                <ul>
                    <li><strong>Versatilidad:</strong> Funciona en algodón, poliéster, mezclilla, nailon y mezclas.</li>
                    <li><strong>Colores Vivos:</strong> Ofrece colores brillantes y una excelente opacidad gracias a la base de tinta blanca.</li>
                    <li><strong>Durabilidad y Elasticidad:</strong> El estampado es suave al tacto, resistente a múltiples lavadas y muy elástico.</li>
                    <li><strong>Sin Limitación de Color:</strong> Imprime imágenes a todo color (CMYK + Blanco) sin necesidad de hacer pantallas.</li>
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


