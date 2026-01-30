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
    <title>Sublimacion - IMPRESIONES "SEGURA"</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&family=Oswald:wght@500&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/productos.css"> 
</head>

<body class="bg-light">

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
                    <li><a href="registro.php">Registrarse</a></li>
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
            <li><a href="imp_digital.php">Impresión Digital</a></li>
            <li><a href="sublimacion.php" class="active">Sublimación</a></li>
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
            <!-- Encabezado de la sección -->
            <div class="section-header">
                <h1 class="section-title">Sublimación</h1>
                <p class="section-description">Impresión de alta calidad y durabilidad en una amplia variedad de productos. Colores vibrantes que perduran en el tiempo.</p>
            </div>
            
            <!-- Grid de productos -->
            <div class="grid-container">
                <!-- Playeras -->
                <div class="grid-item">
                    <div class="service-box">
                        <img class="img_clasificacion" src="imagenes/productos/palyeras.png" alt="Playeras personalizadas con sublimación">
                        <h3 class="service-title">Playeras</h3>
                        <p>Playeras 100% poliéster para mejores resultados</p>
                        <a href="solicitudes/sublimacion/solicitud_sub_playera.php" class="btn-service">Generar solicitud</a>
                    </div>
                </div>

                <!-- Gorras -->
                <div class="grid-item">
                    <div class="service-box">
                        <img class="img_clasificacion" src="imagenes/productos/gorras.png" alt="Gorras personalizadas con sublimación">
                        <h3 class="service-title">Gorras</h3>
                        <p>Gorras con panel frontal para sublimación</p>
                        <a href="solicitudes/sublimacion/solicitud_sub_gorra.php" class="btn-service">Generar solicitud</a>
                    </div>
                </div>

                <!-- Tazas -->
                <div class="grid-item">
                    <div class="service-box">
                        <img class="img_clasificacion" src="imagenes/productos/tazas.png" alt="Tazas personalizadas con sublimación">
                        <h3 class="service-title">Tazas</h3>
                        <p>Tazas cerámicas con recubrimiento para sublimación</p>
                        <a href="solicitudes/sublimacion/solicitud_sub_taza.php" class="btn-service">Generar solicitud</a>
                    </div>
                </div>

                <!-- Bolsas -->
                <div class="grid-item">
                    <div class="service-box">
                        <img class="img_clasificacion" src="imagenes/productos/bolsas.png" alt="Bolsas personalizadas con serigrafía">
                        <h3 class="service-title">Bolsas</h3>
                        <p class="service-text">Bolsas resistentes y prácticas personalizadas con serigrafía. Ideales para eventos, promociones o uso diario.</p>
                        <a href="solicitudes/sublimacion/solicitud_sub_bolsa.php" class="btn-service">Generar solicitud</a>
                    </div>
                </div>
            </div>

            <!-- Información técnica -->
            <div class="tech-info">
                <h3>¿Por qué elegir Sublimación?</h3>
                <div class="tech-features">
                    <div class="feature">
                        <span class="feature-icon">🎨</span>
                        <div>
                            <h4>Colores Vibrantes</h4>
                            <p>Impresión full color con alta fidelidad</p>
                        </div>
                    </div>
                    <div class="feature">
                        <span class="feature-icon">⏱️</span>
                        <div>
                            <h4>Durabilidad</h4>
                            <p>Resistente al lavado y al desgaste</p>
                        </div>
                    </div>
                    <div class="feature">
                        <span class="feature-icon">🔍</span>
                        <div>
                            <h4>Alta Definición</h4>
                            <p>Detalles nítidos y precisos</p>
                        </div>
                    </div>
                    <div class="feature">
                        <span class="feature-icon">💡</span>
                        <div>
                            <h4>Versatilidad</h4>
                            <p>Aplicable en múltiples materiales</p>
                        </div>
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
