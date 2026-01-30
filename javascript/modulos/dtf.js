// modulos/dtf.js - Sistema de Impresión DTF (Direct to Film) con campos básicos

export default {
    // ===============================================
    // CONFIGURACIÓN Y CONSTANTES
    // ===============================================
    
    config: {
        tipos_dtf: {
            'textil': {
                nombre: 'DTF Textil',
                descripcion: 'Para estampado en playeras, textiles, gorras, etc.',
                tamanoMaximo: '58x250 cm',
                colores_disponibles: ['Full Color CMYK'],
                archivos_aceptados: ['PDF', 'PNG'],
                resolucion: '300 DPI',
                modo_color: 'CMYK',
                min_largo: 1,
                max_largo: 250
            },
            'uv': {
                nombre: 'DTF UV',
                descripcion: 'Para materiales rígidos y especiales',
                tamanoMaximo: '28x48 cm',
                colores_disponibles: ['Full Color CMYK'],
                archivos_aceptados: ['PDF', 'PNG'],
                resolucion: '300 DPI',
                modo_color: 'CMYK',
                min_largo: 1,
                max_largo: 40
            }
        },
        
        // Plantillas de información por tipo de DTF
        plantillas_info: {
            'uv': {
                tipo_archivo: 'Solo se aceptarán archivos en PDF o PNG. Si se repetirá el archivo tendrán que enviarlo de la siguiente manera: (3) 28 x 48 o (3 veces) 28 x 48.',
                correo_envio: 'Solamente se aceptarán archivos por correo impre.segura@gmail.com (a excepción de casos justificados sería por WhatsApp).',
                resolucion: 'La resolución recomendada es de 300 DPI para una óptima calidad.',
                modo_color: 'El formato de color debe ser únicamente CMYK.',
                cantidad: 'Para la cantidad de veces que se repetirá la impresión, guardar el archivo de la siguiente manera: (número de veces a imprimir) ancho x largo. Ejemplo: (3) 28 x 28. Se imprimirá 3 veces el diseño de 28 cm por 48 cm.',
                horario: 'Respetar el horario establecido de impresión.',
                urgencia: 'Se aceptará imprimir DTF urgente siempre y cuando su metraje sea mínimo de 3 metros en un horario de 11:00 a.m. - 3:00 p.m.',
                nota_adicional: 'Es importante respetar todos estos puntos; en caso de que no, no nos hacemos responsables si su DTF tiene fallas en color, medida o cualquiera de las recomendaciones que mencionamos.'
            },
            'textil': {
                tipo_archivo: 'Solo se aceptarán archivos en PDF o PNG. Si se repetirá el archivo tendrán que enviarlo de la siguiente manera: (3) 58 x 100 o (3 veces) 58 x 100.',
                correo_envio: 'Solamente se aceptarán archivos por correo impre.segura@gmail.com (a excepción de casos justificados sería por WhatsApp).',
                resolucion: 'La resolución recomendada es de 300 DPI para una óptima calidad.',
                modo_color: 'El formato de color debe ser únicamente CMYK.',
                cantidad: 'Para la cantidad de veces que se repetirá la impresión, guardar el archivo de la siguiente manera: (número de veces a imprimir) ancho x largo. Ejemplo: (3) 58 x 100. Se imprimirá 3 veces el diseño de 58 cm por 100 cm.',
                horario: 'Respetar el horario establecido de impresión.',
                urgencia: 'Se aceptará imprimir DTF urgente siempre y cuando su metraje sea mínimo de 3 metros en un horario de 11:00 a.m. - 3:00 p.m.',
                nota_adicional: 'Es importante respetar todos estos puntos; en caso de que no, no nos hacemos responsables si su DTF tiene fallas en color, medida o cualquiera de las recomendaciones que mencionamos.'
            }
        }
    },

    // ===============================================
    // ESTADO INTERNO DEL MÓDULO
    // ===============================================
    
    estado: {
        inicializado: false,
        listenersActivos: false,
        modeloActual: null,
        contenedorActual: null,
        eventosRegistrados: new Map(),
        
        // Nuevo estado para valores de DTF
        valoresActuales: {
            largo: '',
            veces: 1
        }
    },

    // ===============================================
    // FUNCIÓN PRINCIPAL
    // ===============================================

    generarSelectoresDTF(codigo) {
        console.log('🎨 Generando selectores DTF para:', codigo);
        
        // Verificar si ya está inicializado para este modelo
        if (this.estado.inicializado && this.estado.modeloActual === codigo) {
            console.log('⏭️  DTF ya inicializado para este modelo, omitiendo...');
            return;
        }
        
        // Verificar si hay un contenedor activo diferente
        if (this.estado.contenedorActual && this.estado.modeloActual !== codigo) {
            console.log('🔄 Cambiando de modelo DTF, limpiando estado anterior...');
            this.limpiarEstadoAnterior();
        }
        
        const data = window.modeloData?.[codigo];
        if (!data) {
            console.error('❌ No hay datos del modelo DTF:', codigo);
            this.mostrarErrorDTF('⚠️ No se pudo cargar la configuración para este producto.');
            return;
        }

        console.log('🔍 Datos completos del modelo DTF:', data);

        // Determinar tipo de DTF
        const tipoDTF = this.detectarTipoDTF(codigo, data);
        console.log('🎯 Tipo de DTF detectado:', tipoDTF);

        // Obtener contenedor
        const container = this.obtenerContenedorDTF();
        if (!container) {
            console.error('❌ No se encontró contenedor para DTF');
            return;
        }
        
        // Actualizar estado
        this.estado.modeloActual = codigo;
        this.estado.contenedorActual = container;
        
        // Limpiar contenedor antes de agregar contenido nuevo
        this.limpiarContenedor(container);

        try {
            this.generarSelectoresDTFCompleto(codigo, data, tipoDTF, container);
            
            // Marcar como inicializado después de éxito
            this.estado.inicializado = true;
            
        } catch (error) {
            console.error('❌ Error generando selectores DTF:', error);
            this.estado.inicializado = false;
            this.mostrarErrorDTF('⚠️ Error al cargar la configuración: ' + error.message, container);
        }
    },
    
    // ===============================================
    // FUNCIONES DE CONTROL DE ESTADO
    // ===============================================
    
    limpiarEstadoAnterior() {
        console.log('🧹 Limpiando estado DTF anterior...');
        
        // Limpiar listeners específicos
        if (this.estado.eventosRegistrados.size > 0) {
            this.estado.eventosRegistrados.forEach((listenerInfo, elementId) => {
                const element = document.getElementById(elementId);
                if (element && listenerInfo.eventType && listenerInfo.handler) {
                    element.removeEventListener(listenerInfo.eventType, listenerInfo.handler);
                }
            });
            this.estado.eventosRegistrados.clear();
        }
        
        // Limpiar estado de valores
        this.estado.valoresActuales = {
            largo: '',
            veces: 1
        };
        
        // Limpiar contenedor
        if (this.estado.contenedorActual) {
            this.limpiarContenedor(this.estado.contenedorActual);
        }
        
        // Resetear estado
        this.estado.inicializado = false;
        this.estado.listenersActivos = false;
        this.estado.contenedorActual = null;
        this.estado.modeloActual = null;
    },
    
    limpiarContenedor(container) {
        if (container && container.innerHTML) {
            container.innerHTML = '';
        }
    },

    detectarTipoDTF(codigo, data) {
        if (this.estado.modeloActual === codigo && window._dtfTipoCache) {
            return window._dtfTipoCache;
        }
        
        try {
            const codigoLower = codigo.toLowerCase();
            const nombreLower = (data.diseno_nombre || '').toLowerCase();
            const tipoData = (data.tipo || '').toLowerCase();

            let tipo = 'textil';
            
            if (codigoLower.includes('tex') || codigoLower.includes('textil') || 
                codigoLower.includes('tft') || codigo === 'IMPDTFTEX') {
                tipo = 'textil';
            } else if (codigoLower.includes('uv') || codigo === 'IMPDTFUV') {
                tipo = 'uv';
            } else if (nombreLower.includes('textil')) {
                tipo = 'textil';
            } else if (nombreLower.includes('uv')) {
                tipo = 'uv';
            } else if (tipoData.includes('textil')) {
                tipo = 'textil';
            } else if (tipoData.includes('uv')) {
                tipo = 'uv';
            }
            
            window._dtfTipoCache = tipo;
            return tipo;
            
        } catch (error) {
            console.error('❌ Error detectando tipo de DTF:', error);
            return 'textil';
        }
    },

    obtenerContenedorDTF() {
        try {
            if (this.estado.contenedorActual && document.body.contains(this.estado.contenedorActual)) {
                return this.estado.contenedorActual;
            }
            
            const selectores = [
                '#opciones-dinamicas-dtf',
                '.formulario-dinamico',
                '.formulario',
                '#dtf-container-temp'
            ];
            
            let container = null;
            for (const selector of selectores) {
                container = document.querySelector(selector);
                if (container) break;
            }
            
            if (!container) {
                container = document.createElement('div');
                container.id = 'dtf-container-temp';
                container.style.display = 'none';
                
                const form = document.querySelector('#solicitudForm') || 
                             document.querySelector('form') || 
                             document.querySelector('.form-container');
                
                if (form) {
                    form.appendChild(container);
                } else {
                    document.body.appendChild(container);
                }
            }
            
            return container;
        } catch (error) {
            console.error('❌ Error obteniendo contenedor DTF:', error);
            return document.body;
        }
    },

    // ===============================================
    // GENERACIÓN DE INTERFAZ CON CAMPOS SOLICITADOS
    // ===============================================

    generarSelectoresDTFCompleto(codigo, data, tipoDTF, container) {
        try {
            if (!container) {
                throw new Error('No se proporcionó contenedor para DTF');
            }
            
            const configDTF = this.config.tipos_dtf[tipoDTF];
            const infoDTF = this.config.plantillas_info[tipoDTF];
            
            if (!configDTF || !infoDTF) {
                throw new Error('Configuración no encontrada para DTF tipo: ' + tipoDTF);
            }
            
            // Crear campos ocultos
            this.crearCamposOcultosDTF(configDTF, tipoDTF, container);

            const html = `
                <div class="dtf-configuration" id="dtf-config-${codigo}" 
                     style="border: 2px solid #6f42c1; border-radius: 10px; padding: 20px; margin: 20px 0; background: #f8f9fa;">
                    
                    <!-- Encabezado -->
                    <div class="dtf-header" style="text-align: center; margin-bottom: 25px;">
                        <h3 style="color: #6f42c1; margin-bottom: 10px;">
                            🎨 ${configDTF.nombre} - ${data.diseno_nombre || codigo}
                        </h3>
                        <p style="color: #6c757d; font-size: 14px; margin: 0;">${configDTF.descripcion}</p>
                    </div>
                    
                    <!-- Especificaciones principales -->
                    <div class="specs-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; margin-bottom: 25px;">
                        <div class="spec-item" style="background: white; padding: 15px; border-radius: 8px; border-left: 4px solid #6f42c1;">
                            <div style="font-size: 12px; color: #6c757d; margin-bottom: 5px;">📏 Tamaño máximo</div>
                            <div style="font-weight: 600; color: #495057;">${configDTF.tamanoMaximo}</div>
                        </div>
                        <div class="spec-item" style="background: white; padding: 15px; border-radius: 8px; border-left: 4px solid #6f42c1;">
                            <div style="font-size: 12px; color: #6c757d; margin-bottom: 5px;">🎨 Colores</div>
                            <div style="font-weight: 600; color: #495057;">${configDTF.colores_disponibles.join(', ')}</div>
                        </div>
                        <div class="spec-item" style="background: white; padding: 15px; border-radius: 8px; border-left: 4px solid #6f42c1;">
                            <div style="font-size: 12px; color: #6c757d; margin-bottom: 5px;">🖼️ Formatos</div>
                            <div style="font-weight: 600; color: #495057;">${configDTF.archivos_aceptados.join(', ')}</div>
                        </div>
                        <div class="spec-item" style="background: white; padding: 15px; border-radius: 8px; border-left: 4px solid #6f42c1;">
                            <div style="font-size: 12px; color: #6c757d; margin-bottom: 5px;">📐 Resolución</div>
                            <div style="font-weight: 600; color: #495057;">${configDTF.resolucion}</div>
                        </div>
                    </div>
                    
                    <!-- 📏 CAMPOS SOLICITADOS: Medidas y Cantidad -->
                    <div class="dtf-medidas-section" style="background: white; padding: 25px; border-radius: 10px; margin-bottom: 25px; border: 1px solid #e0e0e0;">
                        <h4 style="color: #495057; margin-bottom: 20px; display: flex; align-items: center; gap: 10px;">
                            <span style="font-size: 20px;">📏</span>
                            Medidas y Cantidad de Impresión
                        </h4>
                        
                        <div style="display: grid; gap: 25px;">
                            <!-- Campo de Largo en cm -->
                            <div class="dtf-input-group">
                                <label for="dtf_largo_cm" style="display: block; margin-bottom: 10px; font-weight: 600; color: #495057;">
                                    <span style="color: #dc3545;">*</span> Largo del diseño (centímetros):
                                </label>
                                <div style="position: relative;">
                                    <input type="number" 
                                           id="dtf_largo_cm" 
                                           name="dtf_largo_cm"
                                           min="${configDTF.min_largo}"
                                           max="${configDTF.max_largo}"
                                           step="0.1"
                                           required
                                           style="width: 100%; padding: 12px 40px 12px 15px; border: 2px solid #dee2e6; border-radius: 8px; font-size: 16px;"
                                           placeholder="Ej: 30.5"
                                           onchange="dtfModule.actualizarValor('largo', this.value)">
                                    <span style="position: absolute; right: 15px; top: 50%; transform: translateY(-50%); color: #6c757d; font-weight: 500;">
                                        cm
                                    </span>
                                </div>
                                <small style="display: block; margin-top: 8px; color: #6c757d; font-size: 12px;">
                                    Mínimo: ${configDTF.min_largo} cm | Máximo: ${configDTF.max_largo} cm
                                </small>
                            </div>
                            
                            <!-- Campo de Cantidad de veces -->
                            <div class="dtf-input-group">
                                <label for="dtf_veces_imprimir" style="display: block; margin-bottom: 10px; font-weight: 600; color: #495057;">
                                    <span style="color: #dc3545;">*</span> ¿Cuántas veces se va a imprimir?:
                                </label>
                                <div style="position: relative;">
                                    <input type="number" 
                                           id="dtf_veces_imprimir" 
                                           name="dtf_veces_imprimir"
                                           min="1"
                                           max="1000"
                                           step="1"
                                           value="1"
                                           required
                                           style="width: 100%; padding: 12px 40px 12px 15px; border: 2px solid #dee2e6; border-radius: 8px; font-size: 16px;"
                                           onchange="dtfModule.actualizarValor('veces', this.value)">
                                    <span style="position: absolute; right: 15px; top: 50%; transform: translateY(-50%); color: #6c757d; font-weight: 500;">
                                        veces
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Información importante -->
                    <div class="important-info" style="background: #e9f7fe; padding: 20px; border-radius: 10px; border-left: 4px solid #17a2b8; margin-bottom: 25px;">
                        <h4 style="color: #17a2b8; margin-bottom: 15px;">ℹ️ Información importante para DTF</h4>
                        
                        <div style="display: grid; gap: 12px;">
                            <div class="info-item" style="display: flex; align-items: flex-start; gap: 10px;">
                                <span style="color: #17a2b8;">📁</span>
                                <div>
                                    <strong style="color: #495057;">Tipo de archivo:</strong>
                                    <p style="margin: 5px 0 0 0; color: #6c757d; font-size: 14px;">${infoDTF.tipo_archivo}</p>
                                </div>
                            </div>
                            
                            <div class="info-item" style="display: flex; align-items: flex-start; gap: 10px;">
                                <span style="color: #17a2b8;">📧</span>
                                <div>
                                    <strong style="color: #495057;">Envío de archivos:</strong>
                                    <p style="margin: 5px 0 0 0; color: #6c757d; font-size: 14px;">${infoDTF.correo_envio}</p>
                                </div>
                            </div>
                            
                            <div class="info-item" style="display: flex; align-items: flex-start; gap: 10px;">
                                <span style="color: #17a2b8;">🖼️</span>
                                <div>
                                    <strong style="color: #495057;">Resolución y color:</strong>
                                    <p style="margin: 5px 0 0 0; color: #6c757d; font-size: 14px;">
                                        ${infoDTF.resolucion} | ${infoDTF.modo_color}
                                    </p>
                                </div>
                            </div>
                            
                            <div class="info-item" style="display: flex; align-items: flex-start; gap: 10px;">
                                <span style="color: #17a2b8;">🔢</span>
                                <div>
                                    <strong style="color: #495057;">Cantidad de impresiones:</strong>
                                    <p style="margin: 5px 0 0 0; color: #6c757d; font-size: 14px;">${infoDTF.cantidad}</p>
                                </div>
                            </div>
                            
                            <div class="info-item" style="display: flex; align-items: flex-start; gap: 10px;">
                                <span style="color: #17a2b8;">⚠️</span>
                                <div>
                                    <strong style="color: #495057;">Nota adicional:</strong>
                                    <p style="margin: 5px 0 0 0; color: #6c757d; font-size: 14px;">${infoDTF.nota_adicional}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Resumen del pedido -->
                    <div class="summary-section" style="background: white; padding: 20px; border-radius: 10px; border: 2px solid #6f42c1; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                        <h4 style="color: #6f42c1; margin-bottom: 20px; text-align: center;">📋 Resumen del Pedido DTF</h4>
                        
                        <div class="summary-content" style="display: grid; gap: 15px;">
                            <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px; background: #f8f9fa; border-radius: 8px;">
                                <span style="font-weight: 600; color: #495057;">Tipo de DTF:</span>
                                <span id="resumen-tipo-dtf" style="color: #6f42c1; font-weight: 600;">${configDTF.nombre}</span>
                            </div>
                            
                            <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px; background: #f8f9fa; border-radius: 8px;">
                                <span style="font-weight: 600; color: #495057;">Tamaño máximo:</span>
                                <span style="color: #495057; font-weight: 600;">${configDTF.tamanoMaximo}</span>
                            </div>
                            
                            <div id="dtf-resumen-medidas" style="padding: 15px; background: #e8f5e8; border-radius: 8px; border: 1px solid #28a745;">
                                <div style="font-weight: 600; color: #28a745; margin-bottom: 10px;">📏 Medidas y cantidad:</div>
                                <div style="text-align: center; color: #495057;">
                                    Complete los campos para ver el resumen
                                </div>
                            </div>
                            
                            <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px; background: #f8f9fa; border-radius: 8px;">
                                <span style="font-weight: 600; color: #495057;">Formatos aceptados:</span>
                                <span style="color: #495057; font-weight: 600;">${configDTF.archivos_aceptados.join(', ')}</span>
                            </div>
                            
                            <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px; background: #f8f9fa; border-radius: 8px;">
                                <span style="font-weight: 600; color: #495057;">Resolución:</span>
                                <span style="color: #495057; font-weight: 600;">${configDTF.resolucion}</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;

            container.innerHTML = html;
            console.log('✅ HTML de DTF inyectado con campos básicos');
            
            // Inicializar listeners
            setTimeout(() => {
                this.inicializarListenersDTF();
                console.log('✅ Listeners de DTF inicializados');
            }, 100);
            
        } catch (error) {
            console.error('❌ Error generando selectores DTF:', error);
            this.mostrarErrorDTF(`Error al generar configuración: ${error.message}`, container);
        }
    },

    // ===============================================
    // FUNCIONES PARA MANEJAR CAMPOS
    // ===============================================

    actualizarValor(campo, valor) {
        console.log(`📝 Actualizando ${campo}:`, valor);
        
        // Actualizar estado
        this.estado.valoresActuales[campo] = valor;
        
        // Actualizar campo oculto correspondiente
        const campoId = `dtf_${campo}_valor`;
        let campoOculto = document.getElementById(campoId);
        
        if (!campoOculto) {
            campoOculto = document.createElement('input');
            campoOculto.type = 'hidden';
            campoOculto.id = campoId;
            campoOculto.name = campoId;
            
            const contenedor = this.estado.contenedorActual?.parentNode || document.body;
            if (contenedor) {
                contenedor.appendChild(campoOculto);
            }
        }
        
        campoOculto.value = valor;
        
        // Actualizar resumen
        this.actualizarResumenMedidas();
    },

    actualizarResumenMedidas() {
        const container = document.getElementById('dtf-resumen-medidas');
        if (!container) return;
        
        const valores = this.estado.valoresActuales;
        
        if (!valores.largo && !valores.veces) {
            container.innerHTML = `
                <div style="font-weight: 600; color: #28a745; margin-bottom: 10px;">📏 Medidas y cantidad:</div>
                <div style="text-align: center; color: #495057;">
                    Complete los campos para ver el resumen
                </div>
            `;
            return;
        }
        
        let contenido = '';
        
        if (valores.largo) {
            contenido += `
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                    <span style="font-weight: 600; color: #495057;">Largo:</span>
                    <span style="color: #495057; font-weight: 600;">${valores.largo} cm</span>
                </div>
            `;
        }
        
        if (valores.veces) {
            contenido += `
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-weight: 600; color: #495057;">Cantidad:</span>
                    <span style="color: #495057; font-weight: 600;">${valores.veces} ${valores.veces == 1 ? 'vez' : 'veces'}</span>
                </div>
            `;
        }
        
        container.innerHTML = `
            <div style="font-weight: 600; color: #28a745; margin-bottom: 10px;">📏 Medidas y cantidad:</div>
            <div style="display: grid; gap: 8px;">
                ${contenido}
            </div>
        `;
    },

    // ===============================================
    // FUNCIONES AUXILIARES
    // ===============================================

    crearCamposOcultosDTF(configDTF, tipoDTF, container) {
        const campos = [
            { id: 'tipo_dtf', value: tipoDTF },
            { id: 'material_dtf', value: configDTF.nombre },
            { id: 'tamano_maximo_dtf', value: configDTF.tamanoMaximo },
            { id: 'archivos_aceptados_dtf', value: configDTF.archivos_aceptados.join(',') },
            { id: 'resolucion_dtf', value: configDTF.resolucion },
            { id: 'modo_color_dtf', value: configDTF.modo_color },
            { id: 'dtf_largo_valor', value: '' },
            { id: 'dtf_veces_valor', value: '1' }
        ];

        campos.forEach(campo => {
            let elemento = document.getElementById(campo.id);
            if (!elemento) {
                elemento = document.createElement('input');
                elemento.type = 'hidden';
                elemento.id = campo.id;
                elemento.name = campo.id;
                
                if (container.parentNode) {
                    container.parentNode.insertBefore(elemento, container);
                }
            }
            elemento.value = campo.value;
        });
    },

    inicializarListenersDTF() {
        console.log('🎯 Inicializando listeners para DTF...');
        
        if (this.estado.listenersActivos) {
            console.log('⏭️  Listeners ya activos, omitiendo...');
            return;
        }
        
        const campos = [
            { id: 'dtf_largo_cm', event: 'input', callback: () => this.actualizarValor('largo', this.getInputValue('dtf_largo_cm')) },
            { id: 'dtf_veces_imprimir', event: 'input', callback: () => this.actualizarValor('veces', this.getInputValue('dtf_veces_imprimir')) }
        ];
        
        campos.forEach(({ id, event, callback }) => {
            const element = document.getElementById(id);
            if (element) {
                const handler = () => callback();
                element.addEventListener(event, handler);
                
                this.estado.eventosRegistrados.set(id, {
                    eventType: event,
                    handler: handler
                });
            }
        });
        
        this.estado.listenersActivos = true;
        console.log('✅ Listeners de DTF inicializados');
    },

    getInputValue(id) {
        const element = document.getElementById(id);
        return element ? element.value : '';
    },

    validarFormularioDTF() {
        console.log('🔍 Validando formulario DTF...');
        
        try {
            const errores = [];
            const valores = this.estado.valoresActuales;
            const config = this.obtenerConfigActual();
            
            if (!valores.largo) {
                errores.push('El largo del diseño es obligatorio');
            } else {
                const largoNum = parseFloat(valores.largo);
                if (largoNum < config.min_largo) {
                    errores.push(`El largo mínimo es ${config.min_largo} cm`);
                }
                if (largoNum > config.max_largo) {
                    errores.push(`El largo máximo es ${config.max_largo} cm`);
                }
            }
            
            if (!valores.veces) {
                errores.push('La cantidad de veces a imprimir es obligatoria');
            } else {
                const vecesNum = parseInt(valores.veces);
                if (vecesNum < 1) {
                    errores.push('La cantidad mínima es 1 vez');
                }
            }
            
            if (errores.length > 0) {
                this.mostrarErrorDTF(errores.join('<br>'), 'error');
                return false;
            }
            
            console.log('✅ Validación DTF exitosa');
            return true;
            
        } catch (error) {
            console.error('❌ Error en validación DTF:', error);
            this.mostrarErrorDTF('Error en la validación del formulario');
            return false;
        }
    },

    obtenerConfigActual() {
        const tipoDTF = this.detectarTipoDTF(this.estado.modeloActual, {});
        return this.config.tipos_dtf[tipoDTF] || this.config.tipos_dtf.textil;
    },

    obtenerDatosDTF() {
        try {
            const tipoDTF = document.getElementById('tipo_dtf')?.value || 'textil';
            const valores = this.estado.valoresActuales;
            
            const datos = {
                tipo_dtf: tipoDTF,
                material: document.getElementById('material_dtf')?.value || '',
                tamano_maximo: document.getElementById('tamano_maximo_dtf')?.value || '',
                archivos_aceptados: document.getElementById('archivos_aceptados_dtf')?.value || '',
                resolucion: document.getElementById('resolucion_dtf')?.value || '',
                modo_color: document.getElementById('modo_color_dtf')?.value || '',
                largo: valores.largo,
                veces: valores.veces
            };
            
            console.log('📊 Datos DTF obtenidos:', datos);
            return datos;
            
        } catch (error) {
            console.error('❌ Error obteniendo datos DTF:', error);
            return {
                tipo_dtf: 'textil',
                error: error.message
            };
        }
    },

    mostrarErrorDTF(mensaje, container = null, tipo = 'error') {
        try {
            if (document.querySelector('.dtf-error-message')) {
                return;
            }
            
            const tipos = {
                error: { bg: '#f8d7da', color: '#721c24', border: '#f5c6cb', icon: '❌' },
                warning: { bg: '#fff3cd', color: '#856404', border: '#ffeaa7', icon: '⚠️' }
            };
            
            const estilo = tipos[tipo] || tipos.error;
            
            const errorHTML = `
                <div class="dtf-error-message" 
                     style="padding: 15px 20px; 
                            background: ${estilo.bg}; 
                            color: ${estilo.color}; 
                            border: 1px solid ${estilo.border}; 
                            border-radius: 8px; 
                            margin: 15px 0;
                            display: flex;
                            align-items: center;
                            gap: 10px;">
                    <span style="font-size: 18px;">${estilo.icon}</span>
                    <span>${mensaje}</span>
                </div>
            `;
            
            const targetContainer = container || this.estado.contenedorActual || document.body;
            
            if (targetContainer) {
                targetContainer.insertAdjacentHTML('afterbegin', errorHTML);
            }
            
            if (tipo === 'error' || tipo === 'warning') {
                setTimeout(() => {
                    const errorMsg = targetContainer.querySelector('.dtf-error-message');
                    if (errorMsg) {
                        errorMsg.remove();
                    }
                }, 5000);
            }
        } catch (error) {
            console.error('❌ Error mostrando mensaje de error DTF:', error);
        }
    },

    destruir() {
        console.log('🧹 Destruyendo módulo DTF...');
        
        this.limpiarEstadoAnterior();
        
        delete window._dtfTipoCache;
        
        const tempContainer = document.getElementById('dtf-container-temp');
        if (tempContainer && tempContainer.parentNode) {
            tempContainer.parentNode.removeChild(tempContainer);
        }
        
        const errorMessages = document.querySelectorAll('.dtf-error-message');
        errorMessages.forEach(msg => msg.remove());
        
        console.log('✅ Módulo DTF completamente limpiado');
    },
    
    debugDTF() {
        const datos = this.obtenerDatosDTF();
        console.group('🔧 DEBUG DTF COMPLETO');
        console.log('📊 Datos del formulario:', datos);
        console.log('📏 Valores actuales:', this.estado.valoresActuales);
        console.log('🏷️  Estado interno:', this.estado);
        console.groupEnd();
        return datos;
    },
    
    reiniciar() {
        console.log('🔄 Reiniciando módulo DTF...');
        this.destruir();
        this.estado = {
            inicializado: false,
            listenersActivos: false,
            modeloActual: null,
            contenedorActual: null,
            eventosRegistrados: new Map(),
            valoresActuales: {
                largo: '',
                veces: 1
            }
        };
        console.log('✅ Módulo DTF reiniciado');
    }
};