// solicitudes.js - Archivo Principal que integra todos los módulos

class SistemaSeleccionDisenos {
    constructor() {
        this.modulos = {};
        this.elementos = {};
        this.estado = {
            coloresSeleccionados: {},
            coloresSeleccionadosProductos: {},
            tallasSeleccionadas: []
        };
        
        // Definir tipos de productos soportados
        this.TIPOS_PRODUCTOS = {
            SELLOS: 'SELLOS',
            PLOTTER: 'PLOTTER',
            LASER: 'LASER',
            OFFSET: 'OFFSET',
            PLAYERAS: 'PLAYERAS',
            PRODUCTOS_BASICOS: 'PRODUCTOS_BASICOS',
            IMPRESION: 'IMPRESION',
            LLAVEROS: 'LLAVEROS',
            VINIL: 'VINIL',
            BOLETOS: 'BOLETOS',
            DTF: 'DTF',
            DESCONOCIDO: 'DESCONOCIDO'
        };
        
        this.init();
    }

    // ===============================================
    // 1. INICIALIZACIÓN PRINCIPAL
    // ===============================================
    async init() {
        console.log('🚀 Inicializando sistema de selección de diseños...');
        
        try {
            // Cargar módulo plotter si es necesario
            await this.cargarPlotterModule();
            await this.cargarVinilModule();
            
            // Inicializar componentes en orden
            await this.inicializarElementos();
            await this.cargarModulos();
            
            // Configurar eventos y UI
            this.inicializarEventos();
            this.inicializarModulos();
            this.inicializarCheckboxesSerigrafia();
            this.inicializarGeneracionSolicitud();
            this.inicializarSistemaArchivosDTF(); // Nuevo: Inicializar sistema de archivos DTF
            
            console.log('✅ Sistema inicializado correctamente');
            
            // Depurar sistema (opcional, puede comentarse después)
            this.depurarSistema();
            
        } catch (error) {
            console.error('❌ Error inicializando sistema:', error);
            this.inicializarFallbacks();
        }
    }

    async cargarPlotterModule() {
        if (!window.plotterModule && window.location.href.includes('plotter')) {
            try {
                const plotterModule = await import('/javascript/modulos/plotter.js');
                window.plotterModule = plotterModule.default || plotterModule;
                console.log('✅ Módulo plotter cargado específicamente');
            } catch (error) {
                console.warn('⚠️ No se pudo cargar módulo plotter:', error);
            }
        }
    }

    async cargarVinilModule() {
        if (!window.vinilModule && window.location.href.includes('corte_vinil')) {
            try {
                const vinilModule = await import('/javascript/modulos/vinil.js');
                window.vinilModule = vinilModule.default || vinilModule;
                console.log('✅ Módulo vinil cargado específicamente');
            } catch (error) {
                console.warn('⚠️ No se pudo cargar módulo vinil:', error);
            }
        }
    }

    // ===============================================
    // 2. INICIALIZACIÓN DE ELEMENTOS DEL DOM
    // ===============================================
    async inicializarElementos() {
        // Esperar a que el DOM esté listo
        if (document.readyState === 'loading') {
            await new Promise(resolve => document.addEventListener('DOMContentLoaded', resolve));
        }

        const elementosClave = {
            // Modal
            modal: '#modal-disenos',
            modalBtn: '.selector-diseno-btn',
            closeBtn: '.cerrar-btn',
            designOptionsContainer: '.opciones-diseno',
            
            // Formulario
            selectedDesignDisplay: '#diseno-seleccionado',
            selectedDesignHidden: '#modelo-seleccionado-hidden',
            selectedColorHidden: '#color-seleccionado-hidden',
            
            // Contenedores dinámicos
            dynamicOptionsContainer: '#opciones-dinamicas',
            dynamicOptionsContainerProductos: '#opciones-dinamicas-productos',
            dynamicOptionsContaineroffset: '#opciones-dinamicas-offset',
            dynamicOptionsContainerlaser: '#opciones-dinamicas-laser',
            dynamicOptionsContainerplotter: '#opciones-dinamicas-plotter',
            dynamicOptionsContainersello: '#opciones-dinamicas-sellos',
            dynamicOptionsContainerllaveros: '#opciones-dinamicas-llaveros',
            dynamicOptionsContainervinil: '#opciones-dinamicas-vinil',
            dynamicOptionsContainerboletos: '#opciones-dinamicas-boletos',
            dynamicOptionsContainerdtf: '#opciones-dinamicas-dtf',
            
            // Formulario
            formulario: '#solicitudForm',
            btnGenerar: '#btnGenerarSolicitud',
            
            // Elementos específicos de vinil (si existen)
            tipoVinilSelect: '#tipo_vinil_seleccionado'
        };

        // Seleccionar elementos
        for (const [key, selector] of Object.entries(elementosClave)) {
            this.elementos[key] = document.querySelector(selector);
            
            // Asignar a window para compatibilidad
            if (key.includes('dynamicOptionsContainer')) {
                window[key] = this.elementos[key];
            }
        }

        // Asignar estado global para compatibilidad
        window.coloresSeleccionados = this.estado.coloresSeleccionados;
        window.coloresSeleccionadosProductos = this.estado.coloresSeleccionadosProductos;
        window.tallasSeleccionadas = this.estado.tallasSeleccionadas;
    }

    // ===============================================
    // 3. CARGA DE MÓDULOS
    // ===============================================
    async cargarModulos() {
        console.log('📦 Cargando módulos...');
        
        const modulosConfig = [
            { nombre: 'comunes', ruta: './modulos/comunes.js' },
            { nombre: 'serigrafia', ruta: './modulos/serigrafia.js' },
            { nombre: 'offset', ruta: './modulos/offset.js' },
            { nombre: 'laser', ruta: './modulos/laser.js' },
            { nombre: 'plotter', ruta: './modulos/plotter.js' },
            { nombre: 'sellos', ruta: './modulos/sellos.js' },
            { nombre: 'impresion', ruta: './modulos/volantes_tripticos_tarjetas.js' },
            { nombre: 'llaveros', ruta: './modulos/llaveros.js' },
            { nombre: 'vinil', ruta: './modulos/vinil.js' },
            { nombre: 'boletos', ruta: './modulos/boletos.js' },
            { nombre: 'dtf', ruta: './modulos/dtf.js' }
        ];

        const cargas = modulosConfig.map(async ({ nombre, ruta }) => {
            try {
                const modulo = await import(ruta);
                this.modulos[nombre] = modulo.default || modulo;
                console.log(`✅ Módulo ${nombre} cargado`);
            } catch (error) {
                console.error(`❌ Error cargando módulo ${nombre}:`, error);
                this.modulos[nombre] = this.crearModuloFallback(nombre);
            }
        });

        await Promise.allSettled(cargas);
    }

