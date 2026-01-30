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
    <title>Impresión offset - IMPRESIONES "SEGURA"</title>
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
        <h1 class="section-title">Impresión Offset</h1>
        <p class="section-description">Productos de papelería profesional y de alta calidad para tu negocio.</p>
        
        <div class="grid-container">
            <div class="grid-item">
                <div class="service-box">
                    <img class="img_clasificacion" src="imagenes/productos/notas solo org.png" alt="Notas solo original impresas en offset">
                    <h3 class="service-title">Notas Solo Original</h3>
                    <p class="service-text">Notas de alta calidad para recibos o cotizaciones.</p>
                    <a href="solicitudes/imp_offset/solicitud_off_notas_original.php" class="btn-service">Generar solicitud</a>
                </div>
            </div>

            <div class="grid-item">
                <div class="service-box">
                    <img class="img_clasificacion" src="imagenes/productos/hoja manbretada.png" alt="Hojas membretadas impresas en offset">
                    <h3 class="service-title">Hojas Membretadas</h3>
                    <p class="service-text">Hojas con tu logo para documentos oficiales.</p>
                    <a href="solicitudes/imp_offset/solicitud_off_membretadas.php" class="btn-service">Generar solicitud</a>
                </div>
            </div>

            <div class="grid-item">
                <div class="service-box">
                    <img class="img_clasificacion" src="imagenes/productos/notas carta.png" alt="Notas autocopiantes tamaño carta">
                    <h3 class="service-title">Notas Papel Autocopiante tamaño carta</h3>
                    <p class="service-text">Notas sin papel carbón, ideales para recibos y pedidos.</p>
                    <a href="solicitudes/imp_offset/solicitud_off_notas_carta.php" class="btn-service">Generar solicitud</a>
                </div>
            </div>

            <div class="grid-item">
                <div class="service-box">
                    <img class="img_clasificacion" src="imagenes/productos/notas oficio.png" alt="Notas autocopiantes tamaño oficio">
                    <h3 class="service-title">Notas Papel Autocopiante tamaño oficio</h3>
                    <p class="service-text">Para documentos grandes, crean una copia al escribir.</p>
                    <a href="solicitudes/imp_offset/solicitud_off_notas_oficio.php" class="btn-service">Generar solicitud</a>
                </div>
            </div>

            <div class="grid-item">
                <div class="service-box">
                    <img class="img_clasificacion" src="imagenes/productos/notas tercio.png" alt="Notas autocopiantes tamaño 1/3 de carta">
                    <h3 class="service-title">Notas Papel Autocopiante 1/3 carta</h3>
                    <p class="service-text">Perfectas para recibos y tickets compactos.</p>
                    <a href="solicitudes/imp_offset/solicitud_off_notas_1-3.php" class="btn-service">Generar solicitud</a>
                </div>
            </div>
            
            <div class="grid-item">
                <div class="service-box">
                    <img class="img_clasificacion" src="imagenes/productos/notas octavo.png" alt="Notas autocopiantes tamaño 1/8 de carta">
                    <h3 class="service-title">Notas Papel Autocopiante 1/8 carta</h3>
                    <p class="service-text">Ideal para recibos pequeños o compactos.</p>
                    <a href="solicitudes/imp_offset/solicitud_off_notas_1-8.php" class="btn-service">Generar solicitud</a>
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
