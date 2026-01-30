// modulos/llaveros.js - Sistema de Llaveros Personalizados con Diseño Minimalista (SIN PRECIOS)

export default {
    // ===============================================
    // CONFIGURACIÓN Y CONSTANTES
    // ===============================================
    
    config: {
        minUnidades: 100,
        maxUnidades: 1000,
        colores: {
            seleccionado: '#3498db',
            error: '#dc3545',
            advertencia: '#ffc107',
            exito: '#2ecc71'
        }
    },

    // ===============================================
    // FUNCIÓN PRINCIPAL
    // ===============================================

    generarSelectoresLlaveros(codigo) {
        console.log('🔑 Generando selectores LLAVEROS para:', codigo);
        
        const data = window.modeloData?.[codigo];
        if (!data) {
            console.error('❌ Datos no encontrados para:', codigo);
            this.mostrarErrorLlaveros('⚠️ No se pudo cargar la configuración para este llavero.');
            return;
        }

        const tipoLlavero = this.detectarTipoLlavero(data, codigo);
        console.log('🎯 Tipo de llavero detectado:', tipoLlavero);

        const htmlContent = [
            this.generarHeaderMinimalista(data, codigo, tipoLlavero),
            this.generarSeccionCantidadesMinimalista(data.cantidades, tipoLlavero),
            this.generarResumenMinimalista(data, codigo, tipoLlavero),
            this.generarCamposOcultos(codigo, tipoLlavero)
        ].join('');

        const container = document.getElementById('opciones-dinamicas-llaveros');
        if (container) {
            container.innerHTML = htmlContent;
            this.inicializarListenersLlaverosMinimalista();
            console.log('✅ HTML llaveros inyectado correctamente');
        }
    },

    // ===============================================
    // GENERACIÓN DE HTML - DISEÑO MINIMALISTA
    // ===============================================

    generarHeaderMinimalista(data, codigo, tipoLlavero) {
        const nombre = data.diseno_nombre || `Llavero ${codigo}`;
        const icono = this.obtenerIconoLlavero(tipoLlavero);
        
        return `
            <div class="header-minimalista">
                <div class="badge-llaveros">${icono} Llaveros Personalizados</div>
                <h1>${nombre}</h1>
                <p class="subtitulo-minimalista">Selecciona la cantidad de tu pedido</p>
            </div>
        `;
    },

    generarSeccionCantidadesMinimalista(cantidades, tipoLlavero) {
        if (!Array.isArray(cantidades) || cantidades.length === 0) {
            return '<div class="error-message">❌ No hay cantidades disponibles para este llavero</div>';
        }
        
        const cantidadesOrdenadas = [...cantidades].sort((a, b) => a - b);
        
        const opciones = cantidadesOrdenadas.map(cantidad => {
            const cantidadNum = parseInt(cantidad);
            if (isNaN(cantidadNum)) return '';
            
            const cantidadId = `cantidad_llaveros_${cantidadNum}`;
            
            return `
                <div class="cantidad-linea-minimalista">
                    <div class="cantidad-info">
                        <div class="cantidad-numero-minimalista">${this.formatearNumero(cantidadNum)}</div>
                        <div class="cantidad-texto-minimalista">unidades</div>
                    </div>
                    <input type="radio" 
                        name="cantidad_llaveros" 
                        id="${cantidadId}"
                        value="${cantidadNum}"
                        class="cantidad-radio-minimalista">
                    <label for="${cantidadId}" class="radio-label-minimalista">
                        <div class="radio-circulo"></div>
                    </label>
                </div>
            `;
        }).join('');

        return `
            <div class="cantidades-section-minimalista">
                <h3 class="titulo-cantidades-minimalista">Cantidades disponibles</h3>
                <div class="cantidades-lista-minimalista">
                    ${opciones}
                </div>
            </div>
        `;
    },

    generarResumenMinimalista(data, codigo, tipoLlavero) {
        const nombreProducto = data.diseno_nombre || codigo;
        const tipoFormateado = this.formatearTipoLlavero(tipoLlavero);
        
        return `
            <div class="resumen-section-minimalista">
                <div class="resumen-card-minimalista">
                    <h2>📋 Resumen del Pedido</h2>
                    <div class="resumen-contenido-minimalista">
                        <div class="resumen-linea-minimalista">
                            <span class="resumen-label">Producto</span>
                            <span class="resumen-valor" id="resumen-producto-minimalista">${nombreProducto}</span>
                        </div>
                        <div class="resumen-linea-minimalista">
                            <span class="resumen-label">Tipo de llavero</span>
                            <span class="resumen-valor" id="resumen-tipo-minimalista">${tipoFormateado}</span>
                        </div>
                        <div class="resumen-linea-minimalista">
                            <span class="resumen-label">Cantidad seleccionada</span>
                            <span class="resumen-valor" id="resumen-cantidad-minimalista">-</span>
                        </div>
                        <div class="resumen-linea-minimalista total">
                            <span class="resumen-label">Total de piezas</span>
                            <span class="resumen-valor" id="resumen-total-minimalista">0</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    generarCamposOcultos(codigo, tipoLlavero) {
        return `
            <input type="hidden" id="modelo-llaveros-hidden" name="modelo_llaveros" value="${codigo}">
            <input type="hidden" id="tipo-llaveros-hidden" name="tipo_llaveros" value="${tipoLlavero}">
            <input type="hidden" id="cantidad-seleccionada-llaveros-hidden" name="cantidad_seleccionada_llaveros">
        `;
    },

    // ===============================================
    // DETECCIÓN DE TIPO DE LLAVERO
    // ===============================================

    detectarTipoLlavero(data, codigo) {
        const nombre = (data.diseno_nombre || '').toLowerCase();
        const codigoLower = codigo.toLowerCase();
        const tipoData = (data.tipo || '').toLowerCase();
        
        console.log('🔍 Detectando tipo de llavero:', { nombre, codigoLower, tipoData });
        
        // Detección por código
        if (codigoLower.includes('bot') || codigo.includes('BOT')) {
            return 'botella';
        }
        
        if (codigoLower.includes('cam') || codigo.includes('CAM')) {
            return 'campana';
        }
        
        if (codigoLower.includes('per') || codigo.includes('PER') || 
            codigo.includes('cua') || codigo.includes('cir') || 
            codigo.includes('cor') || codigo.includes('cas')) {
            return 'personalizado';
        }
        
        // Detección por nombre
        if (nombre.includes('botella')) {
            return 'botella';
        }
        
        if (nombre.includes('campana')) {
            return 'campana';
        }
        
        if (nombre.includes('personalizado') || 
            nombre.includes('cuadro') || 
            nombre.includes('circular') || 
            nombre.includes('corazón') || 
            nombre.includes('casa')) {
            return 'personalizado';
        }
        
        // Detección por tipo en datos
        if (tipoData.includes('personalizado')) {
            return 'personalizado';
        }
        
        // Por defecto, considerar personalizado
        console.log('⚠️ Tipo no específico detectado, usando "personalizado" por defecto');
        return 'personalizado';
    },

    // ===============================================
    // INICIALIZACIÓN DE EVENT LISTENERS - MINIMALISTA
    // ===============================================

    inicializarListenersLlaverosMinimalista() {
        try {
            this.inicializarListenersCantidadesLlaveros();
            this.actualizarResumenLlaveros();
            console.log('✅ Listeners llaveros minimalistas inicializados');
        } catch (error) {
            console.error('❌ Error al inicializar listeners llaveros:', error);
        }
    },

    inicializarListenersCantidadesLlaveros() {
        const radiosCantidad = document.querySelectorAll('.cantidad-radio-minimalista');
        
        radiosCantidad.forEach((radio, index) => {
            radio.addEventListener('change', () => {
                this.procesarCambioCantidadLlaveros(radio);
            });
            
            // Seleccionar primera opción por defecto
            if (index === 0 && !document.querySelector('.cantidad-radio-minimalista:checked')) {
                radio.checked = true;
                this.procesarCambioCantidadLlaveros(radio);
            }
        });
    },

    // ===============================================
    // MANEJO DE EVENTOS - MINIMALISTA
    // ===============================================

    procesarCambioCantidadLlaveros(radio) {
        // Actualizar UI
        document.querySelectorAll('.radio-label-minimalista').forEach(label => {
            label.classList.remove('seleccionada');
        });
        
        if (radio.checked) {
            radio.nextElementSibling.classList.add('seleccionada');
            document.getElementById('cantidad-seleccionada-llaveros-hidden').value = radio.value;
        }
        
        // Actualizar resumen
        this.actualizarResumenLlaveros();
    },

    // ===============================================
    // ACTUALIZACIÓN DE RESUMEN - MINIMALISTA
    // ===============================================

    actualizarResumenLlaveros() {
        // Actualizar cantidad
        const cantidadSeleccionada = document.querySelector('.cantidad-radio-minimalista:checked');
        const resumenCantidad = document.getElementById('resumen-cantidad-minimalista');
        
        if (cantidadSeleccionada && resumenCantidad) {
            const cantidad = parseInt(cantidadSeleccionada.value);
            resumenCantidad.textContent = `${this.formatearNumero(cantidad)} unidades`;
        }
        
        // Actualizar total
        const resumenTotal = document.getElementById('resumen-total-minimalista');
        if (cantidadSeleccionada && resumenTotal) {
            const cantidad = parseInt(cantidadSeleccionada.value);
            resumenTotal.textContent = this.formatearNumero(cantidad);
        } else if (resumenTotal) {
            resumenTotal.textContent = '0';
        }
    },

    // ===============================================
    // FUNCIONES DE VALIDACIÓN
    // ===============================================

    validarFormularioLlaveros() {
        console.log('🔍 Validando formulario llaveros...');
        
        // Validar que hay una cantidad seleccionada
        const cantidadSeleccionada = document.querySelector('.cantidad-radio-minimalista:checked');
        if (!cantidadSeleccionada) {
            this.mostrarErrorLlaveros('Selecciona una cantidad para continuar', document.querySelector('.cantidades-section-minimalista'));
            return false;
        }

        const cantidad = parseInt(cantidadSeleccionada.value);
        if (isNaN(cantidad) || cantidad < 1) {
            this.mostrarErrorLlaveros('La cantidad seleccionada no es válida', document.querySelector('.cantidades-section-minimalista'));
            return false;
        }

        // Validar checkboxes de personalización
        const checkboxPersonalizado = document.getElementById('personalizado');
        if (checkboxPersonalizado && checkboxPersonalizado.checked) {
            const fileInput = document.getElementById('file_personalizado');
            const descInput = document.getElementById('descripcion_personalizado');
            
            if (!fileInput.files[0]) {
                this.mostrarErrorLlaveros('Debes subir el archivo para la personalización', checkboxPersonalizado.parentElement);
                return false;
            }
            
            if (!descInput.value.trim()) {
                this.mostrarErrorLlaveros('Agrega una descripción para la personalización', descInput);
                return false;
            }
        }

        console.log('✅ Validación llaveros exitosa');
        return true;
    },

    validarCantidad(cantidad) {
        return !isNaN(cantidad) && cantidad >= this.config.minUnidades && cantidad <= this.config.maxUnidades;
    },

    // ===============================================
    // FUNCIONES DE OBTENCIÓN DE DATOS
    // ===============================================

    obtenerDatosLlaveros() {
        const datos = {
            modelo: document.getElementById('modelo-llaveros-hidden')?.value || '',
            tipo: document.getElementById('tipo-llaveros-hidden')?.value || 'personalizado',
            cantidad: parseInt(document.getElementById('cantidad-seleccionada-llaveros-hidden')?.value) || 0,
            personalizado: document.getElementById('personalizado')?.checked || false
        };

        if (datos.personalizado) {
            datos.archivoPersonalizado = document.getElementById('file_personalizado')?.files[0]?.name || '';
            datos.descripcionPersonalizado = document.getElementById('descripcion_personalizado')?.value || '';
        }

        return datos;
    },

    formatearDatosParaEnvio() {
        const datos = this.obtenerDatosLlaveros();
        const formData = new FormData();

        formData.append('tipo_producto', 'llaveros');
        formData.append('modelo_llaveros', datos.modelo);
        formData.append('tipo_llaveros', datos.tipo);
        formData.append('cantidad_seleccionada_llaveros', datos.cantidad);
        formData.append('personalizado', datos.personalizado ? '1' : '0');

        if (datos.personalizado) {
            formData.append('descripcion_personalizado', datos.descripcionPersonalizado);
            const fileInput = document.getElementById('file_personalizado');
            if (fileInput.files[0]) {
                formData.append('file_personalizado', fileInput.files[0]);
            }
        }

        return formData;
    },

    // ===============================================
    // FUNCIONES DE FORMATEO
    // ===============================================

    obtenerIconoLlavero(tipoLlavero) {
        const iconos = {
            personalizado: '🔑',
            botella: '🍾',
            campana: '🔔'
        };
        return iconos[tipoLlavero] || '🔑';
    },

    formatearTipoLlavero(tipoLlavero) {
        const nombres = {
            personalizado: 'Personalizado',
            botella: 'Botella',
            campana: 'Campana'
        };
        return nombres[tipoLlavero] || 'Personalizado';
    },

    formatearNumero(numero) {
        return new Intl.NumberFormat('es-MX').format(numero);
    },

    // ===============================================
    // FUNCIONES DE MANEJO DE ERRORES
    // ===============================================

    mostrarErrorLlaveros(mensaje, elemento = null) {
        console.error('❌ Error llaveros:', mensaje);
        
        const errorHTML = `
            <div class="error-message">
                <div class="error-icon">⚠️</div>
                <div class="error-content">
                    <strong>Error en configuración llaveros:</strong>
                    <p>${mensaje}</p>
                </div>
            </div>
        `;

        if (elemento) {
            // Mostrar error específico en elemento
            elemento.style.border = '2px solid #dc3545';
            elemento.style.borderRadius = '4px';
            elemento.insertAdjacentHTML('afterend', errorHTML);
            
            // Auto-eliminar el error después de 5 segundos
            setTimeout(() => {
                const errorMsg = elemento.nextElementSibling;
                if (errorMsg && errorMsg.classList.contains('error-message')) {
                    errorMsg.remove();
                }
            }, 5000);
        } else {
            // Mostrar error global
            const container = document.getElementById('opciones-dinamicas-llaveros');
            if (container) {
                container.innerHTML = errorHTML;
            }
        }
    },

    limpiarErroresLlaveros() {
        // Limpiar estilos de error
        document.querySelectorAll('.error-message').forEach(el => {
            el.remove();
        });
        
        document.querySelectorAll('.cantidades-section-minimalista').forEach(el => {
            el.style.borderColor = '';
            el.style.backgroundColor = '';
        });
    },

    // ===============================================
    // FUNCIONES DE RESET Y LIMPIEZA
    // ===============================================

    resetFormularioLlaveros() {
        // Restablecer a valores por defecto
        const primerRadioCantidad = document.querySelector('.cantidad-radio-minimalista');
        if (primerRadioCantidad) {
            primerRadioCantidad.checked = true;
            this.procesarCambioCantidadLlaveros(primerRadioCantidad);
        }

        // Limpiar personalización
        const checkboxPersonalizado = document.getElementById('personalizado');
        if (checkboxPersonalizado) {
            checkboxPersonalizado.checked = false;
            checkboxPersonalizado.dispatchEvent(new Event('change'));
        }

        this.limpiarErroresLlaveros();
        this.actualizarResumenLlaveros();
    },

    // ===============================================
    // FUNCIONES DE UTILIDAD
    // ===============================================

    esLlaveroPersonalizado(codigo) {
        const codigoLower = codigo.toLowerCase();
        return codigoLower.includes('per') || 
               codigoLower.includes('cua') || 
               codigoLower.includes('cir') || 
               codigoLower.includes('cor') || 
               codigoLower.includes('cas');
    },

    obtenerCantidadesDisponibles(data) {
        return data.cantidades && Array.isArray(data.cantidades) ? data.cantidades : [];
    },

    // ===============================================
    // FUNCIONES DE DESTRUCCIÓN
    // ===============================================

    destruir() {
        // Limpiar event listeners
        const radiosCantidad = document.querySelectorAll('.cantidad-radio-minimalista');
        radiosCantidad.forEach(radio => {
            radio.replaceWith(radio.cloneNode(true));
        });

        this.limpiarErroresLlaveros();
        console.log('🧹 Módulo llaveros limpiado');
    },

    // ===============================================
    // FUNCIONES DE DEBUG
    // ===============================================

    debugLlaveros() {
        const datos = this.obtenerDatosLlaveros();
        console.log('🔧 DEBUG Llaveros:', datos);
        return datos;
    },

    obtenerEstadoActual() {
        return {
            cantidadSeleccionada: document.querySelector('.cantidad-radio-minimalista:checked')?.value || 'Ninguna',
            tipoLlavero: document.getElementById('tipo-llaveros-hidden')?.value || 'desconocido'
        };
    }
};