// modulos/volantes_tripticos_tarjetas.js 

export default {
    // ===============================================
    // CONFIGURACIÓN
    // ===============================================
    
    config: {
        colorPrimario: '#007bff', // AZUL
        tiposProducto: {
            'volante': {
                nombre: 'Volante',
                icono: '📄',
                unidad: 'unidades',
                mostrarTerminos: true
            },
            'triptico': {
                nombre: 'Tríptico', 
                icono: '📋',
                unidad: 'unidades',
                mostrarTerminos: false
            },
            'tarjeta': {
                nombre: 'Tarjeta',
                icono: '💳',
                unidad: 'unidades',
                mostrarTerminos: true
            }
        },
        terminosImpresion: {
            '4x4': 'Cuatro colores por ambas caras (CMYK + CMYK) - Impresión full color ambos lados',
            '4x0': 'Cuatro colores solo en el anverso, reverso sin imprimir (CMYK + Blanco)',
            '4x1': 'Cuatro colores en anverso, un color en reverso (CMYK + 1 Color especial)',
        }
    },

    // ===============================================
    // FUNCIÓN PRINCIPAL - CORREGIDA
    // ===============================================

    generarSelectoresImpresion(codigo) {
        console.log('🖨️ Generando selectores IMPRESIÓN para:', codigo);
        
        const data = window.modeloData?.[codigo];
        if (!data) {
            console.error('❌ Datos no encontrados para:', codigo);
            this.mostrarErrorImpresion('⚠️ No se pudo cargar la configuración para este producto.');
            return;
        }

        // Determinar tipo de producto
        const tipo = this.detectarTipoProducto(data, codigo);
        const tipoConfig = this.config.tiposProducto[tipo] || this.config.tiposProducto.volante;
        const nombreProducto = data.diseno_nombre || tipoConfig.nombre;
        const primeraCantidad = data.cantidades?.[0] || 0;

        const htmlContent = [
            this.generarHeader(codigo, nombreProducto, tipoConfig),
            this.generarSeccionCantidades(data.cantidades || [], primeraCantidad),
            this.generarResumen(codigo, nombreProducto, primeraCantidad, tipo, data),
            this.generarCamposOcultos(codigo, tipo, primeraCantidad),
            tipoConfig.mostrarTerminos ? this.generarTooltipTerminos() : ''
        ].join('');

        const container = this.obtenerContenedorImpresion();
        if (container) {
            container.innerHTML = htmlContent;
            this.inicializarListeners(primeraCantidad);
            console.log('✅ HTML impresión inyectado correctamente');
        }
    },

    // ===============================================
    // GENERACIÓN DE HTML - ESTILO OFFSET SIMPLE
    // ===============================================

    generarHeader(codigo, nombreProducto, tipoConfig) {
        return `
            <div style="margin-bottom: 30px; padding-bottom: 15px; border-bottom: 2px solid ${this.config.colorPrimario};">
                <div style="display: inline-block; background: ${this.config.colorPrimario}; color: white; padding: 6px 12px; border-radius: 4px; font-size: 14px; margin-bottom: 10px;">
                    🖨️ Impresión Digital
                </div>
                <h2 style="margin: 10px 0; color: #333; font-size: 24px;">${nombreProducto}</h2>
                <p style="color: #666; margin: 0; font-size: 16px;">Modelo: ${codigo}</p>
            </div>
        `;
    },

    generarSeccionCantidades(cantidades, primeraCantidad) {
        if (!Array.isArray(cantidades) || cantidades.length === 0) {
            return '<div style="color: #dc3545; padding: 15px; border: 1px solid #dc3545; border-radius: 4px; margin-bottom: 20px;">❌ No hay cantidades disponibles para este producto</div>';
        }
        
        const cantidadesOrdenadas = [...cantidades].sort((a, b) => a - b);
        
        const opciones = cantidadesOrdenadas.map((cantidad) => {
            const cantidadNum = parseInt(cantidad);
            if (isNaN(cantidadNum)) return '';
            
            const cantidadId = `cantidad_${cantidadNum}`;
            const isSelected = cantidadNum === primeraCantidad;
            
            return `
                <div class="opcion-cantidad" 
                     data-cantidad="${cantidadNum}"
                     style="display: flex; align-items: center; justify-content: space-between; padding: 15px; border: 2px solid ${isSelected ? this.config.colorPrimario : '#dee2e6'}; border-radius: 8px; margin-bottom: 12px; cursor: pointer; background: ${isSelected ? '#f8f9fa' : 'white'}; transition: all 0.2s;">
                    <div class="contenedor-cantidad-texto" style="display: flex; flex-direction: column;">
                        <div style="font-size: 20px; font-weight: 700; color: #333;">${this.formatearNumero(cantidadNum)}</div>
                        <div style="color: #6c757d; font-size: 14px; margin-top: 4px;">unidades</div>
                    </div>
                    <div class="contenedor-punto-seleccion" style="display: flex; align-items: center;">
                        <input type="radio" 
                            name="cantidad_impresion" 
                            id="${cantidadId}"
                            value="${cantidadNum}"
                            ${isSelected ? 'checked' : ''}
                            style="display: none;">
                        <div class="circulo-exterior" style="width: 24px; height: 24px; border: 2px solid ${isSelected ? this.config.colorPrimario : '#adb5bd'}; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                            ${isSelected ? `<div class="punto-interior" style="width: 12px; height: 12px; background: ${this.config.colorPrimario}; border-radius: 50%;"></div>` : ''}
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        return `
            <div style="margin-bottom: 30px;">
                <h3 style="color: #333; margin-bottom: 20px; font-size: 18px; font-weight: 600;">Cantidades disponibles</h3>
                <div id="container-cantidades">
                    ${opciones}
                </div>
            </div>
        `;
    },

    generarResumen(codigo, nombreProducto, cantidad, tipo, data) {
        const cantidadFormateada = this.formatearNumero(cantidad);
        const tipoConfig = this.config.tiposProducto[tipo] || this.config.tiposProducto.volante;
        
        const mostrarTerminos = tipoConfig.mostrarTerminos;
        const terminosDisponibles = this.obtenerTerminosProducto(data, tipo);
        
        let seccionTerminos = '';
        if (mostrarTerminos && terminosDisponibles && terminosDisponibles.length > 0) {
            seccionTerminos = this.generarSeccionTerminosResumen(terminosDisponibles);
        }
        
        return `
            <div style="background: #f8f9fa; padding: 25px; border-radius: 10px; border-left: 4px solid ${this.config.colorPrimario}; margin-bottom: 30px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                <h3 style="color: #333; margin-bottom: 20px; font-size: 18px; font-weight: 600; display: flex; align-items: center; gap: 10px;">
                    📋 Resumen del Pedido
                </h3>
                
                <div style="display: grid; gap: 15px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px; background: white; border-radius: 6px; border: 1px solid #e9ecef;">
                        <span style="font-weight: 600; color: #495057;">Producto</span>
                        <span style="color: #333; font-weight: 500;">${nombreProducto}</span>
                    </div>
                    
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px; background: white; border-radius: 6px; border: 1px solid #e9ecef;">
                        <span style="font-weight: 600; color: #495057;">Cantidad seleccionada</span>
                        <span id="resumen-cantidad" style="color: ${this.config.colorPrimario}; font-weight: 600;">${cantidadFormateada} unidades</span>
                    </div>
                    
                    ${seccionTerminos}
                    
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 15px; background: ${this.config.colorPrimario}; border-radius: 8px; margin-top: 10px;">
                        <span style="font-weight: 600; color: white;">Total de unidades</span>
                        <span id="resumen-total" style="font-weight: 700; color: white; font-size: 20px;">${cantidadFormateada}</span>
                    </div>
                </div>
            </div>
        `;
    },

    generarCamposOcultos(codigo, tipo, primeraCantidad) {
        return `
            <input type="hidden" id="modelo-impresion-hidden" name="modelo_impresion" value="${codigo}">
            <input type="hidden" id="tipo-producto-hidden" name="tipo_producto" value="${tipo}">
            <input type="hidden" id="cantidad-seleccionada-hidden" name="cantidad_seleccionada" value="${primeraCantidad}">
        `;
    },

    // ===============================================
    // FUNCIONES PARA DETECCIÓN Y MANEJO DE TÉRMINOS
    // ===============================================

    obtenerTerminosProducto(data, tipo) {
        console.log('🔍 Buscando términos de impresión para:', tipo);
        
        const tipoConfig = this.config.tiposProducto[tipo];
        if (!tipoConfig || !tipoConfig.mostrarTerminos) {
            console.log('ℹ️  Tipo de producto no requiere términos:', tipo);
            return null;
        }
        
        if (data.terminos_impresion && Array.isArray(data.terminos_impresion)) {
            console.log('✅ Términos encontrados en datos:', data.terminos_impresion);
            return data.terminos_impresion;
        }
        
        if (data.descripcion) {
            const terminosEncontrados = this.buscarTerminosEnTexto(data.descripcion);
            if (terminosEncontrados.length > 0) {
                console.log('✅ Términos encontrados en descripción:', terminosEncontrados);
                return terminosEncontrados;
            }
        }
        
        if (data.caracteristicas && Array.isArray(data.caracteristicas)) {
            const terminosEncontrados = [];
            data.caracteristicas.forEach(caracteristica => {
                const encontrados = this.buscarTerminosEnTexto(caracteristica);
                terminosEncontrados.push(...encontrados);
            });
            
            const terminosUnicos = [...new Set(terminosEncontrados)];
            if (terminosUnicos.length > 0) {
                console.log('✅ Términos encontrados en características:', terminosUnicos);
                return terminosUnicos;
            }
        }
        
        console.log('ℹ️  No se encontraron términos de impresión para este producto');
        return null;
    },

    buscarTerminosEnTexto(texto) {
        if (!texto || typeof texto !== 'string') return [];
        
        const terminos = Object.keys(this.config.terminosImpresion);
        const encontrados = [];
        
        terminos.forEach(termino => {
            const regex = new RegExp(`\\b${termino}\\b`, 'i');
            if (regex.test(texto)) {
                encontrados.push(termino);
            }
        });
        
        return encontrados;
    },

    generarSeccionTerminosResumen(terminos) {
        if (!terminos || terminos.length === 0) return '';
        
        let html = '<div style="padding: 15px; background: white; border-radius: 6px; border: 1px solid #e9ecef; border-left: 4px solid #28a745;">';
        html += '<div style="display: flex; align-items: center; gap: 8px; margin-bottom: 12px;">';
        html += '<div style="font-size: 18px;">🎨</div>';
        html += '<div style="font-weight: 600; color: #28a745;">Opciones de impresión disponibles:</div>';
        html += '</div>';
        html += '<div style="display: flex; flex-wrap: wrap; gap: 10px;">';
        
        terminos.forEach(termino => {
            const explicacion = this.obtenerExplicacionTerminoCorta(termino);
            html += `
                <div style="position: relative; display: inline-block;">
                    <div style="padding: 6px 12px; background: #f8f9fa; border-radius: 4px; border: 1px solid #dee2e6; cursor: help; position: relative;"
                         title="${explicacion}">
                        <span style="font-weight: 700; color: #333; font-size: 14px;">${termino}</span>
                        <div style="position: absolute; top: -8px; right: -8px; background: ${this.config.colorPrimario}; color: white; width: 18px; height: 18px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 700;">
                            i
                        </div>
                    </div>
                </div>
            `;
        });
        
        html += '</div>';
        html += '<div style="margin-top: 10px; font-size: 12px; color: #6c757d; font-style: italic;">';
        html += 'Pasa el cursor sobre cada código para ver su significado';
        html += '</div>';
        html += '</div>';
        
        return html;
    },

    obtenerExplicacionTermino(termino) {
        const explicaciones = {
            '4x4': '🎨 <strong>4x4 (Full Color ambas caras)</strong><br>• Anverso: CMYK (Cian, Magenta, Yellow, Black)<br>• Reverso: CMYK (Cian, Magenta, Yellow, Black)<br>• Ideal para: Fotografías, diseños complejos, gradientes',
            '4x0': '🎨 <strong>4x0 (Full Color solo anverso)</strong><br>• Anverso: CMYK (Cian, Magenta, Yellow, Black)<br>• Reverso: Sin imprimir (blanco)<br>• Ideal para: Carteles, anuncios de pared',
            '4x1': '🎨 <strong>4x1 (Full Color + 1 color)</strong><br>• Anverso: CMYK (Cian, Magenta, Yellow, Black)<br>• Reverso: 1 color especial (oro, plata, Pantone)<br>• Ideal para: Tarjetas de presentación premium',
            '1x1': '🎨 <strong>1x1 (Monocromático ambas caras)</strong><br>• Anverso: 1 color (negro o especial)<br>• Reverso: 1 color (negro o especial)<br>• Ideal para: Documentos formales, folletos corporativos',
            '1x0': '🎨 <strong>1x0 (Monocromático solo anverso)</strong><br>• Anverso: 1 color (negro o especial)<br>• Reverso: Sin imprimir (blanco)<br>• Ideal para: Volantes simples, anuncios básicos'
        };
        
        return explicaciones[termino] || `Término de impresión: ${termino}`;
    },

    obtenerExplicacionTerminoCorta(termino) {
        const explicacionesCortas = {
            '4x4': 'Full Color ambas caras (CMYK frente y reverso)',
            '4x0': 'Full Color solo anverso, reverso blanco',
            '4x1': 'Full Color anverso + 1 color reverso',
        };
        
        return explicacionesCortas[termino] || this.config.terminosImpresion[termino] || `Impresión ${termino}`;
    },

    generarTooltipTerminos() {
        const terminos = this.config.terminosImpresion;
        let html = '<div style="margin-top: 20px; padding: 15px; background: #f8f9fa; border-radius: 8px; border: 1px solid #dee2e6;">';
        html += '<details style="cursor: help;">';
        html += '<summary style="color: #007bff; font-weight: 600; cursor: pointer; display: flex; align-items: center; gap: 8px; font-size: 16px;">';
        html += '❓ <span>¿Qué significan los términos 4x4, 4x0, 4x1, etc.?</span>';
        html += '</summary>';
        html += '<div style="margin-top: 15px; padding: 15px; background: white; border-radius: 6px; border: 1px solid #e9ecef;">';
        
        html += '<p style="margin-bottom: 12px; font-weight: 600; color: #333;">📚 <strong>Guía de términos de impresión:</strong></p>';
        html += '<div style="display: grid; gap: 10px;">';
        
        for (const [termino, descripcion] of Object.entries(terminos)) {
            html += `<div style="padding: 10px 12px; background: #f8f9fa; border-radius: 4px; border-left: 3px solid #007bff;">
                <div style="display: flex; align-items: flex-start; gap: 10px;">
                    <span style="display: inline-block; min-width: 40px; font-weight: 700; color: #333; font-size: 16px;">${termino}</span>
                    <span style="color: #495057; line-height: 1.4;">${descripcion}</span>
                </div>
            </div>`;
        }
        
        html += '</div>';
        html += '<div style="margin-top: 15px; padding: 12px; background: #e7f1ff; border-radius: 4px; border-left: 3px solid #007bff;">';
        html += '<p style="margin: 0; font-size: 14px; color: #004085;">';
        html += '💡 <strong>Nota:</strong> El formato es siempre <strong>"colores anverso x colores reverso"</strong>. Ejemplo: 4x1 = 4 colores en anverso, 1 color en reverso';
        html += '</p>';
        html += '</div>';
        html += '</div>';
        html += '</details>';
        html += '</div>';
        
        return html;
    },

    // ===============================================
    // FUNCIONES CORREGIDAS PARA MANEJO DE EVENTOS
    // ===============================================

    inicializarListeners(primeraCantidad) {
        try {
            this.inicializarListenersCantidades();
            console.log('✅ Listeners impresión inicializados');
        } catch (error) {
            console.error('❌ Error al inicializar listeners:', error);
        }
    },

    inicializarListenersCantidades() {
        // Usar event delegation para manejar clics dinámicamente
        const container = document.getElementById('container-cantidades');
        if (container) {
            // Remover listeners anteriores para evitar duplicados
            container.removeEventListener('click', this.handleCantidadClick);
            
            // Agregar nuevo listener con event delegation
            container.addEventListener('click', (e) => this.handleCantidadClick(e));
            console.log('✅ Event delegation configurado para cantidades');
        } else {
            // Fallback: listeners individuales si no hay container
            const opciones = document.querySelectorAll('.opcion-cantidad');
            if (opciones.length === 0) {
                console.warn('⚠️ No se encontraron opciones de cantidad');
                return;
            }
            
            opciones.forEach((opcion) => {
                // Remover listeners anteriores
                const newOp = opcion.cloneNode(true);
                opcion.parentNode.replaceChild(newOp, opcion);
                // Agregar nuevo listener
                newOp.addEventListener('click', () => this.handleCantidadSelection(newOp));
            });
            
            // Seleccionar la primera opción por defecto
            const primeraOpcion = document.querySelector('.opcion-cantidad');
            if (primeraOpcion) {
                const radio = primeraOpcion.querySelector('input[type="radio"]');
                if (radio) {
                    radio.checked = true;
                    this.actualizarResumen();
                }
            }
        }
    },

    // NUEVA FUNCIÓN: Manejo de clics con event delegation
    handleCantidadClick(event) {
        const opcion = event.target.closest('.opcion-cantidad');
        if (opcion) {
            this.seleccionarCantidad(opcion);
        }
    },

    // NUEVA FUNCIÓN: Manejo de selección individual
    handleCantidadSelection(opcion) {
        this.seleccionarCantidad(opcion);
    },

    seleccionarCantidad(opcionSeleccionada) {
        console.log('🎯 Seleccionando cantidad:', opcionSeleccionada.dataset.cantidad);
        
        const todasOpciones = document.querySelectorAll('.opcion-cantidad');
        
        // Desmarcar todas las opciones - CORREGIDO
        todasOpciones.forEach(opcion => {
            opcion.style.borderColor = '#dee2e6';
            opcion.style.background = 'white';
            const radio = opcion.querySelector('input[type="radio"]');
            if (radio) radio.checked = false;
            
            // CORRECCIÓN: Solo modificar el círculo de selección
            const circuloExterior = opcion.querySelector('.circulo-exterior');
            if (circuloExterior) {
                circuloExterior.innerHTML = ''; // Limpiar solo el punto interior
                circuloExterior.style.borderColor = '#adb5bd';
            }
        });
        
        // Marcar la seleccionada - CORREGIDO
        opcionSeleccionada.style.borderColor = this.config.colorPrimario;
        opcionSeleccionada.style.background = '#f8f9fa';
        const radio = opcionSeleccionada.querySelector('input[type="radio"]');
        if (radio) {
            radio.checked = true;
            const cantidad = radio.value;
            document.getElementById('cantidad-seleccionada-hidden').value = cantidad;
            console.log('📊 Cantidad seleccionada:', cantidad);
        }
        
        // CORRECCIÓN: Solo modificar el círculo de selección
        const circuloExteriorSeleccionado = opcionSeleccionada.querySelector('.circulo-exterior');
        if (circuloExteriorSeleccionado) {
            circuloExteriorSeleccionado.innerHTML = `<div class="punto-interior" style="width: 12px; height: 12px; background: ${this.config.colorPrimario}; border-radius: 50%;"></div>`;
            circuloExteriorSeleccionado.style.borderColor = this.config.colorPrimario;
        }
        
        // Actualizar resumen
        this.actualizarResumen();
    },

    actualizarResumen() {
        console.log('🔄 Actualizando resumen...');
        const radioSeleccionado = document.querySelector('input[name="cantidad_impresion"]:checked');
        const resumenCantidad = document.getElementById('resumen-cantidad');
        const resumenTotal = document.getElementById('resumen-total');
        
        if (radioSeleccionado && resumenCantidad && resumenTotal) {
            const cantidad = parseInt(radioSeleccionado.value);
            const cantidadFormateada = this.formatearNumero(cantidad);
            
            resumenCantidad.textContent = `${cantidadFormateada} unidades`;
            resumenCantidad.style.color = this.config.colorPrimario;
            
            resumenTotal.textContent = cantidadFormateada;
            resumenTotal.style.color = 'white';
            
            document.getElementById('cantidad-seleccionada-hidden').value = cantidad;
            
            console.log('✅ Resumen actualizado a:', cantidadFormateada, 'unidades');
        } else {
            console.warn('⚠️ No se pudo actualizar el resumen, elementos no encontrados');
        }
    },

    // ===============================================
    // OTRAS FUNCIONES (SIN CAMBIOS)
    // ===============================================

    validarFormularioImpresion() {
        console.log('🔍 Validando formulario impresión...');
        
        const cantidadSeleccionada = document.getElementById('cantidad-seleccionada-hidden')?.value;
        
        if (!cantidadSeleccionada || cantidadSeleccionada.trim() === '') {
            this.mostrarErrorImpresion('Selecciona una cantidad para continuar');
            return false;
        }

        const cantidad = parseInt(cantidadSeleccionada);
        if (isNaN(cantidad) || cantidad < 1) {
            this.mostrarErrorImpresion('La cantidad seleccionada no es válida');
            return false;
        }

        console.log('✅ Validación impresión exitosa');
        return true;
    },

    obtenerDatosImpresion() {
        const modelo = document.getElementById('modelo-impresion-hidden')?.value || '';
        const tipoProducto = document.getElementById('tipo-producto-hidden')?.value || 'volante';
        const cantidad = parseInt(document.getElementById('cantidad-seleccionada-hidden')?.value) || 0;
        
        const tipoConfig = this.config.tiposProducto[tipoProducto] || this.config.tiposProducto.volante;

        return {
            modelo: modelo,
            tipo_producto: tipoProducto,
            nombre_producto: tipoConfig.nombre,
            cantidad: cantidad,
            unidad: tipoConfig.unidad,
            cantidad_formateada: this.formatearNumero(cantidad)
        };
    },

    formatearDatosParaEnvio() {
        const datos = this.obtenerDatosImpresion();
        const formData = new FormData();

        formData.append('modelo_impresion', datos.modelo);
        formData.append('tipo_producto', datos.tipo_producto);
        formData.append('nombre_producto', datos.nombre_producto);
        formData.append('cantidad_seleccionada', datos.cantidad);
        formData.append('cantidad_formateada', datos.cantidad_formateada);
        formData.append('unidad', datos.unidad);

        console.log('📤 Datos impresión para envío:', Object.fromEntries(formData));
        return formData;
    },

    detectarTipoProducto(data, codigo) {
        const tipo = data.tipo?.toLowerCase() || '';
        const codigoLower = codigo.toLowerCase();
        
        if (tipo.includes('volante') || codigoLower.includes('volc') || codigoLower.includes('vol')) {
            return 'volante';
        }
        if (tipo.includes('triptico') || codigoLower.includes('tripc') || codigoLower.includes('tríp')) {
            return 'triptico';
        }
        if (tipo.includes('tarjeta') || codigoLower.includes('tarjeta') || codigoLower.includes('tar')) {
            return 'tarjeta';
        }
        
        return 'volante';
    },

    formatearNumero(numero) {
        return new Intl.NumberFormat('es-MX').format(numero);
    },

    obtenerContenedorImpresion() {
        console.log('🎯 Buscando contenedor específico para volantes/trípticos/tarjetas');
        
        let contenedor = document.getElementById('opciones-dinamicas-volantes_tripticos_tarjetas');
        
        if (contenedor) {
            console.log('✅ Contenedor específico encontrado: #opciones-dinamicas-volantes_tripticos_tarjetas');
            contenedor.style.display = 'block';
            contenedor.style.margin = '20px 0';
            return contenedor;
        }
        
        console.log('⚠️ Contenedor específico no encontrado, creando uno...');
        
        contenedor = document.createElement('div');
        contenedor.id = 'opciones-dinamicas-volantes_tripticos_tarjetas';
        contenedor.style.display = 'block';
        contenedor.style.margin = '20px 0';
        contenedor.style.padding = '0';
        
        const selectorDiseno = document.querySelector('.selector-diseno-btn');
        if (selectorDiseno && selectorDiseno.parentNode) {
            selectorDiseno.parentNode.insertBefore(contenedor, selectorDiseno.nextElementSibling);
            console.log('✅ Contenedor colocado después del selector de diseño');
            return contenedor;
        }
        
        const inputsOcultos = document.querySelectorAll('input[type="hidden"]');
        if (inputsOcultos.length > 0) {
            const ultimoInput = inputsOcultos[inputsOcultos.length - 1];
            if (ultimoInput.parentNode) {
                ultimoInput.parentNode.insertBefore(contenedor, ultimoInput.nextElementSibling);
                console.log('✅ Contenedor colocado después de los inputs ocultos');
                return contenedor;
            }
        }
        
        const formulario = document.querySelector('.formulario');
        if (formulario) {
            const checkboxGroup = formulario.querySelector('.checkbox-group');
            if (checkboxGroup) {
                checkboxGroup.parentNode.insertBefore(contenedor, checkboxGroup);
                console.log('✅ Contenedor colocado antes del grupo de checkboxes');
            } else {
                formulario.insertBefore(contenedor, formulario.firstChild);
                console.log('✅ Contenedor colocado al inicio del formulario');
            }
            return contenedor;
        }
        
        console.warn('⚠️ No se encontró lugar apropiado, colocando al final del body');
        document.body.appendChild(contenedor);
        return contenedor;
    },

    mostrarErrorImpresion(mensaje) {
        console.error('❌ Error impresión:', mensaje);
        
        const errorHTML = `
            <div style="padding: 12px; background: #f8d7da; color: #721c24; border: 1px solid #f5c6cb; border-radius: 4px; margin-bottom: 15px;">
                <div style="display: flex; align-items: center; gap: 10px;">
                    <div style="font-size: 16px;">⚠️</div>
                    <div>
                        <strong>Error en configuración:</strong>
                        <p style="margin: 5px 0 0 0; font-size: 14px;">${mensaje}</p>
                    </div>
                </div>
            </div>
        `;

        const container = this.obtenerContenedorImpresion();
        if (container) {
            const existingError = container.querySelector('.error-message');
            if (existingError) {
                existingError.remove();
            }
            container.insertAdjacentHTML('afterbegin', errorHTML);
        }
    },

    destruir() {
        console.log('🧹 Módulo impresión limpiado');
    }
};