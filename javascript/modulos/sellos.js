// modulos/sellos.js - Sistema de Sellos Personalizados con mismo diseño

export default {
    // ===============================================
    // CONFIGURACIÓN Y CONSTANTES
    // ===============================================
    
    config: {
        tiposSello: {
            'madera': {
                nombre: 'Sello de Madera',
                icono: '🖋️',
                color: '#007bff' // Mismo azul que plotter
            },
            'automatico': {
                nombre: 'Sello Automático',
                icono: '🔧',
                color: '#007bff' // Mismo azul
            },
            'tinta': {
                nombre: 'Tinta para Sellos',
                icono: '🎨',
                color: '#007bff' // Mismo azul
            },
            'cojin': {
                nombre: 'Cojín para Sello',
                icono: '🖋️',
                color: '#007bff' // Mismo azul
            }
        },
        coloresTinta: {
            'Negro': { background: '#000000', border: '#333333' },
            'Rojo': { background: '#dc3545', border: '#c82333' },
            'Azul': { background: '#007bff', border: '#0056b3' },
            'Verde': { background: '#28a745', border: '#1e7e34' },
            'Morado': { background: '#6f42c1', border: '#59359a' }
        }
    },

    // ===============================================
    // FUNCIÓN PRINCIPAL
    // ===============================================

    generarSelectoresSellos(codigo) {
        console.log('🖋️ GENERANDO SELECTORES SELLOS PARA:', codigo);
        
        // DEBUG: Verificar datos disponibles
        console.log('📊 ModeloData disponible:', Object.keys(window.modeloData || {}));
        console.log('📊 Datos para', codigo, ':', window.modeloData?.[codigo]);
        
        const data = window.modeloData[codigo];
        if (!data) {
            console.error('❌ ERROR CRÍTICO: No hay datos del modelo sello:', codigo);
            console.error('Datos disponibles:', window.modeloData);
            this.mostrarErrorSellos(`⚠️ ERROR: No se pudo cargar la configuración para ${codigo}. Contacta al administrador.`);
            return;
        }

        // Obtener contenedor
        const container = this.obtenerContenedorSellos();
        if (!container) {
            console.error('❌ ERROR: No se encontró contenedor para sellos');
            this.mostrarErrorSellos('⚠️ ERROR: No se encontró el contenedor de configuración.');
            return;
        }

        // DETECTAR TIPO DE SELLO CON FUNCIÓN MEJORADA
        const tipoSello = this.detectarTipoSello(codigo, data);
        console.log('🎯 TIPO DE SELLO FINAL DETECTADO:', tipoSello);
        
        // Mostrar tipo detectado en UI para debugging
        container.setAttribute('data-tipo-sello', tipoSello);
        container.setAttribute('data-codigo-sello', codigo);
        
        try {
            switch(tipoSello) {
                case 'madera':
                    console.log('🎨 Generando interfaz para SELLO MADERA');
                    this.generarSelectoresSelloMadera(codigo, data, container);
                    break;
                case 'automatico':
                    console.log('🎨 Generando interfaz para SELLO AUTOMÁTICO');
                    this.generarSelectoresSelloAutomatico(codigo, data, container);
                    break;
                case 'tinta':
                    console.log('🎨 Generando interfaz para TINTA SELLO');
                    this.generarSelectoresTintaSello(codigo, data, container);
                    break;
                case 'cojin':
                    console.log('🎨 Generando interfaz para COJÍN SELLO');
                    this.generarSelectoresCojinSello(codigo, data, container);
                    break;
                default:
                    console.error('❌ TIPO DESCONOCIDO:', tipoSello);
                    throw new Error(`Tipo de sello '${tipoSello}' no reconocido. Datos: ${JSON.stringify(data, null, 2)}`);
            }
            
            // Guardar referencia al código actual
            window.currentCodigoSello = codigo;
            console.log('✅ Interfaz de sellos generada exitosamente');
            
        } catch (error) {
            console.error('❌ ERROR CRÍTICO generando selectores sellos:', error);
            console.error('Stack trace:', error.stack);
            this.mostrarErrorSellos(
                `⚠️ ERROR: No se pudo cargar la configuración para ${codigo}.<br>
                Tipo detectado: ${tipoSello}<br>
                Error: ${error.message}`,
                container
            );
        }
    },

    // ===============================================
    // DETECCIÓN DE TIPO DE SELLO
    // ===============================================

    detectarTipoSello(codigo, data) {
        console.log('🔍 DETECCIÓN DE SELLO - DATOS COMPLETOS:', { 
            codigo, 
            data,
            tipo: data.tipo,
            tamanos: data.tamanos,
            modelos: data.modelos,
            colores: data.colores
        });
        
        // PRIMERO: Verificar por tipo específico en data.tipo (más confiable)
        if (data.tipo) {
            const tipo = data.tipo.toLowerCase();
            console.log('🎯 Tipo detectado por data.tipo:', tipo);
            
            if (tipo.includes('cojin_sello') || tipo.includes('cojin')) {
                console.log('✅ Detectado como COJÍN SELLO (por tipo)');
                return 'cojin';
            }
            if (tipo.includes('sello_madera') || tipo.includes('madera')) {
                console.log('✅ Detectado como SELLO MADERA (por tipo)');
                return 'madera';
            }
            if (tipo.includes('sello_automatico') || tipo.includes('automatico')) {
                console.log('✅ Detectado como SELLO AUTOMÁTICO (por tipo)');
                return 'automatico';
            }
            if (tipo.includes('tinta_sello') || tipo.includes('tinta')) {
                console.log('✅ Detectado como TINTA SELLO (por tipo)');
                return 'tinta';
            }
        }
        
        // SEGUNDO: Verificar por código
        console.log('🔍 Analizando código:', codigo);
        
        // ORDEN DE PRIORIDAD CORREGIDO:
        // 1. Cojín tiene prioridad más alta
        if (codigo.includes('COJSELL') || codigo.includes('COJIN') || codigo.includes('COJ')) {
            console.log('✅ Detectado como COJÍN SELLO (por código)');
            return 'cojin';
        }
        
        // 2. Tinta
        if (codigo.includes('TINSELL') || codigo.includes('TINTA')) {
            console.log('✅ Detectado como TINTA SELLO (por código)');
            return 'tinta';
        }
        
        // 3. Automático
        if (codigo.includes('SELLAUT') || codigo.includes('AUTOMATICO') || codigo.includes('AUTO')) {
            console.log('✅ Detectado como SELLO AUTOMÁTICO (por código)');
            return 'automatico';
        }
        
        // 4. Madera (por defecto si tiene código SELL)
        if (codigo.includes('SELLMAD') || codigo.includes('SELL') || codigo.includes('SELLO')) {
            console.log('✅ Detectado como SELLO MADERA (por defecto)');
            return 'madera';
        }
        
        // TERCERO: Verificar por estructura de datos
        console.log('🔍 Analizando estructura de datos:', {
            tieneTamanos: data.tamanos && data.tamanos.length > 0,
            tieneModelos: data.modelos && data.modelos.length > 0,
            tieneColores: data.colores && data.colores.length > 0
        });
        
        // Cojín sello: tiene tamaños, NO tiene modelos, NO tiene colores
        if (data.tamanos && data.tamanos.length > 0 && 
            (!data.modelos || data.modelos.length === 0) && 
            (!data.colores || data.colores.length === 0)) {
            console.log('✅ Detectado como COJÍN SELLO (por estructura)');
            return 'cojin';
        }
        
        // Sello automático: tiene modelos
        if (data.modelos && data.modelos.length > 0) {
            console.log('✅ Detectado como SELLO AUTOMÁTICO (por estructura)');
            return 'automatico';
        }
        
        // Tinta sello: tiene colores
        if (data.colores && data.colores.length > 0) {
            console.log('✅ Detectado como TINTA SELLO (por estructura)');
            return 'tinta';
        }
        
        // Sello madera: por defecto si tiene tamaños
        if (data.tamanos && data.tamanos.length > 0) {
            console.log('✅ Detectado como SELLO MADERA (por defecto con tamaños)');
            return 'madera';
        }
        
        console.warn('⚠️ No se pudo detectar tipo de sello, usando madera por defecto');
        return 'madera'; // Por defecto
    },

    obtenerContenedorSellos() {
        console.log('🔍 BUSCANDO CONTENEDOR PARA SELLOS...');
        
        // Lista priorizada de contenedores
        const contenedoresPrioridad = [
            { id: 'opciones-dinamicas-sellos', desc: 'Contenedor específico sellos' },
            { id: 'opciones-dinamicas-laser', desc: 'Contenedor láser' },
            { id: 'opciones-dinamicas', desc: 'Contenedor dinámico principal' },
            { id: 'dynamicOptionsContainer', desc: 'Contenedor dinámico global' },
            { id: 'dynamicOptionsContainersello', desc: 'Contenedor sellos global' },
            { selector: '[data-contenedor="sellos"]', desc: 'Contenedor por data-attribute' }
        ];
        
        for (const cont of contenedoresPrioridad) {
            let elemento;
            
            if (cont.id) {
                elemento = document.getElementById(cont.id);
                if (elemento) {
                    console.log(`✅ ${cont.desc} encontrado: #${cont.id}`);
                    return elemento;
                }
            } else if (cont.selector) {
                elemento = document.querySelector(cont.selector);
                if (elemento) {
                    console.log(`✅ ${cont.desc} encontrado: ${cont.selector}`);
                    return elemento;
                }
            }
        }
        
        console.warn('⚠️ No se encontró contenedor específico, creando uno...');
        
        // Crear contenedor dinámico
        const nuevoContenedor = document.createElement('div');
        nuevoContenedor.id = 'contenedor-sellos-auto';
        nuevoContenedor.className = 'contenedor-sellos-dinamico';
        nuevoContenedor.style.cssText = `
            padding: 20px;
            border: 2px solid #007bff;
            border-radius: 10px;
            background: #f8f9fa;
            margin: 20px 0;
        `;
        
        // Intentar encontrar un buen lugar para insertar
        const posiblesPadres = [
            document.querySelector('#configuracion-producto'),
            document.querySelector('.formulario-configuracion'),
            document.querySelector('.opciones-dinamicas-container'),
            document.querySelector('form')
        ].filter(p => p);
        
        if (posiblesPadres.length > 0) {
            posiblesPadres[0].appendChild(nuevoContenedor);
            console.log(`✅ Contenedor creado en ${posiblesPadres[0].tagName}.${posiblesPadres[0].className}`);
        } else {
            document.body.appendChild(nuevoContenedor);
            console.log('✅ Contenedor creado en body');
        }
        
        return nuevoContenedor;
    },

    // ===============================================
    // SELECTORES PARA SELLO MADERA - MISMO DISEÑO
    // ===============================================

    generarSelectoresSelloMadera(codigo, data, container) {
        const tamanos = data.tamanos || [];
        const tipoConfig = this.config.tiposSello.madera;

        console.log('📋 Datos sello madera:', { tamanos });

        if (!container) {
            throw new Error('No se proporcionó contenedor para sello madera');
        }

        const html = `
            <div class="sello-configuration" id="sello-config-${codigo}" style="border: 2px solid #007bff; border-radius: 10px; padding: 20px; margin: 20px 0; background: #f8f9fa;">
                <h3 style="color: #007bff; margin-bottom: 20px; text-align: center;">🖋️ Sello de Madera</h3>
                
                <!-- Información del diseño -->
                <div class="diseno-info" style="background: white; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
                    <h4 style="margin: 0; color: #495057;">${data.diseno_nombre || codigo}</h4>
                </div>
                
                <!-- Tamaños disponibles -->
                <div class="config-section" style="margin-bottom: 25px;">
                    <h4 style="color: #495057; margin-bottom: 15px; border-bottom: 2px solid #e9ecef; padding-bottom: 8px;">📏 Seleccionar Tamaño</h4>
                    <div class="options-grid" style="display: flex; flex-direction: column; gap: 12px;">
                        ${tamanos.map((tamano, i) => {
                            const id = "tamano_madera_" + i;
                            const isChecked = i === 0;
                            return `
                            <div class="option-item" data-option-type="tamano_madera" style="display: flex; align-items: center; justify-content: space-between; padding: 15px; border: 2px solid ${isChecked ? '#007bff' : '#dee2e6'}; border-radius: 8px; background: ${isChecked ? '#f8f9fa' : 'white'}; transition: all 0.3s ease; cursor: pointer;">
                                <div class="option-info" style="flex: 1;">
                                    <strong style="color: #495057; font-size: 16px;">${tamano.nombre || tamano}</strong>
                                    ${tamano.dimensiones ? `<div style="color: #6c757d; margin-top: 5px; font-size: 14px;">${tamano.dimensiones}</div>` : ''}
                                </div>
                                <div style="display: flex; align-items: center;">
                                    <input type="radio" 
                                           id="${id}" 
                                           name="tamano_madera" 
                                           value="${tamano.nombre || tamano}|${tamano.dimensiones || ''}" 
                                           ${isChecked ? 'checked' : ''}
                                           style="display: none;">
                                    <label for="${id}" style="cursor: pointer; margin-left: 10px;">
                                        <div style="width: 24px; height: 24px; border: 2px solid #007bff; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: ${isChecked ? '#007bff' : 'white'};">
                                            <div style="width: 12px; height: 12px; background: white; border-radius: 50%; display: ${isChecked ? 'block' : 'none'};"></div>
                                        </div>
                                    </label>
                                </div>
                            </div>
                            `;
                        }).join('')}
                    </div>
                </div>
                
                <!-- Cantidad -->
                <div class="config-section" style="margin-bottom: 25px;">
                    <h4 style="color: #495057; margin-bottom: 15px; border-bottom: 2px solid #e9ecef; padding-bottom: 8px;">📦 Cantidad</h4>
                    <div style="display: flex; align-items: center; gap: 15px;">
                        <input type="number" 
                               id="cantidad_sello" 
                               name="cantidad_sello" 
                               min="1" 
                               value="1" 
                               style="padding: 12px; border: 2px solid #ced4da; border-radius: 8px; width: 120px; font-size: 16px; text-align: center;"
                               placeholder="Cantidad">
                        <small style="color: #6c757d; flex: 1;">Número de sellos a producir</small>
                    </div>
                </div>
                
                <!-- Resumen -->
                <div class="summary-section" style="background: white; padding: 20px; border-radius: 10px; border-left: 4px solid #007bff; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                    <h4 style="color: #007bff; margin-bottom: 20px; text-align: center;">📋 Resumen del Pedido</h4>
                    <div class="summary-content" style="display: grid; gap: 12px;">
                        <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background: #f8f9fa; border-radius: 6px;">
                            <span style="font-weight: 600; color: #495057;">Tamaño:</span>
                            <span id="resumen-tamano-sello" style="color: #007bff; font-weight: 600;">${tamanos[0]?.nombre || tamanos[0] || '-'} - ${tamanos[0]?.dimensiones || '-'}</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center; padding: 15px; background: #007bff; border-radius: 8px; color: white;">
                            <span style="font-weight: 600;">Cantidad Total:</span>
                            <span id="resumen-cantidad-sello" style="font-weight: 700; font-size: 18px;">1</span>
                        </div>
                    </div>
                </div>
            </div>
        `;

        container.innerHTML = html;
        console.log('✅ HTML de sello madera inyectado');
        
        setTimeout(() => {
            try {
                this.inicializarListenersSelloMadera();
                console.log('✅ Listeners de sello madera inicializados');
            } catch (error) {
                console.error('❌ Error inicializando listeners:', error);
            }
        }, 100);
    },

    // ===============================================
    // SELECTORES PARA SELLO AUTOMÁTICO - MISMO DISEÑO
    // ===============================================

    generarSelectoresSelloAutomatico(codigo, data, container) {
        const modelos = data.modelos || [];
        const tipoConfig = this.config.tiposSello.automatico;

        console.log('📋 Datos sello automático:', { modelos });

        if (!container) {
            throw new Error('No se proporcionó contenedor para sello automático');
        }

        const html = `
            <div class="sello-configuration" id="sello-config-${codigo}" style="border: 2px solid #007bff; border-radius: 10px; padding: 20px; margin: 20px 0; background: #f8f9fa;">
                <h3 style="color: #007bff; margin-bottom: 20px; text-align: center;">🖋️ Sello Automático</h3>
                
                <!-- Información del diseño -->
                <div class="diseno-info" style="background: white; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
                    <h4 style="margin: 0; color: #495057;">${data.diseno_nombre || codigo}</h4>
                </div>
                
                <!-- Modelos disponibles -->
                <div class="config-section" style="margin-bottom: 25px;">
                    <h4 style="color: #495057; margin-bottom: 15px; border-bottom: 2px solid #e9ecef; padding-bottom: 8px;">🔧 Seleccionar Modelo</h4>
                    <div class="options-grid" style="display: flex; flex-direction: column; gap: 12px;">
                        ${modelos.map((modelo, i) => {
                            const id = "modelo_auto_" + i;
                            const isChecked = i === 0;
                            return `
                            <div class="option-item" data-option-type="modelo_automatico" style="display: flex; align-items: center; justify-content: space-between; padding: 15px; border: 2px solid ${isChecked ? '#007bff' : '#dee2e6'}; border-radius: 8px; background: ${isChecked ? '#f8f9fa' : 'white'}; transition: all 0.3s ease; cursor: pointer;">
                                <div class="option-info" style="flex: 1;">
                                    <strong style="color: #495057; font-size: 16px;">${modelo.nombre || modelo}</strong>
                                    ${modelo.tamano || modelo.dimensiones ? `<div style="color: #6c757d; margin-top: 5px; font-size: 14px;">${modelo.tamano || ''} - ${modelo.dimensiones || ''}</div>` : ''}
                                </div>
                                <div style="display: flex; align-items: center;">
                                    <input type="radio" 
                                           id="${id}" 
                                           name="modelo_automatico" 
                                           value="${modelo.nombre || modelo}|${modelo.dimensiones || ''}" 
                                           ${isChecked ? 'checked' : ''}
                                           style="display: none;">
                                    <label for="${id}" style="cursor: pointer; margin-left: 10px;">
                                        <div style="width: 24px; height: 24px; border: 2px solid #007bff; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: ${isChecked ? '#007bff' : 'white'};">
                                            <div style="width: 12px; height: 12px; background: white; border-radius: 50%; display: ${isChecked ? 'block' : 'none'};"></div>
                                        </div>
                                    </label>
                                </div>
                            </div>
                            `;
                        }).join('')}
                    </div>
                </div>
                
                <!-- Cantidad -->
                <div class="config-section" style="margin-bottom: 25px;">
                    <h4 style="color: #495057; margin-bottom: 15px; border-bottom: 2px solid #e9ecef; padding-bottom: 8px;">📦 Cantidad</h4>
                    <div style="display: flex; align-items: center; gap: 15px;">
                        <input type="number" 
                               id="cantidad_sello" 
                               name="cantidad_sello" 
                               min="1" 
                               value="1" 
                               style="padding: 12px; border: 2px solid #ced4da; border-radius: 8px; width: 120px; font-size: 16px; text-align: center;"
                               placeholder="Cantidad">
                        <small style="color: #6c757d; flex: 1;">Número de sellos a producir</small>
                    </div>
                </div>
                
                <!-- Resumen -->
                <div class="summary-section" style="background: white; padding: 20px; border-radius: 10px; border-left: 4px solid #007bff; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                    <h4 style="color: #007bff; margin-bottom: 20px; text-align: center;">📋 Resumen del Pedido</h4>
                    <div class="summary-content" style="display: grid; gap: 12px;">
                        <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background: #f8f9fa; border-radius: 6px;">
                            <span style="font-weight: 600; color: #495057;">Modelo:</span>
                            <span id="resumen-modelo-sello" style="color: #007bff; font-weight: 600;">${modelos[0]?.nombre || modelos[0] || '-'}</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background: #f8f9fa; border-radius: 6px;">
                            <span style="font-weight: 600; color: #495057;">Tamaño:</span>
                            <span id="resumen-tamano-sello" style="color: #007bff; font-weight: 600;">${modelos[0]?.dimensiones || '-'}</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center; padding: 15px; background: #007bff; border-radius: 8px; color: white;">
                            <span style="font-weight: 600;">Cantidad Total:</span>
                            <span id="resumen-cantidad-sello" style="font-weight: 700; font-size: 18px;">1</span>
                        </div>
                    </div>
                </div>
            </div>
        `;

        container.innerHTML = html;
        console.log('✅ HTML de sello automático inyectado');
        
        setTimeout(() => {
            try {
                this.inicializarListenersSelloAutomatico();
                console.log('✅ Listeners de sello automático inicializados');
            } catch (error) {
                console.error('❌ Error inicializando listeners:', error);
            }
        }, 100);
    },

    // ===============================================
    // SELECTORES PARA TINTA SELLO - MISMO DISEÑO
    // ===============================================

    generarSelectoresTintaSello(codigo, data, container) {
        const colores = data.colores || [];
        const tipoConfig = this.config.tiposSello.tinta;

        console.log('📋 Datos tinta sello:', { colores });

        if (!container) {
            throw new Error('No se proporcionó contenedor para tinta sello');
        }

        const html = `
            <div class="sello-configuration" id="sello-config-${codigo}" style="border: 2px solid #007bff; border-radius: 10px; padding: 20px; margin: 20px 0; background: #f8f9fa;">
                <h3 style="color: #007bff; margin-bottom: 20px; text-align: center;">🎨 Tinta para Sellos</h3>
                
                <!-- Información del diseño -->
                <div class="diseno-info" style="background: white; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
                    <h4 style="margin: 0; color: #495057;">${data.diseno_nombre || codigo}</h4>
                </div>
                
                <!-- Colores disponibles -->
                <div class="config-section" style="margin-bottom: 25px;">
                    <h4 style="color: #495057; margin-bottom: 15px; border-bottom: 2px solid #e9ecef; padding-bottom: 8px;">🎨 Seleccionar Color</h4>
                    <div class="options-grid" style="display: flex; flex-direction: column; gap: 12px;">
                        ${colores.map((color, i) => {
                            const id = "color_tinta_" + i;
                            const isChecked = i === 0;
                            const colorCode = this.obtenerCodigoColor(color);
                            return `
                            <div class="option-item" data-option-type="color_tinta" style="display: flex; align-items: center; justify-content: space-between; padding: 15px; border: 2px solid ${isChecked ? '#007bff' : '#dee2e6'}; border-radius: 8px; background: ${isChecked ? '#f8f9fa' : 'white'}; transition: all 0.3s ease; cursor: pointer;">
                                <div class="option-info" style="display: flex; align-items: center; gap: 12px; flex: 1;">
                                    <div style="width: 24px; height: 24px; border-radius: 50%; background: ${colorCode.background}; border: 2px solid ${colorCode.border};"></div>
                                    <div>
                                        <strong style="color: #495057; font-size: 16px;">${color}</strong>
                                    </div>
                                </div>
                                <div style="display: flex; align-items: center;">
                                    <input type="radio" 
                                           id="${id}" 
                                           name="color_tinta" 
                                           value="${color}" 
                                           ${isChecked ? 'checked' : ''}
                                           style="display: none;">
                                    <label for="${id}" style="cursor: pointer; margin-left: 10px;">
                                        <div style="width: 24px; height: 24px; border: 2px solid #007bff; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: ${isChecked ? '#007bff' : 'white'};">
                                            <div style="width: 12px; height: 12px; background: white; border-radius: 50%; display: ${isChecked ? 'block' : 'none'};"></div>
                                        </div>
                                    </label>
                                </div>
                            </div>
                            `;
                        }).join('')}
                    </div>
                </div>
                
                <!-- Cantidad -->
                <div class="config-section" style="margin-bottom: 25px;">
                    <h4 style="color: #495057; margin-bottom: 15px; border-bottom: 2px solid #e9ecef; padding-bottom: 8px;">📦 Cantidad</h4>
                    <div style="display: flex; align-items: center; gap: 15px;">
                        <input type="number" 
                               id="cantidad_sello" 
                               name="cantidad_sello" 
                               min="1" 
                               value="1" 
                               style="padding: 12px; border: 2px solid #ced4da; border-radius: 8px; width: 120px; font-size: 16px; text-align: center;"
                               placeholder="Cantidad">
                        <small style="color: #6c757d; flex: 1;">Número de tintas a solicitar</small>
                    </div>
                </div>
                
                <!-- Resumen -->
                <div class="summary-section" style="background: white; padding: 20px; border-radius: 10px; border-left: 4px solid #007bff; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                    <h4 style="color: #007bff; margin-bottom: 20px; text-align: center;">📋 Resumen del Pedido</h4>
                    <div class="summary-content" style="display: grid; gap: 12px;">
                        <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background: #f8f9fa; border-radius: 6px;">
                            <span style="font-weight: 600; color: #495057;">Color:</span>
                            <span id="resumen-color-sello" style="color: #007bff; font-weight: 600;">${colores[0] || '-'}</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center; padding: 15px; background: #007bff; border-radius: 8px; color: white;">
                            <span style="font-weight: 600;">Cantidad Total:</span>
                            <span id="resumen-cantidad-sello" style="font-weight: 700; font-size: 18px;">1</span>
                        </div>
                    </div>
                </div>
            </div>
        `;

        container.innerHTML = html;
        console.log('✅ HTML de tinta sello inyectado');
        
        setTimeout(() => {
            try {
                this.inicializarListenersTintaSello();
                console.log('✅ Listeners de tinta sello inicializados');
            } catch (error) {
                console.error('❌ Error inicializando listeners:', error);
            }
        }, 100);
    },

    // ===============================================
    // SELECTORES PARA COJÍN SELLO - MISMO DISEÑO
    // ===============================================

    generarSelectoresCojinSello(codigo, data, container) {
        const tamanos = data.tamanos || [];
        const tipoConfig = this.config.tiposSello.cojin;

        console.log('📋 Datos cojín sello:', { tamanos });

        if (!container) {
            throw new Error('No se proporcionó contenedor para cojín sello');
        }

        const html = `
            <div class="sello-configuration" id="sello-config-${codigo}" style="border: 2px solid #007bff; border-radius: 10px; padding: 20px; margin: 20px 0; background: #f8f9fa;">
                <h3 style="color: #007bff; margin-bottom: 20px; text-align: center;">🖋️ Cojín para Sello</h3>
                
                <!-- Información del diseño -->
                <div class="diseno-info" style="background: white; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
                    <h4 style="margin: 0; color: #495057;">${data.diseno_nombre || codigo}</h4>
                </div>
                
                <!-- Tamaños disponibles -->
                <div class="config-section" style="margin-bottom: 25px;">
                    <h4 style="color: #495057; margin-bottom: 15px; border-bottom: 2px solid #e9ecef; padding-bottom: 8px;">📏 Seleccionar Tamaño</h4>
                    <div class="options-grid" style="display: flex; flex-direction: column; gap: 12px;">
                        ${tamanos.map((tamano, i) => {
                            const id = "tamano_cojin_" + i;
                            const isChecked = i === 0;
                            return `
                            <div class="option-item" data-option-type="tamano_cojin" style="display: flex; align-items: center; justify-content: space-between; padding: 15px; border: 2px solid ${isChecked ? '#007bff' : '#dee2e6'}; border-radius: 8px; background: ${isChecked ? '#f8f9fa' : 'white'}; transition: all 0.3s ease; cursor: pointer;">
                                <div class="option-info" style="flex: 1;">
                                    <strong style="color: #495057; font-size: 16px;">${tamano.nombre || tamano}</strong>
                                    ${tamano.dimensiones ? `<div style="color: #6c757d; margin-top: 5px; font-size: 14px;">${tamano.dimensiones}</div>` : ''}
                                </div>
                                <div style="display: flex; align-items: center;">
                                    <input type="radio" 
                                           id="${id}" 
                                           name="tamano_cojin" 
                                           value="${tamano.nombre || tamano}|${tamano.dimensiones || ''}" 
                                           ${isChecked ? 'checked' : ''}
                                           style="display: none;">
                                    <label for="${id}" style="cursor: pointer; margin-left: 10px;">
                                        <div style="width: 24px; height: 24px; border: 2px solid #007bff; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: ${isChecked ? '#007bff' : 'white'};">
                                            <div style="width: 12px; height: 12px; background: white; border-radius: 50%; display: ${isChecked ? 'block' : 'none'};"></div>
                                        </div>
                                    </label>
                                </div>
                            </div>
                            `;
                        }).join('')}
                    </div>
                </div>
                
                <!-- Cantidad -->
                <div class="config-section" style="margin-bottom: 25px;">
                    <h4 style="color: #495057; margin-bottom: 15px; border-bottom: 2px solid #e9ecef; padding-bottom: 8px;">📦 Cantidad</h4>
                    <div style="display: flex; align-items: center; gap: 15px;">
                        <input type="number" 
                               id="cantidad_sello" 
                               name="cantidad_sello" 
                               min="1" 
                               value="1" 
                               style="padding: 12px; border: 2px solid #ced4da; border-radius: 8px; width: 120px; font-size: 16px; text-align: center;"
                               placeholder="Cantidad">
                        <small style="color: #6c757d; flex: 1;">Número de cojines a solicitar</small>
                    </div>
                </div>
                
                <!-- Resumen -->
                <div class="summary-section" style="background: white; padding: 20px; border-radius: 10px; border-left: 4px solid #007bff; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                    <h4 style="color: #007bff; margin-bottom: 20px; text-align: center;">📋 Resumen del Pedido</h4>
                    <div class="summary-content" style="display: grid; gap: 12px;">
                        <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background: #f8f9fa; border-radius: 6px;">
                            <span style="font-weight: 600; color: #495057;">Tamaño:</span>
                            <span id="resumen-tamano-sello" style="color: #007bff; font-weight: 600;">${tamanos[0]?.nombre || tamanos[0] || '-'} - ${tamanos[0]?.dimensiones || '-'}</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center; padding: 15px; background: #007bff; border-radius: 8px; color: white;">
                            <span style="font-weight: 600;">Cantidad Total:</span>
                            <span id="resumen-cantidad-sello" style="font-weight: 700; font-size: 18px;">1</span>
                        </div>
                    </div>
                </div>
            </div>
        `;

        container.innerHTML = html;
        console.log('✅ HTML de cojín sello inyectado');
        
        setTimeout(() => {
            try {
                this.inicializarListenersCojinSello();
                console.log('✅ Listeners de cojín sello inicializados');
            } catch (error) {
                console.error('❌ Error inicializando listeners:', error);
            }
        }, 100);
    },

    // ===============================================
    // LISTENERS PARA TODOS LOS TIPOS DE SELLOS
    // ===============================================

    inicializarListenersSelloMadera() {
        console.log('🎯 Inicializando listeners para sello madera...');
        
        this.inicializarListenersOpciones('tamano_madera', () => {
            this.actualizarResumenSelloMadera();
        });

        this.inicializarListenerCantidad(() => {
            this.actualizarResumenSelloMadera();
        });

        this.actualizarResumenSelloMadera();
    },

    inicializarListenersSelloAutomatico() {
        console.log('🎯 Inicializando listeners para sello automático...');
        
        this.inicializarListenersOpciones('modelo_automatico', () => {
            this.actualizarResumenSelloAutomatico();
        });

        this.inicializarListenerCantidad(() => {
            this.actualizarResumenSelloAutomatico();
        });

        this.actualizarResumenSelloAutomatico();
    },

    inicializarListenersTintaSello() {
        console.log('🎯 Inicializando listeners para tinta sello...');
        
        this.inicializarListenersOpciones('color_tinta', () => {
            this.actualizarResumenTintaSello();
        });

        this.inicializarListenerCantidad(() => {
            this.actualizarResumenTintaSello();
        });

        this.actualizarResumenTintaSello();
    },

    inicializarListenersCojinSello() {
        console.log('🎯 Inicializando listeners para cojín sello...');
        
        this.inicializarListenersOpciones('tamano_cojin', () => {
            this.actualizarResumenCojinSello();
        });

        this.inicializarListenerCantidad(() => {
            this.actualizarResumenCojinSello();
        });

        this.actualizarResumenCojinSello();
    },

    // ===============================================
    // MANEJO DE EVENTOS
    // ===============================================

    inicializarListenersOpciones(tipo, callback) {
        document.querySelectorAll(`.option-item[data-option-type="${tipo}"]`).forEach(item => {
            item.addEventListener('click', (e) => {
                this.procesarSeleccionOpcion(item, tipo);
                if (callback) callback();
            });
        });
    },

    inicializarListenerCantidad(callback) {
        const inputCantidad = document.getElementById('cantidad_sello');
        if (inputCantidad) {
            inputCantidad.addEventListener('input', callback);
            inputCantidad.addEventListener('change', callback);
        }
    },

    procesarSeleccionOpcion(itemSeleccionado, tipo) {
        const radio = itemSeleccionado.querySelector('input[type="radio"]');
        if (radio && !radio.checked) {
            // Desmarcar todas las opciones del mismo tipo
            document.querySelectorAll(`.option-item[data-option-type="${tipo}"]`).forEach(otherItem => {
                otherItem.style.borderColor = '#dee2e6';
                otherItem.style.background = 'white';
                const otherRadio = otherItem.querySelector('input[type="radio"]');
                if (otherRadio) otherRadio.checked = false;
                
                // NUEVO: Restablecer círculo visual
                const label = otherItem.querySelector('label');
                if (label) {
                    const circleContainer = label.querySelector('div');
                    if (circleContainer) {
                        circleContainer.style.background = 'white';
                        const innerCircle = circleContainer.querySelector('div');
                        if (innerCircle) innerCircle.style.display = 'none';
                    }
                }
            });
            
            // Marcar el seleccionado
            radio.checked = true;
            itemSeleccionado.style.borderColor = '#007bff';
            itemSeleccionado.style.background = '#f8f9fa';
            
            // NUEVO: Actualizar círculo visual del seleccionado
            const label = itemSeleccionado.querySelector('label');
            if (label) {
                const circleContainer = label.querySelector('div');
                if (circleContainer) {
                    circleContainer.style.background = '#007bff';
                    const innerCircle = circleContainer.querySelector('div');
                    if (innerCircle) innerCircle.style.display = 'block';
                }
            }
        }
    },

    // ===============================================
    // ACTUALIZACIÓN DE RESUMEN
    // ===============================================

    actualizarResumenSelloMadera() {
        try {
            const tamanoData = document.querySelector('input[name="tamano_madera"]:checked')?.value || "-|-";
            const [tamanoNombre, tamanoDimensiones] = tamanoData.split("|");
            const cantidad = parseInt(document.getElementById('cantidad_sello')?.value) || 1;

            const resumenTamano = document.getElementById('resumen-tamano-sello');
            const resumenCantidad = document.getElementById('resumen-cantidad-sello');

            if (resumenTamano) resumenTamano.textContent = `${tamanoNombre} - ${tamanoDimensiones}`;
            if (resumenCantidad) resumenCantidad.textContent = cantidad > 0 ? cantidad : 1;

            console.log('📊 Resumen sello madera actualizado:', { tamanoNombre, tamanoDimensiones, cantidad });
        } catch (error) {
            console.error('❌ Error actualizando resumen sello madera:', error);
        }
    },

    actualizarResumenSelloAutomatico() {
        try {
            const modeloData = document.querySelector('input[name="modelo_automatico"]:checked')?.value || "-|-";
            const [modeloNombre, modeloTamano] = modeloData.split("|");
            const cantidad = parseInt(document.getElementById('cantidad_sello')?.value) || 1;

            const resumenModelo = document.getElementById('resumen-modelo-sello');
            const resumenTamano = document.getElementById('resumen-tamano-sello');
            const resumenCantidad = document.getElementById('resumen-cantidad-sello');

            if (resumenModelo) resumenModelo.textContent = modeloNombre;
            if (resumenTamano) resumenTamano.textContent = modeloTamano;
            if (resumenCantidad) resumenCantidad.textContent = cantidad > 0 ? cantidad : 1;

            console.log('📊 Resumen sello automático actualizado:', { modeloNombre, modeloTamano, cantidad });
        } catch (error) {
            console.error('❌ Error actualizando resumen sello automático:', error);
        }
    },

    actualizarResumenTintaSello() {
        try {
            const color = document.querySelector('input[name="color_tinta"]:checked')?.value || "-";
            const cantidad = parseInt(document.getElementById('cantidad_sello')?.value) || 1;

            const resumenColor = document.getElementById('resumen-color-sello');
            const resumenCantidad = document.getElementById('resumen-cantidad-sello');

            if (resumenColor) resumenColor.textContent = color;
            if (resumenCantidad) resumenCantidad.textContent = cantidad > 0 ? cantidad : 1;

            console.log('📊 Resumen tinta sello actualizado:', { color, cantidad });
        } catch (error) {
            console.error('❌ Error actualizando resumen tinta sello:', error);
        }
    },

    actualizarResumenCojinSello() {
        try {
            const tamanoData = document.querySelector('input[name="tamano_cojin"]:checked')?.value || "-|-";
            const [tamanoNombre, tamanoDimensiones] = tamanoData.split("|");
            const cantidad = parseInt(document.getElementById('cantidad_sello')?.value) || 1;

            const resumenTamano = document.getElementById('resumen-tamano-sello');
            const resumenCantidad = document.getElementById('resumen-cantidad-sello');

            if (resumenTamano) resumenTamano.textContent = `${tamanoNombre} - ${tamanoDimensiones}`;
            if (resumenCantidad) resumenCantidad.textContent = cantidad > 0 ? cantidad : 1;

            console.log('📊 Resumen cojín sello actualizado:', { tamanoNombre, tamanoDimensiones, cantidad });
        } catch (error) {
            console.error('❌ Error actualizando resumen cojín sello:', error);
        }
    },

    // ===============================================
    // FUNCIONES AUXILIARES
    // ===============================================

    obtenerCodigoColor(nombreColor) {
        return this.config.coloresTinta[nombreColor] || { background: '#6c757d', border: '#495057' };
    },

    mostrarErrorSellos(mensaje, container = null) {
        const errorHTML = `<div class="error-message" style="padding: 20px; background: #f8d7da; color: #721c24; border: 1px solid #f5c6cb; border-radius: 5px; margin: 20px 0;">${mensaje}</div>`;
        
        if (container) {
            container.innerHTML = errorHTML;
        } else {
            const contenedores = [
                document.getElementById('opciones-dinamicas-sellos'),
                document.getElementById('opciones-dinamicas-laser'),
                document.querySelector('.formulario'),
                document.body
            ].filter(c => c);
            
            if (contenedores.length > 0) {
                contenedores[0].innerHTML = errorHTML;
            }
        }
    },

    // ===============================================
    // FUNCIONES DE VALIDACIÓN
    // ===============================================

    validarFormularioSellos() {
        console.log('🔍 Validando formulario sellos...');
        
        const cantidad = parseInt(document.getElementById('cantidad_sello')?.value) || 0;
        
        if (cantidad <= 0) {
            this.mostrarErrorSellos('Ingresa una cantidad válida mayor a 0', document.getElementById('cantidad_sello'));
            return false;
        }

        if (cantidad > 100) {
            this.mostrarErrorSellos('La cantidad máxima permitida es 100 unidades', document.getElementById('cantidad_sello'));
            return false;
        }

        // Validar selección según el tipo de sello
        const tieneMadera = document.querySelector('input[name="tamano_madera"]');
        const tieneAutomatico = document.querySelector('input[name="modelo_automatico"]');
        const tieneTinta = document.querySelector('input[name="color_tinta"]');
        const tieneCojin = document.querySelector('input[name="tamano_cojin"]');

        if (tieneMadera && !document.querySelector('input[name="tamano_madera"]:checked')) {
            this.mostrarErrorSellos('Selecciona un tamaño para el sello de madera', document.querySelector('.options-grid'));
            return false;
        }

        if (tieneAutomatico && !document.querySelector('input[name="modelo_automatico"]:checked')) {
            this.mostrarErrorSellos('Selecciona un modelo para el sello automático', document.querySelector('.options-grid'));
            return false;
        }

        if (tieneTinta && !document.querySelector('input[name="color_tinta"]:checked')) {
            this.mostrarErrorSellos('Selecciona un color de tinta', document.querySelector('.options-grid'));
            return false;
        }

        if (tieneCojin && !document.querySelector('input[name="tamano_cojin"]:checked')) {
            this.mostrarErrorSellos('Selecciona un tamaño para el cojín', document.querySelector('.options-grid'));
            return false;
        }

        console.log('✅ Validación sellos exitosa');
        return true;
    },

    // ===============================================
    // FUNCIONES DE OBTENCIÓN DE DATOS
    // ===============================================

    obtenerDatosSellos() {
        const datos = {
            modelo: window.currentCodigoSello || '',
            cantidad: parseInt(document.getElementById('cantidad_sello')?.value) || 0
        };

        // Determinar el tipo de sello seleccionado
        const tieneMadera = document.querySelector('input[name="tamano_madera"]');
        const tieneAutomatico = document.querySelector('input[name="modelo_automatico"]');
        const tieneTinta = document.querySelector('input[name="color_tinta"]');
        const tieneCojin = document.querySelector('input[name="tamano_cojin"]');

        if (tieneMadera) {
            datos.tipo = 'sello_madera';
            const tamanoData = document.querySelector('input[name="tamano_madera"]:checked')?.value || "-|-";
            const [tamanoNombre, tamanoDimensiones] = tamanoData.split("|");
            datos.tamano = tamanoNombre;
            datos.dimensiones = tamanoDimensiones;
        } else if (tieneAutomatico) {
            datos.tipo = 'sello_automatico';
            const modeloData = document.querySelector('input[name="modelo_automatico"]:checked')?.value || "-|-";
            const [modeloNombre, modeloDimensiones] = modeloData.split("|");
            datos.modelo = modeloNombre;
            datos.dimensiones = modeloDimensiones;
        } else if (tieneTinta) {
            datos.tipo = 'tinta_sello';
            datos.color = document.querySelector('input[name="color_tinta"]:checked')?.value || "";
        } else if (tieneCojin) {
            datos.tipo = 'cojin_sello';
            const tamanoData = document.querySelector('input[name="tamano_cojin"]:checked')?.value || "-|-";
            const [tamanoNombre, tamanoDimensiones] = tamanoData.split("|");
            datos.tamano = tamanoNombre;
            datos.dimensiones = tamanoDimensiones;
        }

        return datos;
    },

    formatearDatosParaEnvio(codigo) {
        const datos = this.obtenerDatosSellos();
        datos.modelo = codigo;
        
        const formData = new FormData();

        formData.append('modelo_sello', datos.modelo);
        formData.append('tipo_sello', datos.tipo || '');
        formData.append('cantidad_sello', datos.cantidad);

        if (datos.tamano) formData.append('tamano', datos.tamano);
        if (datos.dimensiones) formData.append('dimensiones', datos.dimensiones);
        if (datos.modelo && datos.tipo !== 'sello_automatico') formData.append('modelo_sello', datos.modelo);
        if (datos.color) formData.append('color', datos.color);

        return formData;
    },

    // ===============================================
    // FUNCIONES DE UTILIDAD
    // ===============================================

    formatearNumero(numero) {
        return new Intl.NumberFormat('es-MX').format(numero);
    },

    // ===============================================
    // FUNCIONES DE DESTRUCCIÓN
    // ===============================================

    destruir() {
        console.log('🧹 Módulo sellos limpiado');
    },

    // ===============================================
    // FUNCIONES DE DEBUG
    // ===============================================

    debugSellos(codigo) {
        const datos = this.obtenerDatosSellos();
        datos.modelo = codigo;
        console.log('🔧 DEBUG Sellos:', datos);
        return datos;
    },

    obtenerTipoSelloActual() {
        return document.getElementById('tipo-sello')?.value || 'Desconocido';
    }
};