    crearModuloFallback(nombre) {
        const modulo = {
            inicializar: () => console.log(`🔄 Módulo ${nombre} (fallback) inicializado`),
            validarFormulario: () => {
                console.warn(`⚠️ Validación de ${nombre} usando fallback`);
                return true;
            },
            formatearDatosParaEnvio: () => {
                console.warn(`⚠️ Formateo de datos de ${nombre} usando fallback`);
                return {};
            }
        };

        const metodosEspecificos = {
            serigrafia: ['generarSelectoresPlayeras', 'generarSelectoresProductos'],
            offset: ['generarSelectoresOffset'],
            laser: ['generarSelectoresLaser'],
            plotter: ['generarSelectoresPlotter'],
            sellos: ['generarSelectoresSellos'],
            impresion: ['generarSelectoresImpresion'],
            llaveros: ['generarSelectoresLlaveros'],
            vinil: ['generarSelectoresVinil', 'validarFormularioVinil', 'obtenerDatosVinilParaEnvio'],
            boletos: ['generarSelectoresBoletos', 'validarFormularioBoletos', 'formatearDatosParaEnvio'],
            dtf: ['generarSelectoresDTF', 'validarFormularioDTF', 'formatearDatosParaEnvio']
        };

        if (metodosEspecificos[nombre]) {
            metodosEspecificos[nombre].forEach(metodo => {
                modulo[metodo] = () => {
                    console.error(`❌ Módulo ${nombre} no disponible - función ${metodo} llamada`);
                    this.mostrarErrorEnContenedor(`Módulo ${nombre} no disponible`);
                };
            });
        }

        return modulo;
    }

    // ===============================================
    // 4. INICIALIZACIÓN DE EVENTOS
    // ===============================================
    inicializarEventos() {
        this.inicializarEventosModal();
        this.inicializarEventosSeleccion();
        this.inicializarEventosVinil();
    }

