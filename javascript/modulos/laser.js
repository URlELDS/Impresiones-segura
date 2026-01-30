// modulos/laser.js - VERSIÓN COMPLETA MEJORADA CON SOPORTE PARA INVITACIONES

export default {
    // ===============================================
    // CONFIGURACIÓN Y CONSTANTES MEJORADAS
    // ===============================================
    
    config: {
        maxHojas: 1000,
        minHojas: 1,
        tiposProductos: {
            ADHESIVO: 'adhesivo',
            OPALINA: 'opalina',
            COUCHE: 'couche',
            GENERICO: 'generico',
            INVITACIONES: 'invitaciones'
        },
        palabrasClave: {
            adhesivo: ['adhesivo', 'sticker', 'pegatina', 'vinil', 'etiqueta'],
            opalina: ['opalina', 'cartulina'],
            couche: ['couche', 'couché'],
            papel: ['papel', 'hoja', 'impresión', 'print'],
            invitaciones: ['invitacion', 'invitaciones', 'invit']
        },
        codigosLaser: [
            'IMPAPOPC', 'IMPAPOPC2', 'IMPAPOPC4', 'IMPAPCOC', 
            'IMPTARCRE', 'IMPVOLANT', 'IMPINVITA', 'IMINVITC3'
        ]
    },

    // ===============================================
    // FUNCIÓN PRINCIPAL MEJORADA
    // ===============================================

    generarSelectoresLaser(codigo) {
        console.log('💡 Generando selectores LASER para:', codigo);

        const data = window.modeloData?.[codigo];
        if (!data) {
            console.error('❌ No hay datos del modelo láser:', codigo);
            this.mostrarErrorLaser('⚠️ No se pudo cargar la configuración para este producto.');
            return;
        }

        console.log('🔍 Datos completos del modelo láser:', data);

        // DETECCIÓN MEJORADA CON ANÁLISIS DE BASE DE DATOS
        const tipoDetectado = this.detectarTipoPapelDesdeBD(data, codigo);
        console.log('🎯 Tipo láser detectado:', tipoDetectado);

        switch (tipoDetectado) {
            case 'INVITACIONES':
                this.generarSelectoresInvitaciones(codigo, data);
                break;
            case this.config.tiposProductos.ADHESIVO:
                this.generarSelectoresAdhesivo(codigo, data);
                break;
            case this.config.tiposProductos.OPALINA:
                this.generarSelectoresPapel(codigo, data, 'Opalina');
                break;
            case this.config.tiposProductos.COUCHE:
                this.generarSelectoresPapel(codigo, data, 'Couche');
                break;
            default:
                this.generarSelectoresPapel(codigo, data, 'Papel');
                break;
        }
    },

    // ===============================================
    // DETECCIÓN MEJORADA DESDE BASE DE DATOS
    // ===============================================

    detectarTipoPapelDesdeBD(data, codigo) {
        // 1. Detección por estructura de datos específica
        const tieneCantidadesYTamanos = Array.isArray(data.cantidades) && Array.isArray(data.tamanos);
        const tieneDatosPapel = data.impresion !== undefined || 
                               data.papel !== undefined || 
                               data.medida !== undefined ||
                               data.area_de_impresion !== undefined;

        // 2. Análisis del campo "papel" para determinar el tipo
        const tipoPapel = this.analizarCampoPapel(data.papel);
        
        // 3. Detección por palabras clave en nombre y código
        const textoBusqueda = (data.diseno_nombre + ' ' + codigo + ' ' + (data.papel || '')).toLowerCase();
        
        console.log('🔍 Análisis detallado papel:', {
            tieneCantidadesYTamanos,
            tieneDatosPapel,
            tipoPapel,
            textoBusqueda,
            campoPapel: data.papel,
            nombreProducto: data.diseno_nombre
        });

        // DETECCIÓN ESPECÍFICA PARA INVITACIONES
        const esInvitacion = textoBusqueda.includes('invitacion') || 
                            textoBusqueda.includes('invitaciones') ||
                            codigo.toLowerCase().includes('invit');
        
        if (esInvitacion) {
            console.log('💌 Producto detectado como INVITACIÓN');
            return 'INVITACIONES';
        }

        // PRIORIDAD DE DETECCIÓN
        if (tieneCantidadesYTamanos) {
            return this.config.tiposProductos.ADHESIVO;
        }
        
        if (tipoPapel === 'opalina') {
            return this.config.tiposProductos.OPALINA;
        }
        
        if (tipoPapel === 'couche') {
            return this.config.tiposProductos.COUCHE;
        }

        // Detección por palabras clave si el campo papel no es específico
        if (this.config.palabrasClave.opalina.some(palabra => textoBusqueda.includes(palabra))) {
            return this.config.tiposProductos.OPALINA;
        }
        
        if (this.config.palabrasClave.couche.some(palabra => textoBusqueda.includes(palabra))) {
            return this.config.tiposProductos.COUCHE;
        }

        // Si tiene datos de papel pero no se identifica el tipo, usar genérico
        if (tieneDatosPapel) {
            return this.config.tiposProductos.GENERICO;
        }

        console.log('⚠️ No se pudo detectar tipo específico, usando genérico');
        return this.config.tiposProductos.GENERICO;
    },

    analizarCampoPapel(campoPapel) {
        if (!campoPapel) return null;
        
        const papelLower = campoPapel.toLowerCase();
        
        if (papelLower.includes('opalina')) {
            return 'opalina';
        }
        
        if (papelLower.includes('couche') || papelLower.includes('couché')) {
            return 'couche';
        }
        
        return null;
    },

    // ===============================================
    // SELECTORES PARA INVITACIONES
    // ===============================================

    generarSelectoresInvitaciones(codigo, data) {
        console.log('💌 Generando interfaz para INVITACIONES:', data);

        const cantidades = Array.isArray(data.cantidades) ? data.cantidades : ['3', '6', '9', '12'];
        const tamanos = Array.isArray(data.tamanos) ? data.tamanos : ['1/3 carta', 'Media carta', 'Carta completa'];
        const cortes = data.cortes ? Object.values(data.cortes).map(c => c.nombre) : ['Sin corte', 'Con corte'];

        const htmlContent = [
            this.generarHeaderLaser('Invitaciones', data.diseno_nombre || codigo),
            this.generarSeccionCantidadTamanoInvitaciones(cantidades, tamanos),
            this.generarSeccionCantidadHojas(),
            this.generarSeccionCorteInvitaciones(cortes),
            this.generarResumenInvitaciones(data, codigo)
        ].join('');

        this.inyectarHTML(htmlContent, 'invitaciones');
    },

    generarSeccionCantidadTamanoInvitaciones(cantidades, tamanos) {
        return `
            <div class="cantidades-section-minimalista">
                <h3 class="titulo-cantidades-minimalista">Cantidad y Tamaño</h3>
                <div class="cantidades-lista-minimalista">
                    ${cantidades.map((cantidad, i) => {
                        const id = "cantidad_tamano_invitaciones_" + i;
                        const tamano = tamanos[i] ? tamanos[i] : "Tamaño estándar";
                        return `
                            <div class="cantidad-linea-minimalista">
                                <div class="cantidad-info">
                                    <div class="cantidad-numero-minimalista">${cantidad}</div>
                                    <div class="cantidad-texto-minimalista">${tamano}</div>
                                </div>
                                <input type="radio" 
                                    name="cantidad_laser" 
                                    id="${id}" 
                                    value="${cantidad}|${tamano}" 
                                    class="cantidad-radio-minimalista" 
                                    ${i === 0 ? 'checked' : ''}>
                                <label for="${id}" class="radio-label-minimalista">
                                    <div class="radio-circulo"></div>
                                </label>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    },

    generarSeccionCorteInvitaciones(cortes) {
        return `
            <div class="copias-section-minimalista">
                <h3 class="titulo-copias-minimalista">Configuración de corte</h3>
                <div class="copias-lista-minimalista">
                    ${cortes.map((nombre, i) => {
                        const id = "corte_invitaciones_" + i;
                        return `
                            <div class="copia-linea-minimalista">
                                <div class="copia-info">
                                    <div class="copia-nombre-minimalista">${nombre}</div>
                                </div>
                                <input type="radio" 
                                    name="tipo_corte" 
                                    id="${id}" 
                                    value="${nombre}" 
                                    class="copia-radio-minimalista" 
                                    ${i === 0 ? 'checked' : ''}>
                                <label for="${id}" class="radio-label-copias-minimalista">
                                    <div class="radio-circulo-copias"></div>
                                </label>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    },

    generarResumenInvitaciones(data, codigo) {
        return `
            <div class="resumen-section-minimalista">
                <div class="resumen-card-minimalista">
                    <h2>Resumen de Impresión - Invitaciones</h2>
                    <div class="resumen-contenido-minimalista">
                        <div class="resumen-linea-minimalista">
                            <span class="resumen-label">Producto</span>
                            <span class="resumen-valor">${data.diseno_nombre || codigo}</span>
                        </div>
                        <div class="resumen-linea-minimalista">
                            <span class="resumen-label">Invitaciones por hoja</span>
                            <span class="resumen-valor" id="resumen-cantidad-laser">-</span>
                        </div>
                        <div class="resumen-linea-minimalista">
                            <span class="resumen-label">Tamaño</span>
                            <span class="resumen-valor" id="resumen-tamano-laser">-</span>
                        </div>
                        <div class="resumen-linea-minimalista">
                            <span class="resumen-label">Corte</span>
                            <span class="resumen-valor" id="resumen-corte-laser">-</span>
                        </div>
                        <div class="resumen-linea-minimalista">
                            <span class="resumen-label">Hojas solicitadas</span>
                            <span class="resumen-valor" id="resumen-hojas-laser">1</span>
                        </div>
                        <div class="resumen-linea-minimalista total">
                            <span class="resumen-label">Total de invitaciones</span>
                            <span class="resumen-valor" id="resumen-total-laser">-</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    // ===============================================
    // SELECTORES PARA PAPEL (OPALINA, COUCHE, GENÉRICO)
    // ===============================================

    generarSelectoresPapel(codigo, data, tipoPapel) {
        console.log(`📄 Generando interfaz para ${tipoPapel.toUpperCase()}:`, data);

        const nombreDisplay = this.obtenerNombreDisplay(data, tipoPapel);
        
        const htmlContent = [
            this.generarHeaderLaser(`${tipoPapel} Láser`, nombreDisplay),
            this.generarInfoProductoPapel(data, tipoPapel),
            this.generarSeccionCantidadHojas(),
            this.generarResumenPapel(data, codigo, tipoPapel)
        ].join('');

        this.inyectarHTML(htmlContent, 'papel');
    },

    obtenerNombreDisplay(data, tipoPapel) {
        // Si hay un nombre específico en los datos, usarlo
        if (data.diseno_nombre) {
            return data.diseno_nombre;
        }
        
        // Si no, generar un nombre basado en el tipo de papel
        const tamaño = data.medida ? ` - ${data.medida}` : '';
        return `Impresión ${tipoPapel.toLowerCase()}${tamaño}`;
    },

    generarInfoProductoPapel(data, tipoPapel) {
        const especificaciones = this.obtenerEspecificacionesPapel(data);
        
        if (especificaciones.length === 0) {
            return `
                <div class="info-basica">
                    <h3>Impresión ${tipoPapel} Láser</h3>
                    <p>Producto de impresión digital en ${tipoPapel.toLowerCase()}</p>
                </div>
            `;
        }

        return `
            <div class="info-producto-section">
                <h3 class="titulo-info-minimalista">Especificaciones del Producto</h3>
                <div class="info-producto-lista">
                    ${especificaciones.map(item => `
                        <div class="info-linea">
                            <span class="info-label">${item.label}: </span>
                            <span class="info-valor">${item.valor}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },

    obtenerEspecificacionesPapel(data) {
        const camposEspecificos = [
            { campo: 'impresion', label: 'Impresión' },
            { campo: 'papel', label: 'Papel' },
            { campo: 'medida', label: 'Medida' },
            { campo: 'area_de_impresion', label: 'Área de Impresión' },
            { campo: 'tipo_papel', label: 'Tipo de Papel' },
            { campo: 'acabado', label: 'Acabado' },
            { campo: 'gramaje', label: 'Gramaje' }
        ];

        const especificaciones = camposEspecificos
            .filter(({ campo }) => data[campo] !== undefined && data[campo] !== null && data[campo] !== '')
            .map(({ campo, label }) => ({
                label: label,
                valor: data[campo]
            }));

        return especificaciones;
    },

    generarResumenPapel(data, codigo, tipoPapel) {
        const especificaciones = this.obtenerEspecificacionesPapel(data);
        const nombreProducto = this.obtenerNombreDisplay(data, tipoPapel);

        return `
            <div class="resumen-section-minimalista">
                <div class="resumen-card-minimalista">
                    <h2>Resumen de Impresión Láser - ${nombreProducto}</h2>
                    <div class="resumen-contenido-minimalista">
                        ${especificaciones.map(item => `
                            <div class="resumen-linea-minimalista">
                                <span class="resumen-label">${item.label}</span>
                                <span class="resumen-valor">${item.valor}</span>
                            </div>
                        `).join('')}
                        <div class="resumen-linea-minimalista total">
                            <span class="resumen-label">Hojas Solicitadas</span>
                            <span class="resumen-valor" id="resumen-hojas-papel">1</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    // ===============================================
    // SELECTORES PARA ADHESIVOS LÁSER
    // ===============================================

    generarSelectoresAdhesivo(codigo, data) {
        console.log('📋 Generando interfaz para ADHESIVO LÁSER:', data);

        const cantidades = Array.isArray(data.cantidades) ? data.cantidades : ['10', '25', '50', '100'];
        const tamanos = Array.isArray(data.tamanos) ? data.tamanos : ['10x10', '15x15', '20x20'];
        const cortes = data.cortes ? Object.values(data.cortes).map(c => c.nombre) : ['Corte estándar', 'Corte personalizado'];

        const htmlContent = [
            this.generarHeaderLaser('Adhesivo Láser', data.diseno_nombre || codigo),
            this.generarSeccionCantidadTamanoAdhesivo(cantidades, tamanos),
            this.generarSeccionCantidadHojas(),
            this.generarSeccionCorte(cortes),
            this.generarResumenAdhesivo(data, codigo)
        ].join('');

        this.inyectarHTML(htmlContent, 'adhesivo');
    },

    generarSeccionCantidadTamanoAdhesivo(cantidades, tamanos) {
        return `
            <div class="cantidades-section-minimalista">
                <h3 class="titulo-cantidades-minimalista">Cantidad y Tamaño</h3>
                <div class="cantidades-lista-minimalista">
                    ${cantidades.map((cantidad, i) => {
                        const id = "cantidad_tamano_" + i;
                        const tamano = tamanos[i] ? tamanos[i] + " cm" : "Tamaño estándar";
                        return `
                            <div class="cantidad-linea-minimalista">
                                <div class="cantidad-info">
                                    <div class="cantidad-numero-minimalista">${cantidad}</div>
                                    <div class="cantidad-texto-minimalista">${tamano}</div>
                                </div>
                                <input type="radio" 
                                    name="cantidad_laser" 
                                    id="${id}" 
                                    value="${cantidad}|${tamano}" 
                                    class="cantidad-radio-minimalista" 
                                    ${i === 0 ? 'checked' : ''}>
                                <label for="${id}" class="radio-label-minimalista">
                                    <div class="radio-circulo"></div>
                                </label>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    },

    generarSeccionCantidadHojas() {
        return `
            <div class="hojas-section-minimalista">
                <h3 class="titulo-hojas-minimalista">Cantidad de Hojas</h3>
                <input type="number" 
                    id="cantidad_hojas_laser" 
                    name="cantidad_hojas_laser" 
                    class="input-hojas-minimalista" 
                    min="${this.config.minHojas}" 
                    max="${this.config.maxHojas}"
                    value="1" 
                    placeholder="Ingresa la cantidad">
                <small class="texto-ayuda">Mínimo: ${this.config.minHojas} hoja - Máximo: ${this.config.maxHojas} hojas</small>
            </div>
        `;
    },

    generarSeccionCorte(cortes) {
        return `
            <div class="copias-section-minimalista">
                <h3 class="titulo-copias-minimalista">Configuración de corte</h3>
                <div class="copias-lista-minimalista">
                    ${cortes.map((nombre, i) => {
                        const id = "corte_" + i;
                        return `
                            <div class="copia-linea-minimalista">
                                <div class="copia-info">
                                    <div class="copia-nombre-minimalista">${nombre}</div>
                                </div>
                                <input type="radio" 
                                    name="tipo_corte" 
                                    id="${id}" 
                                    value="${nombre}" 
                                    class="copia-radio-minimalista" 
                                    ${i === 0 ? 'checked' : ''}>
                                <label for="${id}" class="radio-label-copias-minimalista">
                                    <div class="radio-circulo-copias"></div>
                                </label>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    },

    generarResumenAdhesivo(data, codigo) {
        return `
            <div class="resumen-section-minimalista">
                <div class="resumen-card-minimalista">
                    <h2>Resumen de Impresión Láser - Adhesivo</h2>
                    <div class="resumen-contenido-minimalista">
                        <div class="resumen-linea-minimalista">
                            <span class="resumen-label">Producto</span>
                            <span class="resumen-valor">${data.diseno_nombre || codigo}</span>
                        </div>
                        <div class="resumen-linea-minimalista">
                            <span class="resumen-label">Cantidad por hoja</span>
                            <span class="resumen-valor" id="resumen-cantidad-laser">-</span>
                        </div>
                        <div class="resumen-linea-minimalista">
                            <span class="resumen-label">Tamaño</span>
                            <span class="resumen-valor" id="resumen-tamano-laser">-</span>
                        </div>
                        <div class="resumen-linea-minimalista">
                            <span class="resumen-label">Corte</span>
                            <span class="resumen-valor" id="resumen-corte-laser">-</span>
                        </div>
                        <div class="resumen-linea-minimalista">
                            <span class="resumen-label">Hojas solicitadas</span>
                            <span class="resumen-valor" id="resumen-hojas-laser">1</span>
                        </div>
                        <div class="resumen-linea-minimalista total">
                            <span class="resumen-label">Total de piezas</span>
                            <span class="resumen-valor" id="resumen-total-laser">-</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    // ===============================================
    // FUNCIONES AUXILIARES REUTILIZABLES
    // ===============================================

    generarHeaderLaser(tipo, nombreProducto) {
        // Simplificar el título para Invitaciones
        let tituloMostrar = tipo;
        if (tipo === 'Invitaciones') {
            tituloMostrar = 'Invitaciones';
        }
        
        return `
            <div class="header-laser">
                <h1>${tituloMostrar}</h1>
                <p class="subtitulo-laser">${nombreProducto}</p>
                <div class="badge-laser">🖨️ Impresión Láser Digital</div>
            </div>
        `;
    },

    inyectarHTML(htmlContent, tipo) {
        const container = document.getElementById('opciones-dinamicas-laser');
        if (container) {
            container.innerHTML = htmlContent;
            
            switch (tipo) {
                case 'adhesivo':
                    this.inicializarListenersAdhesivo();
                    break;
                case 'papel':
                    this.inicializarListenersPapel();
                    break;
                case 'invitaciones':
                    this.inicializarListenersInvitaciones();
                    break;
            }
            
            console.log(`✅ Interfaz ${tipo} láser inyectada correctamente`);
        } else {
            console.error('❌ No se encontró el contenedor para láser');
            this.mostrarErrorLaser('No se pudo cargar la interfaz del producto.');
        }
    },

    // ===============================================
    // LISTENERS MEJORADOS
    // ===============================================

    inicializarListenersAdhesivo() {
        const radiosCantidad = document.querySelectorAll('input[name="cantidad_laser"]');
        const radiosCorte = document.querySelectorAll('input[name="tipo_corte"]');
        const inputHojas = document.getElementById('cantidad_hojas_laser');

        const actualizarResumen = () => {
            const cantidadYtamano = document.querySelector('input[name="cantidad_laser"]:checked')?.value || "-|-";
            const [cantidad, tamano] = cantidadYtamano.split("|");
            const corte = document.querySelector('input[name="tipo_corte"]:checked')?.value || "-";
            const hojas = parseInt(inputHojas.value) || 0;
            const total = hojas > 0 ? parseInt(cantidad) * hojas : "-";

            document.getElementById('resumen-cantidad-laser').textContent = cantidad || "-";
            document.getElementById('resumen-tamano-laser').textContent = tamano || "-";
            document.getElementById('resumen-corte-laser').textContent = corte || "-";
            document.getElementById('resumen-hojas-laser').textContent = hojas > 0 ? hojas : "-";
            document.getElementById('resumen-total-laser').textContent = total !== "-" ? this.formatearNumero(total) : "-";

            this.validarCantidadHojas(inputHojas);
        };

        radiosCantidad.forEach(radio => {
            radio.addEventListener('change', actualizarResumen);
        });

        radiosCorte.forEach(radio => {
            radio.addEventListener('change', actualizarResumen);
        });

        if (inputHojas) {
            inputHojas.addEventListener('input', actualizarResumen);
            inputHojas.addEventListener('change', actualizarResumen);
        }

        actualizarResumen();
    },

    inicializarListenersPapel() {
        const inputHojas = document.getElementById('cantidad_hojas_laser');
        
        if (inputHojas) {
            const actualizarResumen = () => {
                const hojas = parseInt(inputHojas.value) || 0;
                
                // Actualizar el resumen de papel
                const elementoResumen = document.getElementById('resumen-hojas-papel');
                if (elementoResumen) {
                    elementoResumen.textContent = hojas > 0 ? hojas : "-";
                }
                
                this.validarCantidadHojas(inputHojas);
            };

            inputHojas.addEventListener('input', actualizarResumen);
            inputHojas.addEventListener('change', actualizarResumen);
            actualizarResumen();
        }
    },

    inicializarListenersInvitaciones() {
        const radiosCantidad = document.querySelectorAll('input[name="cantidad_laser"]');
        const radiosCorte = document.querySelectorAll('input[name="tipo_corte"]');
        const inputHojas = document.getElementById('cantidad_hojas_laser');

        const actualizarResumen = () => {
            const cantidadYtamano = document.querySelector('input[name="cantidad_laser"]:checked')?.value || "-|-";
            const [cantidad, tamano] = cantidadYtamano.split("|");
            const corte = document.querySelector('input[name="tipo_corte"]:checked')?.value || "-";
            const hojas = parseInt(inputHojas.value) || 0;
            const total = hojas > 0 ? parseInt(cantidad) * hojas : "-";

            document.getElementById('resumen-cantidad-laser').textContent = cantidad || "-";
            document.getElementById('resumen-tamano-laser').textContent = tamano || "-";
            document.getElementById('resumen-corte-laser').textContent = corte || "-";
            document.getElementById('resumen-hojas-laser').textContent = hojas > 0 ? hojas : "-";
            document.getElementById('resumen-total-laser').textContent = total !== "-" ? this.formatearNumero(total) : "-";

            this.validarCantidadHojas(inputHojas);
        };

        radiosCantidad.forEach(radio => {
            radio.addEventListener('change', actualizarResumen);
        });

        radiosCorte.forEach(radio => {
            radio.addEventListener('change', actualizarResumen);
        });

        if (inputHojas) {
            inputHojas.addEventListener('input', actualizarResumen);
            inputHojas.addEventListener('change', actualizarResumen);
        }

        actualizarResumen();
    },

    // ===============================================
    // FUNCIONES DE VALIDACIÓN
    // ===============================================

    validarCantidadHojas(inputElement) {
        if (!inputElement) return false;
        
        const valor = parseInt(inputElement.value) || 0;
        
        if (valor < this.config.minHojas) {
            inputElement.style.borderColor = '#dc3545';
            inputElement.style.backgroundColor = '#f8d7da';
            return false;
        } else if (valor > this.config.maxHojas) {
            inputElement.style.borderColor = '#ffc107';
            inputElement.style.backgroundColor = '#fff3cd';
            return false;
        } else {
            inputElement.style.borderColor = '#28a745';
            inputElement.style.backgroundColor = '';
            return true;
        }
    },

    validarFormularioLaser() {
        console.log('🔍 Validando formulario láser...');
        
        const inputHojas = document.getElementById('cantidad_hojas_laser');
        if (!inputHojas) {
            this.mostrarErrorLaser('No se encontró el campo de cantidad de hojas');
            return false;
        }

        const hojasValue = parseInt(inputHojas.value) || 0;
        
        if (hojasValue < this.config.minHojas) {
            this.mostrarErrorLaser(`Ingresa una cantidad válida de hojas (mínimo ${this.config.minHojas})`, inputHojas);
            inputHojas.focus();
            return false;
        }

        if (hojasValue > this.config.maxHojas) {
            this.mostrarErrorLaser(`La cantidad máxima permitida es ${this.config.maxHojas} hojas`, inputHojas);
            inputHojas.focus();
            return false;
        }

        // Validar selección de cantidad/tamaño para adhesivos
        const cantidadSeleccionada = document.querySelector('input[name="cantidad_laser"]:checked');
        if (!cantidadSeleccionada && document.querySelector('input[name="cantidad_laser"]')) {
            this.mostrarErrorLaser('Selecciona una cantidad y tamaño', document.querySelector('.cantidades-section-minimalista'));
            return false;
        }

        // Validar selección de corte para adhesivos
        const corteSeleccionado = document.querySelector('input[name="tipo_corte"]:checked');
        if (!corteSeleccionado && document.querySelector('input[name="tipo_corte"]')) {
            this.mostrarErrorLaser('Selecciona un tipo de corte', document.querySelector('.copias-section-minimalista'));
            return false;
        }

        console.log('✅ Validación láser exitosa');
        return true;
    },

    // ===============================================
    // FUNCIONES DE UI Y HELPERS
    // ===============================================

    mostrarErrorLaser(mensaje, elemento = null) {
        console.error('❌ Error láser:', mensaje);
        
        const errorHTML = `
            <div class="error-laser-message">
                <div class="error-icon">⚠️</div>
                <div class="error-content">
                    <strong>Error en configuración láser:</strong>
                    <p>${mensaje}</p>
                </div>
            </div>
        `;

        if (elemento) {
            elemento.style.border = '2px solid #dc3545';
            elemento.style.borderRadius = '4px';
            elemento.insertAdjacentHTML('afterend', errorHTML);
            
            // Auto-eliminar el error después de 5 segundos
            setTimeout(() => {
                const errorMsg = elemento.nextElementSibling;
                if (errorMsg && errorMsg.classList.contains('error-laser-message')) {
                    errorMsg.remove();
                }
            }, 5000);
        } else {
            const container = document.getElementById('opciones-dinamicas-laser');
            if (container) {
                container.innerHTML = errorHTML;
            }
        }
    },

    limpiarErroresLaser() {
        document.querySelectorAll('.error-laser-message').forEach(el => {
            el.remove();
        });
        
        document.querySelectorAll('input, select').forEach(el => {
            el.style.borderColor = '';
            el.style.backgroundColor = '';
        });
    },

    formatearNumero(numero) {
        return new Intl.NumberFormat('es-MX').format(numero);
    },

    // ===============================================
    // FUNCIONES DE PROCESAMIENTO DE DATOS
    // ===============================================

    obtenerDatosLaser() {
        const datos = {
            tipo: this.detectarTipoLaser(),
            cantidadHojas: parseInt(document.getElementById('cantidad_hojas_laser')?.value) || 0
        };

        if (datos.tipo === 'adhesivo' || datos.tipo === 'invitaciones') {
            const cantidadYtamano = document.querySelector('input[name="cantidad_laser"]:checked')?.value || "";
            const [cantidad, tamano] = cantidadYtamano.split("|");
            datos.cantidadPorHoja = parseInt(cantidad) || 0;
            datos.tamano = tamano || "";
            datos.corte = document.querySelector('input[name="tipo_corte"]:checked')?.value || "";
            datos.totalPiezas = datos.cantidadHojas * datos.cantidadPorHoja;
        }

        return datos;
    },

    detectarTipoLaser() {
        const container = document.getElementById('opciones-dinamicas-laser');
        if (!container) return 'generico';
        
        // Verificar si es invitaciones por el texto en el header
        const headerText = container.querySelector('h1')?.textContent || '';
        
        if (headerText.includes('Invitaciones')) {
            return 'invitaciones';
        } else if (document.querySelector('input[name="cantidad_laser"]')) {
            return 'adhesivo';
        } else if (document.querySelector('.info-producto-section')) {
            return 'papel';
        }
        return 'generico';
    },

    formatearDatosParaEnvio() {
        const datos = this.obtenerDatosLaser();
        const formData = new FormData();

        formData.append('tipo_laser', datos.tipo);
        formData.append('cantidad_hojas', datos.cantidadHojas);

        if (datos.tipo === 'adhesivo' || datos.tipo === 'invitaciones') {
            formData.append('cantidad_por_hoja', datos.cantidadPorHoja);
            formData.append('tamano', datos.tamano);
            formData.append('tipo_corte', datos.corte);
            formData.append('total_piezas', datos.totalPiezas);
        }

        return formData;
    },

    // ===============================================
    // FUNCIONES DE DEBUG Y DIAGNÓSTICO
    // ===============================================

    debugLaserCompleto(codigo) {
        const data = window.modeloData?.[codigo];
        if (!data) {
            console.error('❌ No hay datos para:', codigo);
            return null;
        }

        const analisis = {
            codigo: codigo,
            datos: data,
            tipoDetectado: this.detectarTipoPapelDesdeBD(data, codigo),
            campoPapel: data.papel,
            tipoPapelAnalizado: this.analizarCampoPapel(data.papel),
            nombreProducto: data.diseno_nombre,
            camposDisponibles: Object.keys(data),
            palabrasClaveEncontradas: this.buscarPalabrasClave(data, codigo)
        };

        console.log('🔧 DEBUG COMPLETO Láser:', analisis);
        return analisis;
    },

    buscarPalabrasClave(data, codigo) {
        const textoBusqueda = (data.diseno_nombre + ' ' + codigo + ' ' + (data.papel || '')).toLowerCase();
        const encontradas = {};

        for (const [tipo, palabras] of Object.entries(this.config.palabrasClave)) {
            encontradas[tipo] = palabras.filter(palabra => 
                textoBusqueda.includes(palabra)
            );
        }

        return encontradas;
    },

    debugLaser() {
        const datos = this.obtenerDatosLaser();
        console.log('🔧 DEBUG Láser:', datos);
        return datos;
    },

    // ===============================================
    // FUNCIONES DE RESET Y LIMPIEZA
    // ===============================================

    resetFormularioLaser() {
        const inputHojas = document.getElementById('cantidad_hojas_laser');
        if (inputHojas) {
            inputHojas.value = '1';
        }

        const primerRadioCantidad = document.querySelector('input[name="cantidad_laser"]');
        if (primerRadioCantidad) {
            primerRadioCantidad.checked = true;
        }

        const primerRadioCorte = document.querySelector('input[name="tipo_corte"]');
        if (primerRadioCorte) {
            primerRadioCorte.checked = true;
        }

        this.limpiarErroresLaser();
        
        if (document.querySelector('input[name="cantidad_laser"]')) {
            const headerText = document.querySelector('.header-laser h1')?.textContent || '';
            if (headerText.includes('Invitaciones')) {
                this.inicializarListenersInvitaciones();
            } else {
                this.inicializarListenersAdhesivo();
            }
        } else {
            this.inicializarListenersPapel();
        }
    },

    // ===============================================
    // FUNCIONES DE DESTRUCCIÓN
    // ===============================================

    destruir() {
        const inputHojas = document.getElementById('cantidad_hojas_laser');
        if (inputHojas) {
            inputHojas.replaceWith(inputHojas.cloneNode(true));
        }

        this.limpiarErroresLaser();
        console.log('🧹 Módulo láser limpiado');
    },

    // ===============================================
    // FUNCIONES DE COMPATIBILIDAD
    // ===============================================

    esCompatibleConModelo(data) {
        return (data.cantidades !== undefined && data.tamanos !== undefined) || 
               (data.impresion !== undefined || data.papel !== undefined || data.medida !== undefined) ||
               (data.tipo && data.tipo.toLowerCase().includes('laser')) ||
               this.config.codigosLaser.includes(data.codigo);
    },

    obtenerTipoProducto(data) {
        const textoBusqueda = (data.diseno_nombre + ' ' + data.codigo + ' ' + (data.papel || '')).toLowerCase();
        
        // Primero verificar si es invitación
        if (textoBusqueda.includes('invitacion') || textoBusqueda.includes('invitaciones')) {
            return 'invitaciones';
        } else if (data.cantidades !== undefined && data.tamanos !== undefined) {
            return 'adhesivo';
        } else if (data.impresion !== undefined || data.papel !== undefined) {
            return 'papel';
        }
        return 'generico';
    }
};