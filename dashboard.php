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
    <title>Inicio - IMPRESIONES "SEGURA"</title>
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
        <!-- Sección de bienvenida -->
        <section class="welcome-section">
            <h1>Bienvenido a <span>IMPRESIONES "SEGURA"</span></h1>  
            <div class="welcome-container">
                <img src="imagenes/logos/imprenta.jpg" alt="Imagen de la imprenta"> 
                <div class="welcome-text">  
                    <p>
                        Tu socio confiable en servicios de impresión de alta calidad. 
                        Ofrecemos soluciones innovadoras para todas tus necesidades de impresión.
                    </p>
                </div>
            </div>
        </section>


        <!-- Estadísticas rápidas -->
        <div class="stats-container">
            <div class="stat-card">
                <div class="stat-number">15+</div>
                <div class="stat-label">Años de experiencia</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">1000+</div>
                <div class="stat-label">Clientes satisfechos</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">50+</div>
                <div class="stat-label">Productos diferentes</div>
            </div>
        </div>

        <!-- Grid de servicios principales -->
        <h2>Nuestros Servicios Principales</h2>
        <div class="grid-container" >
    
    <div class="card" onclick="window.location.href='imp_digital.php'" data-category="imp_digital">
        <div class="card-icon">🖨️</div>
        <h3>Impresión Digital</h3>
        <p>Alta calidad y rapidez para tirajes cortos y medianos.</p>
    </div>
    <div class="card" onclick="window.location.href='imp_offset.php'" data-category="offset">
        <div class="card-icon">⚙️</div>
        <h3>Impresión OFFSET</h3>
        <p>Solución económica para grandes tirajes de impresión.</p>
    </div>
    <div class="card" onclick="window.location.href='serigrafia.php'" data-category="serigrafia">
        <div class="card-icon">👕</div>
        <h3>Serigrafía</h3>
        <p>Estampado profesional de playeras, textiles y más.</p>
    </div>
    <div class="card" onclick="window.location.href='sublimacion.php'" data-category="sublimacion">
        <div class="card-icon">🌈</div>
        <h3>Sublimación</h3>
        <p>Personalización de textiles y objetos con colores vibrantes.</p>
    </div>
    <div class="card" onclick="window.location.href='imp_dtf.php'" data-category="dtf">
        <div class="card-icon">🎨</div>
        <h3>Impresión DTF</h3>
        <p>Impresión de alta durabilidad para superficies rígidas y flexibles.</p>
    </div>
    <div class="card" onclick="window.location.href='imp_dtf_uv.php'" data-category="dtf">
        <div class="card-icon">🎨</div>
        <h3>Impresión DTF UV</h3>
        <p>Impresión de alta durabilidad para superficies rígidas y flexibles.</p>
    </div>
    <div class="card" onclick="window.location.href='plotter.php'" data-category="plotter">
        <div class="card-icon">📏</div>
        <h3>PLOTTER</h3>
        <p>Impresión de gran formato para lonas, vinilos y planos.</p>
    </div>
    <div class="card" onclick="window.location.href='bordado.php'" data-category="bordado">
        <div class="card-icon">🧵</div>
        <h3>Bordado</h3>
        <p>Creación de diseños en textiles con hilos de alta calidad.</p>
    </div>
    <div class="card" onclick="window.location.href='sellos.php'" data-category="sellos">
        <div class="card-icon">✍️</div>
        <h3>Sellos</h3>
        <p>Elaboración de sellos personalizados para empresas y personas.</p>
    </div>
    <div class="card" onclick="window.location.href='corte_vinil.php'" data-category="vinil">
        <div class="card-icon">🔪</div>
        <h3>Corte de Vinil</h3>
        <p>Diseños y rótulos de vinil para ventanas, vehículos y más.</p>
    </div>
    <div class="card" onclick="window.location.href='Volantes_Tripticos_Tarjetas.php'" data-category="papeleria">
        <div class="card-icon">💌</div>
        <h3>Volantes, Trípticos y Tarjetas</h3>
        <p>Impresión de volantes, trípticos, tarjetas y boletos.</p>
    </div>
    <div class="card" onclick="window.location.href='llaveros.php'" data-category="llaveros">
        <div class="card-icon">🔑</div>
        <h3>Llaveros</h3>
        <p>Creación de llaveros personalizados y promocionales.</p>
    </div>
