// modulos/plotter.js - Sistema de Corte Plotter con mismo diseño que versión anterior

export default {
    // ===============================================
    // CONFIGURACIÓN Y CONSTANTES
    // ===============================================
    
    config: {
        materiales: {
            'lonas': { 
                nombre: 'Lonas',
                tamanoMaximo: '5.50x50.00 m',
                colores: ['Blanco', 'Negro', 'Rojo', 'Azul', 'Amarillo', 'Verde'],
                defaultAncho: 1.00,
                defaultAlto: 1.00,
                maxAncho: 5.50,
                maxAlto: 50.00
            },
            'adhesivo': { 
                nombre: 'Adhesivo',
                tamanoMaximo: '1.37x50.00 m',
                colores: ['Blanco', 'Transparente', 'Negro', 'Rojo', 'Azul'],
                defaultAncho: 1.00,
                defaultAlto: 1.00,
                maxAncho: 1.37,
                maxAlto: 50.00
            },
            'microperforado': { 
                nombre: 'Microperforado',
                tamanoMaximo: '1.37x50.00 m',
                colores: ['Blanco', 'Negro', 'Rojo', 'Azul'],
                defaultAncho: 1.00,
                defaultAlto: 1.00,
                maxAncho: 1.37,
                maxAlto: 50.00
            },
            'estireno': { 
                nombre: 'Estireno',
                tamanoMaximo: '1.2x2.44 m',
                colores: ['Blanco', 'Negro', 'Rojo', 'Azul', 'Plateado'],
                defaultAncho: 1.00,
                defaultAlto: 1.00,
                maxAncho: 1.2,
                maxAlto: 2.44
            },
            'coroplast': { 
                nombre: 'Coroplast',
                tamanoMaximo: '1.2x2.44 m',
                colores: ['Blanco', 'Negro', 'Rojo', 'Azul', 'Amarillo', 'Verde'],
                defaultAncho: 1.00,
                defaultAlto: 1.00,
                maxAncho: 1.2,
                maxAlto: 2.44
            }
        },
        ojillos: [
            { id: 'sin_ojillos', cantidad: 0, descripcion: 'Sin refuerzo de ojillos' },
            { id: '4_ojillos', cantidad: 4, descripcion: '4 ojillos (uno en cada esquina)' },
            { id: '8_ojillos', cantidad: 8, descripcion: '8 ojillos (distribución estándar)' },
            { id: '12_ojillos', cantidad: 12, descripcion: '12 ojillos (distribución reforzada)' }
        ]
    },

    // ===============================================
    // FUNCIÓN PRINCIPAL
    // ===============================================

    generarSelectoresPlotter(codigo) {
        console.log('🖨️ Generando selectores PLOTTER para:', codigo);

        const data = window.modeloData[codigo];
        if (!data) {
            console.error('❌ No hay datos del modelo plotter:', codigo);
            this.mostrarErrorPlotter('⚠️ No se pudo cargar la configuración para este producto.');
            return;
        }

        console.log('🔍 Datos completos del modelo plotter:', data);

        // Obtener contenedor
        const container = this.obtenerContenedorPlotter();
        if (!container) {
            console.error('❌ No se encontró contenedor para plotter');
            return;
        }

        // DETECTAR TIPO DE MATERIAL PLOTTER
        const tipoMaterial = this.detectarTipoMaterial(codigo, data);
        console.log('🎯 Material detectado:', tipoMaterial);

        try {
            switch(tipoMaterial) {
                case 'lonas':
                    this.generarSelectoresPlotterLonas(codigo, data, container);
                    break;
                case 'adhesivo':
                    this.generarSelectoresPlotterAdhesivo(codigo, data, container);
                    break;
                case 'microperforado':
                    this.generarSelectoresPlotterMicroperforado(codigo, data, container);
                    break;
                case 'estireno':
                    this.generarSelectoresPlotterEstireno(codigo, data, container);
                    break;
                case 'coroplast':
                    this.generarSelectoresPlotterCoroplast(codigo, data, container);
                    break;
                default:
                    this.generarSelectoresPlotterSimple(codigo, data, 'Plotter', this.config.materiales.lonas, container);
            }
        } catch (error) {
            console.error('❌ Error generando selectores plotter:', error);
            this.mostrarErrorPlotter('⚠️ Error al cargar la configuración: ' + error.message, container);
        }
    },

    // ===============================================
    // DETECCIÓN DE TIPO DE MATERIAL
    // ===============================================

    detectarTipoMaterial(codigo, data) {
        try {
            const esLonas = data.ojillos !== undefined;
            const esAdhesivo = data.tipo === 'plotter_adhesivo' || 
                            (codigo && (codigo.includes('ADH') || codigo.includes('ADHES'))) ||
                            (data.tamanos !== undefined && data.ojillos === undefined && !data.tipo);
            const esMicroperforado = data.tipo === 'plotter_microperforado' || 
                                (codigo && (codigo.includes('MIC') || codigo.includes('MICRO'))) ||
                                data.tipo?.includes('micro');
            const esEstireno = data.tipo === 'plotter_estireno' || 
                            (codigo && (codigo.includes('ESTI') || codigo.includes('ESTIRE'))) ||
                            data.tipo?.includes('estire');
            const esCoroplast = data.tipo === 'plotter_coroplast' || 
                            (codigo && (codigo.includes('CORO') || codigo.includes('COROP'))) ||
                            data.tipo?.includes('coro');

            console.log('🔍 Detección de material:', { 
                esLonas, 
                esAdhesivo,
                esMicroperforado,
                esEstireno,
                esCoroplast,
                tipoEnData: data.tipo,
                codigo: codigo
            });

            if (esLonas) return 'lonas';
            if (esMicroperforado) return 'microperforado';
            if (esAdhesivo) return 'adhesivo';
            if (esEstireno) return 'estireno';
            if (esCoroplast) return 'coroplast';
            
            return 'lonas'; // Por defecto
        } catch (error) {
            console.error('❌ Error detectando tipo de material:', error);
            return 'lonas'; // Valor por defecto seguro
        }
    },

    obtenerContenedorPlotter() {
        try {
            const selectores = [
                '#opciones-dinamicas-laser',
                '#opciones-dinamicas-plotter',
                '#dynamic-options-container',
                '.dynamic-options',
                '.formulario-dinamico'
            ];
            
            let container = null;
            for (const selector of selectores) {
                container = document.querySelector(selector);
                if (container) break;
            }
            
            // Si no encontramos contenedor específico, buscar alternativos
            if (!container) {
                const alternativos = [
                    document.querySelector('.formulario'),
                    document.querySelector('.product-options'),
                    document.getElementById('product-configuration')
                ].filter(el => el);
                
                container = alternativos[0];
            }
            
            if (!container) {
                console.warn('⚠️ No se encontró contenedor para plotter, creando uno temporal');
                container = document.createElement('div');
                container.id = 'plotter-container-temp';
                document.body.appendChild(container);
            }
            
            return container;
        } catch (error) {
            console.error('❌ Error obteniendo contenedor plotter:', error);
            return document.body; // Fallback seguro
        }
    },

    // ===============================================
    // SELECTORES PARA LONAS PLOTTER - MISMO DISEÑO
    // ===============================================

    generarSelectoresPlotterLonas(codigo, data, container) {
        try {
            if (!container) {
                throw new Error('No se proporcionó contenedor para plotter lonas');
            }
            
            const material = this.config.materiales.lonas;
            if (!material) {
                throw new Error('Configuración de material "lonas" no encontrada');
            }
            
            // AÑADIR: Crear campo oculto para material si no existe
            let materialField = document.getElementById('material_seleccionado');
            if (!materialField) {
                materialField = document.createElement('input');
                materialField.type = 'hidden';
                materialField.id = 'material_seleccionado';
                materialField.name = 'material_seleccionado';
                // Insertar antes del contenedor
                if (container.parentNode) {
                    container.parentNode.insertBefore(materialField, container);
                } else {
                    console.warn('⚠️ No se puede insertar campo material: contenedor no tiene parentNode');
                }
            }
            // Establecer el valor del material
            materialField.value = 'Lonas';
            console.log('🎨 Campo material_seleccionado creado/actualizado: Lonas');
            
            // Función para crear campos ocultos
            const crearCampoOculto = (id, name, value) => {
                let campo = document.getElementById(id);
                if (!campo) {
                    campo = document.createElement('input');
                    campo.type = 'hidden';
                    campo.id = id;
                    campo.name = name;
                    if (container.parentNode) {
                        container.parentNode.insertBefore(campo, container);
                    }
                }
                campo.value = value;
                return campo;
            };

            // Crear campos ocultos para tamaño
            crearCampoOculto('ancho_seleccionado', 'ancho_seleccionado', material.defaultAncho);
            crearCampoOculto('alto_seleccionado', 'alto_seleccionado', material.defaultAlto);
            crearCampoOculto('ancho_plotter', 'ancho_plotter', material.defaultAncho);
            crearCampoOculto('alto_plotter', 'alto_plotter', material.defaultAlto);
            crearCampoOculto('ancho_manual', 'ancho_manual', material.defaultAncho);
            crearCampoOculto('alto_manual', 'alto_manual', material.defaultAlto);

            console.log('📏 Campos de tamaño ocultos creados con valores iniciales:', {
                ancho: material.defaultAncho,
                alto: material.defaultAlto
            });
            
            // Validar y procesar ojillos
            let ojillos = [];
            if (data.ojillos && typeof data.ojillos === 'object') {
                ojillos = Object.values(data.ojillos)
                    .filter(oj => oj && (oj.id || oj.cantidad !== undefined))
                    .sort((a, b) => (a.cantidad || 0) - (b.cantidad || 0));
            }
            
            // Si no hay ojillos en data, usar los de configuración
            if (ojillos.length === 0) {
                ojillos = this.config.ojillos;
            }

            console.log('📋 Datos lonas plotter:', { material, ojillos });

            const html = `
                <div class="plotter-configuration" id="plotter-config-${codigo}" style="border: 2px solid #007bff; border-radius: 10px; padding: 20px; margin: 20px 0; background: #f8f9fa;">
                    <h3 style="color: #007bff; margin-bottom: 20px; text-align: center;">🎯 Configuración de Lona Plotter</h3>
                    
                    <!-- Información del diseño -->
                    <div class="diseno-info" style="background: white; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
                        <h4 style="margin: 0; color: #495057;">${data.diseno_nombre || codigo}</h4>
                        <div style="margin-top: 8px; color: #6c757d; font-size: 14px;">
                            <strong>📏 Tamaño máximo permitido:</strong> ${material.tamanoMaximo}
                        </div>
                    </div>
                    
                    <!-- Input manual de tamaño -->
                    <div class="config-section" style="margin-bottom: 25px;">
                        <h4 style="color: #495057; margin-bottom: 15px; border-bottom: 2px solid #e9ecef; padding-bottom: 8px;">📐 Especificar Tamaño</h4>
                        <div class="tamano-alert" id="tamano-alert" style="display: none; padding: 12px; background: #fff3cd; border: 1px solid #ffeaa7; border-radius: 6px; margin-bottom: 15px; color: #856404;">
                            ⚠️ <strong>Advertencia:</strong> El tamaño ingresado supera el máximo permitido (${material.tamanoMaximo})
                        </div>
                        
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 15px;">
                            <div>
                                <label style="display: block; margin-bottom: 8px; font-weight: 600; color: #495057;">Ancho (metros)</label>
                                <input type="number" 
                                    id="ancho_manual_visible" 
                                    step="0.01" 
                                    min="0.1" 
                                    max="${material.maxAncho}"
                                    value="${material.defaultAncho}"
                                    style="width: 100%; padding: 12px; border: 2px solid #ced4da; border-radius: 8px; font-size: 16px; text-align: center;"
                                    placeholder="0.00">
                                <small style="color: #6c757d; font-size: 12px;">Máx: ${material.maxAncho} m</small>
                            </div>
                            <div>
                                <label style="display: block; margin-bottom: 8px; font-weight: 600; color: #495057;">Alto (metros)</label>
                                <input type="number" 
                                    id="alto_manual_visible" 
                                    step="0.01" 
                                    min="0.1" 
                                    max="${material.maxAlto}"
                                    value="${material.defaultAlto}"
                                    style="width: 100%; padding: 12px; border: 2px solid #ced4da; border-radius: 8px; font-size: 16px; text-align: center;"
                                    placeholder="0.00">
                                <small style="color: #6c757d; font-size: 12px;">Máx: ${material.maxAlto} m</small>
                            </div>
                        </div>
                        
                        <div style="margin-top: 10px; font-size: 12px; color: #6c757d;">
                            💡 <strong>Nota:</strong> El tamaño máximo permitido es ${material.tamanoMaximo}
                        </div>
                    </div>
                    
                    <!-- Ojillos ordenados -->
                    ${ojillos.length > 0 ? `
                    <div class="config-section" style="margin-bottom: 25px;">
                        <h4 style="color: #495057; margin-bottom: 15px; border-bottom: 2px solid #e9ecef; padding-bottom: 8px;">🔘 Configuración de Ojillos</h4>
                        <div class="options-grid" style="display: flex; flex-direction: column; gap: 12px;">
                            ${ojillos.map((ojillo, i) => {
                                const id = "ojillo_" + (ojillo.id || i);
                                // CAMBIO AQUÍ: Establecer la segunda opción (índice 1) como predeterminada (4 ojillos)
                                const isChecked = i === 1; // Cambiado de i === 0 a i === 1 para 4 ojillos predeterminados
                                const textoCantidad = ojillo.cantidad === 0 ? 'Sin ojillos' : `${ojillo.cantidad} ojillos`;
                                return `
                                <div class="option-item ojillo-option" data-ojillo-id="${id}" style="display: flex; align-items: center; justify-content: space-between; padding: 15px; border: 2px solid ${isChecked ? '#28a745' : '#dee2e6'}; border-radius: 8px; background: ${isChecked ? '#f8f9fa' : 'white'}; transition: all 0.3s ease; cursor: pointer;">
                                    <div class="option-info" style="flex: 1;">
                                        <strong style="color: #495057; font-size: 16px;">${textoCantidad}</strong>
                                        ${ojillo.descripcion ? `<div style="color: #6c757d; margin-top: 5px; font-size: 14px;">${ojillo.descripcion}</div>` : ''}
                                    </div>
                                    <div style="display: flex; align-items: center;">
                                        <input type="radio" 
                                            id="${id}" 
                                            name="tipo_ojillo" 
                                            value="${ojillo.id || i}|${ojillo.cantidad}|${ojillo.descripcion || ''}" 
                                            ${isChecked ? 'checked' : ''}
                                            style="display: none;">
                                        <label for="${id}" style="cursor: pointer; margin-left: 10px;">
                                            <div style="width: 24px; height: 24px; border: 2px solid #28a745; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: ${isChecked ? '#28a745' : 'white'};">
                                                <div style="width: 12px; height: 12px; background: white; border-radius: 50%; display: ${isChecked ? 'block' : 'none'};"></div>
                                            </div>
                                        </label>
                                    </div>
                                </div>
                                `;
                            }).join('')}
                        </div>
                    </div>
                    ` : ''}
                    
                    <!-- Cantidad -->
                    <div class="config-section" style="margin-bottom: 25px;">
                        <h4 style="color: #495057; margin-bottom: 15px; border-bottom: 2px solid #e9ecef; padding-bottom: 8px;">📦 Cantidad de Lonas</h4>
                        <div style="display: flex; align-items: center; gap: 15px;">
                            <input type="number" 
                                id="cantidad_plotter" 
                                name="cantidad_plotter" 
                                min="1" 
                                value="1" 
                                style="padding: 12px; border: 2px solid #ced4da; border-radius: 8px; width: 120px; font-size: 16px; text-align: center;"
                                placeholder="Cantidad">
                            <small style="color: #6c757d; flex: 1;">Número de lonas a producir</small>
                        </div>
                    </div>
                    
                    <!-- Resumen -->
                    <div class="summary-section" style="background: white; padding: 20px; border-radius: 10px; border-left: 4px solid #007bff; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                        <h4 style="color: #007bff; margin-bottom: 20px; text-align: center;">📋 Resumen del Pedido</h4>
                        <div class="summary-content" style="display: grid; gap: 12px;">
                            <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background: #f8f9fa; border-radius: 6px;">
                                <span style="font-weight: 600; color: #495057;">Tamaño:</span>
                                <span id="resumen-tamano-plotter" style="color: #007bff; font-weight: 600;">${material.defaultAncho.toFixed(2)} x ${material.defaultAlto.toFixed(2)} m</span>
                            </div>
                            <div id="resumen-alerta-tamano" style="display: none; padding: 10px; background: #fff3cd; border: 1px solid #ffeaa7; border-radius: 6px; color: #856404;">
                                ⚠️ <strong>Advertencia:</strong> Este tamaño supera el máximo permitido
                            </div>
                            ${ojillos.length > 0 ? `
                            <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background: #f8f9fa; border-radius: 6px;">
                                <span style="font-weight: 600; color: #495057;">Ojillos:</span>
                                <span id="resumen-ojillos-plotter" style="color: #28a745; font-weight: 600;">
                                    ${ojillos[1]?.cantidad === 0 ? 'Sin ojillos' : ojillos[1]?.cantidad + ' ojillos'}
                                </span>
                            </div>
                            ` : ''}
                            <div style="display: flex; justify-content: space-between; align-items: center; padding: 15px; background: #007bff; border-radius: 8px; color: white;">
                                <span style="font-weight: 600;">Cantidad Total:</span>
                                <span id="resumen-cantidad-plotter" style="font-weight: 700; font-size: 18px;">1</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;

            container.innerHTML = html;
            console.log('✅ HTML de plotter lonas inyectado');
            
            setTimeout(() => {
                try {
                    // Almacenar el tamaño máximo en el contenedor para recuperarlo después
                    container.dataset.tamanoMaximo = material.tamanoMaximo;
                    this.inicializarListenersPlotterLonas(material.tamanoMaximo);
                    console.log('✅ Listeners de plotter lonas inicializados');
                } catch (error) {
                    console.error('❌ Error inicializando listeners:', error);
                }
            }, 100);
            
        } catch (error) {
            console.error('❌ Error generando selectores plotter lonas:', error);
            this.mostrarErrorPlotter(`Error al generar configuración: ${error.message}`, container);
        }
    },

    // ===============================================
    // SELECTORES PARA OTROS MATERIALES - MISMO DISEÑO
    // ===============================================

    generarSelectoresPlotterAdhesivo(codigo, data, container) {
        const material = this.config.materiales.adhesivo;
        this.establecerCampoMaterial('Adhesivo', container);
        this.generarSelectoresPlotterSimple(codigo, data, material.nombre, material, container);
    },

    generarSelectoresPlotterMicroperforado(codigo, data, container) {
        const material = this.config.materiales.microperforado;
        this.establecerCampoMaterial('Microperforado', container);
        this.generarSelectoresPlotterSimple(codigo, data, material.nombre, material, container);
    },

    generarSelectoresPlotterEstireno(codigo, data, container) {
        const material = this.config.materiales.estireno;
        this.establecerCampoMaterial('Estireno', container);
        this.generarSelectoresPlotterSimple(codigo, data, material.nombre, material, container);
    },

    generarSelectoresPlotterCoroplast(codigo, data, container) {
        const material = this.config.materiales.coroplast;
        this.establecerCampoMaterial('Coroplast', container);
        this.generarSelectoresPlotterSimple(codigo, data, material.nombre, material, container);
    },

    // Función auxiliar para establecer campo material
    establecerCampoMaterial(nombreMaterial, container) {
        let materialField = document.getElementById('material_seleccionado');
        if (!materialField) {
            materialField = document.createElement('input');
            materialField.type = 'hidden';
            materialField.id = 'material_seleccionado';
            materialField.name = 'material_seleccionado';
            if (container && container.parentNode) {
                container.parentNode.insertBefore(materialField, container);
            } else {
                console.warn('⚠️ No se puede insertar campo material: contenedor o parentNode no existe');
                return;
            }
        }
        materialField.value = nombreMaterial;
        console.log('🎨 Campo material_seleccionado establecido:', nombreMaterial);
    },

    generarSelectoresPlotterSimple(codigo, data, nombreMaterial, material, container) {
        try {
            if (!container) {
                throw new Error('No se proporcionó contenedor para plotter ' + nombreMaterial);
            }

            if (!material) {
                throw new Error('Configuración de material no encontrada para: ' + nombreMaterial);
            }

            // AÑADIR: Crear campo oculto para material si no existe
            let materialField = document.getElementById('material_seleccionado');
            if (!materialField) {
                materialField = document.createElement('input');
                materialField.type = 'hidden';
                materialField.id = 'material_seleccionado';
                materialField.name = 'material_seleccionado';
                // Insertar antes del contenedor
                if (container.parentNode) {
                    container.parentNode.insertBefore(materialField, container);
                } else {
                    console.warn('⚠️ No se puede insertar campo material: contenedor no tiene parentNode');
                }
            }
            // Establecer el valor del material
            materialField.value = nombreMaterial;
            console.log('🎨 Campo material_seleccionado creado/actualizado:', nombreMaterial);

            // Crear campos ocultos para tamaño
            const crearCampoOculto = (id, name, value) => {
                let campo = document.getElementById(id);
                if (!campo) {
                    campo = document.createElement('input');
                    campo.type = 'hidden';
                    campo.id = id;
                    campo.name = name;
                    if (container.parentNode) {
                        container.parentNode.insertBefore(campo, container);
                    }
                }
                campo.value = value;
                return campo;
            };

            crearCampoOculto('ancho_seleccionado', 'ancho_seleccionado', material.defaultAncho);
            crearCampoOculto('alto_seleccionado', 'alto_seleccionado', material.defaultAlto);
            crearCampoOculto('ancho_plotter', 'ancho_plotter', material.defaultAncho);
            crearCampoOculto('alto_plotter', 'alto_plotter', material.defaultAlto);
            crearCampoOculto('ancho_manual', 'ancho_manual', material.defaultAncho);
            crearCampoOculto('alto_manual', 'alto_manual', material.defaultAlto);

            const html = `
                <div class="plotter-configuration" id="plotter-config-${codigo}" style="border: 2px solid #007bff; border-radius: 10px; padding: 20px; margin: 20px 0; background: #f8f9fa;">
                    <h3 style="color: #007bff; margin-bottom: 20px; text-align: center;">🎯 Configuración de ${nombreMaterial} Plotter</h3>
                    
                    <!-- Información del diseño -->
                    <div class="diseno-info" style="background: white; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
                        <h4 style="margin: 0; color: #495057;">${data.diseno_nombre || codigo}</h4>
                        <div style="margin-top: 8px; color: #6c757d; font-size: 14px;">
                            <strong>📏 Tamaño máximo permitido:</strong> ${material.tamanoMaximo}
                        </div>
                    </div>
                    
                    <!-- Input manual de tamaño -->
                    <div class="config-section" style="margin-bottom: 25px;">
                        <h4 style="color: #495057; margin-bottom: 15px; border-bottom: 2px solid #e9ecef; padding-bottom: 8px;">📐 Especificar Tamaño</h4>
                        <div class="tamano-alert" id="tamano-alert" style="display: none; padding: 12px; background: #fff3cd; border: 1px solid #ffeaa7; border-radius: 6px; margin-bottom: 15px; color: #856404;">
                            ⚠️ <strong>Advertencia:</strong> El tamaño ingresado supera el máximo permitido (${material.tamanoMaximo})
                        </div>
                        
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 15px;">
                            <div>
                                <label style="display: block; margin-bottom: 8px; font-weight: 600; color: #495057;">Ancho (metros)</label>
                                <input type="number" 
                                    id="ancho_manual_visible" 
                                    step="0.01" 
                                    min="0.1" 
                                    max="${material.maxAncho}"
                                    value="${material.defaultAncho}"
                                    style="width: 100%; padding: 12px; border: 2px solid #ced4da; border-radius: 8px; font-size: 16px; text-align: center;"
                                    placeholder="0.00">
                                <small style="color: #6c757d; font-size: 12px;">Máx: ${material.maxAncho} m</small>
                            </div>
                            <div>
                                <label style="display: block; margin-bottom: 8px; font-weight: 600; color: #495057;">Alto (metros)</label>
                                <input type="number" 
                                    id="alto_manual_visible" 
                                    step="0.01" 
                                    min="0.1" 
                                    max="${material.maxAlto}"
                                    value="${material.defaultAlto}"
                                    style="width: 100%; padding: 12px; border: 2px solid #ced4da; border-radius: 8px; font-size: 16px; text-align: center;"
                                    placeholder="0.00">
                                <small style="color: #6c757d; font-size: 12px;">Máx: ${material.maxAlto} m</small>
                            </div>
                        </div>
                        
                        <div style="margin-top: 10px; font-size: 12px; color: #6c757d;">
                            💡 <strong>Nota:</strong> El tamaño máximo permitido es ${material.tamanoMaximo}
                        </div>
                    </div>
                    
                    <!-- Cantidad -->
                    <div class="config-section" style="margin-bottom: 25px;">
                        <h4 style="color: #495057; margin-bottom: 15px; border-bottom: 2px solid #e9ecef; padding-bottom: 8px;">📦 Cantidad de ${nombreMaterial}s</h4>
                        <div style="display: flex; align-items: center; gap: 15px;">
                            <input type="number" 
                                id="cantidad_plotter" 
                                name="cantidad_plotter" 
                                min="1" 
                                value="1" 
                                style="padding: 12px; border: 2px solid #ced4da; border-radius: 8px; width: 120px; font-size: 16px; text-align: center;"
                                placeholder="Cantidad">
                            <small style="color: #6c757d; flex: 1;">Número de ${nombreMaterial.toLowerCase()}s a producir</small>
                        </div>
                    </div>
                    
                    <!-- Resumen -->
                    <div class="summary-section" style="background: white; padding: 20px; border-radius: 10px; border-left: 4px solid #007bff; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                        <h4 style="color: #007bff; margin-bottom: 20px; text-align: center;">📋 Resumen del Pedido</h4>
                        <div class="summary-content" style="display: grid; gap: 12px;">
                            <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background: #f8f9fa; border-radius: 6px;">
                                <span style="font-weight: 600; color: #495057;">Tamaño:</span>
                                <span id="resumen-tamano-plotter" style="color: #007bff; font-weight: 600;">${material.defaultAncho.toFixed(2)} x ${material.defaultAlto.toFixed(2)} m</span>
                            </div>
                            <div id="resumen-alerta-tamano" style="display: none; padding: 10px; background: #fff3cd; border: 1px solid #ffeaa7; border-radius: 6px; color: #856404;">
                                ⚠️ <strong>Advertencia:</strong> Este tamaño supera el máximo permitido
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center; padding: 15px; background: #007bff; border-radius: 8px; color: white;">
                                <span style="font-weight: 600;">Cantidad Total:</span>
                                <span id="resumen-cantidad-plotter" style="font-weight: 700; font-size: 18px;">1</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;

            container.innerHTML = html;
            console.log(`✅ HTML de plotter ${nombreMaterial} inyectado`);
            
            setTimeout(() => {
                try {
                    // Almacenar el tamaño máximo en el contenedor para recuperarlo después
                    container.dataset.tamanoMaximo = material.tamanoMaximo;
                    this.inicializarListenersPlotterSimple(material.tamanoMaximo);
                    console.log(`✅ Listeners de plotter ${nombreMaterial} inicializados`);
                } catch (error) {
                    console.error('❌ Error inicializando listeners:', error);
                }
            }, 100);
            
        } catch (error) {
            console.error(`❌ Error generando selectores plotter ${nombreMaterial}:`, error);
            this.mostrarErrorPlotter(`Error al generar configuración: ${error.message}`, container);
        }
    },

    // ===============================================
    // FUNCIÓN PARA SINCRONIZAR CAMPOS DE TAMAÑO
    // ===============================================

    sincronizarCamposTamaño() {
        console.log('🔄 Sincronizando campos de tamaño...');
        
        const anchoInput = document.getElementById('ancho_manual_visible');
        const altoInput = document.getElementById('alto_manual_visible');
        
        if (!anchoInput || !altoInput) {
            console.error('❌ No se encontraron inputs visibles de tamaño');
            return;
        }

        // Función para actualizar todos los campos relacionados
        const actualizarTodosLosCampos = () => {
            const ancho = parseFloat(anchoInput.value) || 0;
            const alto = parseFloat(altoInput.value) || 0;
            
            console.log('📏 Actualizando campos con:', { ancho, alto });
            
            // Lista de campos ocultos a actualizar
            const camposAncho = ['ancho_seleccionado', 'ancho_plotter', 'ancho_manual'];
            const camposAlto = ['alto_seleccionado', 'alto_plotter', 'alto_manual'];
            
            // Actualizar campos de ancho
            camposAncho.forEach(id => {
                const campo = document.getElementById(id);
                if (campo) {
                    campo.value = ancho;
                    console.log(`✅ Campo ${id} actualizado: ${ancho}`);
                } else {
                    console.warn(`⚠️ Campo ${id} no encontrado`);
                }
            });
            
            // Actualizar campos de alto
            camposAlto.forEach(id => {
                const campo = document.getElementById(id);
                if (campo) {
                    campo.value = alto;
                    console.log(`✅ Campo ${id} actualizado: ${alto}`);
                } else {
                    console.warn(`⚠️ Campo ${id} no encontrado`);
                }
            });
            
            console.log('🔄 Campos sincronizados exitosamente');
        };
        
        // Ejecutar inicialmente
        actualizarTodosLosCampos();
        
        // Agregar event listeners
        anchoInput.addEventListener('input', actualizarTodosLosCampos);
        altoInput.addEventListener('input', actualizarTodosLosCampos);
        
        console.log('✅ Listeners de sincronización configurados');
    },

    // ===============================================
    // LISTENERS MEJORADOS - CORREGIDOS
    // ===============================================

    inicializarListenersPlotterLonas(tamanoMaximo) {
        console.log('🎯 Inicializando listeners para plotter lonas...');
        console.log('📏 Tamaño máximo configurado:', tamanoMaximo);
        
        // Sincronizar campos de tamaño
        this.sincronizarCamposTamaño();
        
        const anchoInput = document.getElementById('ancho_manual_visible');
        const altoInput = document.getElementById('alto_manual_visible');
        
        if (anchoInput && altoInput) {
            anchoInput.addEventListener('input', () => this.actualizarResumenPlotterLonas(tamanoMaximo));
            altoInput.addEventListener('input', () => this.actualizarResumenPlotterLonas(tamanoMaximo));
        }
        
        // Listeners para ojillos
        document.querySelectorAll('.ojillo-option').forEach(item => {
            item.addEventListener('click', (e) => {
                this.procesarSeleccionOjillo(item, tamanoMaximo);
            });
        });

        const inputCantidad = document.getElementById('cantidad_plotter');
        if (inputCantidad) {
            inputCantidad.addEventListener('input', () => this.actualizarResumenPlotterLonas(tamanoMaximo));
        }

        this.actualizarResumenPlotterLonas(tamanoMaximo);
    },

    inicializarListenersPlotterSimple(tamanoMaximo) {
        console.log('🎯 Inicializando listeners para plotter simple...');
        console.log('📏 Tamaño máximo configurado:', tamanoMaximo);
        
        // Sincronizar campos de tamaño
        this.sincronizarCamposTamaño();
        
        const anchoInput = document.getElementById('ancho_manual_visible');
        const altoInput = document.getElementById('alto_manual_visible');
        
        if (anchoInput && altoInput) {
            anchoInput.addEventListener('input', () => this.actualizarResumenPlotterSimple(tamanoMaximo));
            altoInput.addEventListener('input', () => this.actualizarResumenPlotterSimple(tamanoMaximo));
        }

        const inputCantidad = document.getElementById('cantidad_plotter');
        if (inputCantidad) {
            inputCantidad.addEventListener('input', () => this.actualizarResumenPlotterSimple(tamanoMaximo));
        }

        this.actualizarResumenPlotterSimple(tamanoMaximo);
    },

    procesarSeleccionOjillo(itemSeleccionado, tamanoMaximo = null) {
        console.log('🔘 Procesando selección de ojillos...');
        console.log('📏 Tamaño máximo disponible:', tamanoMaximo);
        
        const radio = itemSeleccionado.querySelector('input[type="radio"]');
        if (radio && !radio.checked) {
            // Desmarcar todos los ojillos
            document.querySelectorAll('.ojillo-option').forEach(otherItem => {
                otherItem.style.borderColor = '#dee2e6';
                otherItem.style.background = 'white';
                const otherRadio = otherItem.querySelector('input[type="radio"]');
                if (otherRadio) otherRadio.checked = false;
                
                // Actualizar el círculo interno
                const label = otherItem.querySelector('label');
                if (label) {
                    const circle = label.querySelector('div');
                    if (circle) {
                        circle.style.background = 'white';
                        const innerCircle = circle.querySelector('div');
                        if (innerCircle) innerCircle.style.display = 'none';
                    }
                }
            });
            
            // Marcar el seleccionado
            radio.checked = true;
            itemSeleccionado.style.borderColor = '#28a745';
            itemSeleccionado.style.background = '#f8f9fa';
            
            // Actualizar el círculo interno del seleccionado
            const label = itemSeleccionado.querySelector('label');
            if (label) {
                const circle = label.querySelector('div');
                if (circle) {
                    circle.style.background = '#28a745';
                    const innerCircle = circle.querySelector('div');
                    if (innerCircle) innerCircle.style.display = 'block';
                }
            }
            
            console.log('✅ Ojillo seleccionado:', radio.value);
            
            // Si no se proporcionó tamanoMaximo, intentar recuperarlo del contenedor
            if (!tamanoMaximo) {
                const container = document.querySelector('.plotter-configuration');
                if (container && container.dataset.tamanoMaximo) {
                    tamanoMaximo = container.dataset.tamanoMaximo;
                    console.log('📏 Tamaño máximo recuperado del contenedor:', tamanoMaximo);
                }
            }
            
            // Actualizar resumen
            this.actualizarResumenPlotterLonas(tamanoMaximo);
        }
    },

    // ===============================================
    // ACTUALIZACIÓN DE RESUMEN - CORREGIDAS
    // ===============================================

    actualizarResumenPlotterLonas(tamanoMaximo = null) {
        console.log('=== DEBUG actualizarResumenPlotterLonas ===');
        console.log('Parámetro tamanoMaximo recibido:', tamanoMaximo);
        console.log('Tipo de tamanoMaximo:', typeof tamanoMaximo);
        
        try {
            const anchoInput = document.getElementById('ancho_manual_visible');
            const altoInput = document.getElementById('alto_manual_visible');
            
            if (!anchoInput || !altoInput) {
                console.error('❌ No se encontraron inputs de tamaño');
                return;
            }
            
            const ancho = parseFloat(anchoInput.value) || 0;
            const alto = parseFloat(altoInput.value) || 0;
            const tamanoTexto = `${ancho.toFixed(2)} x ${alto.toFixed(2)} m`;
            
            // Si es undefined o null, intentar obtener de otra fuente
            if (!tamanoMaximo) {
                console.log('⚠️ tamanoMaximo no proporcionado, buscando alternativas...');
                
                // Intentar obtener del contenedor
                const container = document.querySelector('.plotter-configuration');
                if (container) {
                    // Primero del dataset
                    if (container.dataset.tamanoMaximo) {
                        tamanoMaximo = container.dataset.tamanoMaximo;
                        console.log('✅ Tamaño máximo obtenido del dataset:', tamanoMaximo);
                    } else {
                        // Intentar del DOM
                        const tamanoElement = container.querySelector('.diseno-info strong');
                        if (tamanoElement) {
                            const text = tamanoElement.textContent || '';
                            console.log('Texto encontrado en diseno-info:', text);
                            const match = text.match(/Tamaño máximo permitido:\s*(.+)/);
                            if (match) {
                                tamanoMaximo = match[1];
                                console.log('✅ Tamaño máximo obtenido del DOM:', tamanoMaximo);
                            }
                        }
                    }
                }
            }
            
            let superaMaximo = false;
            if (tamanoMaximo) {
                const tamanoParaValidar = `${ancho.toFixed(2)}x${alto.toFixed(2)}`;
                superaMaximo = this.verificarTamanoSuperaMaximo(tamanoParaValidar, tamanoMaximo);
            } else {
                console.log('ℹ️ No se proporcionó tamanoMaximo, saltando validación');
            }
            
            const ojilloData = document.querySelector('input[name="tipo_ojillo"]:checked')?.value || "-|-|-";
            const [ojilloId, ojilloCantidad, ojilloDesc] = ojilloData.split("|");
            const cantidad = parseInt(document.getElementById('cantidad_plotter')?.value) || 0;

            const textoOjillos = ojilloCantidad === "0" ? "Sin ojillos" : ojilloCantidad + " ojillos";

            const resumenTamano = document.getElementById('resumen-tamano-plotter');
            const resumenOjillos = document.getElementById('resumen-ojillos-plotter');
            const resumenCantidad = document.getElementById('resumen-cantidad-plotter');
            const alertaTamano = document.getElementById('resumen-alerta-tamano');
            const alertaGeneral = document.getElementById('tamano-alert');

            if (resumenTamano) {
                resumenTamano.textContent = tamanoTexto || "-";
                resumenTamano.style.color = superaMaximo ? '#dc3545' : '#007bff';
            }
            if (resumenOjillos) resumenOjillos.textContent = textoOjillos;
            if (resumenCantidad) resumenCantidad.textContent = cantidad > 0 ? cantidad : "-";
            
            if (alertaTamano) alertaTamano.style.display = superaMaximo ? 'block' : 'none';
            if (alertaGeneral) alertaGeneral.style.display = superaMaximo ? 'block' : 'none';

            console.log('✅ Resumen lonas actualizado:', { 
                tamano: tamanoTexto, 
                textoOjillos, 
                cantidad, 
                superaMaximo 
            });
            
        } catch (error) {
            console.error('❌ Error actualizando resumen lonas:', error);
        }
    },

    actualizarResumenPlotterSimple(tamanoMaximo = null) {
        console.log('=== DEBUG actualizarResumenPlotterSimple ===');
        console.log('Parámetro tamanoMaximo recibido:', tamanoMaximo);
        
        try {
            const anchoInput = document.getElementById('ancho_manual_visible');
            const altoInput = document.getElementById('alto_manual_visible');
            
            if (!anchoInput || !altoInput) {
                console.error('❌ No se encontraron inputs de tamaño');
                return;
            }
            
            const ancho = parseFloat(anchoInput.value) || 0;
            const alto = parseFloat(altoInput.value) || 0;
            const tamanoTexto = `${ancho.toFixed(2)} x ${alto.toFixed(2)} m`;
            
            // Si es undefined o null, intentar obtener de otra fuente
            if (!tamanoMaximo) {
                console.log('⚠️ tamanoMaximo no proporcionado, buscando alternativas...');
                
                // Intentar obtener del contenedor
                const container = document.querySelector('.plotter-configuration');
                if (container) {
                    // Primero del dataset
                    if (container.dataset.tamanoMaximo) {
                        tamanoMaximo = container.dataset.tamanoMaximo;
                        console.log('✅ Tamaño máximo obtenido del dataset:', tamanoMaximo);
                    } else {
                        // Intentar del DOM
                        const tamanoElement = container.querySelector('.diseno-info strong');
                        if (tamanoElement) {
                            const text = tamanoElement.textContent || '';
                            console.log('Texto encontrado en diseno-info:', text);
                            const match = text.match(/Tamaño máximo permitido:\s*(.+)/);
                            if (match) {
                                tamanoMaximo = match[1];
                                console.log('✅ Tamaño máximo obtenido del DOM:', tamanoMaximo);
                            }
                        }
                    }
                }
            }
            
            let superaMaximo = false;
            if (tamanoMaximo) {
                const tamanoParaValidar = `${ancho.toFixed(2)}x${alto.toFixed(2)}`;
                superaMaximo = this.verificarTamanoSuperaMaximo(tamanoParaValidar, tamanoMaximo);
            } else {
                console.log('ℹ️ No se proporcionó tamanoMaximo, saltando validación');
            }
            
            const cantidad = parseInt(document.getElementById('cantidad_plotter')?.value) || 0;

            const resumenTamano = document.getElementById('resumen-tamano-plotter');
            const resumenCantidad = document.getElementById('resumen-cantidad-plotter');
            const alertaTamano = document.getElementById('resumen-alerta-tamano');
            const alertaGeneral = document.getElementById('tamano-alert');

            if (resumenTamano) {
                resumenTamano.textContent = tamanoTexto || "-";
                resumenTamano.style.color = superaMaximo ? '#dc3545' : '#007bff';
            }
            if (resumenCantidad) resumenCantidad.textContent = cantidad > 0 ? cantidad : "-";
            
            if (alertaTamano) alertaTamano.style.display = superaMaximo ? 'block' : 'none';
            if (alertaGeneral) alertaGeneral.style.display = superaMaximo ? 'block' : 'none';

            console.log('✅ Resumen simple actualizado:', { 
                tamano: tamanoTexto, 
                cantidad, 
                superaMaximo 
            });
            
        } catch (error) {
            console.error('❌ Error actualizando resumen simple:', error);
        }
    },

    // ===============================================
    // FUNCIÓN PARA VERIFICAR TAMAÑO MÁXIMO - CORREGIDA
    // ===============================================

    verificarTamanoSuperaMaximo(tamanoSeleccionado, tamanoMaximo) {
        console.log('=== DEBUG verificarTamanoSuperaMaximo ===');
        console.log('Parámetros recibidos:', { tamanoSeleccionado, tamanoMaximo });
        
        try {
            // Validar parámetros
            if (!tamanoSeleccionado || !tamanoMaximo) {
                console.warn('⚠️ Parámetros incompletos para verificación:', { 
                    tamanoSeleccionado, 
                    tamanoMaximo 
                });
                return false;
            }
            
            // Convertir a string si no lo son
            const strSeleccionado = tamanoSeleccionado.toString ? 
                                   tamanoSeleccionado.toString() : 
                                   String(tamanoSeleccionado);
            const strMaximo = tamanoMaximo.toString ? 
                             tamanoMaximo.toString() : 
                             String(tamanoMaximo);
            
            console.log('Strings procesados:', { strSeleccionado, strMaximo });
            
            // Limpiar strings
            const cleanSelected = strSeleccionado.replace(/[^\dx.]/g, '');
            const cleanMax = strMaximo.replace(/[^\dx.]/g, '');
            
            console.log('Strings limpios:', { cleanSelected, cleanMax });
            
            // Extraer dimensiones
            const dimsSeleccionado = cleanSelected.split('x').map(d => parseFloat(d));
            const dimsMaximo = cleanMax.split('x').map(d => parseFloat(d));
            
            console.log('Dimensiones extraídas:', { dimsSeleccionado, dimsMaximo });
            
            if (dimsSeleccionado.length !== 2 || dimsMaximo.length !== 2) {
                console.warn('⚠️ No se pudieron extraer dimensiones:', { 
                    tamanoSeleccionado: strSeleccionado, 
                    tamanoMaximo: strMaximo 
                });
                return false;
            }
            
            const [anchoSeleccionado, altoSeleccionado] = dimsSeleccionado;
            const [anchoMaximo, altoMaximo] = dimsMaximo;
            
            // Validar que sean números
            if (isNaN(anchoSeleccionado) || isNaN(altoSeleccionado) || 
                isNaN(anchoMaximo) || isNaN(altoMaximo)) {
                console.warn('⚠️ Dimensiones no son números válidos:', {
                    anchoSeleccionado, altoSeleccionado, anchoMaximo, altoMaximo
                });
                return false;
            }
            
            const superaAncho = anchoSeleccionado > anchoMaximo;
            const superaAlto = altoSeleccionado > altoMaximo;
            
            console.log('📏 Verificación tamaño:', {
                seleccionado: `${anchoSeleccionado}x${altoSeleccionado}`,
                maximo: `${anchoMaximo}x${altoMaximo}`,
                superaAncho,
                superaAlto,
                resultado: superaAncho || superaAlto
            });
            
            return superaAncho || superaAlto;
            
        } catch (error) {
            console.error('❌ Error verificando tamaño máximo:', error);
            return false; // En caso de error, no bloquear al usuario
        }
    },

    // ===============================================
    // FUNCIONES AUXILIARES
    // ===============================================

    mostrarErrorPlotter(mensaje, container = null, tipo = 'error') {
        try {
            const tipos = {
                error: { bg: '#f8d7da', color: '#721c24', border: '#f5c6cb' },
                warning: { bg: '#fff3cd', color: '#856404', border: '#ffeaa7' },
                info: { bg: '#d1ecf1', color: '#0c5460', border: '#bee5eb' }
            };
            
            const estilo = tipos[tipo] || tipos.error;
            
            const errorHTML = `<div class="plotter-error-message" 
                 style="padding: 15px 20px; 
                        background: ${estilo.bg}; 
                        color: ${estilo.color}; 
                        border: 1px solid ${estilo.border}; 
                        border-radius: 8px; 
                        margin: 15px 0;
                        display: flex;
                        align-items: center;
                        gap: 10px;">
                <span style="font-size: 18px;">${tipo === 'error' ? '❌' : tipo === 'warning' ? '⚠️' : 'ℹ️'}</span>
                <span>${mensaje}</span>
            </div>`;
            
            if (container) {
                container.innerHTML = errorHTML;
            } else {
                const contenedores = [
                    document.getElementById('opciones-dinamicas-plotter'),
                    document.querySelector('.formulario'),
                    document.body
                ].filter(c => c);
                
                if (contenedores.length > 0) {
                    contenedores[0].innerHTML = errorHTML;
                }
            }
        } catch (error) {
            console.error('❌ Error mostrando mensaje de error:', error);
        }
    },

    // ===============================================
    // FUNCIONES DE VALIDACIÓN
    // ===============================================

    validarFormularioPlotter() {
        console.log('🔍 Validando formulario plotter...');
        
        try {
            const anchoInput = document.getElementById('ancho_manual_visible');
            const altoInput = document.getElementById('alto_manual_visible');
            const cantidadInput = document.getElementById('cantidad_plotter');
            
            if (!anchoInput || !altoInput || !cantidadInput) {
                this.mostrarErrorPlotter('Formulario incompleto. Faltan campos requeridos.');
                return false;
            }
            
            const ancho = parseFloat(anchoInput.value);
            const alto = parseFloat(altoInput.value);
            const cantidad = parseInt(cantidadInput.value);
            
            // Validar que sean números
            if (isNaN(ancho) || isNaN(alto) || isNaN(cantidad)) {
                this.mostrarErrorPlotter('Por favor, ingresa valores numéricos válidos');
                return false;
            }
            
            // Validar dimensiones positivas
            if (ancho <= 0 || alto <= 0) {
                this.mostrarErrorPlotter('Las dimensiones deben ser mayores a 0');
                return false;
            }
            
            // Validar cantidad positiva
            if (cantidad <= 0) {
                this.mostrarErrorPlotter('La cantidad debe ser mayor a 0');
                return false;
            }
            
            // Validar valores máximos razonables
            if (ancho > 100 || alto > 100) {
                this.mostrarErrorPlotter('Las dimensiones son demasiado grandes. Contacta con soporte para pedidos especiales.');
                return false;
            }
            
            if (cantidad > 1000) {
                this.mostrarErrorPlotter('La cantidad máxima permitida es 1000 unidades. Contacta con soporte para pedidos más grandes.');
                return false;
            }
            
            console.log('✅ Validación plotter exitosa');
            return true;
            
        } catch (error) {
            console.error('❌ Error en validación plotter:', error);
            this.mostrarErrorPlotter('Error en la validación del formulario');
            return false;
        }
    },

    // ===============================================
    // FUNCIONES DE OBTENCIÓN DE DATOS
    // ===============================================

    obtenerDatosPlotter(codigo = '') {
        try {
            const ancho = parseFloat(document.getElementById('ancho_manual_visible')?.value) || 0;
            const alto = parseFloat(document.getElementById('alto_manual_visible')?.value) || 0;
            const cantidad = parseInt(document.getElementById('cantidad_plotter')?.value) || 0;
            const tieneOjillos = document.querySelector('input[name="tipo_ojillo"]') !== null;

            const datos = {
                modelo: codigo || '',
                ancho: ancho,
                alto: alto,
                cantidad: cantidad,
                area: ancho * alto,
                tieneOjillos: tieneOjillos
            };

            if (tieneOjillos) {
                const ojilloData = document.querySelector('input[name="tipo_ojillo"]:checked')?.value || "";
                const [ojilloId, ojilloCantidad, ojilloDesc] = ojilloData.split("|");
                datos.ojillos = {
                    id: ojilloId,
                    cantidad: parseInt(ojilloCantidad) || 0,
                    descripcion: ojilloDesc || ''
                };
            }

            console.log('📊 Datos plotter obtenidos:', datos);
            return datos;
        } catch (error) {
            console.error('❌ Error obteniendo datos plotter:', error);
            return {
                modelo: codigo || '',
                ancho: 0,
                alto: 0,
                cantidad: 0,
                area: 0,
                tieneOjillos: false
            };
        }
    },

    formatearDatosParaEnvio(codigo) {
        const datos = this.obtenerDatosPlotter(codigo);
        
        const formData = new FormData();

        // Campos principales
        formData.append('modelo', datos.modelo);
        formData.append('modelo_seleccionado', datos.modelo);
        
        // Campos de tamaño
        formData.append('ancho', datos.ancho.toString());
        formData.append('ancho_manual', datos.ancho.toString());
        formData.append('ancho_seleccionado', datos.ancho.toString());
        formData.append('ancho_plotter', datos.ancho.toString());
        
        formData.append('alto', datos.alto.toString());
        formData.append('alto_manual', datos.alto.toString());
        formData.append('alto_seleccionado', datos.alto.toString());
        formData.append('alto_plotter', datos.alto.toString());
        
        // Campos de cantidad
        formData.append('cantidad', datos.cantidad.toString());
        formData.append('cantidad_plotter', datos.cantidad.toString());
        
        formData.append('area', datos.area.toString());

        // Campo de material
        const materialField = document.getElementById('material_seleccionado');
        if (materialField && materialField.value) {
            formData.append('material_seleccionado', materialField.value);
            formData.append('material', materialField.value);
        } else {
            // Detectar por código si no hay campo
            if (codigo.includes('LON')) {
                formData.append('material_seleccionado', 'Lonas');
                formData.append('material', 'Lonas');
            } else if (codigo.includes('ADH')) {
                formData.append('material_seleccionado', 'Adhesivo');
                formData.append('material', 'Adhesivo');
            } else {
                formData.append('material_seleccionado', 'Lonas');
                formData.append('material', 'Lonas');
            }
        }

        // Campos de ojillos
        if (datos.tieneOjillos && datos.ojillos) {
            const ojilloString = `${datos.ojillos.id}|${datos.ojillos.cantidad}|${datos.ojillos.descripcion}`;
            formData.append('tipo_ojillo', ojilloString);
            formData.append('cantidad_ojillos', datos.ojillos.cantidad.toString());
            formData.append('ojillos', datos.ojillos.cantidad.toString());
        }

        console.log('📤 Datos plotter formateados para envío:');
        console.log('- Modelo:', datos.modelo);
        console.log('- Tamaño:', `${datos.ancho} x ${datos.alto} m`);
        console.log('- Cantidad:', datos.cantidad);
        console.log('- Material:', materialField?.value);
        console.log('- Ojillos:', datos.ojillos?.cantidad || 'Sin ojillos');

        // Log adicional para verificar todos los campos
        console.log('📋 Todos los campos en FormData:');
        formData.forEach((value, key) => {
            console.log(`  ${key}: ${value}`);
        });

        return formData;
    },

    // ===============================================
    // FUNCIONES DE UTILIDAD
    // ===============================================

    formatearNumero(numero) {
        return new Intl.NumberFormat('es-MX').format(numero);
    },

    calcularArea(ancho, alto) {
        return ancho * alto;
    },

    // ===============================================
    // FUNCIONES DE DESTRUCCIÓN
    // ===============================================

    destruir() {
        console.log('🧹 Módulo plotter limpiado');
    },

    // ===============================================
    // FUNCIONES DE DEBUG
    // ===============================================

    debugPlotter(codigo) {
        const datos = this.obtenerDatosPlotter(codigo);
        console.log('🔧 DEBUG Plotter:', datos);
        return datos;
    },

    obtenerConfiguracionMaterial(material) {
        return this.config.materiales[material] || this.config.materiales.lonas;
    },
    
    // Función auxiliar para obtener tamaño máximo del material
    obtenerTamanoMaximoConfig(material) {
        if (!material) return null;
        
        // Si material es un objeto con tamanoMaximo
        if (typeof material === 'object' && material.tamanoMaximo) {
            return material.tamanoMaximo;
        }
        
        // Si material es un string (nombre del material)
        if (typeof material === 'string') {
            const materialConfig = this.config.materiales[material.toLowerCase()];
            if (materialConfig && materialConfig.tamanoMaximo) {
                return materialConfig.tamanoMaximo;
            }
        }
        
        console.warn('⚠️ No se pudo obtener tamaño máximo para material:', material);
        return null;
    }
};