    inicializarEventosModal() {
        const { modal, modalBtn, closeBtn } = this.elementos;

        if (modalBtn && modal) {
            modalBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.abrirModal();
            });
        }

        if (closeBtn && modal) {
            closeBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.cerrarModal();
            });
        }

        if (modal) {
            modal.addEventListener('click', (event) => {
                if (event.target === modal) {
                    this.cerrarModal();
                }
            });

            document.addEventListener('keydown', (event) => {
                if (event.key === 'Escape' && modal.style.display === 'flex') {
                    this.cerrarModal();
                }
            });
        }
    }

    inicializarEventosSeleccion() {
        const { designOptionsContainer } = this.elementos;
        
        if (designOptionsContainer) {
            designOptionsContainer.addEventListener('click', (event) => {
                const opcion = event.target.closest('.opcion');
                if (opcion) {
                    this.seleccionarDiseno(opcion);
                    event.preventDefault();
                    event.stopPropagation();
                }
            });
        }
    }

    inicializarEventosVinil() {
        if (window.location.href.includes('corte_vinil')) {
            this.detectarTipoVinilActual();
        }
    }

    detectarTipoVinilActual() {
        const url = window.location.href;
        let tipoVinil = 'normal';
        
        if (url.includes('metalico')) tipoVinil = 'metalico';
        else if (url.includes('carbono')) tipoVinil = 'carbono';
        else if (url.includes('textil')) tipoVinil = 'textil';
        
        window.tipoVinilActual = tipoVinil;
        console.log('🎨 Tipo de vinil detectado:', tipoVinil);
    }

    // ===============================================
    // 5. INICIALIZACIÓN SISTEMA ARCHIVOS DTF
    // ===============================================
    inicializarSistemaArchivosDTF() {
        const personalizadoCheckbox = document.getElementById('personalizado');
        const descripcionTextarea = document.getElementById('descripcion_personalizado');
        const fileInput = document.getElementById('file_personalizado');
        const selectFilesBtn = document.getElementById('select-files-btn');
        const fileList = document.getElementById('file-list');
        const selectedFilesDiv = document.getElementById('selected-files');
        
        // Si no existen los elementos DTF, salir
        if (!personalizadoCheckbox || !fileInput) {
            return;
        }

        // Configurar atributos del input de archivos
        fileInput.setAttribute('multiple', 'true');
        fileInput.setAttribute('name', 'file_personalizado[]'); // NOTA: Usar array []
        fileInput.setAttribute('accept', '.pdf,.png,.jpg,.jpeg,.ai,.psd,.eps,.svg');

        // Array para almacenar archivos seleccionados
        window.dtfSelectedFiles = [];

        // Configurar evento del checkbox
        personalizadoCheckbox.addEventListener('change', function() {
            const isEnabled = this.checked;
            
            // Habilitar/deshabilitar elementos
            if (selectFilesBtn) selectFilesBtn.disabled = !isEnabled;
            if (descripcionTextarea) descripcionTextarea.disabled = !isEnabled;
            fileInput.disabled = !isEnabled;
            
            if (!isEnabled) {
                // Limpiar archivos si se desactiva
                window.dtfSelectedFiles = [];
                fileInput.value = '';
                if (fileList) fileList.style.display = 'none';
                if (selectedFilesDiv) selectedFilesDiv.innerHTML = '';
            }
        });

        // Configurar botón para seleccionar archivos
        if (selectFilesBtn) {
            selectFilesBtn.addEventListener('click', function() {
                fileInput.click();
            });
        }

        // Configurar input de archivos
        fileInput.addEventListener('change', function(e) {
            handleFileSelection(e.target.files);
        });

        // Función para manejar la selección de archivos
        const handleFileSelection = (files) => {
            if (!files || files.length === 0) {
                if (fileList) fileList.style.display = 'none';
                return;
            }
            
            // Limitar a 10 archivos
            const maxFiles = 10;
            if (files.length > maxFiles) {
                alert(`Solo puedes seleccionar hasta ${maxFiles} archivos.`);
                fileInput.value = '';
                return;
            }
            
            // Validar tamaño máximo (20MB)
            const maxSize = 20 * 1024 * 1024;
            let hasInvalidFile = false;
            
            // Limpiar archivos previos
            window.dtfSelectedFiles = [];
            if (selectedFilesDiv) selectedFilesDiv.innerHTML = '';
            
            // IMPORTANTE: Sincronizar con el input real
            const dataTransfer = new DataTransfer();
            
            // Procesar cada archivo
            for (let i = 0; i < files.length; i++) {
                const file = files[i];
                
                // Validar tamaño
                if (file.size > maxSize) {
                    alert(`El archivo "${file.name}" excede el tamaño máximo de 20MB`);
                    hasInvalidFile = true;
                    continue;
                }
                
                // Validar tipo
                const validExtensions = ['pdf', 'png', 'jpg', 'jpeg', 'ai', 'psd', 'eps', 'svg'];
                const extension = file.name.split('.').pop().toLowerCase();
                
                if (!validExtensions.includes(extension)) {
                    alert(`El archivo "${file.name}" no tiene un formato válido. Formatos aceptados: PDF, PNG, JPG, AI, PSD, EPS, SVG`);
                    hasInvalidFile = true;
                    continue;
                }
                
                window.dtfSelectedFiles.push(file);
                dataTransfer.items.add(file); // Agregar al DataTransfer
                addFileToList(file, i);
            }
            
            // Asignar los archivos válidos al input
            fileInput.files = dataTransfer.files;
            
            // Si hay archivos inválidos, limpiar la selección
            if (hasInvalidFile) {
                if (window.dtfSelectedFiles.length === 0) {
                    fileInput.value = '';
                    if (selectedFilesDiv) selectedFilesDiv.innerHTML = '';
                    if (fileList) fileList.style.display = 'none';
                    return;
                }
            }
            
            // Mostrar lista de archivos
            if (window.dtfSelectedFiles.length > 0 && fileList) {
                fileList.style.display = 'block';
                
                // Agregar resumen
                const summary = document.createElement('div');
                summary.className = 'file-item';
                summary.style.background = '#e9ecef';
                summary.innerHTML = `<span><strong>Total: ${window.dtfSelectedFiles.length} archivo(s) seleccionado(s)</strong></span>`;
                if (selectedFilesDiv) selectedFilesDiv.appendChild(summary);
                
                console.log(`✅ ${window.dtfSelectedFiles.length} archivos listos para enviar`);
            } else if (fileList) {
                fileList.style.display = 'none';
            }
        };

        // Función para agregar archivo a la lista visual
        const addFileToList = (file, index) => {
            if (!selectedFilesDiv) return;
            
            const fileItem = document.createElement('div');
            fileItem.className = 'file-item';
            
            const fileSize = file.size > 1024 * 1024 
                ? (file.size / (1024 * 1024)).toFixed(2) + ' MB'
                : (file.size / 1024).toFixed(2) + ' KB';
            
            const fileExtension = file.name.split('.').pop().toUpperCase();
            
            fileItem.innerHTML = `
                <span>
                    <strong>${file.name}</strong><br>
                    <small>Tipo: ${fileExtension} | Tamaño: ${fileSize} | Nº: ${index + 1}</small>
                </span>
                <button type="button" class="remove-file" data-index="${index}">✕ Eliminar</button>
            `;
            
            selectedFilesDiv.appendChild(fileItem);
            
            // Agregar evento al botón de eliminar
            const removeBtn = fileItem.querySelector('.remove-file');
            removeBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                const indexToRemove = parseInt(e.target.getAttribute('data-index'));
                removeFile(indexToRemove);
            });
        };

        // Función para eliminar un archivo
        const removeFile = (index) => {
            if (index >= 0 && index < window.dtfSelectedFiles.length) {
                // Eliminar del array
                window.dtfSelectedFiles.splice(index, 1);
                
                // Actualizar lista visual
                updateFileList();
                
                // Actualizar el input de archivos
                updateFileInput();
            }
        };

        // Función para actualizar la lista visual
        const updateFileList = () => {
            if (!selectedFilesDiv) return;
            
            selectedFilesDiv.innerHTML = '';
            
            // Recrear la lista con los archivos restantes
            window.dtfSelectedFiles.forEach((file, index) => {
                addFileToList(file, index);
            });
            
            // Actualizar resumen
            if (window.dtfSelectedFiles.length > 0 && fileList) {
                const summary = document.createElement('div');
                summary.className = 'file-item';
                summary.style.background = '#e9ecef';
                summary.innerHTML = `<span><strong>Total: ${window.dtfSelectedFiles.length} archivo(s) seleccionado(s)</strong></span>`;
                selectedFilesDiv.appendChild(summary);
                fileList.style.display = 'block';
            } else if (fileList) {
                fileList.style.display = 'none';
            }
        };

        // Función para actualizar el input de archivos
        const updateFileInput = () => {
            // Crear un nuevo DataTransfer
            const dataTransfer = new DataTransfer();
            
            // Agregar archivos restantes
            window.dtfSelectedFiles.forEach(file => {
                dataTransfer.items.add(file);
            });
            
            // Asignar al input
            fileInput.files = dataTransfer.files;
        };

        // Inicializar estado
        if (personalizadoCheckbox.checked) {
            if (selectFilesBtn) selectFilesBtn.disabled = false;
            if (descripcionTextarea) descripcionTextarea.disabled = false;
            fileInput.disabled = false;
        }
    }

    // ===============================================
    // 6. MANEJO DEL MODAL
    // ===============================================
    abrirModal() {
        const { modal } = this.elementos;
        if (modal) {
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    }

    cerrarModal() {
        const { modal } = this.elementos;
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }

    // ===============================================
    // 7. SELECCIÓN DE DISEÑO
    // ===============================================
    seleccionarDiseno(opcion) {
        const designCode = opcion.getAttribute('data-diseno');
        
        this.actualizarDisplayDiseno(designCode);
        this.cerrarModal();
        this.generarSelectores(designCode);
    }

    actualizarDisplayDiseno(codigo) {
        const { selectedDesignDisplay, selectedDesignHidden } = this.elementos;
        
        if (selectedDesignDisplay) {
            selectedDesignDisplay.textContent = codigo;
        }
        
        if (selectedDesignHidden) {
            selectedDesignHidden.value = codigo;
        }
    }

    // ===============================================
    // 8. GENERACIÓN DE SELECTORES DINÁMICOS
    // ===============================================
    generarSelectores(codigo) {
        console.log('🔧 Generando selectores para:', codigo);
        
        const data = window.modeloData?.[codigo];
        if (!data) {
            console.error('❌ No hay datos para el modelo:', codigo);
            this.mostrarErrorEnTodosContenedores('⚠️ Este diseño no tiene variantes definidas en el sistema.');
            return;
        }

        this.limpiarEstadoAnterior();
        const tipoDetectado = this.detectarTipoProducto(data, codigo);
        console.log('🎯 Tipo detectado:', tipoDetectado);

        this.ejecutarGeneradorPorTipo(tipoDetectado, codigo);
    }

    // ===============================================
    // 9. DETECCIÓN DE TIPO DE PRODUCTO
    // ===============================================
    detectarTipoProducto(data, codigo) {
        const { cantidades, colores, tallas, copias, tipo, tamanos, cortes, loteria } = data;
        const tipoData = (tipo || '').toLowerCase();
        const nombre = (data.diseno_nombre || '').toLowerCase();
        const codigoLower = codigo.toLowerCase();
        
        // Detección por código
        const deteccionPorCodigo = this.detectarPorCodigo(codigo, codigoLower);
        if (deteccionPorCodigo) return deteccionPorCodigo;
        
        // Detección por tipo y nombre
        const deteccionPorTipoNombre = this.detectarPorTipoNombre(tipoData, nombre);
        if (deteccionPorTipoNombre) return deteccionPorTipoNombre;
        
        // Detección por estructura de datos
        const deteccionPorEstructura = this.detectarPorEstructura(data, cantidades, colores, tallas, copias, tamanos, cortes, loteria);
        if (deteccionPorEstructura) return deteccionPorEstructura;
        
        // Detección por palabras clave
        const deteccionPorPalabrasClave = this.detectarPorPalabrasClave(codigoLower, nombre);
        if (deteccionPorPalabrasClave) return deteccionPorPalabrasClave;
        
        console.warn(`⚠️ ${codigo} - Tipo no detectado, usando DESCONOCIDO`);
        return this.TIPOS_PRODUCTOS.DESCONOCIDO;
    }

    detectarPorCodigo(codigo, codigoLower) {
        if (codigo.includes('SELL') || codigo.includes('TINSELL') || codigo.includes('COJSELL')) {
            return this.TIPOS_PRODUCTOS.SELLOS;
        }
        
        if (codigo.includes('PLOT')) {
            return this.TIPOS_PRODUCTOS.PLOTTER;
        }
        
        const esVolante = codigoLower.includes('volc') || codigoLower.includes('vol');
        const esTriptico = codigoLower.includes('tripc') || codigoLower.includes('tríp') || codigoLower.includes('tript');
        const esTarjeta = codigoLower.includes('tarjeta') || codigoLower.includes('tar');
        if (esVolante || esTriptico || esTarjeta) {
            return this.TIPOS_PRODUCTOS.IMPRESION;
        }
        
        if (codigo.includes('LLAVE') || codigoLower.includes('llaver')) {
            return this.TIPOS_PRODUCTOS.LLAVEROS;
        }
        
        if (codigo.includes('VINIL') || codigoLower.includes('vinil')) {
            return this.TIPOS_PRODUCTOS.VINIL;
        }
        
        if (codigo.includes('BOLETO') || codigoLower.includes('boleto') || 
            codigo.includes('RIFA') || codigoLower.includes('rifa') ||
            codigo.includes('TOMBOLA') || codigoLower.includes('tombola') ||
            codigo.includes('LOTERIA') || codigoLower.includes('lotería') ||
            codigo.includes('L') || codigoLower.includes('boletos') ||
            codigo === 'BOLETOSCH' || codigo === 'BOLETOSCHL') {
            return this.TIPOS_PRODUCTOS.BOLETOS;
        }
        
        // DETECCIÓN DE DTF
        if (codigo.includes('DTF') || codigoLower.includes('dtf') || 
            codigo === 'IMPDTFTEX' || codigo === 'IMPDTFUV') {
            console.log('✅ Detectado como DTF por código:', codigo);
            return this.TIPOS_PRODUCTOS.DTF;
        }
        
        return null;
    }

    detectarPorTipoNombre(tipoData, nombre) {
        const tiposMapeo = [
            { tipo: 'sello', producto: this.TIPOS_PRODUCTOS.SELLOS },
            { tipo: 'plotter', producto: this.TIPOS_PRODUCTOS.PLOTTER },
            { tipo: 'laser', producto: this.TIPOS_PRODUCTOS.LASER },
            { tipo: 'offset', producto: this.TIPOS_PRODUCTOS.OFFSET },
            { tipo: 'volante', producto: this.TIPOS_PRODUCTOS.IMPRESION },
            { tipo: 'triptico', producto: this.TIPOS_PRODUCTOS.IMPRESION },
            { tipo: 'tarjeta', producto: this.TIPOS_PRODUCTOS.IMPRESION },
            { tipo: 'llavero', producto: this.TIPOS_PRODUCTOS.LLAVEROS },
            { tipo: 'llaver', producto: this.TIPOS_PRODUCTOS.LLAVEROS },
            { tipo: 'vinil', producto: this.TIPOS_PRODUCTOS.VINIL },
            { tipo: 'vinil_normal', producto: this.TIPOS_PRODUCTOS.VINIL },
            { tipo: 'vinil_metalico', producto: this.TIPOS_PRODUCTOS.VINIL },
            { tipo: 'vinil_carbono', producto: this.TIPOS_PRODUCTOS.VINIL },
            { tipo: 'vinil_textil', producto: this.TIPOS_PRODUCTOS.VINIL },
            { tipo: 'boleto', producto: this.TIPOS_PRODUCTOS.BOLETOS },
            { tipo: 'boletos', producto: this.TIPOS_PRODUCTOS.BOLETOS },
            { tipo: 'rifa', producto: this.TIPOS_PRODUCTOS.BOLETOS },
            { tipo: 'tombola', producto: this.TIPOS_PRODUCTOS.BOLETOS },
            { tipo: 'lotería', producto: this.TIPOS_PRODUCTOS.BOLETOS },
            { tipo: 'loteria', producto: this.TIPOS_PRODUCTOS.BOLETOS },
            { tipo: 'dtf', producto: this.TIPOS_PRODUCTOS.DTF },
            { tipo: 'dtf_textil', producto: this.TIPOS_PRODUCTOS.DTF },
            { tipo: 'dtf_uv', producto: this.TIPOS_PRODUCTOS.DTF },
            { tipo: 'direct to film', producto: this.TIPOS_PRODUCTOS.DTF }
        ];
        
        for (const { tipo, producto } of tiposMapeo) {
            if (tipoData.includes(tipo) || nombre.includes(tipo)) {
                return producto;
            }
        }
        
        return null;
    }

    detectarPorEstructura(data, cantidades, colores, tallas, copias, tamanos, cortes, loteria) {
        if (copias && typeof copias === 'object' && Object.keys(copias).length > 0) {
            return this.TIPOS_PRODUCTOS.OFFSET;
        }
        
        if (Array.isArray(cantidades) && cantidades.length > 0 && 
            !Array.isArray(colores) && !Array.isArray(tallas)) {
            return this.TIPOS_PRODUCTOS.OFFSET;
        }
        
        if (Array.isArray(tallas) && tallas.length > 0) {
            return this.TIPOS_PRODUCTOS.PLAYERAS;
        }
        
        if ((Array.isArray(tamanos) && tamanos.length > 0) || 
            (Array.isArray(cortes) && cortes.length > 0)) {
            return this.TIPOS_PRODUCTOS.VINIL;
        }
        
        if (Array.isArray(colores) && colores.length > 0) {
            return this.TIPOS_PRODUCTOS.PRODUCTOS_BASICOS;
        }
        
        const esLlaveroCodigo = data.diseno_nombre?.toLowerCase().includes('llavero') || 
                               data.tipo?.toLowerCase().includes('llavero');
        if (Array.isArray(cantidades) && cantidades.length > 0 && 
            (esLlaveroCodigo || data.tipo?.toLowerCase().includes('personalizado'))) {
            return this.TIPOS_PRODUCTOS.LLAVEROS;
        }
        
        if (data.tamanos !== undefined || data.impresion !== undefined || 
            data.papel !== undefined || data.medida !== undefined ||
            data.area_de_impresion !== undefined) {
            return this.TIPOS_PRODUCTOS.LASER;
        }
        
        const esBoletoNombre = data.diseno_nombre?.toLowerCase().includes('boleto') || 
                               data.diseno_nombre?.toLowerCase().includes('rifa') ||
                               data.diseno_nombre?.toLowerCase().includes('tombola');
        
        if ((Array.isArray(cantidades) && cantidades.length > 0) && 
            (esBoletoNombre || data.tipo?.toLowerCase().includes('boleto') || 
             data.loteria !== undefined)) {
            return this.TIPOS_PRODUCTOS.BOLETOS;
        }
        
        // DETECCIÓN DE DTF
        const esDTFNombre = data.diseno_nombre?.toLowerCase().includes('dtf') || 
                           data.diseno_nombre?.toLowerCase().includes('textil') ||
                           data.diseno_nombre?.toLowerCase().includes('uv');
        
        if ((data.tamano_maximo !== undefined || data.tipo_archivo_desc !== undefined) && 
            (esDTFNombre || data.tipo?.toLowerCase().includes('dtf'))) {
            return this.TIPOS_PRODUCTOS.DTF;
        }
        
        return null;
    }

    detectarPorPalabrasClave(codigoLower, nombre) {
        const palabrasClave = {
            offset: ['autocopiante', 'notas', 'talonario', 'notpac', 'ticket', 'factura', 'recibo', 'formato'],
            laser: ['imp', 'opalina', 'adhesivo', 'papel', 'couche', 'couché', 'impresión', 'print'],
            llaveros: ['botella', 'campana', 'personalizado', 'cuadro', 'corazón', 'casa', 'keychain', 'llave'],
            vinil: ['corte', 'adhesivo', 'película', 'sticker', 'decal', 'calcomanía', 'plotter'],
            boletos: ['boleto', 'boletos', 'rifa', 'rifas', 'tombola', 'lotería', 'loteria', 'rifac', 'tombolac'],
            dtf: ['dtf', 'direct to film', 'transfer', 'estampado', 'film', 'textil', 'uv']
        };
        
        for (const [tipo, palabras] of Object.entries(palabrasClave)) {
            for (const palabra of palabras) {
                if (codigoLower.includes(palabra) || nombre.includes(palabra)) {
                    return this.TIPOS_PRODUCTOS[tipo.toUpperCase()];
                }
            }
        }
        
        return null;
    }

    ejecutarGeneradorPorTipo(tipo, codigo) {
        console.log(`🎯 Ejecutando generador para: ${tipo}, código: ${codigo}`);
        
        const generadores = {
            [this.TIPOS_PRODUCTOS.SELLOS]: () => {
                this.modulos.sellos?.generarSelectoresSellos?.(codigo);
            },
            [this.TIPOS_PRODUCTOS.PLOTTER]: () => {
                this.modulos.plotter?.generarSelectoresPlotter?.(codigo);
            },
            [this.TIPOS_PRODUCTOS.LASER]: () => {
                this.modulos.laser?.generarSelectoresLaser?.(codigo);
            },
            [this.TIPOS_PRODUCTOS.OFFSET]: () => {
                this.modulos.offset?.generarSelectoresOffset?.(codigo);
            },
            [this.TIPOS_PRODUCTOS.PLAYERAS]: () => {
                this.modulos.serigrafia?.generarSelectoresPlayeras?.(codigo);
            },
            [this.TIPOS_PRODUCTOS.PRODUCTOS_BASICOS]: () => {
                this.modulos.serigrafia?.generarSelectoresProductos?.(codigo);
            },
            [this.TIPOS_PRODUCTOS.IMPRESION]: () => {
                this.modulos.impresion?.generarSelectoresImpresion?.(codigo);
            },
            [this.TIPOS_PRODUCTOS.LLAVEROS]: () => {
                this.modulos.llaveros?.generarSelectoresLlaveros?.(codigo);
            },
            [this.TIPOS_PRODUCTOS.VINIL]: () => {
                this.generarSelectoresVinil(codigo);
            },
            [this.TIPOS_PRODUCTOS.BOLETOS]: () => {
                if (this.modulos.boletos?.generarSelectoresBoletos) {
                    this.modulos.boletos.generarSelectoresBoletos(codigo);
                }
            },
            [this.TIPOS_PRODUCTOS.DTF]: () => {
                console.log('🎨 EJECUTANDO GENERADOR DE DTF PARA:', codigo);
                
                if (this.modulos.dtf?.generarSelectoresDTF) {
                    this.modulos.dtf.generarSelectoresDTF(codigo);
                } else {
                    // Fallback: Mostrar información básica de DTF
                    this.mostrarInterfazDTFFallback(codigo);
                }
            },
            [this.TIPOS_PRODUCTOS.DESCONOCIDO]: () => {
                this.mostrarInterfazGenerica(codigo);
            }
        };

        const generador = generadores[tipo];
        if (generador) {
            generador();
        } else {
            console.error(`❌ No hay generador para tipo: ${tipo}`);
            this.mostrarErrorEnTodosContenedores('⚠️ No se pudo cargar la configuración para este producto.');
        }
    }

    mostrarInterfazDTFFallback(codigo) {
        const data = window.modeloData?.[codigo];
        const contenedorDTF = document.getElementById('opciones-dinamicas-dtf');
        
        if (!contenedorDTF || !data) return;
        
        const info = data.informacion || {};
        
        contenedorDTF.innerHTML = `
            <div class="dtf-configuration">
                <h3>${data.diseno_nombre || codigo} - DTF UV</h3>
                
                <div class="info-panel">
                    <h4>📋 Información del modelo:</h4>
                    <ul class="info-list">
                        <li><strong>Tamaño máximo:</strong> ${data.tamano_maximo || 'No especificado'}</li>
                        <li><strong>Tipo de archivo:</strong> ${info.tipo_archivo || 'No especificado'}</li>
                        <li><strong>Correo para envío:</strong> ${info.correo_envio || 'No especificado'}</li>
                        <li><strong>Resolución recomendada:</strong> ${info.resolucion || 'No especificado'}</li>
                        <li><strong>Modo de color:</strong> ${info.modo_color || 'No especificado'}</li>
                        <li><strong>Cantidad:</strong> ${info.cantidad || 'No especificado'}</li>
                        <li><strong>Horario de impresión:</strong> ${info.horario || 'No especificado'}</li>
                        <li><strong>Urgencia:</strong> ${info.urgencia || 'No especificado'}</li>
                        ${info.nota_adicional ? `<li><strong>Nota adicional:</strong> ${info.nota_adicional}</li>` : ''}
                    </ul>
                </div>
                
                <div class="instructions">
                    <h4>📝 Instrucciones para archivos:</h4>
                    <ul>
                        <li>Formato preferido: PDF o PNG</li>
                        <li>Resolución mínima: 300 DPI</li>
                        <li>Modo de color: CMYK para mejor calidad</li>
                        <li>Incluir márgenes de seguridad</li>
                        <li>Especificar colores exactos si es necesario</li>
                    </ul>
                </div>
            </div>
        `;
    }

    generarSelectoresVinil(codigo) {
        const tipoVinil = window.tipoVinilActual || 'normal';
        console.log(`🎨 Generando selectores VINIL para ${codigo}, tipo: ${tipoVinil}`);
        
        if (this.modulos.vinil?.generarSelectoresVinil) {
            this.modulos.vinil.generarSelectoresVinil(codigo, tipoVinil);
        } else if (window.vinilModule?.generarSelectoresVinil) {
            window.vinilModule.generarSelectoresVinil(codigo, tipoVinil);
        } else {
            this.mostrarErrorEnContenedor('Módulo de vinil no disponible');
        }
    }

    mostrarInterfazGenerica(codigo) {
        const data = window.modeloData?.[codigo];
        if (!data) return;

        const contenedor = this.obtenerContenedorDefault();
        if (contenedor) {
            contenedor.innerHTML = `
                <div class="interfaz-generica">
                    <h3>${data.diseno_nombre || codigo}</h3>
                    <p>Configuración básica del producto</p>
                    <div class="info-datos">
                        <p>Si necesitas configurar este producto, contacta al administrador.</p>
                    </div>
                </div>
            `;
        }
    }

    // ===============================================
    // 10. MANEJO DE ESTADO
    // ===============================================
    limpiarEstadoAnterior() {
        const contenedoresIds = [
            'opciones-dinamicas',
            'opciones-dinamicas-productos',
            'opciones-dinamicas-offset',
            'opciones-dinamicas-laser',
            'opciones-dinamicas-plotter',
            'opciones-dinamicas-sellos',
            'opciones-dinamicas-volantes_tripticos_tarjetas',
            'opciones-dinamicas-llaveros',
            'opciones-dinamicas-vinil',
            'opciones-dinamicas-boletos',
            'opciones-dinamicas-dtf',
            'contenedor-impresion-dinamico'
        ];
        
        contenedoresIds.forEach(id => {
            const contenedor = document.getElementById(id);
            if (contenedor) {
                contenedor.innerHTML = '';
            }
        });

        this.estado.coloresSeleccionados = {};
        this.estado.coloresSeleccionadosProductos = {};
        this.estado.tallasSeleccionadas = [];
        
        window.coloresSeleccionados = this.estado.coloresSeleccionados;
        window.coloresSeleccionadosProductos = this.estado.coloresSeleccionadosProductos;
        window.tallasSeleccionadas = this.estado.tallasSeleccionadas;

        if (this.elementos.selectedColorHidden) {
            this.elementos.selectedColorHidden.value = '';
        }
    }

    // ===============================================
    // 11. CHECKBOXES DE SERIGRAFÍA
    // ===============================================
    inicializarCheckboxesSerigrafia() {
        const configCheckboxes = [
            { id: 'frente', file: 'file_frente', desc: 'descripcion_frente' },
            { id: 'espalda', file: 'file_espalda', desc: 'descripcion_espalda' },
            { id: 'personalizado', file: 'file_personalizado', desc: 'descripcion_personalizado' },
            { id: 'visera', file: 'file_visera', desc: 'descripcion_visera' }
        ];

        configCheckboxes.forEach(config => {
            this.configurarCheckbox(config);
        });
    }

    configurarCheckbox({ id, file, desc }) {
        const checkbox = document.getElementById(id);
        const fileInput = document.getElementById(file);
        const descInput = document.getElementById(desc);

        if (!checkbox || !fileInput || !descInput) return;

        const actualizarEstado = () => {
            const activado = checkbox.checked;
            
            fileInput.disabled = !activado;
            descInput.disabled = !activado;
            fileInput.required = activado;
            descInput.required = activado;

            if (!activado) {
                fileInput.value = '';
                descInput.value = '';
            }
        };

        checkbox.addEventListener('change', actualizarEstado);
        actualizarEstado();
    }

    // ===============================================
    // 12. GENERACIÓN DE SOLICITUD
    // ===============================================
    inicializarGeneracionSolicitud() {
        const { formulario } = this.elementos;
        if (!formulario) return;
        
        formulario.addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.procesarEnvioFormulario();
        });
    }

    async procesarEnvioFormulario() {
        const { formulario, btnGenerar } = this.elementos;

        if (!this.validarFormularioCompleto()) {
            return;
        }

        try {
            this.mostrarLoading(btnGenerar, true);
            await this.enviarFormulario(formulario);
            this.mostrarMensajeExito();
        } catch (error) {
            console.error('❌ Error al enviar formulario:', error);
            this.mostrarError('❌ Error al generar la solicitud. Por favor, intenta nuevamente.');
        } finally {
            this.mostrarLoading(btnGenerar, false);
        }
    }

    validarFormularioCompleto() {
        const { selectedDesignHidden } = this.elementos;

        if (!selectedDesignHidden?.value) {
            this.mostrarError('❌ Debes seleccionar un modelo');
            return false;
        }

        const codigo = selectedDesignHidden.value;
        const tipoDetectado = this.detectarTipoProducto(window.modeloData?.[codigo] || {}, codigo);
        
        console.log('🔍 Validando formulario para tipo:', tipoDetectado, 'código:', codigo);
        
        const validacionesPorTipo = {
            [this.TIPOS_PRODUCTOS.IMPRESION]: () => 
                this.modulos.impresion?.validarFormularioImpresion?.() ?? true,
            [this.TIPOS_PRODUCTOS.OFFSET]: () => 
                this.modulos.offset?.validarFormularioOffset?.() ?? true,
            [this.TIPOS_PRODUCTOS.LLAVEROS]: () => 
                this.modulos.llaveros?.validarFormularioLlaveros?.() ?? true,
            [this.TIPOS_PRODUCTOS.VINIL]: () => 
                this.validarFormularioVinil(),
            [this.TIPOS_PRODUCTOS.BOLETOS]: () => {
                if (this.modulos.boletos?.validarFormularioBoletos) {
                    return this.modulos.boletos.validarFormularioBoletos();
                } else {
                    this.mostrarError('Error en el sistema de boletos');
                    return false;
                }
            },
            [this.TIPOS_PRODUCTOS.DTF]: () => {
                console.log('🔍 Validando formulario de DTF...');
                return this.validarFormularioDTF();
            }
        };

        if (validacionesPorTipo[tipoDetectado]) {
            return validacionesPorTipo[tipoDetectado]();
        }

        return this.validarCheckboxesSerigrafia();
    }

    validarFormularioDTF() {
        const personalizadoCheckbox = document.getElementById('personalizado');
        const esPersonalizado = personalizadoCheckbox ? personalizadoCheckbox.checked : false;
        
        if (esPersonalizado) {
            // Validar que haya archivos seleccionados
            if (!window.dtfSelectedFiles || window.dtfSelectedFiles.length === 0) {
                this.mostrarError('❌ Debes subir al menos un archivo para DTF personalizado');
                return false;
            }

            // Validar descripción
            const descInput = document.getElementById('descripcion_personalizado');
            if (!descInput || !descInput.value.trim()) {
                this.mostrarError('❌ Debes agregar una descripción para el DTF personalizado');
                descInput?.focus();
                return false;
            }

            // Validar cada archivo
            const validExtensions = ['pdf', 'png', 'jpg', 'jpeg', 'ai', 'psd', 'eps', 'svg'];
            for (let i = 0; i < window.dtfSelectedFiles.length; i++) {
                const file = window.dtfSelectedFiles[i];
                const extension = file.name.split('.').pop().toLowerCase();
                
                if (!validExtensions.includes(extension)) {
                    this.mostrarError(`❌ El archivo "${file.name}" no tiene un formato válido. Formatos aceptados: PDF, PNG, JPG, AI, PSD, EPS, SVG`);
                    return false;
                }
                
                if (file.size > 20 * 1024 * 1024) {
                    this.mostrarError(`❌ El archivo "${file.name}" excede el tamaño máximo de 20MB`);
                    return false;
                }
            }
        }
        
        return true;
    }

    validarFormularioVinil() {
        const codigo = this.elementos.selectedDesignHidden?.value;
        if (!codigo) return false;

        const tipoDetectado = this.detectarTipoProducto(window.modeloData?.[codigo] || {}, codigo);
        
        if (tipoDetectado === this.TIPOS_PRODUCTOS.VINIL) {
            if (this.modulos.vinil?.validarFormularioVinil) {
                return this.modulos.vinil.validarFormularioVinil();
            } else if (window.vinilModule?.validarFormularioVinil) {
                return window.vinilModule.validarFormularioVinil();
            }
            
            const coloresMetrosHidden = document.getElementById('colores-metros-hidden');
            const totalMetrosHidden = document.getElementById('total-metros-hidden');
            
            if (!coloresMetrosHidden?.value || coloresMetrosHidden.value === '{}') {
                this.mostrarError('❌ Debes seleccionar al menos un color y especificar los metros');
                return false;
            }
            
            try {
                const coloresMetros = JSON.parse(coloresMetrosHidden.value);
                const coloresConMetros = Object.keys(coloresMetros).length;
                
                if (coloresConMetros === 0) {
                    this.mostrarError('❌ Debes seleccionar al menos un color y especificar los metros');
                    return false;
                }
                
                const totalMetros = parseFloat(totalMetrosHidden?.value) || 0;
                if (totalMetros <= 0) {
                    this.mostrarError('❌ El total de metros debe ser mayor a 0');
                    return false;
                }
                
                return true;
                
            } catch (error) {
                console.error('Error al validar datos de vinil:', error);
                this.mostrarError('❌ Error en los datos del vinil. Por favor, verifica la selección.');
                return false;
            }
        }
        
        const colorInput = document.getElementById('color-seleccionado-hidden');
        if (!colorInput?.value) {
            this.mostrarError('❌ Debes seleccionar un color para el vinil');
            return false;
        }

        const anchoInput = document.getElementById('ancho_vinil');
        const altoInput = document.getElementById('alto_vinil');
        if (!anchoInput?.value || !altoInput?.value) {
            this.mostrarError('❌ Debes especificar el tamaño del vinil');
            return false;
        }

        const ancho = parseFloat(anchoInput.value);
        const alto = parseFloat(altoInput.value);
        
        if (ancho <= 0 || alto <= 0 || isNaN(ancho) || isNaN(alto)) {
            this.mostrarError('❌ El tamaño debe ser un número positivo');
            return false;
        }

        const cantidadInput = document.getElementById('cantidad_vinil');
        if (!cantidadInput?.value) {
            this.mostrarError('❌ Debes especificar la cantidad');
            return false;
        }

        const cantidad = parseInt(cantidadInput.value);
        if (cantidad <= 0 || isNaN(cantidad)) {
            this.mostrarError('❌ La cantidad debe ser un número positivo');
            return false;
        }

        return true;
    }

    validarCheckboxesSerigrafia() {
        const checkboxesMarcados = document.querySelectorAll('.checkbox-serigrafia:checked');
        
        for (let checkbox of checkboxesMarcados) {
            const fileInput = document.getElementById(checkbox.getAttribute('data-file'));
            const descInput = document.getElementById(checkbox.getAttribute('data-desc'));
            const nombre = checkbox.nextElementSibling?.textContent?.trim() || 'este campo';
            
            if (!fileInput?.files[0]) {
                this.mostrarError(`❌ Debes subir un archivo para ${nombre}`);
                fileInput?.focus();
                return false;
            }
            
            if (!descInput?.value.trim()) {
                this.mostrarError(`❌ Debes agregar una descripción para ${nombre}`);
                descInput?.focus();
                return false;
            }
        }
        
        return true;
    }

    async enviarFormulario(formulario) {
        const { selectedDesignHidden } = this.elementos;
        const codigo = selectedDesignHidden?.value;
        const phpProcess = formulario.dataset.php;

        if (!phpProcess) {
            throw new Error('No se especificó el proceso PHP');
        }

        const formData = new FormData(formulario);
        
        // IMPORTANTE: Agregar datos específicos ANTES de enviar
        this.agregarDatosEspecificos(formData, codigo);
        
        // Depurar contenido del FormData
        console.log('📤 Contenido del FormData:');
        for (let pair of formData.entries()) {
            if (pair[1] instanceof File) {
                console.log(`  📄 ${pair[0]}: ${pair[1].name} (${pair[1].size} bytes)`);
            } else {
                console.log(`  📝 ${pair[0]}: ${pair[1]}`);
            }
        }

        const response = await fetch(phpProcess, {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }

        const blob = await response.blob();
        
        if (blob.size === 0) {
            throw new Error('El archivo ZIP recibido está vacío');
        }

        this.descargarArchivo(blob);
    }

    agregarDatosEspecificos(formData, codigo) {
        const tipoDetectado = this.detectarTipoProducto(window.modeloData?.[codigo] || {}, codigo);
        
        console.log(`📦 Agregando datos específicos para tipo: ${tipoDetectado}, código: ${codigo}`);
        
        // PRIMERO: Agregar archivos DTF si existen
        if (tipoDetectado === this.TIPOS_PRODUCTOS.DTF) {
            console.log('📤 Agregando archivos DTF al formulario...');
            this.agregarArchivosDTF(formData);
        }
        
        // Luego agregar otros datos específicos
        const agregadoresDatos = {
            [this.TIPOS_PRODUCTOS.IMPRESION]: () => 
                this.modulos.impresion?.formatearDatosParaEnvio?.(),
            [this.TIPOS_PRODUCTOS.OFFSET]: () => 
                this.modulos.offset?.formatearDatosParaEnvio?.(),
            [this.TIPOS_PRODUCTOS.LLAVEROS]: () => 
                this.modulos.llaveros?.formatearDatosParaEnvio?.(),
            [this.TIPOS_PRODUCTOS.PLOTTER]: () => 
                window.plotterModule?.formatearDatosParaEnvio?.(),
            [this.TIPOS_PRODUCTOS.VINIL]: () => 
                this.obtenerDatosVinilParaEnvio(codigo),
            [this.TIPOS_PRODUCTOS.BOLETOS]: () => {
                if (this.modulos.boletos?.formatearDatosParaEnvio) {
                    return this.modulos.boletos.formatearDatosParaEnvio();
                }
                return {};
            },
            [this.TIPOS_PRODUCTOS.DTF]: () => {
                console.log('📤 Formateando datos de DTF para envío');
                
                // Si el módulo DTF no está disponible, usar datos básicos
                if (this.modulos.dtf?.formatearDatosParaEnvio) {
                    return this.modulos.dtf.formatearDatosParaEnvio();
                } else {
                    // Datos básicos de DTF
                    const datos = {
                        tipo_dtf: 'DTF UV',
                        es_personalizado: document.getElementById('personalizado')?.checked || false,
                        descripcion_personalizado: document.getElementById('descripcion_personalizado')?.value || '',
                        cantidad_archivos: window.dtfSelectedFiles?.length || 0
                    };
                    return datos;
                }
            }
        };

        const agregador = agregadoresDatos[tipoDetectado];
        if (agregador) {
            try {
                const datosEspecificos = agregador();
                this.agregarDatosAFormData(formData, datosEspecificos);
                console.log(`📦 Datos específicos para ${tipoDetectado} agregados:`, datosEspecificos);
            } catch (error) {
                console.error(`❌ Error al agregar datos para ${tipoDetectado}:`, error);
            }
        }
    }

    agregarArchivosDTF(formData) {
        // Verificar si hay archivos DTF seleccionados
        if (window.dtfSelectedFiles && window.dtfSelectedFiles.length > 0) {
            console.log(`📁 Agregando ${window.dtfSelectedFiles.length} archivos DTF...`);
            
            // Agregar cada archivo individualmente al FormData
            window.dtfSelectedFiles.forEach((file, index) => {
                // Usar el mismo nombre del input pero asegurando múltiples
                formData.append('file_personalizado[]', file, file.name);
                console.log(`  ➕ Archivo ${index + 1}: ${file.name} (${file.size} bytes)`);
            });
        } else {
            console.log('📁 No hay archivos DTF para agregar');
        }
        
        // También verificar el input de archivos tradicional
        const fileInput = document.getElementById('file_personalizado');
        if (fileInput && fileInput.files.length > 0) {
            console.log(`📁 Input tradicional tiene ${fileInput.files.length} archivos`);
            
            // Agregar archivos del input tradicional también
            for (let i = 0; i < fileInput.files.length; i++) {
                formData.append('file_personalizado[]', fileInput.files[i]);
            }
        }
    }

    obtenerDatosVinilParaEnvio(codigo) {
        if (this.modulos.vinil?.obtenerDatosVinilParaEnvio) {
            return this.modulos.vinil.obtenerDatosVinilParaEnvio();
        } else if (window.vinilModule?.obtenerDatosVinilParaEnvio) {
            return window.vinilModule.obtenerDatosVinilParaEnvio();
        }
        
        const datos = {};
        
        datos.codigo = codigo;
        datos.tipo_vinil = window.tipoVinilActual || 'normal';
        
        const colorInput = document.getElementById('color-seleccionado-hidden');
        if (colorInput?.value) datos.color = colorInput.value;
        
        const anchoInput = document.getElementById('ancho_vinil');
        const altoInput = document.getElementById('alto_vinil');
        if (anchoInput?.value && altoInput?.value) {
            datos.ancho = anchoInput.value;
            datos.alto = altoInput.value;
        }
        
        const cantidadInput = document.getElementById('cantidad_vinil');
        if (cantidadInput?.value) datos.cantidad = cantidadInput.value;
        
        const corteSeleccionado = document.querySelector('input[name="tipo_corte"]:checked');
        if (corteSeleccionado?.value) datos.tipo_corte = corteSeleccionado.value;
        
        return datos;
    }

    agregarDatosAFormData(formData, datos) {
        if (datos instanceof FormData) {
            datos.forEach((value, key) => {
                formData.append(key, value);
            });
        } else if (typeof datos === 'object') {
            Object.keys(datos).forEach(key => {
                formData.append(key, datos[key]);
            });
        }
    }

    descargarArchivo(blob) {
        const { selectedDesignHidden } = this.elementos;
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        
        a.href = url;
        a.download = `solicitud_${selectedDesignHidden.value}_${Date.now()}.zip`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    }

    // ===============================================
    // 13. UTILIDADES DE UI
    // ===============================================
    mostrarLoading(boton, mostrar) {
        if (!boton) return;

        const btnText = boton.querySelector('.btn-text');
        const btnLoading = boton.querySelector('.btn-loading');

        if (btnText) btnText.style.display = mostrar ? 'none' : 'inline';
        if (btnLoading) btnLoading.style.display = mostrar ? 'inline' : 'none';
        boton.disabled = mostrar;
    }

    mostrarError(mensaje) {
        alert(mensaje);
    }

    mostrarMensajeExito() {
        alert('✅ Solicitud generada exitosamente. Descargando archivo...');
    }

    mostrarErrorEnContenedor(mensaje) {
        const contenedorActivo = this.obtenerContenedorActivo();
        if (contenedorActivo) {
            contenedorActivo.innerHTML = `<div class="error-message">${mensaje}</div>`;
        }
    }

    mostrarErrorEnTodosContenedores(mensaje) {
        const contenedor = this.obtenerContenedorDefault();
        if (contenedor) {
            contenedor.innerHTML = `
                <div class="error-message">
                    <div class="error-icon">⚠️</div>
                    <div class="error-content">
                        <strong>Error en configuración:</strong>
                        <p>${mensaje}</p>
                        <p><small>Contacta al administrador si el problema persiste.</small></p>
                    </div>
                </div>
            `;
        }
    }

    obtenerContenedorActivo() {
        const contenedores = [
            'opciones-dinamicas',
            'opciones-dinamicas-productos',
            'opciones-dinamicas-offset',
            'opciones-dinamicas-laser',
            'opciones-dinamicas-plotter',
            'opciones-dinamicas-sellos',
            'opciones-dinamicas-volantes_tripticos_tarjetas',
            'opciones-dinamicas-llaveros',
            'opciones-dinamicas-vinil',
            'opciones-dinamicas-boletos',
            'opciones-dinamicas-dtf'
        ];
        
        for (const id of contenedores) {
            const contenedor = document.getElementById(id);
            if (contenedor && contenedor.innerHTML.trim() !== '') {
                return contenedor;
            }
        }
        
        return null;
    }

    obtenerContenedorDefault() {
        return document.getElementById('opciones-dinamicas-offset') || 
               document.getElementById('opciones-dinamicas') ||
               document.getElementById('opciones-dinamicas-llaveros') ||
               document.getElementById('opciones-dinamicas-vinil') ||
               document.getElementById('opciones-dinamicas-boletos') ||
               document.getElementById('opciones-dinamicas-dtf');
    }

    // ===============================================
    // 14. INICIALIZACIÓN DE MÓDULOS
    // ===============================================
    inicializarModulos() {
        if (this.modulos.comunes?.inicializar) {
            this.modulos.comunes.inicializar(this.elementos);
        }
    }

    inicializarFallbacks() {
        console.log('🔄 Inicializando con configuración de fallback...');
        this.inicializarCheckboxesSerigrafia();
        this.inicializarGeneracionSolicitud();
    }

    // ===============================================
    // 15. FUNCIONES DE DEPURACIÓN
    // ===============================================
    depurarSistema() {
        console.log('🔍 DEPURACIÓN DEL SISTEMA:');
        console.log('1. Tipos de productos:', this.TIPOS_PRODUCTOS);
        console.log('2. Módulos cargados:', Object.keys(this.modulos));
        console.log('3. Elementos encontrados:', this.elementos);
        console.log('4. Modelos disponibles:', Object.keys(window.modeloData || {}));
        
        if (this.modulos.boletos) {
            console.log('✅ Módulo de boletos cargado');
        } else {
            console.log('❌ Módulo de boletos NO cargado');
        }
        
        if (this.modulos.dtf) {
            console.log('✅ Módulo de DTF cargado');
        } else {
            console.log('❌ Módulo de DTF NO cargado');
        }
    }
}

// ===============================================
// INICIALIZACIÓN AUTOMÁTICA
// ===============================================
document.addEventListener('DOMContentLoaded', () => {
    window.sistemaSeleccion = new SistemaSeleccionDisenos();
});