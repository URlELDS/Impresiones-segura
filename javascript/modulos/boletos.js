// modulos/boletos.js - Sistema para manejo de boletos con diseño minimalista unificado - VERSIÓN CORREGIDA

export default {
    // ===============================================
    // CONFIGURACIÓN
    // ===============================================
    
    config: {
        colores: {
            tombola: {
                primario: '#007bff',
                secundario: '#3395ff',
                fondo: '#ffffff'
            },
            loteria: {
                primario: '#007bff',
                secundario: '#3395ff',
                fondo: '#ffffff'
            },
            neutro: {
                borde: '#E5E7EB',
                texto: '#374151',
                fondo: '#F9FAFB'
            }
        }
    },

    // ===============================================
    // ESTADO MEJORADO
    // ===============================================
    
    estado: {
        cantidadSeleccionada: null,
        loteriaSeleccionada: null,
        esTombola: false,
        cantidadMinima: 100,
        esCantidadPersonalizada: false,
        codigoActual: null,
        disenoNombre: null,
        disenoInfo: null
    },

    // ===============================================
    // FUNCIÓN PRINCIPAL - MEJORADA
    // ===============================================

    generarSelectoresBoletos(codigo) {
        console.log('🎫 GENERANDO SELECTORES PARA BOLETOS:', codigo);
        
        this.estado.codigoActual = codigo;
        const data = window.modeloData ? window.modeloData[codigo] : null;
        
        if (!data) {
            console.error('❌ No hay datos para:', codigo);
            this.mostrarError('No se pudo cargar la configuración para este boleto');
            return;
        }

        // Determinar si es TOMBOLA o LOTERÍA
        this.estado.esTombola = !codigo.includes('L');
        
        // Guardar información del diseño
        this.estado.disenoNombre = data.diseno_nombre || 'Boletos';
        this.estado.disenoInfo = data;
        
        // Verificar datos de lotería
        if (!this.estado.esTombola && (!data.loteria || !Array.isArray(data.loteria) || data.loteria.length === 0)) {
            console.warn('⚠️ El modelo indica lotería pero no tiene configuraciones de lotería');
            this.estado.esTombola = true;
        }
        
        console.log('📊 Datos del boleto:', {
            nombre: this.estado.disenoNombre,
            esTombola: this.estado.esTombola,
            tieneLoteria: !this.estado.esTombola,
            cantidades: data.cantidades?.length || 0,
            loterias: data.loteria?.length || 0,
            disenoInfo: data
        });

        const htmlContent = [
            this.generarHeader(data),
            this.generarSeccionUnificada(data),
            this.generarResumen(data),
            this.generarCamposOcultos(codigo)
        ].join('');

        const contenedor = this.obtenerContenedorBoletos();
        
        if (contenedor) {
            contenedor.innerHTML = htmlContent;
            this.inicializarListeners();
            console.log('✅ Interfaz de boletos generada correctamente');
        } else {
            console.error('❌ No se encontró contenedor para boletos');
        }
    },

    // ===============================================
    // GENERACIÓN DE HTML - DISEÑO UNIFICADO
    // ===============================================

    generarHeader(data) {
        const nombre = data.diseno_nombre || 'Boletos';
        const tipo = this.estado.esTombola ? 'Tombola' : 'Lotería';
        const colorTipo = this.estado.esTombola ? 'tombola' : 'loteria';
        
        return `
            <div class="header-boletos-minimalista">
                <div class="badge-tipo ${colorTipo}">
                    <span class="icono">${this.estado.esTombola ? '🎯' : '🎲'}</span>
                    <span class="texto">${tipo}</span>
                </div>
                <h2 class="titulo-modelo">${this.escapeHTML(nombre)}</h2>
                <p class="subtitulo-minimalista">Selecciona la configuración de boletos</p>
            </div>
        `;
    },

    generarSeccionUnificada(data) {
        const cantidades = data.cantidades || [];
        const loterias = data.loteria || [];
        
        // Ordenar cantidades de menor a mayor
        const cantidadesOrdenadas = [...cantidades]
            .map(c => parseInt(c))
            .filter(c => !isNaN(c) && c > 0)
            .sort((a, b) => a - b);

        if (cantidadesOrdenadas.length === 0) {
            return '<div class="error-minimalista">⚠️ No hay cantidades disponibles</div>';
        }

        // Si es LOTERÍA, mostrar cada cantidad con su configuración correspondiente
        if (!this.estado.esTombola && loterias.length > 0) {
            return this.generarOpcionesLoteriasUnificadas(cantidadesOrdenadas, loterias);
        }
        
        // Si es TOMBOLA
        return this.generarOpcionesTombolaUnificadas(cantidadesOrdenadas);
    },

    generarOpcionesTombolaUnificadas(cantidades) {
        const opcionesPreestablecidas = cantidades.map(cantidad => {
            const cantidadNum = parseInt(cantidad);
            return `
                <div class="opcion-unificada tombola" data-cantidad="${cantidadNum}">
                    <div class="contenido-opcion">
                        <div class="cantidad-display">
                            <span class="numero">${this.formatearNumero(cantidadNum)}</span>
                            <span class="unidad">boletos</span>
                        </div>
                        <div class="detalles-opcion">
                            <div class="badge-estandar">Tombola</div>
                            <div class="descripcion-corta">Numeración consecutiva estándar</div>
                        </div>
                    </div>
                    <div class="selector-opcion">
                        <div class="circulo-selector"></div>
                    </div>
                </div>
            `;
        }).join('');

        return `
            <div class="seccion-unificada-boletos">
                <div class="encabezado-seccion">
                    <h3 class="titulo-seccion">
                        <span class="icono-seccion">📊</span>
                        Cantidad de boletos
                    </h3>
                    <p class="descripcion-seccion">Selecciona una cantidad preestablecida o ingresa una personalizada</p>
                </div>
                
                <div class="input-personalizado-wrapper">
                    <div class="input-group-minimalista">
                        <label for="cantidad-personalizada-input" class="label-minimalista">
                            Cantidad personalizada
                        </label>
                        <div class="input-wrapper-minimalista">
                            <input type="number" 
                                   id="cantidad-personalizada-input" 
                                   class="input-minimalista"
                                   min="${this.estado.cantidadMinima}" 
                                   max="1000000"
                                   step="1"
                                   placeholder="Ej: 1250">
                            <span class="sufijo-input">boletos</span>
                        </div>
                        <div class="ayuda-minimalista">
                            <span class="icono-ayuda">ℹ️</span>
                            Mínimo ${this.formatearNumero(this.estado.cantidadMinima)} boletos
                        </div>
                    </div>
                </div>
                
                <div class="separador-minimalista">
                    <div class="linea-separador"></div>
                    <span class="texto-separador">O elige una opción preestablecida</span>
                    <div class="linea-separador"></div>
                </div>
                
                <div class="grid-opciones">
                    ${opcionesPreestablecidas}
                </div>
            </div>
        `;
    },

    generarOpcionesLoteriasUnificadas(cantidades, loterias) {
        // Crear opciones unificadas: cada cantidad con su configuración de lotería
        const opciones = cantidades.map((cantidad, index) => {
            const cantidadNum = parseInt(cantidad);
            const configLoteria = loterias[index] || loterias[0] || {};
            const descripcion = this.generarDescripcionLoteriaMinimalista(configLoteria);
            
            return `
                <div class="opcion-unificada loteria" 
                     data-cantidad="${cantidadNum}"
                     data-index="${index}"
                     data-config-json='${this.escapeJSON(configLoteria)}'>
                    <div class="contenido-opcion">
                        <div class="cantidad-display">
                            <span class="numero">${this.formatearNumero(cantidadNum)}</span>
                            <span class="unidad">boletos</span>
                        </div>
                        <div class="detalles-opcion">
                            <div class="badge-loteria">Lotería</div>
                            <div class="config-loteria-minimalista">
                                ${descripcion}
                            </div>
                        </div>
                    </div>
                    <div class="selector-opcion">
                        <div class="circulo-selector"></div>
                    </div>
                </div>
            `;
        }).join('');

        return `
            <div class="seccion-unificada-boletos">
                <div class="encabezado-seccion">
                    <h3 class="titulo-seccion">
                        <span class="icono-seccion">🎲</span>
                        Paquetes de lotería
                    </h3>
                    <p class="descripcion-seccion">Cada paquete incluye cantidad y configuración específica</p>
                </div>
                
                <div class="grid-opciones">
                    ${opciones}
                </div>
                
                <div class="info-loteria-global">
                    <div class="tarjeta-info-loteria">
                        <span class="icono-info">ℹ️</span>
                        <div class="contenido-info">
                            <p><strong>Para lotería:</strong> Solo cantidades predefinidas disponibles con configuraciones específicas.</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    generarDescripcionLoteriaMinimalista(config) {
        const { numeros = 1, cifras = 3, numero_extra = 0 } = config;
        
        let descripcion = `<span class="destacado">${numeros} número${numeros > 1 ? 's' : ''}</span> de <span class="destacado">${cifras} cifra${cifras > 1 ? 's' : ''}</span>`;
        
        if (numero_extra > 0) {
            descripcion += ` + <span class="destacado">${numero_extra} extra</span>`;
        }
        
        return descripcion;
    },

    generarResumen(data) {
        const colorTipo = this.estado.esTombola ? 'tombola' : 'loteria';
        const nombre = data.diseno_nombre || 'Boletos';
        
        return `
            <div class="resumen-minimalista">
                <div class="tarjeta-resumen-minimalista ${colorTipo}">
                    <div class="encabezado-resumen">
                        <h3 class="titulo-resumen">
                            <span class="icono-resumen">📋</span>
                            Resumen del pedido
                        </h3>
                        <div class="subtitulo-resumen">${this.escapeHTML(nombre)}</div>
                    </div>
                    <div class="cuerpo-resumen">
                        <div class="fila-resumen">
                            <span class="etiqueta-resumen">Tipo:</span>
                            <span class="valor-resumen">
                                <span class="badge-tipo-resumen ${colorTipo}">
                                    ${this.estado.esTombola ? 'Tombola' : 'Lotería'}
                                </span>
                            </span>
                        </div>
                        <div class="fila-resumen">
                            <span class="etiqueta-resumen">Cantidad:</span>
                            <span id="resumen-cantidad-boletos" class="valor-resumen destacado">
                                <span class="placeholder-resumen">Sin seleccionar</span>
                            </span>
                        </div>
                        ${!this.estado.esTombola ? `
                            <div class="fila-resumen">
                                <span class="etiqueta-resumen">Configuración:</span>
                                <span id="resumen-loteria-boletos" class="valor-resumen">
                                    <span class="placeholder-resumen">Sin seleccionar</span>
                                </span>
                            </div>
                        ` : ''}
                        <div class="separador-resumen"></div>
                        <div class="fila-resumen total">
                            <span class="etiqueta-resumen">Total boletos:</span>
                            <span id="resumen-total-boletos" class="valor-resumen total">
                                0
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    generarCamposOcultos(codigo) {
        const data = window.modeloData?.[this.estado.codigoActual];
        const nombreDiseno = data?.diseno_nombre || 'Boletos de Rifa';
        
        const camposLoteria = !this.estado.esTombola ? `
            <input type="hidden" id="config-loteria-boletos" name="config_loteria" value="">
            <input type="hidden" id="id-loteria-boletos" name="id_loteria" value="">
        ` : '';

        return `
            <div class="campos-ocultos">
                <input type="hidden" id="modelo-boleto" name="modelo_boleto" value="${codigo}">
                <input type="hidden" id="diseno-nombre" name="diseno_nombre" value="${this.escapeHTML(nombreDiseno)}">
                <input type="hidden" id="cantidad-boleto" name="cantidad_boleto" value="">
                <input type="hidden" id="tipo-boleto" name="tipo_boleto" value="${this.estado.esTombola ? 'tombola' : 'loteria'}">
                <input type="hidden" id="es-personalizada" name="es_personalizada" value="false">
                ${camposLoteria}
            </div>
        `;
    },

    // ===============================================
    // INICIALIZACIÓN DE EVENTOS
    // ===============================================

    inicializarListeners() {
        // Limpiar listeners previos
        this.limpiarListeners();
        
        // Inicializar según tipo
        if (this.estado.esTombola) {
            this.inicializarInputCantidadTombola();
            this.inicializarOpcionesPreestablecidas();
        } else {
            this.inicializarOpcionesLoterias();
        }
        
        // Seleccionar primera opción por defecto
        this.seleccionarPrimeraOpcion();
    },

    limpiarListeners() {
        // Esta función es para limpiar listeners si es necesario
        // En este caso, como reemplazamos el HTML completo, no es necesario
    },

    inicializarInputCantidadTombola() {
        const inputPersonalizada = document.getElementById('cantidad-personalizada-input');
        if (!inputPersonalizada) return;
        
        inputPersonalizada.addEventListener('input', (e) => {
            this.procesarInputPersonalizado(e.target.value);
        });
        
        inputPersonalizada.addEventListener('blur', (e) => {
            this.validarInputPersonalizado(e.target);
        });
        
        inputPersonalizada.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                this.procesarInputPersonalizado(e.target.value);
            }
        });
    },

    inicializarOpcionesPreestablecidas() {
        document.querySelectorAll('.opcion-unificada.tombola').forEach(opcion => {
            opcion.addEventListener('click', () => {
                this.seleccionarOpcionTombola(opcion);
            });
        });
    },

    inicializarOpcionesLoterias() {
        document.querySelectorAll('.opcion-unificada.loteria').forEach(opcion => {
            opcion.addEventListener('click', () => {
                this.seleccionarOpcionLoteria(opcion);
            });
        });
    },

    // ===============================================
    // MANEJO DE SELECCIÓN - CORREGIDO
    // ===============================================

    procesarInputPersonalizado(valorTexto) {
        let valor = valorTexto.replace(/[^\d]/g, '');
        
        if (valor) {
            valor = parseInt(valor);
            
            if (valor >= this.estado.cantidadMinima) {
                // Deseleccionar opciones preestablecidas
                document.querySelectorAll('.opcion-unificada').forEach(o => {
                    o.classList.remove('seleccionada');
                });
                
                // Actualizar estado
                this.estado.cantidadSeleccionada = valor;
                this.estado.esCantidadPersonalizada = true;
                this.estado.loteriaSeleccionada = null;
                
                // Actualizar campos ocultos
                document.getElementById('cantidad-boleto').value = valor;
                document.getElementById('es-personalizada').value = 'true';
                
                // Actualizar resumen
                this.actualizarResumen();
            }
        }
    },

    validarInputPersonalizado(inputElement) {
        let valor = parseInt(inputElement.value.replace(/[^\d]/g, ''));
        
        if (isNaN(valor) || valor < this.estado.cantidadMinima) {
            inputElement.value = '';
            this.estado.cantidadSeleccionada = null;
            this.estado.esCantidadPersonalizada = false;
            document.getElementById('es-personalizada').value = 'false';
            this.actualizarResumen();
        }
    },

    seleccionarOpcionTombola(opcion) {
        // Limpiar input personalizado
        const inputPersonalizada = document.getElementById('cantidad-personalizada-input');
        if (inputPersonalizada) {
            inputPersonalizada.value = '';
        }
        
        // Actualizar selección visual
        document.querySelectorAll('.opcion-unificada').forEach(o => {
            o.classList.remove('seleccionada');
        });
        opcion.classList.add('seleccionada');
        
        // Actualizar valores
        const cantidad = parseInt(opcion.dataset.cantidad);
        this.estado.cantidadSeleccionada = cantidad;
        this.estado.esCantidadPersonalizada = false;
        this.estado.loteriaSeleccionada = null;
        
        // Actualizar campos ocultos
        document.getElementById('cantidad-boleto').value = cantidad;
        document.getElementById('es-personalizada').value = 'false';
        
        // Debug
        console.log('🎯 Tombola seleccionada:', cantidad, 'boletos');
        
        // Actualizar resumen
        this.actualizarResumen();
    },

    seleccionarOpcionLoteria(opcion) {
        // Actualizar selección visual
        document.querySelectorAll('.opcion-unificada').forEach(o => {
            o.classList.remove('seleccionada');
        });
        opcion.classList.add('seleccionada');
        
        // Obtener datos de forma segura
        const cantidad = parseInt(opcion.dataset.cantidad);
        const dataIndex = opcion.dataset.index;
        const data = window.modeloData?.[this.estado.codigoActual];
        
        if (data && data.loteria) {
            // OBTENER CONFIGURACIÓN DEL DATASET JSON CORREGIDO
            let config;
            try {
                const configJSON = opcion.getAttribute('data-config-json');
                console.log('📄 JSON del atributo:', configJSON);
                config = JSON.parse(configJSON);
            } catch (e) {
                console.warn('⚠️ No se pudo parsear JSON del dataset, usando configuración por índice');
                config = data.loteria[dataIndex] || data.loteria[0] || {};
            }
            
            // Debug detallado
            console.log('🎲 Lotería seleccionada (CORREGIDO):');
            console.log('  - Cantidad:', cantidad);
            console.log('  - Índice:', dataIndex);
            console.log('  - Configuración:', config);
            
            // Generar JSON string válido con formato correcto
            const configJSON = JSON.stringify({
                numeros: config.numeros || 1,
                cifras: config.cifras || 3,
                numero_extra: config.numero_extra || 0,
                id_loteria: config.id_loteria || '',
                configuracion: this.generarDescripcionConfiguracion(config)
            });
            
            console.log('📦 JSON generado para envío:', configJSON);
            
            // Actualizar estado
            this.estado.cantidadSeleccionada = cantidad;
            this.estado.loteriaSeleccionada = config;
            this.estado.esCantidadPersonalizada = false;
            
            // Actualizar campos ocultos
            document.getElementById('cantidad-boleto').value = cantidad;
            
            // Actualizar campo de configuración de lotería con JSON string válido
            const campoConfig = document.getElementById('config-loteria-boletos');
            if (campoConfig) {
                campoConfig.value = configJSON;
                console.log('✅ Campo config-loteria-boletos actualizado:', campoConfig.value.substring(0, 100));
            } else {
                console.error('❌ Campo config-loteria-boletos no encontrado');
                this.crearCampoConfigLoteria(configJSON);
            }
            
            // Actualizar ID de lotería si existe
            if (config.id_loteria) {
                document.getElementById('id-loteria-boletos').value = config.id_loteria;
            }
            
            document.getElementById('es-personalizada').value = 'false';
            
            // Verificar que los campos estén correctamente actualizados
            this.verificarCamposOcultos();
        }
        
        this.actualizarResumen();
    },

    generarDescripcionConfiguracion(config) {
        const { numeros = 1, cifras = 3, numero_extra = 0 } = config;
        
        let descripcion = `${numeros} número${numeros > 1 ? 's' : ''} de ${cifras} cifra${cifras > 1 ? 's' : ''}`;
        
        if (numero_extra > 0) {
            descripcion += ` + ${numero_extra} extra`;
        }
        
        return descripcion;
    },

    crearCampoConfigLoteria(configJSON) {
        // Crear campo oculto dinámicamente
        const campo = document.createElement('input');
        campo.type = 'hidden';
        campo.id = 'config-loteria-boletos';
        campo.name = 'config_loteria';
        campo.value = configJSON;
        
        // Añadir al formulario
        const formulario = document.querySelector('form') || document.querySelector('.campos-ocultos');
        if (formulario) {
            formulario.appendChild(campo);
            console.log('✅ Campo config-loteria-boletos creado dinámicamente');
        }
    },

    seleccionarPrimeraOpcion() {
        const primeraOpcion = document.querySelector('.opcion-unificada');
        if (primeraOpcion) {
            setTimeout(() => {
                primeraOpcion.click();
                console.log('✅ Primera opción seleccionada automáticamente');
            }, 100);
        }
    },

    // ===============================================
    // VERIFICACIÓN DE CAMPOS OCULTOS
    // ===============================================

    verificarCamposOcultos() {
        console.log('🔍 Verificando campos ocultos:');
        
        const campos = [
            'modelo-boleto',
            'diseno-nombre',
            'cantidad-boleto',
            'tipo-boleto',
            'es-personalizada',
            'config-loteria-boletos',
            'id-loteria-boletos'
        ];
        
        campos.forEach(id => {
            const campo = document.getElementById(id);
            if (campo) {
                console.log(`  - ${id}: ${campo.value ? campo.value.substring(0, 100) : '(vacío)'}`);
            } else {
                console.log(`  - ${id}: NO EXISTE`);
            }
        });
    },

    // ===============================================
    // ACTUALIZACIÓN DE RESUMEN
    // ===============================================

    actualizarResumen() {
        const cantidad = this.estado.cantidadSeleccionada;
        const resumenCantidad = document.getElementById('resumen-cantidad-boletos');
        const resumenTotal = document.getElementById('resumen-total-boletos');
        
        // Actualizar cantidad
        if (cantidad && cantidad > 0) {
            if (resumenCantidad) {
                const tipoTexto = this.estado.esCantidadPersonalizada ? ' (personalizada)' : ' (preestablecida)';
                resumenCantidad.innerHTML = `
                    <span class="valor-cantidad">${this.formatearNumero(cantidad)}</span>
                    <span class="texto-cantidad">boletos${tipoTexto}</span>
                `;
            }
            
            if (resumenTotal) {
                resumenTotal.textContent = this.formatearNumero(cantidad);
            }
        } else {
            if (resumenCantidad) {
                resumenCantidad.innerHTML = '<span class="placeholder-resumen">Sin seleccionar</span>';
            }
            if (resumenTotal) {
                resumenTotal.textContent = '0';
            }
        }
        
        // Actualizar lotería si aplica
        if (!this.estado.esTombola) {
            const opcionSeleccionada = document.querySelector('.opcion-unificada.loteria.seleccionada');
            const resumenLoteria = document.getElementById('resumen-loteria-boletos');
            
            if (opcionSeleccionada && resumenLoteria) {
                const configTexto = opcionSeleccionada.querySelector('.config-loteria-minimalista').innerHTML;
                resumenLoteria.innerHTML = configTexto;
                console.log('✅ Configuración lotería en resumen:', configTexto);
            } else if (resumenLoteria) {
                resumenLoteria.innerHTML = '<span class="placeholder-resumen">Sin seleccionar</span>';
            }
        }
    },

    // ===============================================
    // VALIDACIÓN
    // ===============================================

    validarFormularioBoletos() {
        console.log('🔍 Validando formulario de boletos...');
        
        // Verificar campos ocultos antes de validar
        this.verificarCamposOcultos();
        
        let cantidad = 0;
        
        if (this.estado.esTombola) {
            // Validación para TOMBOLA
            const opcionSeleccionada = document.querySelector('.opcion-unificada.tombola.seleccionada');
            const inputPersonalizada = document.getElementById('cantidad-personalizada-input');
            
            if (opcionSeleccionada) {
                cantidad = parseInt(opcionSeleccionada.dataset.cantidad);
                console.log('✅ Tombola seleccionada:', cantidad, 'boletos');
            } else if (inputPersonalizada && inputPersonalizada.value) {
                cantidad = parseInt(inputPersonalizada.value.replace(/[^\d]/g, ''));
                
                if (isNaN(cantidad) || cantidad < this.estado.cantidadMinima) {
                    this.mostrarError(`La cantidad mínima es ${this.formatearNumero(this.estado.cantidadMinima)} boletos`);
                    return false;
                }
                console.log('✅ Cantidad personalizada:', cantidad, 'boletos');
            }
        } else {
            // Validación para LOTERÍA
            const opcionSeleccionada = document.querySelector('.opcion-unificada.loteria.seleccionada');
            
            if (!opcionSeleccionada) {
                this.mostrarError('Selecciona un paquete de lotería');
                return false;
            }
            
            cantidad = parseInt(opcionSeleccionada.dataset.cantidad);
            console.log('✅ Lotería seleccionada:', cantidad, 'boletos');
            
            // Verificar que config_loteria esté presente y sea un JSON válido
            const configField = document.getElementById('config-loteria-boletos');
            if (!configField || !configField.value) {
                console.error('❌ config_loteria no está presente o está vacío');
                this.mostrarError('Error en la configuración de lotería');
                return false;
            }
            
            try {
                const configJSON = JSON.parse(configField.value);
                console.log('✅ Configuración lotería válida:', configJSON);
            } catch (e) {
                console.error('❌ Error al parsear config_loteria:', e);
                this.mostrarError('Formato de configuración de lotería inválido');
                return false;
            }
        }
        
        if (cantidad === 0 || isNaN(cantidad)) {
            this.mostrarError('Selecciona o ingresa una cantidad de boletos');
            return false;
        }

        console.log('✅ Validación exitosa - Cantidad:', cantidad);
        return true;
    },

    // ===============================================
    // DATOS PARA ENVÍO - CORREGIDO
    // ===============================================

    formatearDatosParaEnvio() {
        const datos = {
            modelo_boleto: document.getElementById('modelo-boleto')?.value || '',
            diseno_nombre: document.getElementById('diseno-nombre')?.value || '',
            cantidad_boleto: document.getElementById('cantidad-boleto')?.value || '0',
            tipo_boleto: document.getElementById('tipo-boleto')?.value || 'tombola',
            es_personalizada: document.getElementById('es-personalizada')?.value || 'false'
        };

        console.log('📤 Datos preparados para envío:', datos);

        if (!this.estado.esTombola) {
            const configLoteria = document.getElementById('config-loteria-boletos')?.value;
            if (configLoteria) {
                try {
                    // Mantener como string JSON para enviar correctamente
                    datos.config_loteria = configLoteria;
                    console.log('✅ config_loteria incluida como string JSON');
                } catch (e) {
                    console.error('❌ Error al incluir lotería:', e);
                }
            } else {
                console.error('❌ config_loteria vacío para lotería');
            }
        }

        return datos;
    },

    // ===============================================
    // UTILIDADES - AÑADIDAS
    // ===============================================

    escapeHTML(texto) {
        if (typeof texto !== 'string') return '';
        const div = document.createElement('div');
        div.textContent = texto;
        return div.innerHTML;
    },

    escapeJSON(obj) {
        return JSON.stringify(obj).replace(/"/g, '&quot;');
    },

    formatearNumero(numero) {
        return new Intl.NumberFormat('es-MX').format(numero);
    },

    mostrarError(mensaje) {
        console.error('❌ Error boletos:', mensaje);
        
        const contenedor = this.obtenerContenedorBoletos();
        if (contenedor) {
            const errorHTML = `
                <div class="error-minimalista">
                    <span class="icono-error">⚠️</span>
                    <span class="texto-error">${mensaje}</span>
                </div>
            `;
            
            // Remover errores previos
            const erroresPrevios = contenedor.querySelectorAll('.error-minimalista');
            erroresPrevios.forEach(error => error.remove());
            
            // Insertar nuevo error
            contenedor.insertAdjacentHTML('afterbegin', errorHTML);
            
            // Auto-remover después de 5 segundos
            setTimeout(() => {
                const errorElement = contenedor.querySelector('.error-minimalista');
                if (errorElement) errorElement.remove();
            }, 5000);
        }
    },

    obtenerContenedorBoletos() {
        const contenedores = [
            'opciones-dinamicas-boletos',
            'opciones-dinamicas'
        ];
        
        for (const id of contenedores) {
            const contenedor = document.getElementById(id);
            if (contenedor) {
                console.log('✅ Contenedor encontrado:', id);
                return contenedor;
            }
        }
        
        console.error('❌ No se encontró contenedor para boletos');
        return null;
    },

    // ===============================================
    // FUNCIÓN DE DEPURACIÓN
    // ===============================================

    debugEstado() {
        console.log('🐛 DEBUG - Estado actual:', {
            codigoActual: this.estado.codigoActual,
            disenoNombre: this.estado.disenoNombre,
            esTombola: this.estado.esTombola,
            cantidadSeleccionada: this.estado.cantidadSeleccionada,
            loteriaSeleccionada: this.estado.loteriaSeleccionada,
            esCantidadPersonalizada: this.estado.esCantidadPersonalizada
        });
        
        this.verificarCamposOcultos();
    }
};