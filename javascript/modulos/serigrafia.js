export default {
    generarSelectoresPlayeras(codigo) {
        console.log('👕 Generando selectores PLAYERAS para:', codigo);
        
        try {
            const data = this.obtenerDatosModelo(codigo);
            if (!data) return;

            const htmlContent = this.generarHTMLPlayeras(data);
            this.inyectarHTML(htmlContent, 'playeras');
            
        } catch (error) {
            console.error('❌ Error en generarSelectoresPlayeras:', error);
            this.mostrarError('Error al cargar las opciones de playeras');
        }
    },

    generarSelectoresProductos(codigo) {
        console.log('📦 Generando selectores PRODUCTOS para:', codigo);
        
        try {
            const data = this.obtenerDatosModelo(codigo);
            if (!data) return;

            const htmlContent = this.generarHTMLProductos(data);
            this.inyectarHTML(htmlContent, 'productos');
            
        } catch (error) {
            console.error('❌ Error en generarSelectoresProductos:', error);
            this.mostrarError('Error al cargar las opciones del producto');
        }
    },

    // ===============================================
    // FUNCIONES DE UTILIDAD PRINCIPALES
    // ===============================================

    obtenerDatosModelo(codigo) {
        if (!window.modeloData) {
            throw new Error('window.modeloData no está definido');
        }

        const data = window.modeloData[codigo];
        if (!data) {
            console.error('❌ No hay datos para:', codigo);
            this.mostrarError(`No se encontraron datos para el modelo: ${codigo}`);
            return null;
        }

        return data;
    },

    generarHTMLPlayeras(data) {
        let htmlContent = '';

        // SECCIÓN DE COLORES
        if (data.colores?.length > 0) {
            htmlContent += this.generarSeccionColores(data.colores, 'Color de la Playera:', 'single');
        }

        // SECCIÓN DE TALLAS
        if (data.tallas?.length > 0) {
            htmlContent += this.generarSeccionTallas(data.tallas);
        }

        // VALIDACIÓN SI NO HAY OPCIONES
        if (!htmlContent) {
            return '<div class="warning-message">⚠️ Este modelo no tiene colores ni tallas definidas</div>';
        }

        return htmlContent;
    },

    generarHTMLProductos(data) {
        if (!data.colores?.length > 0) {
            return '<div class="warning-message">⚠️ Este producto no tiene colores definidos</div>';
        }

        return this.generarSeccionColores(data.colores, 'Color del Producto:', 'multiple');
    },

    generarSeccionColores(colores, titulo, tipoSeleccion = 'single') {
        const coloresFiltrados = colores.filter(color => typeof color === 'string' && color.trim());
        
        if (coloresFiltrados.length === 0) {
            return '<div class="error-message">No hay colores válidos disponibles</div>';
        }

        let html = `
            <div class="color-selector" data-seleccion-tipo="${tipoSeleccion}">
                <h3>${titulo}</h3>
                <div class="color-options-group">
        `;
        
        coloresFiltrados.forEach(colorNombre => {
            const { estilo, clase, borde } = this.obtenerEstiloColor(colorNombre);
            
            html += `
                <button type="button" 
                    class="color-option ${clase}" 
                    data-color-nombre="${this.escapeHTML(colorNombre)}"
                    style="${estilo} border: ${borde};"
                    title="${this.escapeHTML(colorNombre)}"
                    aria-label="Seleccionar color ${this.escapeHTML(colorNombre)}">
                </button>
            `;
        });
        
        // Feedback para selección única
        if (tipoSeleccion === 'single') {
            html += `
                </div>
                <div class="color-selection-feedback">
                    <small>Color seleccionado: <span id="color-seleccionado-texto">Ninguno</span></small>
                </div>
            </div>
            `;
        } else {
            // Para selección múltiple
            html += `
                </div>
                <div class="multiple-colors-summary" style="margin-top: 15px;">
                    <div id="resumen-colores-multiples" class="resumen-colores">
                        <div class="sin-colores">No hay colores seleccionados</div>
                    </div>
                </div>
            </div>
            `;
        }

        return html;
    },

    generarSeccionTallas(tallas) {
        const tallasFiltradas = tallas.filter(talla => 
            (typeof talla === 'string' && talla.trim()) || typeof talla === 'number'
        );

        if (tallasFiltradas.length === 0) {
            return '<div class="error-message">No hay tallas válidas disponibles</div>';
        }

        let html = `
            <div class="size-selector">
                <h3>Cantidades por Talla:</h3>
                <div class="size-inputs-grid">
        `;
        
        tallasFiltradas.forEach(talla => {
            const tallaNombre = String(talla);
            const tallaId = this.generarIdSeguro(tallaNombre);
            const inputName = 'cantidad_' + tallaId;
            
            html += `
                <div class="size-input-group">
                    <label for="${inputName}">${this.escapeHTML(tallaNombre)}:</label>
                    <input type="number" 
                        name="${inputName}" 
                        id="${inputName}" 
                        min="0" 
                        max="9999"
                        value="0" 
                        class="cantidad-input"
                        data-talla="${this.escapeHTML(tallaNombre)}"
                        aria-label="Cantidad para talla ${this.escapeHTML(tallaNombre)}">
                </div>
            `;
        });
        
        html += `
                </div>
                <div class="total-container">
                    <h4>Total de Playeras: <span id="total-playeras">0</span></h4>
                </div>
            </div>
        `;

        return html;
    },

    obtenerEstiloColor(colorNombre) {
        let estilo = 'background-color: #cccccc;';
        let clase = 'default-color';
        let borde = '2px solid transparent';

        // Buscar en colores sólidos
        if (window.coloresSolidos?.[colorNombre]) {
            const colorHex = window.coloresSolidos[colorNombre];
            estilo = `background-color: ${colorHex};`;
            clase = 'solid-color';
            
            // Aplicar borde para colores claros
            if (this.esColorClaro(colorHex, colorNombre)) {
                borde = '2px solid #333333';
            }
        }
        // Buscar en colores jaspeados
        else if (window.coloresJaspeados?.[colorNombre]) {
            const jaspeData = window.coloresJaspeados[colorNombre];
            const rutaImagen = jaspeData.ruta ? `../../${jaspeData.ruta}` : '';
            const fallbackColor = jaspeData.hex_fallback || '#cccccc';
            
            estilo = `
                background-image: url('${rutaImagen}'); 
                background-size: cover; 
                background-color: ${fallbackColor};
                background-blend-mode: multiply;
            `;
            clase = 'jaspe-color';
        }
        // Fallback para colores no encontrados
        else {
            console.warn(`⚠️ Color no encontrado en paletas: ${colorNombre}`);
            clase = 'unknown-color';
        }

        return { estilo, clase, borde };
    },

    esColorClaro(colorHex, colorNombre) {
        if (!colorHex) return false;
        
        const hex = colorHex.replace('#', '').toLowerCase();
        const esBlanco = hex === 'ffffff' || hex === 'fff';
        const nombreIndicaBlanco = colorNombre.toLowerCase().includes('blanco') || 
                                 colorNombre.toLowerCase().includes('white');
        
        return esBlanco || nombreIndicaBlanco;
    },

    generarIdSeguro(texto) {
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

    inyectarHTML(htmlContent, tipo) {
        let contenedor = null;
        
        // Determinar contenedor basado en tipo
        if (tipo === 'productos') {
            contenedor = document.getElementById('opciones-dinamicas-productos');
        } else {
            contenedor = document.getElementById('opciones-dinamicas');
        }
        
        // Fallback
        if (!contenedor) {
            contenedor = document.querySelector('[id*="opciones-dinamicas"]');
        }
        
        if (!contenedor && window.dynamicOptionsContainer) {
            contenedor = window.dynamicOptionsContainer;
        }

        if (!contenedor) {
            console.error('❌ No se encontró el contenedor para inyectar HTML');
            return;
        }

        // Transición suave
        contenedor.style.opacity = '0.5';
        contenedor.style.transition = 'opacity 0.2s ease';
        
        setTimeout(() => {
            contenedor.innerHTML = htmlContent;
            contenedor.style.opacity = '1';
            
            console.log(`✅ HTML ${tipo} inyectado correctamente en:`, contenedor.id);
            this.inicializarComponentes(tipo, contenedor);
        }, 100);
    },

    mostrarError(mensaje) {
        const contenedor = window.dynamicOptionsContainer || document.getElementById('opciones-dinamicas');
        if (contenedor) {
            contenedor.innerHTML = `
                <div class="error-message">
                    <strong>❌ Error:</strong> ${mensaje}
                </div>
            `;
        }
    },

    // ===============================================
    // INICIALIZACIÓN DE COMPONENTES
    // ===============================================

    inicializarComponentes(tipo, contenedor) {
        if (tipo === 'playeras') {
            this.inicializarPlayeras(contenedor);
        } else if (tipo === 'productos') {
            this.inicializarProductos(contenedor);
        }
    },

    inicializarPlayeras(contenedor) {
        console.log('🎮 Inicializando sistema de playeras');
        
        // Inicializar colores (selección única)
        this.configurarSeleccionColores(contenedor);
        
        // Inicializar inputs de cantidad
        this.configurarInputsCantidad(contenedor);
        
        // Calcular total inicial
        this.actualizarTotalPlayeras(contenedor);
        
        // Establecer el campo oculto para colores múltiples como vacío
        this.establecerCampoColoresMultiples(null);
    },

    inicializarProductos(contenedor) {
        console.log('🎮 Inicializando sistema de productos básicos');
        
        // Inicializar sistema de colores múltiples
        this.configurarSeleccionColoresMultiples(contenedor);
        
        // Limpiar campo de color único
        this.limpiarCampoColorUnico();
        
        // Inicializar resumen
        this.actualizarResumenColoresMultiples();
    },

    // ===============================================
    // SISTEMA DE PLAYERAS (SELECCIÓN ÚNICA)
    // ===============================================

    configurarSeleccionColores(contenedor) {
        const colorButtons = contenedor.querySelectorAll('.color-option');
        
        if (colorButtons.length === 0) {
            console.warn('⚠️ No se encontraron botones de color');
            return;
        }

        colorButtons.forEach(button => {
            // Remover listeners existentes
            const newButton = button.cloneNode(true);
            button.parentNode.replaceChild(newButton, button);
            
            newButton.addEventListener('click', (e) => {
                const colorNombre = newButton.getAttribute('data-color-nombre');
                
                if (!colorNombre) return;
                
                // Para selección única (playeras)
                if (!newButton.classList.contains('selected')) {
                    // Deseleccionar todos los demás
                    colorButtons.forEach(b => {
                        b.classList.remove('selected');
                        this.restaurarBordeOriginal(b);
                    });
                    
                    // Seleccionar este
                    newButton.classList.add('selected');
                    newButton.style.borderColor = '#007bff';
                    
                    // Actualizar campo oculto
                    this.actualizarColorSeleccionado(colorNombre);
                }
            });
        });

        // Seleccionar primer color por defecto
        setTimeout(() => {
            const primerBoton = colorButtons[0];
            if (primerBoton && !contenedor.querySelector('.color-option.selected')) {
                primerBoton.click();
            }
        }, 200);
    },

    configurarInputsCantidad(contenedor) {
        const cantidadInputs = contenedor.querySelectorAll('.cantidad-input');
        
        cantidadInputs.forEach(input => {
            input.addEventListener('input', (e) => {
                this.validarInputCantidad(e.target);
                this.actualizarTotalPlayeras(contenedor);
            });

            input.addEventListener('blur', (e) => {
                this.validarInputCantidad(e.target);
            });

            input.addEventListener('keydown', (e) => {
                if (e.key === '-' || e.key === 'e' || e.key === 'E') {
                    e.preventDefault();
                }
            });
        });
    },

    validarInputCantidad(input) {
        let valor = parseInt(input.value) || 0;
        
        if (valor < 0) valor = 0;
        if (valor > 9999) valor = 9999;
        
        if (valor !== parseInt(input.value)) {
            input.value = valor;
        }
        
        input.classList.toggle('has-value', valor > 0);
    },

    actualizarTotalPlayeras(contenedor) {
        const cantidadInputs = contenedor.querySelectorAll('.cantidad-input');
        let total = 0;
        
        cantidadInputs.forEach(input => {
            total += parseInt(input.value) || 0;
        });
        
        const totalElement = contenedor.querySelector('#total-playeras');
        if (totalElement) {
            totalElement.textContent = total.toLocaleString();
            totalElement.classList.toggle('has-total', total > 0);
        }
        
        return total;
    },

    // ===============================================
    // SISTEMA DE PRODUCTOS BÁSICOS (COLORES MÚLTIPLES)
    // ===============================================

    configurarSeleccionColoresMultiples(contenedor) {
        const colorButtons = contenedor.querySelectorAll('.color-option');
        
        if (colorButtons.length === 0) {
            console.warn('⚠️ No se encontraron botones de color múltiple');
            return;
        }

        // Inicializar estado de colores múltiples
        if (!window.coloresSeleccionadosMultiples) {
            window.coloresSeleccionadosMultiples = {};
        }

        colorButtons.forEach(button => {
            // Clonar para evitar duplicados de listeners
            const newButton = button.cloneNode(true);
            button.parentNode.replaceChild(newButton, button);
            
            newButton.addEventListener('click', (e) => {
                const colorNombre = newButton.getAttribute('data-color-nombre');
                
                if (!colorNombre) return;
                
                // Toggle de selección
                if (!newButton.classList.contains('selected')) {
                    // Seleccionar color
                    newButton.classList.add('selected');
                    newButton.style.borderColor = '#007bff';
                    
                    // Inicializar cantidad en 1
                    window.coloresSeleccionadosMultiples[colorNombre] = 1;
                    
                    // Mostrar input de cantidad
                    this.mostrarInputCantidadColor(colorNombre, newButton, contenedor);
                } else {
                    // Deseleccionar color
                    newButton.classList.remove('selected');
                    this.restaurarBordeOriginal(newButton);
                    
                    // Eliminar del estado
                    delete window.coloresSeleccionadosMultiples[colorNombre];
                    
                    // Ocultar input de cantidad
                    this.ocultarInputCantidadColor(colorNombre, contenedor);
                }
                
                // Actualizar resumen y campo oculto
                this.actualizarResumenColoresMultiples();
                this.establecerCampoColoresMultiples(window.coloresSeleccionadosMultiples);
            });
            
            // Restaurar borde inicial
            this.restaurarBordeOriginal(newButton);
        });
    },

    mostrarInputCantidadColor(colorNombre, buttonElement, contenedor) {
        const safeId = `cantidad-container-${colorNombre.replace(/\s+/g, '-').toLowerCase()}`;
        
        // Verificar si ya existe
        let inputContainer = contenedor.querySelector(`#${safeId}`);
        
        if (!inputContainer) {
            // Crear nuevo contenedor
            inputContainer = document.createElement('div');
            inputContainer.id = safeId;
            inputContainer.className = 'cantidad-color-container';
            inputContainer.style.marginTop = '8px';
            inputContainer.style.marginBottom = '15px';
            
            inputContainer.innerHTML = `
                <div class="input-cantidad-vertical">
                    <label for="cantidad-${colorNombre.replace(/\s+/g, '-').toLowerCase()}" 
                           style="display: block; margin-bottom: 5px; font-size: 14px;">
                        <strong>Cantidad para ${colorNombre}:</strong>
                    </label>
                    <input type="number" 
                        id="cantidad-${colorNombre.replace(/\s+/g, '-').toLowerCase()}"
                        min="1" 
                        max="999" 
                        value="1"
                        class="input-cantidad-color"
                        data-color-nombre="${colorNombre}"
                        style="display: block; width: 100px; margin: 0 auto; padding: 8px; text-align: center;">
                </div>
            `;
            
            // Insertar después del botón de color
            if (buttonElement.nextSibling) {
                buttonElement.parentNode.insertBefore(inputContainer, buttonElement.nextSibling);
            } else {
                buttonElement.parentNode.appendChild(inputContainer);
            }
            
            // Agregar event listener para el input
            const inputElement = inputContainer.querySelector('input');
            inputElement.addEventListener('input', (e) => {
                const cantidad = parseInt(e.target.value) || 1;
                const cantidadValida = Math.max(1, Math.min(999, cantidad));
                
                // Actualizar estado
                window.coloresSeleccionadosMultiples[colorNombre] = cantidadValida;
                e.target.value = cantidadValida;
                
                // Actualizar resumen
                this.actualizarResumenColoresMultiples();
                this.establecerCampoColoresMultiples(window.coloresSeleccionadosMultiples);
            });
            
            inputElement.addEventListener('blur', (e) => {
                if (e.target.value === '' || parseInt(e.target.value) < 1) {
                    e.target.value = 1;
                    window.coloresSeleccionadosMultiples[colorNombre] = 1;
                    this.actualizarResumenColoresMultiples();
                    this.establecerCampoColoresMultiples(window.coloresSeleccionadosMultiples);
                }
            });
        } else {
            // Mostrar si está oculto
            inputContainer.style.display = 'block';
        }
    },

    ocultarInputCantidadColor(colorNombre, contenedor) {
        const safeId = `cantidad-container-${colorNombre.replace(/\s+/g, '-').toLowerCase()}`;
        const inputContainer = contenedor.querySelector(`#${safeId}`);
        
        if (inputContainer) {
            inputContainer.style.display = 'none';
        }
    },

    actualizarResumenColoresMultiples() {
        const resumenElement = document.getElementById('resumen-colores-multiples');
        if (!resumenElement) return;
        
        const coloresSeleccionados = window.coloresSeleccionadosMultiples || {};
        const totalColores = Object.keys(coloresSeleccionados).length;
        
        if (totalColores > 0) {
            const totalUnidades = Object.values(coloresSeleccionados).reduce((sum, cant) => sum + cant, 0);
            const detalles = Object.entries(coloresSeleccionados)
                .map(([color, cantidad]) => `${color}: ${cantidad} unidad${cantidad > 1 ? 'es' : ''}`)
                .join(', ');
            
            resumenElement.innerHTML = `
                <div class="resumen-header" style="font-weight: bold; margin-bottom: 5px;">
                    Colores seleccionados (${totalColores}): ${totalUnidades} unidades totales
                </div>
                <div class="resumen-detalles" style="font-size: 14px; color: #666;">
                    ${detalles}
                </div>
            `;
        } else {
            resumenElement.innerHTML = '<div class="sin-colores">No hay colores seleccionados</div>';
        }
    },

    establecerCampoColoresMultiples(datos) {
        // Crear o actualizar campo oculto
        let existingField = document.getElementById('colores-cantidades-hidden');
        if (!existingField) {
            existingField = document.createElement('input');
            existingField.type = 'hidden';
            existingField.name = 'colores_cantidades';
            existingField.id = 'colores-cantidades-hidden';
            const form = document.getElementById('solicitudForm');
            if (form) form.appendChild(existingField);
        }
        
        // También crear campos individuales para cada color (para compatibilidad con PHP)
        this.crearCamposIndividualesColores(datos);
        
        existingField.value = datos ? JSON.stringify(datos) : '';
    },

    crearCamposIndividualesColores(datos) {
        if (!datos) return;
        
        const form = document.getElementById('solicitudForm');
        if (!form) return;
        
        // Eliminar campos anteriores
        document.querySelectorAll('input[name^="color_"], input[name^="cantidad_para_"]').forEach(input => {
            input.remove();
        });
        
        // Crear campos individuales para cada color
        Object.entries(datos).forEach(([color, cantidad]) => {
            if (cantidad > 0) {
                // Campo para el color (compatible con sistema actual)
                const colorInput = document.createElement('input');
                colorInput.type = 'hidden';
                colorInput.name = `color_${color.replace(/\s+/g, '_').toLowerCase()}`;
                colorInput.value = color;
                form.appendChild(colorInput);
                
                // Campo para la cantidad
                const cantidadInput = document.createElement('input');
                cantidadInput.type = 'hidden';
                cantidadInput.name = `cantidad_para_${color.replace(/\s+/g, '_').toLowerCase()}`;
                cantidadInput.value = cantidad;
                form.appendChild(cantidadInput);
                
                console.log(`✅ Campo creado: color_${color.replace(/\s+/g, '_').toLowerCase()} = ${color}`);
                console.log(`✅ Campo creado: cantidad_para_${color.replace(/\s+/g, '_').toLowerCase()} = ${cantidad}`);
            }
        });
    },

    // ===============================================
    // FUNCIONES COMUNES
    // ===============================================

    manejarClickColor(botonClickeado, todosLosBotones) {
        const colorNombre = botonClickeado.getAttribute('data-color-nombre');
        
        if (!colorNombre) return;

        // Remover selección anterior
        todosLosBotones.forEach(boton => {
            boton.classList.remove('selected');
            boton.setAttribute('aria-pressed', 'false');
            this.restaurarBordeOriginal(boton);
        });

        // Aplicar selección actual
        botonClickeado.classList.add('selected');
        botonClickeado.style.borderColor = '#007bff';
        botonClickeado.setAttribute('aria-pressed', 'true');

        // Actualizar interfaz
        this.actualizarColorSeleccionado(colorNombre);
        
        console.log('🎨 Color seleccionado:', colorNombre);
    },

    restaurarBordeOriginal(boton) {
        const colorNombre = boton.getAttribute('data-color-nombre');
        const esColorClaro = this.esColorClaro(null, colorNombre);
        
        if (esColorClaro) {
            boton.style.borderColor = '#333333';
        } else {
            boton.style.borderColor = 'transparent';
        }
    },

    actualizarColorSeleccionado(colorNombre) {
        // Actualizar campo oculto del formulario
        const selectedColorHidden = document.getElementById('color-seleccionado-hidden');
        if (selectedColorHidden) {
            selectedColorHidden.value = colorNombre;
        }

        // Actualizar feedback visual
        const textoColor = document.getElementById('color-seleccionado-texto');
        if (textoColor) {
            textoColor.textContent = colorNombre;
            textoColor.style.color = '#007bff';
            textoColor.style.fontWeight = 'bold';
        }
    },

    limpiarCampoColorUnico() {
        const colorHidden = document.getElementById('color-seleccionado-hidden');
        if (colorHidden) {
            colorHidden.value = '';
        }
        
        const textoColor = document.getElementById('color-seleccionado-texto');
        if (textoColor) {
            textoColor.textContent = 'Ninguno';
            textoColor.style.color = '';
            textoColor.style.fontWeight = '';
        }
    },

    // ===============================================
    // MÉTODOS DE LIMPIEZA
    // ===============================================
    
    limpiarSelecciones() {
        console.log('🧹 Limpiando todas las selecciones');
        
        // Limpiar selección de colores
        const colorButtons = document.querySelectorAll('.color-option');
        colorButtons.forEach(button => {
            button.classList.remove('selected');
            this.restaurarBordeOriginal(button);
        });

        // Limpiar inputs de cantidad de playeras
        const cantidadInputs = document.querySelectorAll('.cantidad-input');
        cantidadInputs.forEach(input => {
            input.value = '0';
            input.classList.remove('has-value');
        });

        // Limpiar inputs de cantidad de productos múltiples
        const cantidadColorInputs = document.querySelectorAll('.input-cantidad-color');
        cantidadColorInputs.forEach(input => {
            const container = input.closest('.cantidad-color-container');
            if (container) container.style.display = 'none';
        });

        // Limpiar total de playeras
        const totalElement = document.getElementById('total-playeras');
        if (totalElement) {
            totalElement.textContent = '0';
            totalElement.classList.remove('has-total');
        }

        // Limpiar campo oculto de color único
        const selectedColorHidden = document.getElementById('color-seleccionado-hidden');
        if (selectedColorHidden) {
            selectedColorHidden.value = '';
        }

        // Limpiar campo de colores múltiples
        this.establecerCampoColoresMultiples(null);
        
        // Limpiar estado de colores múltiples
        if (window.coloresSeleccionadosMultiples) {
            window.coloresSeleccionadosMultiples = {};
        }
        
        // Actualizar resumen
        this.actualizarResumenColoresMultiples();

        // Limpiar feedback visual
        const textoColor = document.getElementById('color-seleccionado-texto');
        if (textoColor) {
            textoColor.textContent = 'Ninguno';
            textoColor.style.color = '';
            textoColor.style.fontWeight = '';
        }
        
        console.log('✅ Todas las selecciones limpiadas');
    }
};