</div>

<!-- Carrusel de productos -->
        <section class="productos">
            <h2>Productos Destacados</h2>
            <div class="carrusel">
                <button class="prev">&lt;</button>
                <div class="items">
                    <div class="item">
                        <div class="card-icon">👕</div>
                        <h3>Lonas</h3>
                        <p>Lonas de alta calidad diferentes tamaños</p>
                    </div>
                    <div class="item">
                        <div class="card-icon">📇</div>
                        <h3>Tarjetas de Presentación</h3>
                        <p>Diseños profesionales</p>
                    </div>
                    <div class="item">
                        <div class="card-icon">🏷️</div>
                        <h3>Etiquetas Adhesivas</h3>
                        <p>Para tus productos</p>
                    </div>
                    <div class="item">
                        <div class="card-icon">📋</div>
                        <h3>Bordado</h3>
                        <p>Bordado de alta calidad en diferentes productos</p>
                    </div>
                    <div class="item">
                        <div class="card-icon">🎫</div>
                        <h3>Boletos para Eventos</h3>
                        <p>Numerados y personalizados</p>
                    </div>
                    <div class="item">
                        <div class="card-icon">🖼️</div>
                        <h3>Corte de vinil</h3>
                        <p>Alta definición</p>
                    </div>
                </div>
                <button class="next">&gt;</button>
            </div>
        </section>

        <!-- mapa -->
        <div class="map-section-container">
            <h1 class="section-title">Visítanos</h1>
            <div class="map-embed-placeholder">
                <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.863150637897!2d-99.6501401247761!3d18.947907082325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85cd96107885abf9%3A0xe2eb91de98b0aa33!2sIMPRESIONES%20SEGURA!5e0!3m2!1ses!2smx!4v1696099999999!5m2!1ses!2smx" 
                    width="100%" 
                    height="400" 
                    style="border:0;" 
                    allowfullscreen="" 
                    loading="lazy" 
                    referrerpolicy="no-referrer-when-downgrade">
                </iframe>
            </div>
            <p class="address-footer">
             Carr. Fed. Toluca Ixtapan de la Sal Km.60 No. 14 San Francisco. Villa Guerrero, Edo. de México
            </p>
        </div>

        <!-- Información de contacto -->
        <section class="info-lugar">
            <div class="info-logo">
                <img src="imagenes/logos/logoimpresiones.png" alt="Logo de Impresiones Segura">
            </div>
    
            <div class="info-texto">
                <p>Somos una imprenta de San Francisco, 
                comprometida en satisfacer las necesidades de nuestros clientes, 
                con un equipo humano capaz y responsable que cuenta con toda la tecnología 
                para ofrecerte soluciones de impresión integrales con altos estándares 
                de calidad de manera eficiente y en el mejor tiempo. 
                Horario: Lunes a Viernes 9:00 AM - 6:00 PM, Sábados 9:00 AM - 3:00 PM</p>
            </div>

            <div class="about-us-container">
                <a href="https://www.facebook.com/share/1FUtyoDL8P/" target="_blank" class="social-icon facebook"><i class="fa-brands fa-facebook-f"></i></a>
                <a href="https://wa.me/527223482704" target="_blank" class="social-icon whatsapp"><i class="fa-brands fa-whatsapp"></i></a>
            </div>
        </section>
    </main>

    <!-- Footer -->
    <footer class="footer">
        <p>Carr. Fed. Toluca Ixtapan de la Sal Km.60 No. 14 San francisco.</p>
        <p>Villa Guerrero Edo. de México</p>
        <p>Tel. (01714) 146-30-28 Tel. cel 72 23 48 27 04 </p>
        <p>&copy; 2025 IMPRESIONES "SEGURA". Todos los derechos reservados.</p>
    </footer>

    <script src="javascript/dashboard.js"></script>

</body>
</html>