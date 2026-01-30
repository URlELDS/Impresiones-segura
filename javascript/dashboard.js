// Funcionalidad del dashboard
document.addEventListener('DOMContentLoaded', function() {
    // Funcionalidad del carrusel
    const carrusel = document.querySelector('.carrusel');
    const items = document.querySelector('.items');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    
    if (carrusel && items && prevBtn && nextBtn) {
        const itemWidth = document.querySelector('.item').offsetWidth;
        let currentPosition = 0;
        const totalItems = document.querySelectorAll('.item').length;
        const visibleItems = Math.floor(carrusel.offsetWidth / itemWidth);
        
        // Función para mover el carrusel
        function moveCarrusel(direction) {
            const maxPosition = -(totalItems - visibleItems) * itemWidth;
            
            if (direction === 'next') {
                currentPosition = Math.max(currentPosition - itemWidth, maxPosition);
            } else {
                currentPosition = Math.min(currentPosition + itemWidth, 0);
            }
            
            items.style.transform = `translateX(${currentPosition}px)`;
        }
        
        // Event listeners para los botones
        prevBtn.addEventListener('click', () => moveCarrusel('prev'));
        nextBtn.addEventListener('click', () => moveCarrusel('next'));
        
        // Actualizar en redimensionamiento de ventana
        window.addEventListener('resize', function() {
            const newVisibleItems = Math.floor(carrusel.offsetWidth / itemWidth);
            if (newVisibleItems !== visibleItems) {
                currentPosition = 0;
                items.style.transform = `translateX(0)`;
            }
        });
    }

    // Efectos de hover para las tarjetas
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            if (category) {
                // Redirigir a la página de la categoría
                window.location.href = category + '.php';
            }
        });
    });

    // Navegación responsiva del sidebar
    function handleSidebarResponsive() {
        const sidebar = document.querySelector('.sidebar');
        const mainContent = document.querySelector('.main-content');
        
        if (window.innerWidth <= 576) {
            // En móviles, el sidebar se convierte en menú superior
            if (sidebar && mainContent) {
                sidebar.style.position = 'relative';
                sidebar.style.width = '100%';
                sidebar.style.height = 'auto';
                mainContent.style.marginLeft = '0';
            }
        } else {
            // En desktop, sidebar fijo a la izquierda
            if (sidebar && mainContent) {
                sidebar.style.position = 'fixed';
                sidebar.style.width = '240px';
                sidebar.style.height = 'calc(100% - 90px)';
                mainContent.style.marginLeft = '240px';
            }
        }
    }

    // Ejecutar al cargar y al redimensionar
    handleSidebarResponsive();
    window.addEventListener('resize', handleSidebarResponsive);

    // Efecto de scroll suave para enlaces internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Mostrar/ocultar sidebar en móviles
    const menuToggle = document.createElement('button');
    menuToggle.innerHTML = '☰';
    menuToggle.className = 'menu-toggle';
    menuToggle.style.cssText = `
        display: none;
        position: fixed;
        top: 15px;
        left: 15px;
        z-index: 1100;
        background: var(--dark-blue);
        color: white;
        border: none;
        padding: 10px;
        border-radius: 5px;
        font-size: 1.2rem;
    `;

    document.body.appendChild(menuToggle);

    function toggleMobileMenu() {
        const sidebar = document.querySelector('.sidebar');
        if (sidebar) {
            sidebar.classList.toggle('mobile-open');
        }
    }

    menuToggle.addEventListener('click', toggleMobileMenu);

    // Estilos para el menú móvil
    const style = document.createElement('style');
    style.textContent = `
        @media (max-width: 576px) {
            .menu-toggle {
                display: block !important;
            }
            .sidebar {
                display: none;
            }
            .sidebar.mobile-open {
                display: block;
            }
        }
    `;
    document.head.appendChild(style);

    // Cargar productos destacados dinámicamente (ejemplo)
    function cargarProductosDestacados() {
        // Aquí podrías hacer una llamada AJAX para cargar productos reales
        console.log('Cargando productos destacados...');
        // Ejemplo de implementación con datos estáticos
    }

    // Inicializar funciones
    cargarProductosDestacados();
});

// Funciones utilitarias
const DashboardUtils = {
    // Formatear precios
    formatPrice: (price) => {
        return new Intl.NumberFormat('es-MX', {
            style: 'currency',
            currency: 'MXN'
        }).format(price);
    },

    // Mostrar notificación
    showNotification: (message, type = 'info') => {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#17a2b8'};
            color: white;
            border-radius: 5px;
            z-index: 1200;
            animation: slideIn 0.3s ease;
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 3000);
    },

    // Validar formularios
    validateForm: (formData) => {
        const errors = [];
        // Implementar validaciones según los campos
        return errors;
    }
};

// Animaciones CSS adicionales
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .notification {
        animation: slideIn 0.3s ease;
    }
`;
document.head.appendChild(style);