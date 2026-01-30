// modulos/comunes.js - Funciones comunes utilizadas por todos los módulos

// Variables globales comunes
let config = {};
let elementosComunes = {};

export default {
    // ===============================================
    // INICIALIZACIÓN
    // ===============================================
    
    inicializar(configuracion) {
        config = configuracion;
        elementosComunes = this.obtenerElementosComunes();
        this.inicializarVariablesGlobales();
        console.log('✅ Módulo común inicializado');
    },

    obtenerElementosComunes() {
        return {
            selectedDesignHidden: document.getElementById('modelo-seleccionado-hidden'),
            selectedColorHidden: document.getElementById('color-seleccionado-hidden'),
            dynamicOptionsContainer: document.getElementById('opciones-dinamicas'),
            dynamicOptionsContainerProductos: document.getElementById('opciones-dinamicas-productos'),
            dynamicOptionsContaineroffset: document.getElementById('opciones-dinamicas-offset'),
            dynamicOptionsContainerlaser: document.getElementById('opciones-dinamicas-laser'),
            dynamicOptionsContainerplotter: document.getElementById('opciones-dinamicas-plotter'),
            dynamicOptionsContainersello: document.getElementById('opciones-dinamicas-sellos'),
            formulario: document.getElementById('solicitudForm')
        };
    },

    inicializarVariablesGlobales() {
        // Asegurar que las variables globales existan
        if (!window.coloresSeleccionadosProductos) {
            window.coloresSeleccionadosProductos = {};
        }
        
        if (!window.coloresSeleccionados) {
            window.coloresSeleccionados = {};
        }

        if (!window.tallasSeleccionadas) {
            window.tallasSeleccionadas = [];
        }

        if (!window.modeloData) {
            window.modeloData = {};
        }
    },

    // ===============================================
    // FUNCIONES DE VALIDACIÓN
    // ===============================================

    validarFormulario() {
        console.log('🔍 Validando formulario común...');
        
        const modelo = elementosComunes.selectedDesignHidden?.value || '';
        const color = elementosComunes.selectedColorHidden?.value || '';
        
        let errores = [];

        // Validación básica de modelo
        if (!modelo) {
            errores.push('Debes seleccionar un modelo');
        }

        // Validación básica de color (para sistemas que usan color simple)
        if (!color && Object.keys(window.coloresSeleccionados).length === 0 && Object.keys(window.coloresSeleccionadosProductos).length === 0) {
            errores.push('Debes seleccionar al menos un color');
        }

        if (errores.length > 0) {
            this.mostrarErrores(errores);
            return false;
        }

        return true;
    },

    validarCheckboxesSerigrafia() {
        const configuraciones = [
            { check: 'frente', file: 'file-frente', desc: 'descripcion_frente', nombre: 'estampado frontal' },
            { check: 'espalda', file: 'file-espalda', desc: 'descripcion_espalda', nombre: 'estampado trasero' },
            { check: 'visera', file: 'file-visera', desc: 'descripcion_visera', nombre: 'estampado en visera' },
            { check: 'personalizado', file: 'file-personalizado', desc: 'descripcion_personalizado', nombre: 'personalización' }
        ];

        let todosValidos = true;
        let algunCheckboxMarcado = false;

        // Verificar si al menos un checkbox está marcado
        configuraciones.forEach(cfg => {
            const checkbox = document.getElementById(cfg.check);
            if (checkbox && checkbox.checked) {
                algunCheckboxMarcado = true;
                
                // Validar archivo
                const fileInput = document.getElementById(cfg.file);
                if (!fileInput.files || fileInput.files.length === 0) {
                    this.mostrarErrorCampo(fileInput, `Debes subir una imagen para el ${cfg.nombre}`);
                    todosValidos = false;
                }

                // Validar descripción
                const descInput = document.getElementById(cfg.desc);
                if (!descInput.value.trim()) {
                    this.mostrarErrorCampo(descInput, `Debes agregar una descripción para el ${cfg.nombre}`);
                    todosValidos = false;
                }
            }
        });

        if (!algunCheckboxMarcado) {
            const checkboxGroup = document.querySelector('.checkbox-group');
            if (checkboxGroup) {
                this.mostrarErrorCampo(checkboxGroup, 'Por favor, selecciona al menos una opción de serigrafía');
            }
            todosValidos = false;
        }

        return todosValidos;
    },

    // ===============================================
    // FUNCIONES DE MANEJO DE ERRORES
    // ===============================================

    mostrarError(mensaje, elemento = null) {
        console.error('❌ Error:', mensaje);
        
        if (elemento) {
            this.mostrarErrorEnElemento(elemento, mensaje);
        } else {
            this.mostrarErrorGlobal(mensaje);
        }
    },

    mostrarErrorEnElemento(elemento, mensaje) {
        // Limpiar errores anteriores
        this.limpiarErroresElemento(elemento);
        
        // Agregar clase de error
        elemento.classList.add('campo-error');
        
        // Crear elemento de mensaje
        const errorElement = document.createElement('div');
        errorElement.className = 'mensaje-error-campo';
        errorElement.textContent = mensaje;
        errorElement.style.cssText = `
            color: #dc3545;
            font-size: 14px;
            margin-top: 5px;
            padding: 5px;
            background: #f8d7da;
            border: 1px solid #f5c6cb;
            border-radius: 4px;
        `;
        
        // Insertar después del elemento
        elemento.parentNode.insertBefore(errorElement, elemento.nextSibling);
        
        // Efecto visual
        this.aplicarEfectoError(elemento);
    },

    mostrarErrorGlobal(mensaje) {
        // Crear alerta global
        const alerta = document.createElement('div');
        alerta.className = 'alerta-error-global';
        alerta.innerHTML = `
            <div style="
                background: #f8d7da;
                border: 1px solid #f5c6cb;
                border-radius: 8px;
                padding: 16px;
                margin-bottom: 20px;
                color: #721c24;
            ">
                <strong>❌ Error:</strong> ${mensaje}
            </div>
        `;
        
        // Insertar al inicio del formulario
        const formulario = elementosComunes.formulario;
        if (formulario) {
            formulario.insertBefore(alerta, formulario.firstChild);
            
            // Auto-eliminar después de 5 segundos
            setTimeout(() => {
                if (alerta.parentNode) {
                    alerta.remove();
                }
            }, 5000);
        }
    },

    mostrarErrores(errores) {
        if (!errores || errores.length === 0) return;
        
        const alertaContainer = document.createElement('div');
        alertaContainer.id = 'alerta-errores';
        alertaContainer.style.cssText = `
            background: #f8d7da;
            border: 1px solid #f5c6cb;
            border-radius: 8px;
            padding: 16px;
            margin-bottom: 20px;
            color: #721c24;
        `;
        
        const titulo = document.createElement('h4');
        titulo.textContent = '✗ Errores en el formulario:';
        titulo.style.cssText = `
            margin: 0 0 12px 0;
            font-size: 1.1rem;
            font-weight: bold;
        `;
        alertaContainer.appendChild(titulo);
        
        const listaErrores = document.createElement('ul');
        listaErrores.style.cssText = `
            margin: 0;
            padding-left: 20px;
        `;
        
        errores.forEach(error => {
            const item = document.createElement('li');
            item.textContent = error;
            item.style.marginBottom = '4px';
            listaErrores.appendChild(item);
        });
        
        alertaContainer.appendChild(listaErrores);
        
        // Botón de aceptar
        const botonAceptar = document.createElement('button');
        botonAceptar.textContent = 'Aceptar';
        botonAceptar.type = 'button';
        botonAceptar.style.cssText = `
            background: #dc3545;
            color: white;
            border: none;
            padding: 8px 16px;
            border-radius: 4px;
            cursor: pointer;
            margin-top: 12px;
            font-weight: bold;
        `;
        botonAceptar.addEventListener('click', function() {
            alertaContainer.remove();
        });
        
        alertaContainer.appendChild(botonAceptar);
        
        // Insertar al inicio del formulario
        const formulario = elementosComunes.formulario;
        if (formulario) {
            formulario.insertBefore(alertaContainer, formulario.firstChild);
            alertaContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    },

    mostrarErrorCampo(selector, mensaje) {
        const elemento = typeof selector === 'string' ? document.querySelector(selector) : selector;
        if (elemento) {
            this.mostrarErrorEnElemento(elemento, mensaje);
        }
    },

    // ===============================================
    // FUNCIONES DE LIMPIEZA
    // ===============================================

    limpiarErrores() {
        // Remover estilos de error
        document.querySelectorAll('.campo-error').forEach(el => {
            el.classList.remove('campo-error');
        });
        
        // Remover mensajes de error
        document.querySelectorAll('.mensaje-error-campo').forEach(el => {
            el.remove();
        });
        
        // Remover alertas globales
        document.querySelectorAll('.alerta-error-global').forEach(el => {
            el.remove();
        });
        
        document.querySelectorAll('#alerta-errores').forEach(el => {
            el.remove();
        });
    },

    limpiarErroresElemento(elemento) {
        elemento.classList.remove('campo-error');
        
        const mensajeError = elemento.nextElementSibling;
        if (mensajeError && mensajeError.classList.contains('mensaje-error-campo')) {
            mensajeError.remove();
        }
    },

    limpiarContenedor(contenedor) {
        if (contenedor && contenedor.innerHTML) {
            contenedor.innerHTML = '';
        }
    },

    limpiarTodosLosContenedores() {
        const contenedores = [
            elementosComunes.dynamicOptionsContainer,
            elementosComunes.dynamicOptionsContainerProductos,
            elementosComunes.dynamicOptionsContaineroffset,
            elementosComunes.dynamicOptionsContainerlaser,
            elementosComunes.dynamicOptionsContainerplotter,
            elementosComunes.dynamicOptionsContainersello
        ];
        
        contenedores.forEach(contenedor => {
            this.limpiarContenedor(contenedor);
        });
    },

    // ===============================================
    // FUNCIONES DE UTILIDAD
    // ===============================================

    obtenerDatosModelo(codigo) {
        return window.modeloData ? window.modeloData[codigo] : null;
    },

    formatearNumero(numero) {
        return new Intl.NumberFormat('es-MX').format(numero);
    },

    formatearPrecio(precio) {
        return new Intl.NumberFormat('es-MX', {
            style: 'currency',
            currency: 'MXN'
        }).format(precio);
    },

    generarIdUnico(prefijo = '') {
        return `${prefijo}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    },

    obtenerCodigoColor(nombreColor) {
        const coloresMap = {
            'Negro': { background: '#000000', border: '#333333' },
            'Rojo': { background: '#dc3545', border: '#c82333' },
            'Azul': { background: '#007bff', border: '#0056b3' },
            'Verde': { background: '#28a745', border: '#1e7e34' },
            'Amarillo': { background: '#ffc107', border: '#e0a800' },
            'Blanco': { background: '#ffffff', border: '#000000' },
            'Gris': { background: '#6c757d', border: '#545b62' },
            'Rosa': { background: '#e83e8c', border: '#d91a72' },
            'Morado': { background: '#6f42c1', border: '#59359a' },
            'Naranja': { background: '#fd7e14', border: '#e5670c' }
        };
        
        return coloresMap[nombreColor] || { background: '#6c757d', border: '#495057' };
    },

    // ===============================================
    // FUNCIONES DE MANEJO DEL DOM
    // ===============================================

    crearElemento(tag, atributos = {}, estilos = {}, contenido = '') {
        const elemento = document.createElement(tag);
        
        // Atributos
        Object.keys(atributos).forEach(key => {
            elemento.setAttribute(key, atributos[key]);
        });
        
        // Estilos
        Object.keys(estilos).forEach(key => {
            elemento.style[key] = estilos[key];
        });
        
        // Contenido
        if (typeof contenido === 'string') {
            elemento.innerHTML = contenido;
        } else {
            elemento.appendChild(contenido);
        }
        
        return elemento;
    },

    inyectarHTML(contenedor, html) {
        if (contenedor) {
            contenedor.innerHTML = html;
            return true;
        }
        return false;
    },

    mostrarElemento(selector, mostrar = true) {
        const elemento = typeof selector === 'string' ? document.querySelector(selector) : selector;
        if (elemento) {
            elemento.style.display = mostrar ? 'block' : 'none';
        }
    },

    ocultarElemento(selector) {
        this.mostrarElemento(selector, false);
    },

    // ===============================================
    // FUNCIONES DE EVENTOS
    // ===============================================

    agregarEventListener(elemento, evento, callback) {
        if (elemento) {
            elemento.addEventListener(evento, callback);
        }
    },

    removerEventListener(elemento, evento, callback) {
        if (elemento) {
            elemento.removeEventListener(evento, callback);
        }
    },

    delegarEventos(contenedor, selector, evento, callback) {
        if (contenedor) {
            contenedor.addEventListener(evento, function(e) {
                if (e.target.matches(selector)) {
                    callback(e);
                }
            });
        }
    },

    // ===============================================
    // FUNCIONES DE EFECTOS VISUALES
    // ===============================================

    aplicarEfectoError(elemento) {
        if (!elemento) return;
        
        // Efecto de pulso en rojo
        elemento.style.transition = 'all 0.3s ease';
        elemento.style.boxShadow = '0 0 0 3px rgba(220, 53, 69, 0.8)';
        
        setTimeout(() => {
            elemento.style.boxShadow = '0 0 0 3px rgba(220, 53, 69, 0.3)';
        }, 1000);
        
        setTimeout(() => {
            elemento.style.boxShadow = '';
        }, 2000);
    },

    aplicarEfectoExito(elemento) {
        if (!elemento) return;
        
        // Efecto de pulso en verde
        elemento.style.transition = 'all 0.3s ease';
        elemento.style.boxShadow = '0 0 0 3px rgba(40, 167, 69, 0.8)';
        
        setTimeout(() => {
            elemento.style.boxShadow = '0 0 0 3px rgba(40, 167, 69, 0.3)';
        }, 1000);
        
        setTimeout(() => {
            elemento.style.boxShadow = '';
        }, 2000);
    },

    scrollAElemento(elemento, comportamiento = 'smooth') {
        if (elemento) {
            elemento.scrollIntoView({ 
                behavior: comportamiento, 
                block: 'center',
                inline: 'nearest'
            });
        }
    },

    // ===============================================
    // FUNCIONES DE FORMATEO DE TEXTO
    // ===============================================

    capitalizarTexto(texto) {
        if (!texto) return '';
        return texto.charAt(0).toUpperCase() + texto.slice(1).toLowerCase();
    },

    formatearTextoProducto(texto) {
        if (!texto) return '';
        return texto.split('_')
            .map(palabra => this.capitalizarTexto(palabra))
            .join(' ');
    },

    truncarTexto(texto, longitud = 50) {
        if (!texto) return '';
        if (texto.length <= longitud) return texto;
        return texto.substring(0, longitud) + '...';
    },

    // ===============================================
    // FUNCIONES DE VALIDACIÓN DE DATOS
    // ===============================================

    esNumeroValido(valor) {
        const num = parseFloat(valor);
        return !isNaN(num) && isFinite(num) && num >= 0;
    },

    esEmailValido(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    },

    esTelefonoValido(telefono) {
        const regex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
        return regex.test(telefono);
    },

    // ===============================================
    // FUNCIONES DE ALMACENAMIENTO TEMPORAL
    // ===============================================

    guardarEnStorage(clave, datos) {
        try {
            localStorage.setItem(clave, JSON.stringify(datos));
            return true;
        } catch (error) {
            console.error('Error guardando en localStorage:', error);
            return false;
        }
    },

    obtenerDeStorage(clave) {
        try {
            const datos = localStorage.getItem(clave);
            return datos ? JSON.parse(datos) : null;
        } catch (error) {
            console.error('Error obteniendo de localStorage:', error);
            return null;
        }
    },

    eliminarDeStorage(clave) {
        try {
            localStorage.removeItem(clave);
            return true;
        } catch (error) {
            console.error('Error eliminando de localStorage:', error);
            return false;
        }
    },

    // ===============================================
    // FUNCIONES DE DEBUG Y LOGGING
    // ===============================================

    debug(mensaje, datos = null) {
        if (console && console.debug) {
            console.debug(`🔧 ${mensaje}`, datos || '');
        }
    },

    log(mensaje, datos = null) {
        if (console && console.log) {
            console.log(`📝 ${mensaje}`, datos || '');
        }
    },

    error(mensaje, datos = null) {
        if (console && console.error) {
            console.error(`❌ ${mensaje}`, datos || '');
        }
    },

    warn(mensaje, datos = null) {
        if (console && console.warn) {
            console.warn(`⚠️ ${mensaje}`, datos || '');
        }
    },

    // ===============================================
    // FUNCIONES DE CONFIGURACIÓN
    // ===============================================

    obtenerConfiguracion() {
        return config;
    },

    actualizarConfiguracion(nuevaConfig) {
        config = { ...config, ...nuevaConfig };
    },

    obtenerElementos() {
        return elementosComunes;
    },

    // ===============================================
    // FUNCIONES DE DETECCIÓN DE NAVEGADOR
    // ===============================================

    esMovil() {
        return window.innerWidth <= 768;
    },

    esTablet() {
        return window.innerWidth > 768 && window.innerWidth <= 1024;
    },

    esEscritorio() {
        return window.innerWidth > 1024;
    },

    // ===============================================
    // FUNCIONES DE FECHA Y HORA
    // ===============================================

    obtenerFechaActual() {
        return new Date().toISOString().split('T')[0];
    },

    obtenerHoraActual() {
        return new Date().toLocaleTimeString('es-MX');
    },

    formatearFecha(fecha) {
        return new Date(fecha).toLocaleDateString('es-MX', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    },

    // ===============================================
    // DESTRUCTURACIÓN (Cleanup)
    // ===============================================

    destruir() {
        // Limpiar event listeners si es necesario
        this.limpiarErrores();
        console.log('🧹 Módulo común limpiado');
    }
};