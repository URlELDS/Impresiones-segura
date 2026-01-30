// modulos/offset.js - Sistema de Impresión Offset con Diseño Minimalista

export default {
    // ===============================================
    // CONFIGURACIÓN Y CONSTANTES
    // ===============================================
    
    config: {
        minUnidades: 100,
        maxUnidades: 9999,
        colores: {
            seleccionado: '#28a745',
            error: '#dc3545',
            advertencia: '#ffc107'
        }
    },

    // ===============================================
    // FUNCIÓN PRINCIPAL
    // ===============================================

    generarSelectoresOffset(codigo) {
        console.log('🖨️ Generando selectores OFFSET para:', codigo);
        
        const data = window.modeloData[codigo];
        if (!data) {
            console.error('❌ Datos no encontrados para:', codigo);
            this.mostrarErrorOffset('⚠️ No se pudo cargar la configuración para este producto.');
            return;
        }

        const tieneCopias = data.copias && typeof data.copias === 'object' && Object.keys(data.copias).length > 0;
        console.log('📋 Producto tiene copias:', tieneCopias);

        const htmlContent = [
            this.generarHeaderMinimalista(data, codigo, tieneCopias),
            this.generarSeccionCantidadesMinimalista(data.cantidades, tieneCopias),
            tieneCopias ? this.generarSeccionCopiasMinimalista(data.copias) : '',
            this.generarResumenMinimalista(data, codigo, tieneCopias),
            this.generarCamposOcultos(codigo, tieneCopias)
        ].join('');

        const container = document.getElementById('opciones-dinamicas-offset');
        if (container) {
            container.innerHTML = htmlContent;
            this.inicializarListenersOffsetMinimalista(tieneCopias);
            console.log('✅ HTML offset inyectado correctamente');
        }
    },

    // ===============================================
    // GENERACIÓN DE HTML - DISEÑO MINIMALISTA
    // ===============================================

    generarHeaderMinimalista(data, codigo, tieneCopias) {
        const nombre = data.diseno_nombre || `Producto ${codigo}`;
        const subtitulo = tieneCopias 
            ? 'Selecciona la configuración de tu pedido' 
            : 'Selecciona la cantidad de tu pedido';
        
        return `
            <div class="header-minimalista">
                <div class="badge-offset">🖨️ Impresión Offset</div>
                <h1>${nombre}</h1>
                <p class="subtitulo-minimalista">${subtitulo}</p>
            </div>
        `;
    },

    generarSeccionCantidadesMinimalista(cantidades, tieneCopias) {
        if (!Array.isArray(cantidades) || cantidades.length === 0) {
            return '<div class="error-message">❌ No hay cantidades disponibles para este producto</div>';
        }
        
        const cantidadesOrdenadas = [...cantidades].sort((a, b) => a - b);
        
        const opciones = cantidadesOrdenadas.map(cantidad => {
            const cantidadNum = parseInt(cantidad);
            if (isNaN(cantidadNum)) return '';
            
            const cantidadId = `cantidad_offset_${cantidadNum}`;
            const textoUnidad = tieneCopias ? 'juegos' : 'unidades';
            
            return `
                <div class="cantidad-linea-minimalista">
                    <div class="cantidad-info">
                        <div class="cantidad-numero-minimalista">${this.formatearNumero(cantidadNum)}</div>
                        <div class="cantidad-texto-minimalista">${textoUnidad}</div>
                    </div>
                    <input type="radio" 
                        name="cantidad_offset" 
                        id="${cantidadId}"
                        value="${cantidadNum}"
                        class="cantidad-radio-minimalista">
                    <label for="${cantidadId}" class="radio-label-minimalista">
                        <div class="radio-circulo"></div>
                    </label>
                </div>
            `;
        }).join('');

        const titulo = tieneCopias ? 'Cantidad de juegos' : 'Cantidades disponibles';

        return `
            <div class="cantidades-section-minimalista">
                <h3 class="titulo-cantidades-minimalista">${titulo}</h3>
                <div class="cantidades-lista-minimalista">
                    ${opciones}
                </div>
            </div>
        `;
    },

    generarSeccionCopiasMinimalista(copias) {
        if (!copias || typeof copias !== 'object' || Object.keys(copias).length === 0) {
            console.log('ℹ️ No hay opciones de copias disponibles para este producto');
            return '';
        }
        
        console.log('📋 Opciones de copias detectadas:', copias);
        
        const copiasOrdenadas = Object.entries(copias).sort((a, b) => a[1] - b[1]);
        
        const opcionesCopias = copiasOrdenadas.map(([tipoCopia, numeroCopias]) => {
            const copiaId = `copia_${tipoCopia}`;
            const nombreCopia = this.formatearNombreCopia(numeroCopias);
            const descripcionCopia = this.generarDescripcionCopias(numeroCopias);
            
            return `
                <div class="copia-linea-minimalista">
                    <div class="copia-info">
                        <div class="copia-nombre-minimalista">${nombreCopia}</div>
                        <div class="copia-descripcion-minimalista">${descripcionCopia}</div>
                    </div>
                    <input type="radio" 
                        name="tipo_copia" 
                        id="${copiaId}"
                        value="${tipoCopia}"
                        data-copias="${numeroCopias}"
                        class="copia-radio-minimalista">
                    <label for="${copiaId}" class="radio-label-copias-minimalista">
                        <div class="radio-circulo-copias"></div>
                    </label>
                </div>
            `;
        }).join('');

        return `
            <div class="copias-section-minimalista">
                <h3 class="titulo-copias-minimalista">Configuración de copias</h3>
                <p class="subtitulo-copias-minimalista">Selecciona cuántas copias incluye cada juego</p>
                <div class="copias-lista-minimalista">
                    ${opcionesCopias}
                </div>
            </div>
        `;
    },

    generarResumenMinimalista(data, codigo, tieneCopias) {
        const nombreProducto = data.diseno_nombre || codigo;
        
        const lineaConfiguracion = tieneCopias ? `
            <div class="resumen-linea-minimalista">
                <span class="resumen-label">Configuración</span>
                <span class="resumen-valor" id="resumen-configuracion-minimalista">-</span>
            </div>
        ` : '';

        const etiquetaTotal = tieneCopias ? 'Total de hojas' : 'Total de unidades';
        const idTotal = 'resumen-total-minimalista';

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
                            <span class="resumen-label">${tieneCopias ? 'Juegos solicitados' : 'Cantidad seleccionada'}</span>
                            <span class="resumen-valor" id="resumen-cantidad-minimalista">-</span>
                        </div>
                        ${lineaConfiguracion}
                        <div class="resumen-linea-minimalista total">
                            <span class="resumen-label">${etiquetaTotal}</span>
                            <span class="resumen-valor" id="${idTotal}">0</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    generarCamposOcultos(codigo, tieneCopias) {
        const camposCopias = tieneCopias ? `
            <input type="hidden" id="tipo-copia-seleccionada-hidden" name="tipo_copia_seleccionada">
            <input type="hidden" id="numero-copias-hidden" name="numero_copias">
        ` : '';

        return `
            <input type="hidden" id="modelo-offset-hidden" name="modelo_offset" value="${codigo}">
            <input type="hidden" id="cantidad-seleccionada-hidden" name="cantidad_seleccionada">
            ${camposCopias}
        `;
    },

    // ===============================================
    // INICIALIZACIÓN DE EVENT LISTENERS - MINIMALISTA
    // ===============================================

    inicializarListenersOffsetMinimalista(tieneCopias) {
        try {
            this.inicializarListenersCantidadesMinimalista();
            if (tieneCopias) {
                this.inicializarListenersCopiasMinimalista();
            }
            this.actualizarResumenMinimalista(tieneCopias);
            console.log('✅ Listeners offset minimalistas inicializados - Copias:', tieneCopias);
        } catch (error) {
            console.error('❌ Error al inicializar listeners:', error);
        }
    },

    inicializarListenersCantidadesMinimalista() {
        const radiosCantidad = document.querySelectorAll('.cantidad-radio-minimalista');
        
        radiosCantidad.forEach((radio, index) => {
            radio.addEventListener('change', () => {
                this.procesarCambioCantidadMinimalista(radio);
            });
            
            // Seleccionar primera opción por defecto
            if (index === 0 && !document.querySelector('.cantidad-radio-minimalista:checked')) {
                radio.checked = true;
                this.procesarCambioCantidadMinimalista(radio);
            }
        });
    },

    inicializarListenersCopiasMinimalista() {
        const radiosCopias = document.querySelectorAll('.copia-radio-minimalista');
        
        radiosCopias.forEach((radio, index) => {
            radio.addEventListener('change', () => {
                this.procesarCambioCopiaMinimalista(radio);
            });
            
            // Seleccionar primera opción por defecto
            if (index === 0 && !document.querySelector('.copia-radio-minimalista:checked')) {
                radio.checked = true;
                this.procesarCambioCopiaMinimalista(radio);
            }
        });
    },

    // ===============================================
    // MANEJO DE EVENTOS - MINIMALISTA
    // ===============================================

    procesarCambioCantidadMinimalista(radio) {
        // Actualizar UI
        document.querySelectorAll('.radio-label-minimalista').forEach(label => {
            label.classList.remove('seleccionada');
        });
        
        if (radio.checked) {
            radio.nextElementSibling.classList.add('seleccionada');
            document.getElementById('cantidad-seleccionada-hidden').value = radio.value;
        }
        
        // Actualizar resumen
        const tieneCopias = document.querySelector('.copias-section-minimalista') !== null;
        this.actualizarResumenMinimalista(tieneCopias);
    },

    procesarCambioCopiaMinimalista(radio) {
        // Actualizar UI
        document.querySelectorAll('.radio-label-copias-minimalista').forEach(label => {
            label.classList.remove('seleccionada');
        });
        
        if (radio.checked) {
            radio.nextElementSibling.classList.add('seleccionada');
            document.getElementById('tipo-copia-seleccionada-hidden').value = radio.value;
            document.getElementById('numero-copias-hidden').value = radio.getAttribute('data-copias');
        }
        
        // Actualizar resumen
        this.actualizarResumenMinimalista(true);
    },

    // ===============================================
    // ACTUALIZACIÓN DE RESUMEN - MINIMALISTA
    // ===============================================

    actualizarResumenMinimalista(tieneCopias) {
        // Actualizar cantidad
        const cantidadSeleccionada = document.querySelector('.cantidad-radio-minimalista:checked');
        const resumenCantidad = document.getElementById('resumen-cantidad-minimalista');
        
        if (cantidadSeleccionada && resumenCantidad) {
            const cantidad = parseInt(cantidadSeleccionada.value);
            if (tieneCopias) {
                resumenCantidad.textContent = `${this.formatearNumero(cantidad)} juego${cantidad > 1 ? 's' : ''}`;
            } else {
                resumenCantidad.textContent = `${this.formatearNumero(cantidad)} unidades`;
            }
        }
        
        // Actualizar configuración de copias (solo si tiene copias)
        if (tieneCopias) {
            const copiaSeleccionada = document.querySelector('.copia-radio-minimalista:checked');
            const resumenConfiguracion = document.getElementById('resumen-configuracion-minimalista');
            
            if (copiaSeleccionada && resumenConfiguracion) {
                const numeroCopias = parseInt(copiaSeleccionada.getAttribute('data-copias'));
                resumenConfiguracion.textContent = this.formatearNombreCopia(numeroCopias);
            }
        }
        
        // Actualizar total
        const resumenTotal = document.getElementById('resumen-total-minimalista');
        if (cantidadSeleccionada && resumenTotal) {
            const cantidad = parseInt(cantidadSeleccionada.value);
            
            if (tieneCopias) {
                const copiaSeleccionada = document.querySelector('.copia-radio-minimalista:checked');
                if (copiaSeleccionada) {
                    const numeroCopias = parseInt(copiaSeleccionada.getAttribute('data-copias'));
                    const totalHojas = cantidad * (numeroCopias + 1); // +1 por el original
                    resumenTotal.textContent = `${this.formatearNumero(totalHojas)} hojas`;
                } else {
                    resumenTotal.textContent = '0';
                }
            } else {
                // Producto sin copias - el total es igual a la cantidad
                resumenTotal.textContent = this.formatearNumero(cantidad);
            }
        } else if (resumenTotal) {
            resumenTotal.textContent = '0';
        }
    },

    // ===============================================
    // FUNCIONES DE VALIDACIÓN
    // ===============================================

    validarFormularioOffset() {
        console.log('🔍 Validando formulario offset...');
        
        // Validar que hay una cantidad seleccionada
        const cantidadSeleccionada = document.querySelector('.cantidad-radio-minimalista:checked');
        if (!cantidadSeleccionada) {
            this.mostrarErrorOffset('Selecciona una cantidad para continuar', document.querySelector('.cantidades-section-minimalista'));
            return false;
        }

        const cantidad = parseInt(cantidadSeleccionada.value);
        if (isNaN(cantidad) || cantidad < 1) {
            this.mostrarErrorOffset('La cantidad seleccionada no es válida', document.querySelector('.cantidades-section-minimalista'));
            return false;
        }

        // Validar copias si el producto las tiene
        const tieneCopias = document.querySelector('.copias-section-minimalista') !== null;
        if (tieneCopias) {
            const copiaSeleccionada = document.querySelector('.copia-radio-minimalista:checked');
            if (!copiaSeleccionada) {
                this.mostrarErrorOffset('Selecciona una configuración de copias', document.querySelector('.copias-section-minimalista'));
                return false;
            }
        }

        console.log('✅ Validación offset exitosa');
        return true;
    },

    validarCantidad(cantidad) {
        return !isNaN(cantidad) && cantidad >= this.config.minUnidades && cantidad <= this.config.maxUnidades;
    },

    // ===============================================
    // FUNCIONES DE OBTENCIÓN DE DATOS
    // ===============================================

    obtenerDatosOffset() {
        const datos = {
            modelo: document.getElementById('modelo-offset-hidden')?.value || '',
            cantidad: parseInt(document.getElementById('cantidad-seleccionada-hidden')?.value) || 0,
            tieneCopias: document.querySelector('.copias-section-minimalista') !== null
        };

        if (datos.tieneCopias) {
            datos.tipoCopia = document.getElementById('tipo-copia-seleccionada-hidden')?.value || '';
            datos.numeroCopias = parseInt(document.getElementById('numero-copias-hidden')?.value) || 0;
            datos.totalHojas = datos.cantidad * (datos.numeroCopias + 1);
        }

        return datos;
    },

    formatearDatosParaEnvio() {
        const datos = this.obtenerDatosOffset();
        const formData = new FormData();

        formData.append('modelo_offset', datos.modelo);
        formData.append('cantidad_seleccionada', datos.cantidad);

        if (datos.tieneCopias) {
            formData.append('tipo_copia_seleccionada', datos.tipoCopia);
            formData.append('numero_copias', datos.numeroCopias);
            formData.append('total_hojas', datos.totalHojas);
        } else {
            formData.append('total_unidades', datos.cantidad);
        }

        return formData;
    },

    // ===============================================
    // FUNCIONES DE FORMATEO
    // ===============================================

    formatearNombreCopia(numeroCopias) {
        const nombres = {
            1: 'Original + 1 Copia',
            2: 'Original + 2 Copias', 
            3: 'Original + 3 Copias',
        };
        
        return nombres[numeroCopias] || `Original + ${numeroCopias} Copias`;
    },

    generarDescripcionCopias(numeroCopias) {
        const totalHojas = numeroCopias + 1;
        return `${totalHojas} hojas por juego (original + ${numeroCopias} copia${numeroCopias > 1 ? 's' : ''})`;
    },

    formatearNumero(numero) {
        return new Intl.NumberFormat('es-MX').format(numero);
    },

    // ===============================================
    // FUNCIONES DE MANEJO DE ERRORES
    // ===============================================

    mostrarErrorOffset(mensaje, elemento = null) {
        console.error('❌ Error offset:', mensaje);
        
        const errorHTML = `
            <div class="error-offset-message">
                <div class="error-icon">⚠️</div>
                <div class="error-content">
                    <strong>Error en configuración offset:</strong>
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
                if (errorMsg && errorMsg.classList.contains('error-offset-message')) {
                    errorMsg.remove();
                }
            }, 5000);
        } else {
            // Mostrar error global
            const container = document.getElementById('opciones-dinamicas-offset');
            if (container) {
                container.innerHTML = errorHTML;
            }
        }
    },

    limpiarErroresOffset() {
        // Limpiar estilos de error
        document.querySelectorAll('.error-offset-message').forEach(el => {
            el.remove();
        });
        
        document.querySelectorAll('input, select').forEach(el => {
            el.style.borderColor = '';
            el.style.backgroundColor = '';
        });
    },

    // ===============================================
    // FUNCIONES DE RESET Y LIMPIEZA
    // ===============================================

    resetFormularioOffset() {
        // Restablecer a valores por defecto
        const primerRadioCantidad = document.querySelector('.cantidad-radio-minimalista');
        if (primerRadioCantidad) {
            primerRadioCantidad.checked = true;
            this.procesarCambioCantidadMinimalista(primerRadioCantidad);
        }

        const primerRadioCopia = document.querySelector('.copia-radio-minimalista');
        if (primerRadioCopia) {
            primerRadioCopia.checked = true;
            this.procesarCambioCopiaMinimalista(primerRadioCopia);
        }

        this.limpiarErroresOffset();
        this.actualizarResumenMinimalista(document.querySelector('.copias-section-minimalista') !== null);
    },

    // ===============================================
    // FUNCIONES DE UTILIDAD
    // ===============================================

    esProductoConCopias(data) {
        return data.copias && typeof data.copias === 'object' && Object.keys(data.copias).length > 0;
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

        const radiosCopias = document.querySelectorAll('.copia-radio-minimalista');
        radiosCopias.forEach(radio => {
            radio.replaceWith(radio.cloneNode(true));
        });

        this.limpiarErroresOffset();
        console.log('🧹 Módulo offset limpiado');
    },

    // ===============================================
    // FUNCIONES DE DEBUG
    // ===============================================

    debugOffset() {
        const datos = this.obtenerDatosOffset();
        console.log('🔧 DEBUG Offset:', datos);
        return datos;
    },

    obtenerEstadoActual() {
        return {
            cantidadSeleccionada: document.querySelector('.cantidad-radio-minimalista:checked')?.value || 'Ninguna',
            copiaSeleccionada: document.querySelector('.copia-radio-minimalista:checked')?.value || 'Ninguna',
            total: document.getElementById('resumen-total-minimalista')?.textContent || '0'
        };
    }
};