// modulos/vinil.js - Sistema de Vinil para Impresiones Segura

export default {
    // ===============================================
    // CONFIGURACIÓN Y CONSTANTES
    // ===============================================
    
    config: {
        minCantidad: 1, // Mínimo 1 metro por color
        maxCantidad: 9999,
        incremento: 0.25, // 25cm en 25cm
        colores: {
            seleccionado: '#28a745',
            error: '#dc3545',
            advertencia: '#ffc107'
        }
    },

    // ===============================================
    // VARIABLES DE ESTADO
    // ===============================================
    
    estado: {
        coloresSeleccionados: {}, // Cambiado de Map a objeto para consistencia {colorNombre: metros}
        totalMetros: 0,
        disenoInfo: null
    },

    // ===============================================
    // FUNCIÓN PRINCIPAL - INTEGRACIÓN CON SISTEMA PHP
    // ===============================================

    generarSelectoresVinil(codigo) {
        console.log('🎨 Generando selectores VINIL para:', codigo);
        
        try {
            const data = window.modeloData[codigo];
            if (!data) {
                console.error('❌ No hay datos para el modelo:', codigo);
                this.mostrarErrorVinil('No se encontraron datos para este modelo de vinil');
                return;
            }

            // Almacenar información del diseño - PASA el código como parámetro
            this.estado.disenoInfo = this.extraerInfoDiseno(data, codigo);
            
            const htmlContent = this.generarHTMLVinil(data, codigo);
            this.inyectarHTMLVinil(htmlContent);
            
        } catch (error) {
            console.error('❌ Error en generarSelectoresVinil:', error);
            this.mostrarErrorVinil('Error al cargar las opciones de vinil');
        }
    },

    // ===============================================
    // FUNCIONES DE UTILIDAD PRINCIPALES
    // ===============================================

    extraerInfoDiseno(data, codigo) {
        let ancho = 0, alto = 60, tieneCorte = false, tipoCorte = 'Sin corte', idCorte = null;
        
        console.log('📊 Extrayendo info del diseño para:', codigo);
        console.log('📐 Datos recibidos:', data);
        
        // Si vienen datos directos de SQL
        if (data.ancho_cm) {
            ancho = data.ancho_cm;
            alto = data.alto_cm || 60;
            console.log(`📏 Dimensiones directas: ${ancho}cm x ${alto}cm`);
        } 
        // Si vienen en estructura de arrays
        else if (data.tamanos && data.tamanos.length > 0) {
            ancho = data.tamanos[0].ancho_cm || 0;
            alto = data.tamanos[0].alto_cm || 60;
            console.log(`📏 Dimensiones de array: ${ancho}cm x ${alto}cm`);
        }
        
        // Determinar si tiene corte a partir de los datos
        if (data.tipo_corte) {
            tipoCorte = data.tipo_corte;
            tieneCorte = data.tipo_corte !== 'Sin corte';
            console.log(`✂️ Tipo corte directo: ${tipoCorte}, tieneCorte: ${tieneCorte}`);
        } else if (data.cortes && data.cortes.length > 0) {
            tipoCorte = data.cortes[0].nombre || 'Sin corte';
            tieneCorte = tipoCorte !== 'Sin corte';
            idCorte = data.cortes[0].id_corte || null;
            console.log(`✂️ Tipo corte de array: ${tipoCorte}, tieneCorte: ${tieneCorte}`);
        } else {
            // Solo si no hay datos de corte, intentar detectar por código
            if (codigo && (codigo.includes('C') || codigo.toLowerCase().includes('corte'))) {
                tieneCorte = true;
                tipoCorte = 'Con corte';
                console.log(`✂️ Corte detectado por código (fallback): ${codigo}`);
            }
        }

        const info = {
            ancho: ancho,
            alto: alto,
            tieneCorte: tieneCorte,
            tipoCorte: tipoCorte,
            idCorte: idCorte,
            diseno_nombre: data.diseno_nombre || 'Vinil'
        };
        
        console.log('✅ Info extraída:', info);
        return info;
    },

    generarHTMLVinil(data, codigo) {
        let htmlContent = '';

        // SECCIÓN DE INFORMACIÓN DEL DISEÑO (solo badge simple)
        htmlContent += this.generarSeccionInfoDiseno(data, codigo);

        // SECCIÓN DE COLORES CON METROS (similar al sistema de bolsas)
        if (data.colores?.length > 0) {
            htmlContent += this.generarSeccionColoresConMetros(data.colores);
        }

        // SECCIÓN DE RESUMEN
        htmlContent += this.generarSeccionResumen(data, codigo);

        // CAMPOS OCULTOS
        htmlContent += this.generarCamposOcultosVinil(codigo);

        return htmlContent;
    },

    generarSeccionInfoDiseno(data, codigo) {
        const info = this.estado.disenoInfo;
        if (!info) {
            console.error('❌ No hay info del diseño disponible');
            return '<div class="error-message">Error al cargar información del diseño</div>';
        }
        
        const iconoTipo = info.tieneCorte ? '✂️' : '📏';
        const tipoTexto = info.tieneCorte ? 'Vinil con Corte' : 'Vinil sin Corte';
        const corteBadge = info.tieneCorte 
            ? `<span class="badge-corte activo">${iconoTipo} ${tipoTexto}</span>`
            : `<span class="badge-corte inactivo">${iconoTipo} ${tipoTexto}</span>`;

        return `
            <div class="header-minimalista">
                <h2>${this.escapeHTML(info.diseno_nombre)}</h2>
                ${corteBadge}
                
                <p class="subtitulo-minimalista">Selecciona colores e ingresa los metros para cada uno</p>
            </div>
        `;
    },

    generarSeccionColoresConMetros(colores) {
        if (!Array.isArray(colores) || colores.length === 0) {
            return '<div class="error-message">❌ No hay colores disponibles para este tipo de vinil</div>';
        }

        const info = this.estado.disenoInfo;
        const alturaCm = info?.alto || 60;
        const metrosPorAltura = alturaCm / 100; // Convertir cm a metros

        let html = `
            <div class="color-selector-metros">
                <h3>Selecciona colores y especifica metros:</h3>
                <div class="color-options-group-metros">
        `;
        
        colores.forEach(colorNombre => {
            const { estilo, clase, borde } = this.obtenerEstiloColor(colorNombre);
            const colorId = this.generarIdSeguro(colorNombre);
            const colorEscapado = this.escapeHTML(colorNombre);
            
            html += `
                <div class="color-option-metros-wrapper" data-color-nombre="${colorEscapado}">
                    <button 
                        type="button" 
                        class="color-option-metros ${clase}"
                        data-color-nombre="${colorEscapado}"
                        style="${estilo} border: ${borde};"
                        aria-label="${colorEscapado}"
                        title="${colorEscapado}"
                    >
                        <span class="color-name-metros">${colorEscapado}</span>
                    </button>
                    
                    <!-- Contenedor de metros (inicialmente oculto) -->
                    <div class="metros-container" id="metros-container-${colorId}" style="display: none;">
                        <div class="metros-input-group">
                            <div class="altura-info">
                                <span class="metros-label">Metros (m):</span>
                            </div>
                            <div class="metros-controls">
                                <button type="button" 
                                    class="metros-btn decrement-metros" 
                                    data-color="${colorEscapado}"
                                    aria-label="Reducir 0.25 metros">
                                    -
                                </button>
                                <input type="number" 
                                    id="metros-${colorId}"
                                    class="metros-input"
                                    data-color="${colorEscapado}"
                                    value="${this.config.minCantidad}"
                                    min="${this.config.minCantidad}"
                                    max="${this.config.maxCantidad}"
                                    step="${this.config.incremento}"
                                    placeholder="${this.config.minCantidad.toFixed(2)}"
                                    aria-label="Metros para color ${colorEscapado}">
                                <button type="button" 
                                    class="metros-btn increment-metros" 
                                    data-color="${colorEscapado}"
                                    aria-label="Aumentar 0.25 metros">
                                    +
                                </button>
                            </div>
                            <div class="metros-display" id="display-${colorId}">
                                <span class="altura-display">${alturaCm} cm × ${this.config.minCantidad.toFixed(2)} m</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });
        
        html += `
                </div>
                <div class="metros-totales">
                    <div class="total-item">
                        <span class="total-label">Colores con metros:</span>
                        <span class="total-value" id="total-colores-metros">0</span>
                    </div>
                    <div class="total-item">
                        <span class="total-label">Total metros:</span>
                        <span class="total-value" id="total-metros-display">0.00 m</span>
                    </div>
                    <div class="total-item highlight">
                        <span class="total-label">Metros por color:</span>
                        <span class="total-value">${this.config.minCantidad} m mínimo</span>
                    </div>
                </div>
            </div>
        `;

        return html;
    },

    generarSeccionResumen(data, codigo) {
        const info = this.estado.disenoInfo;
        if (!info) {
            return '<div class="error-message">Error al cargar información del diseño</div>';
        }

        const alturaCm = info.alto || 60;

        return `
            <div class="resumen-section-metros">
                <div class="resumen-card-metros">
                    <h3>📋 Resumen del Pedido de Vinil</h3>
                    <div class="resumen-contenido-metros">
                        <div class="resumen-linea-metros">
                            <span class="resumen-label">Modelo:</span>
                            <span class="resumen-valor" id="resumen-modelo-vinil">${codigo} - ${this.escapeHTML(info.diseno_nombre)}</span>
                        </div>
                        <div class="resumen-linea-metros">
                            <span class="resumen-label">Tipo:</span>
                            <span class="resumen-valor">
                                ${info.tieneCorte ? '✂️ CON CORTE' : '📏 SIN CORTE'}
                                ${info.tieneCorte ? `(${this.escapeHTML(info.tipoCorte)})` : ''}
                            </span>
                        </div>
                        <div class="resumen-linea-metros">
                            <span class="resumen-label">Altura fija:</span>
                            <span class="resumen-valor">${alturaCm} cm</span>
                        </div>
                        <div class="resumen-linea-metros">
                            <span class="resumen-label">Colores seleccionados:</span>
                            <span class="resumen-valor" id="resumen-colores-seleccionados">0</span>
                        </div>
                        <div class="resumen-linea-metros">
                            <span class="resumen-label">Total metros:</span>
                            <span class="resumen-valor" id="resumen-total-metros">0.00 m</span>
                        </div>
                        <div class="resumen-linea-metros nota">
                            <span class="resumen-label">⚠️ Nota:</span>
                            <span class="resumen-valor">Mínimo ${this.config.minCantidad} metro por color (${alturaCm} cm de altura)</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    generarCamposOcultosVinil(codigo) {
        const info = this.estado.disenoInfo;
        if (!info) {
            return '<div class="error-message">Error al cargar información del diseño</div>';
        }
        
        return `
            <input type="hidden" id="modelo-vinil-hidden" name="modelo" value="${this.escapeHTML(codigo)}">
            <input type="hidden" id="diseno-nombre-hidden" name="diseno_nombre" value="${this.escapeHTML(info.diseno_nombre)}">
            <input type="hidden" id="ancho-vinil-hidden" name="ancho_cm" value="${info.ancho || ''}">
            <input type="hidden" id="alto-vinil-hidden" name="alto_cm" value="${info.alto || ''}">
            <input type="hidden" id="tipo-corte-hidden" name="tipo_corte" value="${this.escapeHTML(info.tipoCorte)}">
            <input type="hidden" id="id-corte-hidden" name="id_corte" value="${info.idCorte || ''}">
            <input type="hidden" id="colores-metros-hidden" name="colores_metros" value="{}">
            <input type="hidden" id="total-metros-hidden" name="total_metros" value="0">
            <input type="hidden" id="tipo-producto" name="tipo_producto" value="vinil">
        `;
    },

    // ===============================================
    // FUNCIONES AUXILIARES
    // ===============================================

    generarIdSeguro(texto) {
        if (!texto) return 'color';
        return texto
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9]/g, '_')
            .replace(/_+/g, '_')
            .replace(/^_|_$/g, '');
    },

    escapeHTML(texto) {
        if (typeof texto !== 'string') return '';
        const div = document.createElement('div');
        div.textContent = texto;
        return div.innerHTML;
    },

    esColorClaro(colorHex, colorNombre) {
        if (!colorHex) return false;
        
        const hex = colorHex.replace('#', '').toLowerCase();
        const esBlanco = hex === 'ffffff' || hex === 'fff';
        const nombreIndicaBlanco = colorNombre.toLowerCase().includes('blanco') || 
                                 colorNombre.toLowerCase().includes('white');
        
        return esBlanco || nombreIndicaBlanco;
    },

    obtenerEstiloColor(colorNombre) {
        let estilo = 'background-color: #cccccc;';
        let clase = 'default-color-metros';
        let borde = '2px solid transparent';

        console.log('🎨 Buscando color:', colorNombre);
        console.log('🎨 Colores sólidos disponibles:', window.coloresSolidos);

        if (window.coloresSolidos && window.coloresSolidos[colorNombre]) {
            const colorHex = window.coloresSolidos[colorNombre];
            estilo = `background-color: ${colorHex};`;
            clase = 'solid-color-metros';
            
            if (this.esColorClaro(colorHex, colorNombre)) {
                borde = '2px solid #333333';
            }
            console.log(`✅ Color sólido encontrado: ${colorNombre} -> ${colorHex}`);
        }
        else if (window.coloresJaspeados && window.coloresJaspeados[colorNombre]) {
            const jaspeData = window.coloresJaspeados[colorNombre];
            const rutaImagen = jaspeData.ruta ? `../../${jaspeData.ruta}` : '';
            const fallbackColor = jaspeData.hex_fallback || '#cccccc';
            
            estilo = `
                background-image: url('${rutaImagen}'); 
                background-size: cover; 
                background-color: ${fallbackColor};
                background-blend-mode: multiply;
            `;
            clase = 'jaspe-color-metros';
            console.log(`✅ Color jaspeado encontrado: ${colorNombre} -> ${rutaImagen}`);
        }
        else {
            console.warn(`⚠️ Color no encontrado en paletas: ${colorNombre}, usando gris por defecto`);
            clase = 'unknown-color-metros';
        }

        return { estilo, clase, borde };
    },

    mostrarErrorVinil(mensaje) {
        console.error('❌ Error Vinil:', mensaje);
        const contenedor = document.getElementById('opciones-dinamicas');
        if (contenedor) {
            contenedor.innerHTML = `
                <div class="error-message">
                    <strong>❌ Error:</strong> ${mensaje}
                </div>
            `;
        }
    },

    // ===============================================
    // INYECCIÓN DE HTML - INTEGRACIÓN CON SISTEMA
    // ===============================================

    inyectarHTMLVinil(htmlContent) {
        let contenedor = document.getElementById('opciones-dinamicas');
        
        if (!contenedor) {
            contenedor = document.querySelector('[id*="opciones-dinamicas"]');
        }
        
        if (!contenedor && window.dynamicOptionsContainer) {
            contenedor = window.dynamicOptionsContainer;
        }

        if (!contenedor) {
            console.error('❌ No se encontró el contenedor para inyectar HTML de vinil');
            return;
        }

        // Transición suave
        contenedor.style.opacity = '0.5';
        contenedor.style.transition = 'opacity 0.2s ease';
        
        setTimeout(() => {
            contenedor.innerHTML = htmlContent;
            contenedor.style.opacity = '1';
            
            console.log('✅ HTML vinil inyectado correctamente');
            this.inicializarComponentesVinil();
        }, 100);
    },

    // ===============================================
    // INICIALIZACIÓN DE COMPONENTES
    // ===============================================

    inicializarComponentesVinil() {
        // Inicializar estado
        this.estado.coloresSeleccionados = {};
        this.estado.totalMetros = 0;
        
        // Configurar listeners
        this.configurarSeleccionColores();
        this.configurarControlesMetros();
        
        // Actualizar resumen inicial
        this.actualizarResumenVinil();
        
        console.log('✅ Componentes de vinil inicializados');
    },

    configurarSeleccionColores() {
        const self = this;
        
        // Listeners para botones de color
        document.querySelectorAll('.color-option-metros').forEach(button => {
            button.addEventListener('click', function(e) {
                e.stopPropagation();
                const colorNombre = this.getAttribute('data-color-nombre');
                
                if (!colorNombre) return;
                
                const colorId = self.generarIdSeguro(colorNombre);
                const metrosContainer = document.getElementById(`metros-container-${colorId}`);
                
                if (metrosContainer) {
                    // Alternar visibilidad
                    if (metrosContainer.style.display === 'none') {
                        // Mostrar y seleccionar
                        metrosContainer.style.display = 'block';
                        this.classList.add('selected');
                        
                        // Inicializar con valor mínimo si no existe
                        if (!self.estado.coloresSeleccionados[colorNombre]) {
                            self.estado.coloresSeleccionados[colorNombre] = self.config.minCantidad;
                            
                            // Actualizar input
                            const input = document.getElementById(`metros-${colorId}`);
                            if (input) {
                                input.value = self.config.minCantidad.toFixed(2);
                            }
                            
                            // Actualizar display con la altura
                            self.actualizarDisplayAltura(colorNombre, self.config.minCantidad);
                        }
                    } else {
                        // Ocultar y deseleccionar
                        metrosContainer.style.display = 'none';
                        this.classList.remove('selected');
                        
                        // Remover del estado
                        delete self.estado.coloresSeleccionados[colorNombre];
                    }
                    
                    // Recalcular totales
                    self.recalcularTotales();
                    self.actualizarResumenVinil();
                    
                    console.log(`🎨 Color ${colorNombre} ${metrosContainer.style.display === 'none' ? 'deseleccionado' : 'seleccionado'}`);
                }
            });
        });
    },

    configurarControlesMetros() {
        const self = this;
        
        // Botones de incremento
        document.querySelectorAll('.increment-metros').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const colorNombre = this.getAttribute('data-color');
                if (colorNombre) {
                    self.incrementarMetros(colorNombre);
                }
            });
        });

        // Botones de decremento
        document.querySelectorAll('.decrement-metros').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const colorNombre = this.getAttribute('data-color');
                if (colorNombre) {
                    self.decrementarMetros(colorNombre);
                }
            });
        });

        // Inputs de metros
        document.querySelectorAll('.metros-input').forEach(input => {
            input.addEventListener('input', function(e) {
                const colorNombre = this.getAttribute('data-color');
                const valor = parseFloat(this.value) || self.config.minCantidad;
                self.actualizarMetrosColor(colorNombre, valor);
            });

            input.addEventListener('blur', function(e) {
                const colorNombre = this.getAttribute('data-color');
                const valor = parseFloat(this.value) || self.config.minCantidad;
                self.validarMetrosColor(colorNombre, valor);
            });

            // Prevenir valores no válidos
            input.addEventListener('keydown', function(e) {
                if (e.key === '-' || e.key === 'e' || e.key === 'E') {
                    e.preventDefault();
                }
            });
        });
        
        console.log('✅ Controles de metros configurados');
    },

    // ===============================================
    // MANEJO DE METROS
    // ===============================================

    incrementarMetros(colorNombre) {
        const colorId = this.generarIdSeguro(colorNombre);
        const input = document.getElementById(`metros-${colorId}`);
        if (!input) return;

        let valorActual = parseFloat(input.value) || this.config.minCantidad;
        const nuevoValor = Math.min(
            this.config.maxCantidad, 
            valorActual + this.config.incremento
        );

        input.value = nuevoValor.toFixed(2);
        this.actualizarMetrosColor(colorNombre, nuevoValor);
        console.log(`➕ Incrementado ${colorNombre}: ${valorActual} → ${nuevoValor}`);
    },

    decrementarMetros(colorNombre) {
        const colorId = this.generarIdSeguro(colorNombre);
        const input = document.getElementById(`metros-${colorId}`);
        if (!input) return;

        let valorActual = parseFloat(input.value) || this.config.minCantidad;
        const nuevoValor = Math.max(
            this.config.minCantidad,
            valorActual - this.config.incremento
        );

        input.value = nuevoValor.toFixed(2);
        this.actualizarMetrosColor(colorNombre, nuevoValor);
        console.log(`➖ Decrementado ${colorNombre}: ${valorActual} → ${nuevoValor}`);
    },

    actualizarMetrosColor(colorNombre, metros) {
        // Validar y redondear
        let valorFinal = metros;
        if (isNaN(valorFinal) || valorFinal < this.config.minCantidad) {
            valorFinal = this.config.minCantidad;
        } else if (valorFinal > this.config.maxCantidad) {
            valorFinal = this.config.maxCantidad;
        }
        
        // Redondear al múltiplo de incremento más cercano
        valorFinal = Math.round(valorFinal / this.config.incremento) * this.config.incremento;
        valorFinal = Math.max(valorFinal, this.config.minCantidad);
        
        // Actualizar estado
        this.estado.coloresSeleccionados[colorNombre] = valorFinal;
        
        // Actualizar display con la altura
        this.actualizarDisplayAltura(colorNombre, valorFinal);
        
        // Recalcular totales
        this.recalcularTotales();
        this.actualizarResumenVinil();
    },

    actualizarDisplayAltura(colorNombre, metros) {
        const colorId = this.generarIdSeguro(colorNombre);
        const display = document.getElementById(`display-${colorId}`);
        const info = this.estado.disenoInfo;
        const alturaCm = info?.alto || 60;
        
        if (display) {
            display.innerHTML = `<span class="altura-display">${alturaCm} cm × ${metros.toFixed(2)} m</span>`;
            display.style.color = metros > this.config.minCantidad ? '#28a745' : '#666';
            display.style.fontWeight = metros > this.config.minCantidad ? 'bold' : 'normal';
        }
    },

    validarMetrosColor(colorNombre, metros) {
        this.actualizarMetrosColor(colorNombre, metros);
    },

    // ===============================================
    // CÁLCULO DE TOTALES
    // ===============================================

    recalcularTotales() {
        let totalMetros = 0;
        let coloresConMetros = 0;
        
        Object.entries(this.estado.coloresSeleccionados).forEach(([color, metros]) => {
            if (metros >= this.config.minCantidad) {
                totalMetros += metros;
                coloresConMetros++;
            }
        });

        this.estado.totalMetros = totalMetros;

        // Actualizar displays
        const coloresElement = document.getElementById('total-colores-metros');
        const totalElement = document.getElementById('total-metros-display');
        
        if (coloresElement) {
            coloresElement.textContent = coloresConMetros;
            coloresElement.style.color = coloresConMetros > 0 ? '#007bff' : '#666';
            coloresElement.style.fontWeight = coloresConMetros > 0 ? 'bold' : 'normal';
        }
        
        if (totalElement) {
            totalElement.textContent = `${totalMetros.toFixed(2)} m`;
            totalElement.style.color = totalMetros > (coloresConMetros * this.config.minCantidad) ? '#28a745' : '#666';
            totalElement.style.fontWeight = totalMetros > (coloresConMetros * this.config.minCantidad) ? 'bold' : 'normal';
        }

        // Actualizar campo oculto
        const hiddenField = document.getElementById('total-metros-hidden');
        if (hiddenField) {
            hiddenField.value = totalMetros.toFixed(2);
        }

        // Actualizar campo oculto de colores
        const coloresHidden = document.getElementById('colores-metros-hidden');
        if (coloresHidden) {
            const coloresObj = {};
            Object.entries(this.estado.coloresSeleccionados).forEach(([color, metros]) => {
                if (metros >= this.config.minCantidad) {
                    coloresObj[color] = metros;
                }
            });
            coloresHidden.value = JSON.stringify(coloresObj);
        }

        console.log(`📊 Recalculados: ${coloresConMetros} colores, ${totalMetros.toFixed(2)} m totales`);
        return { totalMetros, coloresConMetros };
    },

    // ===============================================
    // ACTUALIZACIÓN DE RESUMEN
    // ===============================================

    actualizarResumenVinil() {
        const { totalMetros, coloresConMetros } = this.recalcularTotales();
        const info = this.estado.disenoInfo;
        const alturaCm = info?.alto || 60;
        
        // Actualizar elementos del resumen
        this.actualizarElementoResumen('resumen-colores-seleccionados', coloresConMetros);
        this.actualizarElementoResumen('resumen-total-metros', `${totalMetros.toFixed(2)} m`);
        
        // Actualizar detalle por color
        const detalleElement = document.getElementById('resumen-detalle-colores');
        if (detalleElement) {
            if (coloresConMetros > 0) {
                let detalleHTML = '';
                
                Object.entries(this.estado.coloresSeleccionados).forEach(([color, metros]) => {
                    if (metros >= this.config.minCantidad) {
                        detalleHTML += `
                            <div class="detalle-color-linea">
                                <span class="detalle-color">${this.escapeHTML(color)}:</span>
                                <span class="detalle-metros">${alturaCm} cm × ${metros.toFixed(2)} m</span>
                            </div>
                        `;
                    }
                });
                
                detalleElement.innerHTML = detalleHTML;
            } else {
                detalleElement.innerHTML = '<div class="no-selection">Selecciona colores e ingresa los metros</div>';
            }
        }
    },

    actualizarElementoResumen(id, texto) {
        const elemento = document.getElementById(id);
        if (elemento) {
            elemento.textContent = texto;
        }
    },

    // ===============================================
    // FUNCIONES DE LIMPIEZA
    // ===============================================

    limpiarSeleccionesVinil() {
        // Limpiar estado
        this.estado.coloresSeleccionados = {};
        this.estado.totalMetros = 0;

        // Limpiar UI
        document.querySelectorAll('.color-option-metros').forEach(button => {
            button.classList.remove('selected');
        });
        
        document.querySelectorAll('.metros-container').forEach(container => {
            container.style.display = 'none';
        });
        
        document.querySelectorAll('.metros-input').forEach(input => {
            input.value = this.config.minCantidad.toFixed(2);
        });
        
        // Actualizar displays
        document.querySelectorAll('.metros-display').forEach(display => {
            const info = this.estado.disenoInfo;
            const alturaCm = info?.alto || 60;
            display.innerHTML = `<span class="altura-display">${alturaCm} cm × ${this.config.minCantidad.toFixed(2)} m</span>`;
            display.style.color = '#666';
            display.style.fontWeight = 'normal';
        });

        // Actualizar totales
        this.recalcularTotales();
        this.actualizarResumenVinil();
        
        console.log('🧹 Selecciones de vinil limpiadas');
    },

    // ===============================================
    // VALIDACIÓN
    // ===============================================

    validarFormularioVinil() {
        const { coloresConMetros, totalMetros } = this.recalcularTotales();
        
        if (coloresConMetros === 0) {
            this.mostrarErrorVinil('Selecciona al menos un color e ingresa los metros');
            return false;
        }

        // Verificar que cada color tenga al menos el mínimo
        let hayColoresInsuficientes = false;
        Object.entries(this.estado.coloresSeleccionados).forEach(([color, metros]) => {
            if (metros < this.config.minCantidad) {
                hayColoresInsuficientes = true;
                this.resaltarColorInsuficiente(color);
            }
        });

        if (hayColoresInsuficientes) {
            this.mostrarErrorVinil(`Cada color debe tener al menos ${this.config.minCantidad} metro(s)`);
            return false;
        }

        console.log('✅ Validación de vinil exitosa');
        return true;
    },

    resaltarColorInsuficiente(colorNombre) {
        const wrapper = document.querySelector(`.color-option-metros-wrapper[data-color-nombre="${colorNombre}"]`);
        if (wrapper) {
            wrapper.classList.add('insufficient');
            setTimeout(() => {
                wrapper.classList.remove('insufficient');
            }, 2000);
        }
    },

    // ===============================================
    // FUNCIONES DE DEBUG
    // ===============================================

    obtenerDatosVinilParaEnvio() {
        const modelo = document.getElementById('modelo-vinil-hidden')?.value || '';
        const totalMetros = this.estado.totalMetros;
        
        const coloresMetros = {};
        Object.entries(this.estado.coloresSeleccionados).forEach(([color, metros]) => {
            if (metros >= this.config.minCantidad) {
                coloresMetros[color] = metros;
            }
        });

        return {
            modelo,
            coloresMetros,
            totalMetros,
            tipoProducto: 'vinil',
            ancho_cm: this.estado.disenoInfo?.ancho || '',
            alto_cm: this.estado.disenoInfo?.alto || '',
            tipo_corte: this.estado.disenoInfo?.tipoCorte || '',
            id_corte: this.estado.disenoInfo?.idCorte || ''
        };
    },

    debugVinil() {
        const datos = this.obtenerDatosVinilParaEnvio();
        console.log('🔧 DEBUG Vinil:', datos);
        console.log('📊 Estado interno:', this.estado);
        return datos;
    }
};