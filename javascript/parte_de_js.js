// ===============================================
// SISTEMA 4: SELECTORES PARA IMPRESIÓN LÁSER (MODIFICADO)
// ===============================================
function generarSelectoresLaser(codigo) {
    console.log('💡 Generando selectores LASER para:', codigo);

    const data = window.modeloData[codigo];
    if (!data) {
        console.error('❌ No hay datos del modelo láser:', codigo);
        return;
    }

    const cantidades = data.cantidades || [];
    const tamanos = data.tamanos || [];

    // ===============================
    // SECCIÓN: Cantidad + Tamaño
    // ===============================
    const htmlCantidadTamaño =
        '<div class="cantidades-section-minimalista">' +
            '<h3 class="titulo-cantidades-minimalista">Cantidad y Tamaño</h3>' +
            '<div class="cantidades-lista-minimalista">' +
                cantidades.map((cantidad, i) => {
                    const id = "cantidad_tamano_" + i;
                    const tamano = tamanos[i] ? tamanos[i] + " cm" : "-";
                    return (
                        '<div class="cantidad-linea-minimalista">' +
                            '<div class="cantidad-info">' +
                                '<div class="cantidad-numero-minimalista">' + cantidad + '</div>' +
                                '<div class="cantidad-texto-minimalista">' + tamano + '</div>' +
                            '</div>' +
                            '<input type="radio" name="cantidad_laser" id="' + id + '" ' +
                                'value="' + cantidad + '|' + tamano + '" ' +
                                'class="cantidad-radio-minimalista" ' +
                                (i === 0 ? 'checked' : '') + '>' +
                            '<label for="' + id + '" class="radio-label-minimalista">' +
                                '<div class="radio-circulo"></div>' +
                            '</label>' +
                        '</div>'
                    );
                }).join('') +
            '</div>' +
        '</div>';

    // ===============================
    // SECCIÓN: Cantidad de hojas
    // ===============================
    const htmlCantidadHojas =
        '<div class="hojas-section-minimalista">' +
            '<h3 class="titulo-hojas-minimalista">Cantidad de Hojas</h3>' +
            '<input type="number" id="cantidad_hojas_laser" name="cantidad_hojas_laser" ' +
                'class="input-hojas-minimalista" min="1" placeholder="Ingresa la cantidad">' +
        '</div>';

    // ===============================
    // SECCIÓN: Corte
    // ===============================
    const cortes = Object.values(data.cortes || {}).map(c => c.nombre);

    const htmlCorte =
        '<div class="copias-section-minimalista">' +
            '<h3 class="titulo-copias-minimalista">Configuración de corte</h3>' +
            '<div class="copias-lista-minimalista">' +
                cortes.map((nombre, i) => {
                    const id = "corte_" + i;
                    return (
                        '<div class="copia-linea-minimalista">' +
                            '<div class="copia-info">' +
                                '<div class="copia-nombre-minimalista">' + nombre + '</div>' +
                            '</div>' +
                            '<input type="radio" name="tipo_corte" id="' + id + '" ' +
                                'value="' + nombre + '" class="copia-radio-minimalista" ' +
                                (i === 0 ? 'checked' : '') + '>' +
                            '<label for="' + id + '" class="radio-label-copias-minimalista">' +
                                '<div class="radio-circulo-copias"></div>' +
                            '</label>' +
                        '</div>'
                    );
                }).join('') +
            '</div>' +
        '</div>';

    // ===============================
    // SECCIÓN: Resumen
    // ===============================
    const htmlResumen =
        '<div class="resumen-section-minimalista">' +
            '<div class="resumen-card-minimalista">' +
                '<h2>Resumen de Impresión Láser</h2>' +
                '<div class="resumen-contenido-minimalista">' +

                    // Cantidad
                    '<div class="resumen-linea-minimalista">' +
                        '<span class="resumen-label">Cantidad</span>' +
                        '<span class="resumen-valor" id="resumen-cantidad-laser">-</span>' +
                    '</div>' +

                    // Tamaño
                    '<div class="resumen-linea-minimalista">' +
                        '<span class="resumen-label">Tamaño</span>' +
                        '<span class="resumen-valor" id="resumen-tamano-laser">-</span>' +
                    '</div>' +

                    // Corte (subido arriba)
                    '<div class="resumen-linea-minimalista">' +
                        '<span class="resumen-label">Corte</span>' +
                        '<span class="resumen-valor" id="resumen-corte-laser">-</span>' +
                    '</div>' +

                    // Nueva sección: CANTIDAD TOTAL
                    '<div class="resumen-linea-minimalista total">' +
                        '<span class="resumen-label">Cantidad Total</span>' +
                        '<span class="resumen-valor" id="resumen-total-laser">-</span>' +
                    '</div>' +

                '</div>' +
            '</div>' +
        '</div>';

    // Inyectar
    const container = document.getElementById('opciones-dinamicas-laser');
    if (container) {
        container.innerHTML =
            htmlCantidadTamaño +
            htmlCantidadHojas +
            htmlCorte +
            htmlResumen;

        inicializarListenersLaser();
    }
}

// ===============================
// LISTENERS
// ===============================
function inicializarListenersLaser() {
    const radiosCantidad = document.querySelectorAll('input[name="cantidad_laser"]');
    const radiosCorte = document.querySelectorAll('input[name="tipo_corte"]');
    const inputHojas = document.getElementById('cantidad_hojas_laser');

    function actualizarResumenLaser() {
        const cantidadYtamano =
            document.querySelector('input[name="cantidad_laser"]:checked')?.value || "-|-";
        const [cantidad, tamano] = cantidadYtamano.split("|");

        const corte =
            document.querySelector('input[name="tipo_corte"]:checked')?.value || "-";

        const hojas = parseInt(inputHojas.value) || 0;

        // Calcular total
        const total = hojas > 0 ? parseInt(cantidad) * hojas : "-";

        document.getElementById('resumen-cantidad-laser').textContent = cantidad;
        document.getElementById('resumen-tamano-laser').textContent = tamano;
        document.getElementById('resumen-corte-laser').textContent = corte;
        document.getElementById('resumen-total-laser').textContent = total;
    }

    [...radiosCantidad, ...radiosCorte].forEach(radio =>
        radio.addEventListener("change", actualizarResumenLaser)
    );

    inputHojas.addEventListener("input", actualizarResumenLaser);

    actualizarResumenLaser();
}


/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////



// ===============================================
// FUNCIÓN MEJORADA PARA ENVÍO DEL FORMULARIO (COMPATIBLE CON TODOS LOS SISTEMAS INCLUYENDO LÁSER)
// ===============================================
function inicializarGeneracionSolicitud() {
    const formulario = document.getElementById('solicitudForm');
    const btnGenerar = document.getElementById('btnGenerarSolicitud');
    const btnText = btnGenerar.querySelector('.btn-text');
    const btnLoading = btnGenerar.querySelector('.btn-loading');

    formulario.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        console.log('🚀 INICIANDO ENVÍO DE SOLICITUD');
        
        // Validar el formulario primero
        if (!validarFormulario()) {
            console.log('❌ Validación de formulario falló');
            return;
        }

        // DEBUG COMPLETO de todos los datos
        console.log('📦 === DEBUG COMPLETO DE DATOS ===');
        
        // Crear FormData manualmente
        const formData = new FormData();
        
        // 1. Información personal
        const camposPersonales = ['action', 'nombre', 'apellidos', 'cel'];
        camposPersonales.forEach(campo => {
            const valor = campo === 'action' ? 'generar_solicitud' : document.getElementById(campo)?.value || '';
            formData.append(campo, valor);
            console.log(`👤 ${campo}:`, valor);
        });
        
        // 2. DETECTAR TIPO DE PRODUCTO
        const esProductoOffset = document.querySelector('.cantidades-section-minimalista') !== null;
        const esPlayeraConTallas = document.querySelector('.size-selector') !== null;
        const esProductoConColoresMultiples = Object.keys(coloresSeleccionados).length > 0;
        const esProductoLaser = document.querySelector('#opciones-dinamicas-laser') !== null && 
                               document.querySelector('#opciones-dinamicas-laser').innerHTML !== '';
        
        console.log('🎯 Tipo de producto detectado:', {
            offset: esProductoOffset,
            playeras: esPlayeraConTallas,
            coloresMultiples: esProductoConColoresMultiples,
            laser: esProductoLaser
        });
        
        // 3. MODELO - SISTEMA COMPATIBLE CON TODOS
        console.log('🎨 Modelo (selectedDesignHidden):', selectedDesignHidden?.value);
        formData.append('modelo', selectedDesignHidden?.value || '');
        
        // DECLARAR VARIABLES LÁSER FUERA DE LOS BLOQUES CONDICIONALES
        let tieneCantidadLaser = false;
        let tieneCantidadHojas = false;
        
        // 4. SISTEMA ESPECÍFICO PARA OFFSET
        if (esProductoOffset) {
            console.log('🖨️ Procesando datos OFFSET');
            
            // Campos específicos de offset
            const modeloOffset = document.getElementById('modelo-offset-hidden');
            const cantidadSeleccionada = document.getElementById('cantidad-seleccionada-hidden');
            const tipoCopia = document.getElementById('tipo-copia-seleccionada-hidden');
            const numeroCopias = document.getElementById('numero-copias-hidden');
            
            if (modeloOffset) formData.append('modelo_offset', modeloOffset.value);
            if (cantidadSeleccionada) formData.append('cantidad_seleccionada', cantidadSeleccionada.value);
            if (tipoCopia) formData.append('tipo_copia_seleccionada', tipoCopia.value);
            if (numeroCopias) formData.append('numero_copias', numeroCopias.value);
            
            console.log('📊 Datos offset:', {
                modelo: modeloOffset?.value,
                cantidad: cantidadSeleccionada?.value,
                tipoCopia: tipoCopia?.value,
                numeroCopias: numeroCopias?.value
            });
            
            // Para offset, NO agregamos campos de color
            formData.append('color', 'No aplica - Sistema Offset');
            
        } 
        // 5. SISTEMA PARA IMPRESIÓN LÁSER
        else if (esProductoLaser) {
            console.log('⚡ Procesando datos LÁSER');
            
            // Obtener nombre del diseño
            const nombreDiseno = document.getElementById('nombre-diseno-hidden')?.value || '';
            formData.append('nombre_diseno', nombreDiseno);
            
            // Detectar si es adhesivo u opalina
            tieneCantidadLaser = document.querySelector('input[name="cantidad_laser"]:checked') !== null;
            tieneCantidadHojas = document.getElementById('cantidad_hojas_laser') !== null;
            
            console.log('🔍 Tipo láser detectado:', {
                adhesivo: tieneCantidadLaser,
                opalina: tieneCantidadHojas
            });
            
            if (tieneCantidadLaser) {
                // SISTEMA PARA ADHESIVOS LÁSER
                console.log('📄 Procesando ADHESIVO LÁSER');
                
                // Cantidad y tamaño
                const cantidadLaser = document.querySelector('input[name="cantidad_laser"]:checked');
                if (cantidadLaser) {
                    formData.append('cantidad_laser', cantidadLaser.value);
                    console.log('📏 Cantidad láser:', cantidadLaser.value);
                }
                
                // Cantidad de hojas
                const cantidadHojas = document.getElementById('cantidad_hojas_laser');
                if (cantidadHojas) {
                    formData.append('cantidad_hojas_laser', cantidadHojas.value);
                    console.log('📊 Cantidad hojas:', cantidadHojas.value);
                }
                
                // Tipo de corte
                const tipoCorte = document.querySelector('input[name="tipo_corte"]:checked');
                if (tipoCorte) {
                    formData.append('tipo_corte', tipoCorte.value);
                    console.log('✂️ Tipo corte:', tipoCorte.value);
                }
                
            } else if (tieneCantidadHojas) {
                // SISTEMA PARA OPALINA LÁSER
                console.log('📄 Procesando OPALINA LÁSER');
                
                // Solo cantidad de hojas para opalina
                const cantidadHojas = document.getElementById('cantidad_hojas_laser');
                if (cantidadHojas) {
                    formData.append('cantidad_hojas_laser', cantidadHojas.value);
                    console.log('📊 Cantidad hojas opalina:', cantidadHojas.value);
                }
            }
            
            // Para láser, NO agregamos campos de color
            formData.append('color', 'No aplica - Sistema Láser');
            
        }
        // 6. SISTEMA PARA COLORES MÚLTIPLES
        else if (esProductoConColoresMultiples) {
            console.log('🛍️ Procesando colores múltiples');
            
            formData.append('color', 'Múltiples colores');
            console.log('🎨 Colores múltiples seleccionados:', coloresSeleccionados);
            
            // Agregar colores múltiples al FormData
            formData.append('colores_cantidades', JSON.stringify(coloresSeleccionados));
            
            // También agregar cada color individualmente para compatibilidad
            Object.entries(coloresSeleccionados).forEach(([color, cantidad]) => {
                formData.append(`cantidad_para_${color}`, cantidad);
            });
        }
        // 7. SISTEMA PARA PLAYERAS (color simple)
        else {
            console.log('👕 Procesando sistema playeras');
            
            console.log('🎨 Color (selectedColorHidden):', selectedColorHidden?.value);
            formData.append('color', selectedColorHidden?.value || '');
        }
        
        // 8. CHECKBOXES DE SERIGRAFÍA/PERSONALIZACIÓN
        const checkboxes = ['frente', 'espalda', 'visera', 'personalizado'];
        checkboxes.forEach(name => {
            const checkbox = document.getElementById(name);
            const estaMarcado = checkbox && checkbox.checked;
            formData.append(name, estaMarcado ? 'on' : 'off');
            console.log(`✅ Checkbox ${name}:`, estaMarcado ? 'MARCADO' : 'NO MARCADO');
        });
        
        // 9. DESCRIPCIONES
        const descripciones = ['descripcion_frente', 'descripcion_espalda', 'descripcion_visera', 'descripcion_personalizado'];
        descripciones.forEach(name => {
            const input = document.getElementById(name);
            const valor = input?.value || '';
            formData.append(name, valor);
            console.log(`📝 ${name}:`, valor);
        });
        
        // 10. CANTIDADES - SISTEMA COMPATIBLE CON TODOS
        console.log('🔢 === SISTEMA DE CANTIDADES ===');
        
        let totalUnidades = 0;
        
        // A) Cantidades por talla (sistema playeras)
        const cantidadInputs = document.querySelectorAll('.cantidad-input');
        console.log(`👕 Encontrados ${cantidadInputs.length} inputs de cantidad de tallas`);
        
        cantidadInputs.forEach(input => {
            const valor = parseInt(input.value) || 0;
            console.log(`➕ Talla ${input.name}: ${valor}`);
            formData.append(input.name, valor);
            totalUnidades += valor;
        });

        // B) Cantidades por color (sistema productos múltiples)
        const totalUnidadesColores = Object.values(coloresSeleccionados).reduce((sum, cant) => sum + cant, 0);
        console.log(`🛍️ Total unidades por colores: ${totalUnidadesColores}`);
        totalUnidades += totalUnidadesColores;

        // C) Cantidad offset (sistema notas)
        if (esProductoOffset) {
            const cantidadOffset = document.getElementById('cantidad-seleccionada-hidden')?.value || 0;
            const cantidadOffsetNum = parseInt(cantidadOffset) || 0;
            console.log(`🖨️ Cantidad offset: ${cantidadOffsetNum}`);
            totalUnidades += cantidadOffsetNum;
        }

        // D) Cantidad láser (sistema adhesivos/opalina)
        if (esProductoLaser) {
            let cantidadLaser = 0;
            
            // Para adhesivos: cantidad_hojas_laser * cantidad_por_hoja
            if (tieneCantidadLaser) {
                const cantidadHojas = parseInt(document.getElementById('cantidad_hojas_laser')?.value) || 0;
                const cantidadPorHoja = document.querySelector('input[name="cantidad_laser"]:checked')?.value;
                
                if (cantidadPorHoja && cantidadHojas > 0) {
                    const partes = cantidadPorHoja.split('|');
                    const cantidadPorHojaNum = parseInt(partes[0]) || 0;
                    cantidadLaser = cantidadHojas * cantidadPorHojaNum;
                    console.log(`⚡ Cálculo adhesivo: ${cantidadHojas} hojas × ${cantidadPorHojaNum} por hoja = ${cantidadLaser}`);
                }
            } 
            // Para opalina: solo cantidad de hojas
            else if (tieneCantidadHojas) {
                cantidadLaser = parseInt(document.getElementById('cantidad_hojas_laser')?.value) || 0;
                console.log(`⚡ Cantidad opalina: ${cantidadLaser} hojas`);
            }
            
            totalUnidades += cantidadLaser;
        }

        console.log(`🎯 Total general de unidades: ${totalUnidades}`);

        // 11. ARCHIVOS ADJUNTOS
        const archivos = [
            { id: 'file-frente', name: 'file_frente' }, 
            { id: 'file-espalda', name: 'file_espalda' },
            { id: 'file-visera', name: 'file_visera' },
            { id: 'file-personalizado', name: 'file_personalizado' }
        ];

        archivos.forEach(archivo => {
            const input = document.getElementById(archivo.id);
            if (input && input.files && input.files[0]) {
                formData.append(archivo.name, input.files[0]);
                console.log(`📎 Archivo ${archivo.name}:`, {
                    nombre: input.files[0].name,
                    tamaño: input.files[0].size,
                    tipo: input.files[0].type
                });
            } else {
                console.log(`📎 Archivo ${archivo.name}: NO SELECCIONADO`);
                formData.append(archivo.name, '');
            }
        });

        // VERIFICACIONES FINALES
        console.log('🔍 === VERIFICACIONES FINALES ===');
        
        if (!selectedDesignHidden?.value) {
            alert('❌ Debes seleccionar un modelo');
            return;
        }
        
        // VERIFICACIÓN DE CANTIDAD ADAPTATIVA
        if (totalUnidades === 0) {
            alert('❌ Debes ingresar al menos una unidad en total');
            return;
        }

        // VERIFICACIÓN ESPECÍFICA PARA LÁSER
        if (esProductoLaser) {
            const cantidadHojas = parseInt(document.getElementById('cantidad_hojas_laser')?.value) || 0;
            if (cantidadHojas === 0) {
                alert('❌ Debes especificar la cantidad de hojas para impresión láser');
                return;
            }
            
            // Verificación adicional para adhesivos
            if (tieneCantidadLaser) {
                const cantidadLaserSeleccionada = document.querySelector('input[name="cantidad_laser"]:checked');
                if (!cantidadLaserSeleccionada) {
                    alert('❌ Debes seleccionar una cantidad y tamaño para el adhesivo');
                    return;
                }
            }
        }

        console.log('✅ Todas las verificaciones pasaron');
        console.log('📤 Preparando envío con datos:', {
            tipo: esProductoOffset ? 'OFFSET' : 
                  (esProductoLaser ? 'LÁSER' : 
                  (esProductoConColoresMultiples ? 'COLORES_MULTIPLES' : 'PLAYERAS')),
            modelo: selectedDesignHidden?.value,
            totalUnidades: totalUnidades
        });

        // Mostrar estado de carga
        btnGenerar.disabled = true;
        btnText.style.display = 'none';
        btnLoading.style.display = 'inline';

        try {
            console.log('📤 Enviando datos al servidor...');
            
            const phpProcess = formulario.dataset.php; 
            console.log('🔗 URL destino:', phpProcess);
            
            const response = await fetch(phpProcess, {
                method: 'POST',
                body: formData
            });
            
            console.log('📨 Respuesta del servidor:', {
                status: response.status,
                statusText: response.statusText,
                ok: response.ok
            });

            if (!response.ok) {
                let errorDetails = '';
                try {
                    const errorText = await response.text();
                    errorDetails = errorText;
                    console.error('❌ Detalles del error:', errorText);
                } catch (e) {
                    errorDetails = 'No se pudieron obtener detalles del error';
                }
                
                throw new Error(`Error ${response.status}: ${response.statusText}. Detalles: ${errorDetails}`);
            }

            // Verificar tipo de respuesta
            const contentType = response.headers.get('content-type');
            console.log('📄 Content-Type:', contentType);
            
            if (contentType && contentType.includes('application/zip')) {
                console.log('✅ Recibiendo archivo ZIP...');
                
                const blob = await response.blob();
                console.log('📦 ZIP recibido - Tamaño:', blob.size, 'bytes');
                
                if (blob.size === 0) {
                    throw new Error('El archivo ZIP está vacío');
                }
                
                // Descargar ZIP
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.style.display = 'none';
                a.href = url;
                
                // Nombre del archivo basado en el tipo de producto
                let nombreArchivo;
                if (esProductoOffset) {
                    nombreArchivo = `solicitud_offset_${selectedDesignHidden.value}_${Date.now()}.zip`;
                } else if (esProductoLaser) {
                    const tipoLaser = tieneCantidadLaser ? 'adhesivo' : 'opalina';
                    nombreArchivo = `solicitud_laser_${tipoLaser}_${selectedDesignHidden.value}_${Date.now()}.zip`;
                } else if (esProductoConColoresMultiples) {
                    nombreArchivo = `solicitud_${selectedDesignHidden.value}_colores_${Date.now()}.zip`;
                } else {
                    nombreArchivo = `solicitud_serigrafia_${Date.now()}.zip`;
                }
                
                a.download = nombreArchivo;
                
                document.body.appendChild(a);
                a.click();
                
                // Limpiar
                window.URL.revokeObjectURL(url);
                document.body.removeChild(a);

                alert('✅ Solicitud generada exitosamente. Descargando archivo...');
                
                // Opcional: Resetear el formulario después de éxito
                setTimeout(() => {
                    // formulario.reset(); // Descomenta si quieres resetear el form
                }, 2000);
                
            } else {
                console.log('⚠️ Respuesta no es ZIP, intentando leer como texto...');
                const textResponse = await response.text();
                console.log('📄 Respuesta del servidor:', textResponse);
                
                try {
                    const jsonResponse = JSON.parse(textResponse);
                    throw new Error(jsonResponse.error || 'Respuesta inesperada del servidor');
                } catch (e) {
                    throw new Error(`Respuesta inesperada: ${textResponse.substring(0, 100)}...`);
                }
            }

        } catch (error) {
            console.error('❌ ERROR COMPLETO:', error);
            console.error('🔧 Stack trace:', error.stack);
            
            let mensajeError = 'Error al generar la solicitud: ';
            
            if (error.message.includes('500')) {
                mensajeError += 'Error interno del servidor (500). Revisa los logs del servidor.';
            } else if (error.message.includes('Network Error')) {
                mensajeError += 'Error de red. Verifica tu conexión.';
            } else {
                mensajeError += error.message;
            }
            
            alert(mensajeError);
        } finally {
            // Restaurar botón
            btnGenerar.disabled = false;
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';
            console.log('🏁 Proceso finalizado');
        }
    });
}


////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// ===============================================
// FUNCIÓN COMPLETAMENTE CORREGIDA PARA ENVÍO DEL FORMULARIO LÁSER
// ===============================================
function inicializarGeneracionSolicitud() {
    const formulario = document.getElementById('solicitudForm');
    const btnGenerar = document.getElementById('btnGenerarSolicitud');
    const btnText = btnGenerar.querySelector('.btn-text');
    const btnLoading = btnGenerar.querySelector('.btn-loading');

    formulario.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        console.log('🚀 INICIANDO ENVÍO DE SOLICITUD LÁSER');
        
        // Validar el formulario primero
        if (!validarFormulario()) {
            console.log('❌ Validación de formulario falló');
            return;
        }

        // DEBUG COMPLETO de todos los datos
        console.log('📦 === DEBUG COMPLETO DE DATOS LÁSER ===');
        
        // Crear FormData manualmente
        const formData = new FormData();
        
        // 1. Información personal
        const camposPersonales = ['action', 'nombre', 'apellidos', 'cel'];
        camposPersonales.forEach(campo => {
            const valor = campo === 'action' ? 'generar_solicitud' : document.getElementById(campo)?.value || '';
            formData.append(campo, valor);
            console.log(`👤 ${campo}:`, valor);
        });
        
        // 2. DETECTAR TIPO DE PRODUCTO
        const esProductoLaser = document.querySelector('#opciones-dinamicas-laser') !== null && 
                               document.querySelector('#opciones-dinamicas-laser').innerHTML !== '';
        
        console.log('🎯 Tipo de producto detectado:', {
            laser: esProductoLaser
        });
        
        if (!esProductoLaser) {
            alert('❌ Error: No se detectó como producto láser');
            return;
        }
        
        // 3. MODELO - CRÍTICO PARA LÁSER
        console.log('🎨 Modelo (selectedDesignHidden):', selectedDesignHidden?.value);
        formData.append('modelo', selectedDesignHidden?.value || '');
        
        // 4. PROCESAMIENTO ESPECÍFICO PARA LÁSER ADHESIVO
        console.log('⚡ PROCESANDO DATOS LÁSER ADHESIVO');
        
        // Obtener nombre del diseño - BUSCAR DE FORMA MÁS AGRESIVA
        let nombreDiseno = document.getElementById('nombre-diseno-hidden')?.value || '';
        if (!nombreDiseno) {
            // Buscar alternativas
            const alternativas = document.querySelectorAll('[id*="diseno"], [id*="design"], [name*="diseno"], [name*="design"]');
            if (alternativas.length > 0) {
                nombreDiseno = alternativas[0].value || alternativas[0].textContent || selectedDesignHidden?.value || 'Adhesivo-Laser';
                console.log('🔍 Usando alternativa para nombre diseño:', nombreDiseno);
            } else {
                nombreDiseno = selectedDesignHidden?.value || 'Adhesivo-Laser';
                console.log('⚠️ Usando modelo como nombre diseño:', nombreDiseno);
            }
        }
        formData.append('nombre_diseno', nombreDiseno);
        console.log('🏷️ Nombre diseño láser:', nombreDiseno);
        
        // 5. CAMPOS ESPECÍFICOS DE LÁSER ADHESIVO - ENVIAR SIEMPRE
        console.log('🔍 BUSCANDO CAMPOS LÁSER...');
        
        // Cantidad láser (radio buttons) - ENVIAR SIEMPRE
        const cantidadLaser = document.querySelector('input[name="cantidad_laser"]:checked');
        if (cantidadLaser) {
            formData.append('cantidad_laser', cantidadLaser.value);
            console.log('📏 Cantidad láser:', cantidadLaser.value);
        } else {
            // Si no hay seleccionado, enviar el primer disponible o vacío
            const primerCantidad = document.querySelector('input[name="cantidad_laser"]');
            if (primerCantidad) {
                formData.append('cantidad_laser', primerCantidad.value);
                console.log('📏 Usando primera cantidad láser:', primerCantidad.value);
            } else {
                formData.append('cantidad_laser', '');
                console.log('📏 Cantidad láser: (vacío)');
            }
        }
        
        // Cantidad de hojas - ENVIAR SIEMPRE
        const cantidadHojas = document.getElementById('cantidad_hojas_laser');
        if (cantidadHojas) {
            formData.append('cantidad_hojas_laser', cantidadHojas.value || '0');
            console.log('📊 Cantidad hojas:', cantidadHojas.value || '0');
        } else {
            formData.append('cantidad_hojas_laser', '0');
            console.log('📊 Cantidad hojas: 0 (default)');
        }
        
        // Tipo de corte - ENVIAR SIEMPRE
        const tipoCorte = document.querySelector('input[name="tipo_corte"]:checked');
        if (tipoCorte) {
            formData.append('tipo_corte', tipoCorte.value);
            console.log('✂️ Tipo corte:', tipoCorte.value);
        } else {
            // Si no hay seleccionado, enviar el primer disponible o vacío
            const primerCorte = document.querySelector('input[name="tipo_corte"]');
            if (primerCorte) {
                formData.append('tipo_corte', primerCorte.value);
                console.log('✂️ Usando primer tipo corte:', primerCorte.value);
            } else {
                formData.append('tipo_corte', '');
                console.log('✂️ Tipo corte: (vacío)');
            }
        }
        
        // 6. COLOR - PARA LÁSER SIEMPRE ES ESTE VALOR
        formData.append('color', 'No aplica - Sistema Láser');
        console.log('🎨 Color: No aplica - Sistema Láser');
        
        // 7. CHECKBOXES DE PERSONALIZACIÓN
        const checkboxes = ['frente', 'espalda', 'visera', 'personalizado'];
        checkboxes.forEach(name => {
            const checkbox = document.getElementById(name);
            const estaMarcado = checkbox && checkbox.checked;
            formData.append(name, estaMarcado ? 'on' : 'off');
            console.log(`✅ Checkbox ${name}:`, estaMarcado ? 'MARCADO' : 'NO MARCADO');
        });
        
        // 8. DESCRIPCIONES
        const descripciones = ['descripcion_frente', 'descripcion_espalda', 'descripcion_visera', 'descripcion_personalizado'];
        descripciones.forEach(name => {
            const input = document.getElementById(name);
            const valor = input?.value || '';
            formData.append(name, valor);
            console.log(`📝 ${name}:`, valor);
        });
        
        // 9. CÁLCULO DE CANTIDADES PARA LÁSER
        console.log('🔢 === SISTEMA DE CANTIDADES LÁSER ===');
        
        let totalUnidades = 0;
        
        // Para láser adhesivo: cantidad_hojas_laser * cantidad_por_hoja
        const cantidadHojasVal = parseInt(document.getElementById('cantidad_hojas_laser')?.value) || 0;
        const cantidadLaserSeleccionada = document.querySelector('input[name="cantidad_laser"]:checked');
        
        if (cantidadLaserSeleccionada && cantidadHojasVal > 0) {
            const partes = cantidadLaserSeleccionada.value.split('|');
            const cantidadPorHojaNum = parseInt(partes[0]) || 0;
            totalUnidades = cantidadHojasVal * cantidadPorHojaNum;
            console.log(`⚡ Cálculo láser: ${cantidadHojasVal} hojas × ${cantidadPorHojaNum} por hoja = ${totalUnidades}`);
        } else {
            totalUnidades = cantidadHojasVal;
            console.log(`⚡ Cantidad láser: ${totalUnidades} hojas`);
        }

        console.log(`🎯 Total general de unidades láser: ${totalUnidades}`);

        // 10. ARCHIVOS ADJUNTOS
        const archivos = [
            { id: 'file-frente', name: 'file_frente' }, 
            { id: 'file-espalda', name: 'file_espalda' },
            { id: 'file-visera', name: 'file_visera' },
            { id: 'file-personalizado', name: 'file_personalizado' }
        ];

        archivos.forEach(archivo => {
            const input = document.getElementById(archivo.id);
            if (input && input.files && input.files[0]) {
                formData.append(archivo.name, input.files[0]);
                console.log(`📎 Archivo ${archivo.name}:`, {
                    nombre: input.files[0].name,
                    tamaño: input.files[0].size,
                    tipo: input.files[0].type
                });
            } else {
                console.log(`📎 Archivo ${archivo.name}: NO SELECCIONADO`);
                formData.append(archivo.name, '');
            }
        });

        // 11. VERIFICACIONES FINALES ESPECÍFICAS PARA LÁSER
        console.log('🔍 === VERIFICACIONES FINALES LÁSER ===');
        
        if (!selectedDesignHidden?.value) {
            alert('❌ Debes seleccionar un modelo');
            return;
        }
        
        // VERIFICACIÓN DE CANTIDAD PARA LÁSER
        if (totalUnidades === 0) {
            alert('❌ Debes ingresar al menos una unidad para impresión láser');
            return;
        }

        // VERIFICACIÓN ESPECÍFICA PARA LÁSER
        const cantidadHojasVerificacion = parseInt(document.getElementById('cantidad_hojas_laser')?.value) || 0;
        if (cantidadHojasVerificacion === 0) {
            alert('❌ Debes especificar la cantidad de hojas para impresión láser');
            return;
        }
        
        const cantidadLaserVerificacion = document.querySelector('input[name="cantidad_laser"]:checked');
        if (!cantidadLaserVerificacion) {
            alert('❌ Debes seleccionar una cantidad y tamaño para el adhesivo láser');
            return;
        }

        console.log('✅ Todas las verificaciones láser pasaron');
        console.log('📤 Preparando envío LÁSER con datos:', {
            tipo: 'LÁSER_ADHESIVO',
            modelo: selectedDesignHidden?.value,
            nombre_diseno: nombreDiseno,
            totalUnidades: totalUnidades
        });

        // 12. MOSTRAR DATOS QUE SE ENVIARÁN (DEBUG EXTRA)
        console.log('🔍 === DATOS FINALES QUE SE ENVIARÁN ===');
        for (let [key, value] of formData.entries()) {
            if (value instanceof File) {
                console.log(`📁 ${key}: [ARCHIVO] ${value.name}`);
            } else {
                console.log(`📝 ${key}: "${value}"`);
            }
        }

        // Mostrar estado de carga
        btnGenerar.disabled = true;
        btnText.style.display = 'none';
        btnLoading.style.display = 'inline';

        try {
            console.log('📤 Enviando datos al servidor...');
            
            const phpProcess = formulario.dataset.php; 
            console.log('🔗 URL destino:', phpProcess);
            
            const response = await fetch(phpProcess, {
                method: 'POST',
                body: formData
            });
            
            console.log('📨 Respuesta del servidor:', {
                status: response.status,
                statusText: response.statusText,
                ok: response.ok
            });

            if (!response.ok) {
                let errorDetails = '';
                try {
                    const errorText = await response.text();
                    errorDetails = errorText;
                    console.error('❌ Detalles del error:', errorText);
                } catch (e) {
                    errorDetails = 'No se pudieron obtener detalles del error';
                }
                
                throw new Error(`Error ${response.status}: ${response.statusText}. Detalles: ${errorDetails}`);
            }

            // Verificar tipo de respuesta
            const contentType = response.headers.get('content-type');
            console.log('📄 Content-Type:', contentType);
            
            if (contentType && contentType.includes('application/zip')) {
                console.log('✅ Recibiendo archivo ZIP...');
                
                const blob = await response.blob();
                console.log('📦 ZIP recibido - Tamaño:', blob.size, 'bytes');
                
                if (blob.size === 0) {
                    throw new Error('El archivo ZIP está vacío');
                }
                
                // Descargar ZIP
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.style.display = 'none';
                a.href = url;
                
                // Nombre del archivo para láser adhesivo
                const nombreArchivo = `solicitud_laser_adhesivo_${selectedDesignHidden.value}_${Date.now()}.zip`;
                a.download = nombreArchivo;
                
                document.body.appendChild(a);
                a.click();
                
                // Limpiar
                window.URL.revokeObjectURL(url);
                document.body.removeChild(a);

                alert('✅ Solicitud de láser adhesivo generada exitosamente. Descargando archivo...');
                
                // Opcional: Resetear el formulario después de éxito
                setTimeout(() => {
                    // formulario.reset(); // Descomenta si quieres resetear el form
                }, 2000);
                
            } else {
                console.log('⚠️ Respuesta no es ZIP, intentando leer como texto...');
                const textResponse = await response.text();
                console.log('📄 Respuesta del servidor:', textResponse);
                
                try {
                    const jsonResponse = JSON.parse(textResponse);
                    throw new Error(jsonResponse.error || 'Respuesta inesperada del servidor');
                } catch (e) {
                    throw new Error(`Respuesta inesperada: ${textResponse.substring(0, 100)}...`);
                }
            }

        } catch (error) {
            console.error('❌ ERROR COMPLETO:', error);
            console.error('🔧 Stack trace:', error.stack);
            
            let mensajeError = 'Error al generar la solicitud láser: ';
            
            if (error.message.includes('500')) {
                mensajeError += 'Error interno del servidor (500). Revisa los logs del servidor.';
            } else if (error.message.includes('Network Error')) {
                mensajeError += 'Error de red. Verifica tu conexión.';
            } else {
                mensajeError += error.message;
            }
            
            alert(mensajeError);
        } finally {
            // Restaurar botón
            btnGenerar.disabled = false;
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';
            console.log('🏁 Proceso láser finalizado');
        }
    });
}

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// ===============================================
// FUNCIÓN COMPLETA CORREGIDA Y OPTIMIZADA
// Detecta ADHESIVO u OPALINA automáticamente
// ===============================================
function inicializarGeneracionSolicitud() {
    const formulario = document.getElementById('solicitudForm');
    const btnGenerar = document.getElementById('btnGenerarSolicitud');
    const btnText = btnGenerar.querySelector('.btn-text');
    const btnLoading = btnGenerar.querySelector('.btn-loading');

    formulario.addEventListener('submit', async function(e) {
        e.preventDefault();

        console.log('🚀 INICIANDO ENVÍO DE SOLICITUD LÁSER');

        if (!validarFormulario()) {
            console.log('❌ Validación falló');
            return;
        }

        const formData = new FormData();

        // ===============================================
        // 1. Datos personales
        // ===============================================
        const camposPersonales = ['action', 'nombre', 'apellidos', 'cel'];
        camposPersonales.forEach(campo => {
            const valor = campo === 'action' ? 'generar_solicitud' : document.getElementById(campo)?.value || '';
            formData.append(campo, valor);
        });

        // ===============================================
        // 2. DETECCIÓN DE ADHESIVO / OPALINA
        // ===============================================
        const tieneCantidadLaser = document.querySelector('input[name="cantidad_laser"]') !== null;
        const tieneCorte = document.querySelector('input[name="tipo_corte"]') !== null;

        const esAdhesivo = tieneCantidadLaser && tieneCorte;
        const esOpalina = !esAdhesivo;

        console.log("📌 Tipo de producto:", esAdhesivo ? "ADHESIVO" : "OPALINA");

        // ===============================================
        // 3. Modelo y nombre de diseño
        // ===============================================
        formData.append('modelo', selectedDesignHidden?.value || '');

        let nombreDiseno = document.getElementById('nombre-diseno-hidden')?.value || '';
        if (!nombreDiseno) {
            const alt = document.querySelector('[id*="diseno"],[name*="diseno"]');
            nombreDiseno = alt?.value || selectedDesignHidden?.value || "Laser";
        }
        formData.append('nombre_diseno', nombreDiseno);

        // ===============================================
        // 4. CAMPOS SEGÚN EL TIPO
        // ===============================================
        if (esAdhesivo) {
            console.log("🟦 MODO ADHESIVO");

            // cantidad_laser
            const selectedCantidad = document.querySelector('input[name="cantidad_laser"]:checked');
            formData.append("cantidad_laser", selectedCantidad ? selectedCantidad.value : "");

            // hojas
            const hojas = document.getElementById("cantidad_hojas_laser")?.value || '0';
            formData.append("cantidad_hojas_laser", hojas);

            // corte
            const corte = document.querySelector('input[name="tipo_corte"]:checked');
            formData.append("tipo_corte", corte ? corte.value : "");
        }

        else {
            console.log("🟩 MODO OPALINA");

            const hojas = document.getElementById("cantidad_hojas_laser")?.value || '0';

            formData.append("cantidad_hojas_opalina", hojas);

            formData.append('cantidad_laser', '');
            formData.append('tipo_corte', '');
        }

        // ===============================================
        // 5. Color fijo
        // ===============================================
        formData.append('color', 'No aplica - Sistema Láser');

        // ===============================================
        // 6. Checkboxes y descripciones
        // ===============================================
        const checkboxes = ['frente', 'espalda', 'visera', 'personalizado'];
        checkboxes.forEach(chk => {
            const elemento = document.getElementById(chk);
            formData.append(chk, elemento?.checked ? 'on' : 'off');
        });

        const areas = ['descripcion_frente','descripcion_espalda','descripcion_visera','descripcion_personalizado'];
        areas.forEach(name => {
            formData.append(name, document.getElementById(name)?.value || '');
        });

        // ===============================================
        // 7. Cálculo total
        // ===============================================
        let totalUnidades = 0;

        if (esAdhesivo) {
            const hojas = parseInt(document.getElementById("cantidad_hojas_laser")?.value) || 0;
            const sel = document.querySelector('input[name="cantidad_laser"]:checked');

            if (sel) {
                const piezas = parseInt(sel.value.split("|")[0]) || 0;
                totalUnidades = hojas * piezas;
            }
        } else {
            totalUnidades = parseInt(document.getElementById("cantidad_hojas_laser")?.value) || 0;
        }

        console.log("🎯 Total:", totalUnidades);

        // ===============================================
        // 8. Validaciones finales
        // ===============================================
        if (!selectedDesignHidden?.value) {
            alert("❌ Debes seleccionar un modelo");
            return;
        }

        if (totalUnidades === 0) {
            alert("❌ Ingresa una cantidad válida");
            return;
        }

        if (esAdhesivo) {
            const cLaser = document.querySelector('input[name="cantidad_laser"]:checked');
            if (!cLaser) {
                alert("❌ Selecciona una cantidad/tamaño");
                return;
            }

            const corte = document.querySelector('input[name=\"tipo_corte"]:checked');
            if (!corte) {
                alert("❌ Selecciona un tipo de corte");
                return;
            }
        }

        // ===============================================
        // 9. Archivos
        // ===============================================
        const archivos = [
            ['file-frente','file_frente'],
            ['file-espalda','file_espalda'],
            ['file-visera','file_visera'],
            ['file-personalizado','file_personalizado']
        ];

        archivos.forEach(([id, name]) => {
            const input = document.getElementById(id);
            formData.append(name, input?.files?.[0] ?? "");
        });

        // ===============================================
        // 10. ENVÍO AL SERVIDOR
        // ===============================================
        btnGenerar.disabled = true;
        btnText.style.display = "none";
        btnLoading.style.display = "inline";

        try {
            const phpProcess = formulario.dataset.php;

            const response = await fetch(phpProcess, {
                method: "POST",
                body: formData
            });

            if (!response.ok) {
                const txt = await response.text();
                throw new Error(txt);
            }

            const blob = await response.blob();

            if (blob.size > 0) {
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = `solicitud_laser_${selectedDesignHidden.value}_${Date.now()}.zip`;
                a.click();
                URL.revokeObjectURL(url);

                alert("✅ Solicitud generada correctamente");
            }

        } catch (err) {
            alert("❌ Error: " + err.message);
            console.error(err);
        }

        btnGenerar.disabled = false;
        btnText.style.display = "inline";
        btnLoading.style.display = "none";
    });
}


//////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////
function inicializarListenersLaser() {
    const radiosCantidad = document.querySelectorAll('input[name="cantidad_laser"]');
    const radiosCorte = document.querySelectorAll('input[name="tipo_corte"]');

    function actualizarSeleccion() {
        // 🔹 Cantidad
        radiosCantidad.forEach(radio => {
            const label = document.querySelector(`label[for="${radio.id}"]`);
            if (label) label.classList.toggle('seleccionada', radio.checked);
        });

        // 🔹 Corte
        radiosCorte.forEach(radio => {
            const label = document.querySelector(`label[for="${radio.id}"]`);
            if (label) label.classList.toggle('seleccionada', radio.checked);
        });
    }

    function actualizarResumenLaser() {
        const cantidadYtamano = document.querySelector('input[name="cantidad_laser"]:checked')?.value || '-|-';
        const [cantidad, tamano] = cantidadYtamano.split('|');
        const corte = document.querySelector('input[name="tipo_corte"]:checked')?.value || '-';

        document.getElementById('resumen-cantidad-laser').textContent = cantidad || '-';
        document.getElementById('resumen-tamano-laser').textContent = tamano || '-';
        document.getElementById('resumen-corte-laser').textContent = corte;
    }

    [...radiosCantidad, ...radiosCorte].forEach(radio => {
        radio.addEventListener('change', () => {
            actualizarSeleccion();
            actualizarResumenLaser();
        });
    });

    actualizarSeleccion();
    actualizarResumenLaser();
}

//////////////////////////////////////////////////////////////////////////////////////////////

// ===============================================
// SISTEMA 5: SELECTORES PARA PLOTTER - SIMPLIFICADO SIN CHECKBOX
// ===============================================
function generarSelectoresPlotter(codigo) {
    console.log('🖨️ Generando selectores PLOTTER para:', codigo);

    const data = window.modeloData[codigo];
    if (!data) {
        console.error('❌ No hay datos del modelo plotter:', codigo);
        mostrarErrorPlotter('⚠️ No se pudo cargar la configuración para este producto.');
        return;
    }

    console.log('🔍 Datos del modelo plotter:', data);

    // Obtener contenedor
    let container = document.getElementById('opciones-dinamicas-laser') || 
                   document.getElementById('opciones-dinamicas-plotter') ||
                   window.dynamicOptionsContainerplotter ||
                   window.dynamicOptionsContainerlaser;

    if (!container) {
        console.error('❌ No se encontró contenedor para plotter');
        container = document.querySelector('.formulario') || document.body;
        console.warn('⚠️ Usando contenedor alternativo:', container);
    }

    // DETECTAR TIPO DE MATERIAL PLOTTER
    const esLonas = data.ojillos !== undefined && data.tamanos !== undefined;
    const esAdhesivo = data.tipo === 'plotter_adhesivo' || (data.tamanos !== undefined && data.ojillos === undefined);
    const esMicroperforado = data.tipo === 'plotter_microperforado';
    const esEstireno = data.tipo === 'plotter_estireno';
    const esCoroplast = data.tipo === 'plotter_coroplast';

    console.log('🔍 Material detectado:', { 
        esLonas, 
        esAdhesivo,
        esMicroperforado,
        esEstireno,
        esCoroplast
    });

    try {
        if (esLonas) {
            generarSelectoresPlotterLonas(codigo, data, container);
        } else if (esAdhesivo) {
            generarSelectoresPlotterAdhesivo(codigo, data, container);
        } else if (esMicroperforado) {
            generarSelectoresPlotterMicroperforado(codigo, data, container);
        } else if (esEstireno) {
            generarSelectoresPlotterEstireno(codigo, data, container);
        } else if (esCoroplast) {
            generarSelectoresPlotterCoroplast(codigo, data, container);
        } else {
            throw new Error('Tipo de material plotter no reconocido: ' + JSON.stringify(data));
        }
    } catch (error) {
        console.error('❌ Error generando selectores plotter:', error);
        mostrarErrorPlotter('⚠️ Error al cargar la configuración: ' + error.message, container);
    }
}

// ===============================
// SELECTORES PARA PLOTTER LONAS - SIMPLIFICADO
// ===============================
function generarSelectoresPlotterLonas(codigo, data, container) {
    const tamanos = Array.isArray(data.tamanos) ? data.tamanos : Object.values(data.tamanos || {}).map(t => t.tamaño || t);
    let ojillos = Object.values(data.ojillos || {});
    
    // Ordenar ojillos de menor a mayor cantidad
    ojillos = ojillos.sort((a, b) => (a.cantidad || 0) - (b.cantidad || 0));
    
    // Obtener tamaño máximo desde los datos del modelo
    const tamanoMaximo = data.tamano_maximo || '5.50x50.00 m';
    console.log('📏 Tamaño máximo permitido:', tamanoMaximo);

    console.log('📋 Datos lonas:', { tamanos, ojillos, tamanoMaximo });

    if (!container) {
        throw new Error('No se proporcionó contenedor para plotter lonas');
    }

    const html = `
        <div class="plotter-configuration" id="plotter-config-${codigo}" style="border: 2px solid #007bff; border-radius: 10px; padding: 20px; margin: 20px 0; background: #f8f9fa;">
            <h3 style="color: #007bff; margin-bottom: 20px; text-align: center;">🎯 Configuración de Lona Plotter</h3>
            
            <!-- Información del diseño -->
            <div class="diseno-info" style="background: white; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
                <h4 style="margin: 0; color: #495057;">${data.diseno_nombre || codigo}</h4>
                <div style="margin-top: 8px; color: #6c757d; font-size: 14px;">
                    <strong>📏 Tamaño máximo permitido:</strong> ${tamanoMaximo}
                </div>
            </div>
            
            <!-- Input manual de tamaño -->
            <div class="config-section" style="margin-bottom: 25px;">
                <h4 style="color: #495057; margin-bottom: 15px; border-bottom: 2px solid #e9ecef; padding-bottom: 8px;">📐 Especificar Tamaño</h4>
                <div class="tamano-alert" id="tamano-alert" style="display: none; padding: 12px; background: #fff3cd; border: 1px solid #ffeaa7; border-radius: 6px; margin-bottom: 15px; color: #856404;">
                    ⚠️ <strong>Advertencia:</strong> El tamaño ingresado supera el máximo permitido (${tamanoMaximo})
                </div>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 15px;">
                    <div>
                        <label style="display: block; margin-bottom: 8px; font-weight: 600; color: #495057;">Ancho (metros)</label>
                        <input type="number" 
                               id="ancho_manual" 
                               step="0.01" 
                               min="0.1" 
                               value="1.00"
                               style="width: 100%; padding: 12px; border: 2px solid #ced4da; border-radius: 8px; font-size: 16px; text-align: center;"
                               placeholder="0.00">
                    </div>
                    <div>
                        <label style="display: block; margin-bottom: 8px; font-weight: 600; color: #495057;">Alto (metros)</label>
                        <input type="number" 
                               id="alto_manual" 
                               step="0.01" 
                               min="0.1" 
                               value="1.00"
                               style="width: 100%; padding: 12px; border: 2px solid #ced4da; border-radius: 8px; font-size: 16px; text-align: center;"
                               placeholder="0.00">
                    </div>
                </div>
                
                <div style="margin-top: 10px; font-size: 12px; color: #6c757d;">
                    💡 <strong>Nota:</strong> El tamaño máximo permitido es ${tamanoMaximo}
                </div>
            </div>
            
            <!-- Ojillos ordenados -->
            ${ojillos.length > 0 ? `
            <div class="config-section" style="margin-bottom: 25px;">
                <h4 style="color: #495057; margin-bottom: 15px; border-bottom: 2px solid #e9ecef; padding-bottom: 8px;">🔘 Configuración de Ojillos</h4>
                <div class="options-grid" style="display: flex; flex-direction: column; gap: 12px;">
                    ${ojillos.map((ojillo, i) => {
                        const id = "ojillo_" + ojillo.id;
                        const isChecked = i === 0;
                        const textoCantidad = ojillo.cantidad === 0 ? 'Sin ojillos' : `${ojillo.cantidad} ojillos`;
                        return `
                        <div class="option-item" style="display: flex; align-items: center; justify-content: space-between; padding: 15px; border: 2px solid ${isChecked ? '#28a745' : '#dee2e6'}; border-radius: 8px; background: white; transition: all 0.3s ease; cursor: pointer;">
                            <div class="option-info" style="flex: 1;">
                                <strong style="color: #495057; font-size: 16px;">${textoCantidad}</strong>
                                ${ojillo.descripcion ? `<div style="color: #6c757d; margin-top: 5px; font-size: 14px;">${ojillo.descripcion}</div>` : ''}
                            </div>
                            <div style="display: flex; align-items: center;">
                                <input type="radio" 
                                       id="${id}" 
                                       name="tipo_ojillo" 
                                       value="${ojillo.id}|${ojillo.cantidad}|${ojillo.descripcion || ''}" 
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
                        <span id="resumen-tamano-plotter" style="color: #007bff; font-weight: 600;">1.00 x 1.00 m</span>
                    </div>
                    <div id="resumen-alerta-tamano" style="display: none; padding: 10px; background: #fff3cd; border: 1px solid #ffeaa7; border-radius: 6px; color: #856404;">
                        ⚠️ <strong>Advertencia:</strong> Este tamaño supera el máximo permitido
                    </div>
                    ${ojillos.length > 0 ? `
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background: #f8f9fa; border-radius: 6px;">
                        <span style="font-weight: 600; color: #495057;">Ojillos:</span>
                        <span id="resumen-ojillos-plotter" style="color: #28a745; font-weight: 600;">
                            ${ojillos[0]?.cantidad === 0 ? 'Sin ojillos' : ojillos[0]?.cantidad + ' ojillos'}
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
    console.log('✅ HTML de plotter lonas inyectado en:', container);
    
    setTimeout(() => {
        try {
            inicializarListenersPlotterLonas(tamanoMaximo);
            console.log('✅ Listeners de plotter lonas inicializados');
        } catch (error) {
            console.error('❌ Error inicializando listeners:', error);
        }
    }, 100);
}

// ===============================
// SELECTORES PARA OTROS MATERIALES - SIMPLIFICADOS
// ===============================
function generarSelectoresPlotterAdhesivo(codigo, data, container) {
    const tamanos = Array.isArray(data.tamanos) ? data.tamanos : Object.values(data.tamanos || {}).map(t => t.tamaño || t);
    const tamanoMaximo = data.tamano_maximo || '5.50x50.00 m';
    generarSelectoresPlotterSimple(codigo, data, 'Adhesivo', tamanos, tamanoMaximo, container);
}

function generarSelectoresPlotterMicroperforado(codigo, data, container) {
    const tamanos = Array.isArray(data.tamanos) ? data.tamanos : Object.values(data.tamanos || {}).map(t => t.tamaño || t);
    const tamanoMaximo = data.tamano_maximo || '5.50x50.00 m';
    generarSelectoresPlotterSimple(codigo, data, 'Microperforado', tamanos, tamanoMaximo, container);
}

function generarSelectoresPlotterEstireno(codigo, data, container) {
    const tamanos = Array.isArray(data.tamanos) ? data.tamanos : Object.values(data.tamanos || {}).map(t => t.tamaño || t);
    const tamanoMaximo = data.tamano_maximo || '5.50x50.00 m';
    generarSelectoresPlotterSimple(codigo, data, 'Estireno', tamanos, tamanoMaximo, container);
}

function generarSelectoresPlotterCoroplast(codigo, data, container) {
    const tamanos = Array.isArray(data.tamanos) ? data.tamanos : Object.values(data.tamanos || {}).map(t => t.tamaño || t);
    const tamanoMaximo = data.tamano_maximo || '5.50x50.00 m';
    generarSelectoresPlotterSimple(codigo, data, 'Coroplast', tamanos, tamanoMaximo, container);
}

// ===============================
// SELECTOR GENÉRICO SIMPLIFICADO
// ===============================
function generarSelectoresPlotterSimple(codigo, data, material, tamanos, tamanoMaximo, container) {
    if (!container) {
        throw new Error('No se proporcionó contenedor para plotter ' + material);
    }

    const html = `
        <div class="plotter-configuration" id="plotter-config-${codigo}" style="border: 2px solid #17a2b8; border-radius: 10px; padding: 20px; margin: 20px 0; background: #f8f9fa;">
            <h3 style="color: #17a2b8; margin-bottom: 20px; text-align: center;">🎯 Configuración de ${material} Plotter</h3>
            
            <!-- Información del diseño -->
            <div class="diseno-info" style="background: white; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
                <h4 style="margin: 0; color: #495057;">${data.diseno_nombre || codigo}</h4>
                <div style="margin-top: 8px; color: #6c757d; font-size: 14px;">
                    <strong>📏 Tamaño máximo permitido:</strong> ${tamanoMaximo}
                </div>
            </div>
            
            <!-- Input manual de tamaño -->
            <div class="config-section" style="margin-bottom: 25px;">
                <h4 style="color: #495057; margin-bottom: 15px; border-bottom: 2px solid #e9ecef; padding-bottom: 8px;">📐 Especificar Tamaño</h4>
                <div class="tamano-alert" id="tamano-alert" style="display: none; padding: 12px; background: #fff3cd; border: 1px solid #ffeaa7; border-radius: 6px; margin-bottom: 15px; color: #856404;">
                    ⚠️ <strong>Advertencia:</strong> El tamaño ingresado supera el máximo permitido (${tamanoMaximo})
                </div>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 15px;">
                    <div>
                        <label style="display: block; margin-bottom: 8px; font-weight: 600; color: #495057;">Ancho (metros)</label>
                        <input type="number" 
                               id="ancho_manual" 
                               step="0.01" 
                               min="0.1" 
                               value="1.00"
                               style="width: 100%; padding: 12px; border: 2px solid #ced4da; border-radius: 8px; font-size: 16px; text-align: center;"
                               placeholder="0.00">
                    </div>
                    <div>
                        <label style="display: block; margin-bottom: 8px; font-weight: 600; color: #495057;">Alto (metros)</label>
                        <input type="number" 
                               id="alto_manual" 
                               step="0.01" 
                               min="0.1" 
                               value="1.00"
                               style="width: 100%; padding: 12px; border: 2px solid #ced4da; border-radius: 8px; font-size: 16px; text-align: center;"
                               placeholder="0.00">
                    </div>
                </div>
                
                <div style="margin-top: 10px; font-size: 12px; color: #6c757d;">
                    💡 <strong>Nota:</strong> El tamaño máximo permitido es ${tamanoMaximo}
                </div>
            </div>
            
            <!-- Cantidad -->
            <div class="config-section" style="margin-bottom: 25px;">
                <h4 style="color: #495057; margin-bottom: 15px; border-bottom: 2px solid #e9ecef; padding-bottom: 8px;">📦 Cantidad de ${material}s</h4>
                <div style="display: flex; align-items: center; gap: 15px;">
                    <input type="number" 
                           id="cantidad_plotter" 
                           name="cantidad_plotter" 
                           min="1" 
                           value="1" 
                           style="padding: 12px; border: 2px solid #ced4da; border-radius: 8px; width: 120px; font-size: 16px; text-align: center;"
                           placeholder="Cantidad">
                    <small style="color: #6c757d; flex: 1;">Número de ${material.toLowerCase()}s a producir</small>
                </div>
            </div>
            
            <!-- Resumen -->
            <div class="summary-section" style="background: white; padding: 20px; border-radius: 10px; border-left: 4px solid #17a2b8; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                <h4 style="color: #17a2b8; margin-bottom: 20px; text-align: center;">📋 Resumen del Pedido</h4>
                <div class="summary-content" style="display: grid; gap: 12px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background: #f8f9fa; border-radius: 6px;">
                        <span style="font-weight: 600; color: #495057;">Tamaño:</span>
                        <span id="resumen-tamano-plotter" style="color: #17a2b8; font-weight: 600;">1.00 x 1.00 m</span>
                    </div>
                    <div id="resumen-alerta-tamano" style="display: none; padding: 10px; background: #fff3cd; border: 1px solid #ffeaa7; border-radius: 6px; color: #856404;">
                        ⚠️ <strong>Advertencia:</strong> Este tamaño supera el máximo permitido
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 15px; background: #17a2b8; border-radius: 8px; color: white;">
                        <span style="font-weight: 600;">Cantidad Total:</span>
                        <span id="resumen-cantidad-plotter" style="font-weight: 700; font-size: 18px;">1</span>
                    </div>
                </div>
            </div>
        </div>
    `;

    container.innerHTML = html;
    console.log('✅ HTML de plotter ' + material + ' inyectado en:', container);
    
    setTimeout(() => {
        try {
            inicializarListenersPlotterSimple(tamanoMaximo);
            console.log('✅ Listeners de plotter simple inicializados');
        } catch (error) {
            console.error('❌ Error inicializando listeners simples:', error);
        }
    }, 100);
}

// ===============================
// LISTENERS SIMPLIFICADOS
// ===============================
function inicializarListenersPlotterLonas(tamanoMaximo) {
    console.log('🎯 Inicializando listeners para plotter lonas...');
    
    // Event listeners para inputs manuales
    const anchoInput = document.getElementById('ancho_manual');
    const altoInput = document.getElementById('alto_manual');
    
    if (anchoInput && altoInput) {
        anchoInput.addEventListener('input', () => actualizarResumenPlotterLonas(tamanoMaximo));
        altoInput.addEventListener('input', () => actualizarResumenPlotterLonas(tamanoMaximo));
    }
    
    // Listeners para ojillos
    document.querySelectorAll('.option-item').forEach(item => {
        if (item.querySelector('input[name="tipo_ojillo"]')) {
            item.addEventListener('click', function(e) {
                const radio = this.querySelector('input[type="radio"]');
                if (radio && !radio.checked) {
                    radio.checked = true;
                    
                    // Actualizar estilos visuales para ojillos
                    document.querySelectorAll('.option-item').forEach(otherItem => {
                        if (otherItem.querySelector('input[name="tipo_ojillo"]')) {
                            otherItem.style.borderColor = '#dee2e6';
                            otherItem.style.background = 'white';
                        }
                    });
                    
                    this.style.borderColor = '#28a745';
                    this.style.background = '#f8f9fa';
                    
                    actualizarResumenPlotterLonas(tamanoMaximo);
                }
            });
        }
    });

    const inputCantidad = document.getElementById('cantidad_plotter');
    if (inputCantidad) {
        inputCantidad.addEventListener('input', () => actualizarResumenPlotterLonas(tamanoMaximo));
    }

    actualizarResumenPlotterLonas(tamanoMaximo);
}

function actualizarResumenPlotterLonas(tamanoMaximo) {
    try {
        // Siempre usar tamaño manual (ya no hay checkbox)
        const ancho = parseFloat(document.getElementById('ancho_manual')?.value) || 0;
        const alto = parseFloat(document.getElementById('alto_manual')?.value) || 0;
        const tamanoTexto = `${ancho.toFixed(2)} x ${alto.toFixed(2)} m`;
        
        // Crear formato para validación (ej: "5.50x50.00")
        const tamanoParaValidar = `${ancho.toFixed(2)}x${alto.toFixed(2)}`;
        const superaMaximo = verificarTamanoSuperaMaximo(tamanoParaValidar, tamanoMaximo);
        
        const ojilloData = document.querySelector('input[name="tipo_ojillo"]:checked')?.value || "-|-|-";
        const [ojilloId, ojilloCantidad, ojilloDesc] = ojilloData.split("|");
        const cantidad = parseInt(document.getElementById('cantidad_plotter')?.value) || 0;

        const textoOjillos = ojilloCantidad === "0" ? "Sin ojillos" : ojilloCantidad + " ojillos";

        // Actualizar elementos del resumen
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
        
        // Mostrar/ocultar alertas
        if (alertaTamano) alertaTamano.style.display = superaMaximo ? 'block' : 'none';
        if (alertaGeneral) alertaGeneral.style.display = superaMaximo ? 'block' : 'none';

        console.log('📊 Resumen actualizado:', { 
            tamano: tamanoTexto, 
            textoOjillos, 
            cantidad, 
            superaMaximo
        });
    } catch (error) {
        console.error('❌ Error actualizando resumen:', error);
    }
}

// ===============================
// LISTENERS PARA PLOTTER SIMPLE
// ===============================
function inicializarListenersPlotterSimple(tamanoMaximo) {
    console.log('🎯 Inicializando listeners para plotter simple...');
    
    // Event listeners para inputs manuales
    const anchoInput = document.getElementById('ancho_manual');
    const altoInput = document.getElementById('alto_manual');
    
    if (anchoInput && altoInput) {
        anchoInput.addEventListener('input', () => actualizarResumenPlotterSimple(tamanoMaximo));
        altoInput.addEventListener('input', () => actualizarResumenPlotterSimple(tamanoMaximo));
    }

    const inputCantidad = document.getElementById('cantidad_plotter');
    if (inputCantidad) {
        inputCantidad.addEventListener('input', () => actualizarResumenPlotterSimple(tamanoMaximo));
    }

    actualizarResumenPlotterSimple(tamanoMaximo);
}

function actualizarResumenPlotterSimple(tamanoMaximo) {
    try {
        // Siempre usar tamaño manual
        const ancho = parseFloat(document.getElementById('ancho_manual')?.value) || 0;
        const alto = parseFloat(document.getElementById('alto_manual')?.value) || 0;
        const tamanoTexto = `${ancho.toFixed(2)} x ${alto.toFixed(2)} m`;
        
        const tamanoParaValidar = `${ancho.toFixed(2)}x${alto.toFixed(2)}`;
        const superaMaximo = verificarTamanoSuperaMaximo(tamanoParaValidar, tamanoMaximo);
        
        const cantidad = parseInt(document.getElementById('cantidad_plotter')?.value) || 0;

        const resumenTamano = document.getElementById('resumen-tamano-plotter');
        const resumenCantidad = document.getElementById('resumen-cantidad-plotter');
        const alertaTamano = document.getElementById('resumen-alerta-tamano');
        const alertaGeneral = document.getElementById('tamano-alert');

        if (resumenTamano) {
            resumenTamano.textContent = tamanoTexto || "-";
            resumenTamano.style.color = superaMaximo ? '#dc3545' : '#17a2b8';
        }
        if (resumenCantidad) resumenCantidad.textContent = cantidad > 0 ? cantidad : "-";
        
        if (alertaTamano) alertaTamano.style.display = superaMaximo ? 'block' : 'none';
        if (alertaGeneral) alertaGeneral.style.display = superaMaximo ? 'block' : 'none';

        console.log('📊 Resumen simple actualizado:', { tamano: tamanoTexto, cantidad, superaMaximo });
    } catch (error) {
        console.error('❌ Error actualizando resumen simple:', error);
    }
}

// ===============================
// FUNCIÓN PARA VERIFICAR TAMAÑO MÁXIMO
// ===============================
function verificarTamanoSuperaMaximo(tamanoSeleccionado, tamanoMaximo) {
    try {
        // Limpiar y extraer números (manejar formatos como "5.50x50.00 m", "5.50x50.00", etc.)
        const cleanSelected = tamanoSeleccionado.toString().replace(/[^\dx.]/g, '');
        const cleanMax = tamanoMaximo.toString().replace(/[^\dx.]/g, '');
        
        const dimsSeleccionado = cleanSelected.split('x').map(d => parseFloat(d));
        const dimsMaximo = cleanMax.split('x').map(d => parseFloat(d));
        
        if (dimsSeleccionado.length !== 2 || dimsMaximo.length !== 2) {
            console.warn('⚠️ No se pudieron extraer dimensiones:', { tamanoSeleccionado, tamanoMaximo });
            return false;
        }
        
        const [anchoSeleccionado, altoSeleccionado] = dimsSeleccionado;
        const [anchoMaximo, altoMaximo] = dimsMaximo;
        
        // Verificar si alguna dimensión supera el máximo
        const superaAncho = anchoSeleccionado > anchoMaximo;
        const superaAlto = altoSeleccionado > altoMaximo;
        
        console.log('📐 Verificación tamaño:', {
            seleccionado: `${anchoSeleccionado}x${altoSeleccionado}`,
            maximo: `${anchoMaximo}x${altoMaximo}`,
            supera: superaAncho || superaAlto
        });
        
        return superaAncho || superaAlto;
        
    } catch (error) {
        console.error('❌ Error verificando tamaño máximo:', error);
        return false;
    }
}

// ===============================
// FUNCIONES AUXILIARES
// ===============================
function mostrarErrorPlotter(mensaje, container = null) {
    const errorHTML = `<div class="error-message" style="padding: 20px; background: #f8d7da; color: #721c24; border: 1px solid #f5c6cb; border-radius: 5px; margin: 20px 0;">${mensaje}</div>`;
    
    if (container) {
        container.innerHTML = errorHTML;
    } else {
        const contenedores = [
            document.getElementById('opciones-dinamicas-laser'),
            document.getElementById('opciones-dinamicas-plotter'),
            document.querySelector('.formulario'),
            document.body
        ].filter(c => c);
        
        if (contenedores.length > 0) {
            contenedores[0].innerHTML = errorHTML;
        }
    }
}

// ===============================
// INICIALIZACIÓN GLOBAL
// ===============================
console.log('✅ Sistema PLOTTER simplificado (sin checkbox) cargado correctamente');

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// ===============================================
// SISTEMA 6: SELECTORES PARA SELLOS (MÚLTIPLES TIPOS)
// ===============================================
function generarSelectoresSellos(codigo) {
    console.log('🖋️ Generando selectores SELLOS para:', codigo);

    const data = window.modeloData[codigo];
    if (!data) {
        console.error('❌ No hay datos del modelo sello:', codigo);
        mostrarErrorSellos('⚠️ No se pudo cargar la configuración para este producto.');
        return;
    }

    console.log('🔍 Datos del modelo sello:', data);

    // Obtener contenedor
    let container = document.getElementById('opciones-dinamicas-laser') || 
                   document.getElementById('opciones-dinamicas-sellos') ||
                   window.dynamicOptionsContainer;

    if (!container) {
        console.error('❌ No se encontró contenedor para sellos');
        container = document.querySelector('.formulario') || document.body;
        console.warn('⚠️ Usando contenedor alternativo:', container);
    }

    // DETECTAR TIPO DE SELLO
    const esSelloMadera = data.tipo === 'sello_madera' || codigo.includes('SELLMAD');
    const esSelloAutomatico = data.tipo === 'sello_automatico' || codigo.includes('SELLAUT');
    const esTintaSello = data.tipo === 'tinta_sello' || codigo.includes('TINSELL');
    const esCojinSello = data.tipo === 'cojin_sello' || codigo.includes('COJSELL');

    console.log('🔍 Tipo de sello detectado:', { 
        esSelloMadera, 
        esSelloAutomatico,
        esTintaSello,
        esCojinSello,
        tipoData: data.tipo,
        codigo: codigo
    });

    try {
        if (esSelloMadera) {
            console.log('🎯 Generando selectores para SELLO MADERA');
            generarSelectoresSelloMadera(codigo, data, container);
        } else if (esSelloAutomatico) {
            console.log('🎯 Generando selectores para SELLO AUTOMÁTICO');
            generarSelectoresSelloAutomatico(codigo, data, container);
        } else if (esTintaSello) {
            console.log('🎯 Generando selectores para TINTA SELLO');
            generarSelectoresTintaSello(codigo, data, container);
        } else if (esCojinSello) {
            console.log('🎯 Generando selectores para COJÍN SELLO');
            generarSelectoresCojinSello(codigo, data, container);
        } else {
            throw new Error('Tipo de sello no reconocido: ' + JSON.stringify(data));
        }
    } catch (error) {
        console.error('❌ Error generando selectores sellos:', error);
        mostrarErrorSellos('⚠️ Error al cargar la configuración: ' + error.message, container);
    }
}

// ===============================
// SELECTORES PARA SELLO MADERA
// ===============================
function generarSelectoresSelloMadera(codigo, data, container) {
    const tamanos = data.tamanos || [];
    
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
                                <strong style="color: #495057; font-size: 16px;">${tamano.nombre}</strong>
                                <div style="color: #6c757d; margin-top: 5px; font-size: 14px;">
                                    ${tamano.dimensiones}
                                </div>
                            </div>
                            <div style="display: flex; align-items: center;">
                                <input type="radio" 
                                       id="${id}" 
                                       name="tamano_madera" 
                                       value="${tamano.nombre}|${tamano.dimensiones}" 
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
                        <span id="resumen-tamano-sello" style="color: #007bff; font-weight: 600;">${tamanos[0]?.nombre || '-'} - ${tamanos[0]?.dimensiones || '-'}</span>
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
    console.log('✅ HTML de sello madera inyectado en:', container);
    
    setTimeout(() => {
        try {
            inicializarListenersSelloMadera();
            console.log('✅ Listeners de sello madera inicializados');
        } catch (error) {
            console.error('❌ Error inicializando listeners:', error);
        }
    }, 100);
}

// ===============================
// SELECTORES PARA SELLO AUTOMÁTICO
// ===============================
function generarSelectoresSelloAutomatico(codigo, data, container) {
    const modelos = data.modelos || [];
    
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
                                <strong style="color: #495057; font-size: 16px;">${modelo.nombre}</strong>
                                <div style="color: #6c757d; margin-top: 5px; font-size: 14px;">
                                    ${modelo.tamano} - ${modelo.dimensiones}
                                </div>
                            </div>
                            <div style="display: flex; align-items: center;">
                                <input type="radio" 
                                       id="${id}" 
                                       name="modelo_automatico" 
                                       value="${modelo.nombre}|${modelo.dimensiones}" 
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
                        <span id="resumen-modelo-sello" style="color: #007bff; font-weight: 600;">${modelos[0]?.nombre || '-'}</span>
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
    console.log('✅ HTML de sello automático inyectado en:', container);
    
    setTimeout(() => {
        try {
            inicializarListenersSelloAutomatico();
            console.log('✅ Listeners de sello automático inicializados');
        } catch (error) {
            console.error('❌ Error inicializando listeners:', error);
        }
    }, 100);
}

// ===============================
// SELECTORES PARA TINTA SELLO
// ===============================
function generarSelectoresTintaSello(codigo, data, container) {
    const colores = data.colores || [];
    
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
                        const colorCode = obtenerCodigoColor(color);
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
    console.log('✅ HTML de tinta sello inyectado en:', container);
    
    setTimeout(() => {
        try {
            inicializarListenersTintaSello();
            console.log('✅ Listeners de tinta sello inicializados');
        } catch (error) {
            console.error('❌ Error inicializando listeners:', error);
        }
    }, 100);
}

// ===============================
// SELECTORES PARA COJÍN SELLO
// ===============================
function generarSelectoresCojinSello(codigo, data, container) {
    const tamanos = data.tamanos || [];
    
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
                                <strong style="color: #495057; font-size: 16px;">${tamano.nombre}</strong>
                                <div style="color: #6c757d; margin-top: 5px; font-size: 14px;">
                                    ${tamano.dimensiones}
                                </div>
                            </div>
                            <div style="display: flex; align-items: center;">
                                <input type="radio" 
                                       id="${id}" 
                                       name="tamano_cojin" 
                                       value="${tamano.nombre}|${tamano.dimensiones}" 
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
                        <span id="resumen-tamano-sello" style="color: #007bff; font-weight: 600;">${tamanos[0]?.nombre || '-'} - ${tamanos[0]?.dimensiones || '-'}</span>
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
    console.log('✅ HTML de cojín sello inyectado en:', container);
    
    setTimeout(() => {
        try {
            inicializarListenersCojinSello();
            console.log('✅ Listeners de cojín sello inicializados');
        } catch (error) {
            console.error('❌ Error inicializando listeners:', error);
        }
    }, 100);
}

// ===============================
// LISTENERS PARA TODOS LOS TIPOS DE SELLOS
// ===============================
function inicializarListenersSelloMadera() {
    console.log('🎯 Inicializando listeners para sello madera...');
    
    document.querySelectorAll('.option-item[data-option-type="tamano_madera"]').forEach(item => {
        item.addEventListener('click', function(e) {
            const radio = this.querySelector('input[type="radio"]');
            if (radio && !radio.checked) {
                radio.checked = true;
                
                document.querySelectorAll('.option-item[data-option-type="tamano_madera"]').forEach(otherItem => {
                    otherItem.style.borderColor = '#dee2e6';
                    otherItem.style.background = 'white';
                    const otherRadio = otherItem.querySelector('input[type="radio"]');
                    if (otherRadio) otherRadio.checked = false;
                });
                
                this.style.borderColor = '#007bff';
                this.style.background = '#f8f9fa';
                
                actualizarResumenSelloMadera();
            }
        });
    });

    const inputCantidad = document.getElementById('cantidad_sello');
    if (inputCantidad) {
        inputCantidad.addEventListener('input', actualizarResumenSelloMadera);
        inputCantidad.addEventListener('change', actualizarResumenSelloMadera);
    }

    actualizarResumenSelloMadera();
}

function inicializarListenersSelloAutomatico() {
    console.log('🎯 Inicializando listeners para sello automático...');
    
    document.querySelectorAll('.option-item[data-option-type="modelo_automatico"]').forEach(item => {
        item.addEventListener('click', function(e) {
            const radio = this.querySelector('input[type="radio"]');
            if (radio && !radio.checked) {
                radio.checked = true;
                
                document.querySelectorAll('.option-item[data-option-type="modelo_automatico"]').forEach(otherItem => {
                    otherItem.style.borderColor = '#dee2e6';
                    otherItem.style.background = 'white';
                    const otherRadio = otherItem.querySelector('input[type="radio"]');
                    if (otherRadio) otherRadio.checked = false;
                });
                
                this.style.borderColor = '#007bff';
                this.style.background = '#f8f9fa';
                
                actualizarResumenSelloAutomatico();
            }
        });
    });

    const inputCantidad = document.getElementById('cantidad_sello');
    if (inputCantidad) {
        inputCantidad.addEventListener('input', actualizarResumenSelloAutomatico);
        inputCantidad.addEventListener('change', actualizarResumenSelloAutomatico);
    }

    actualizarResumenSelloAutomatico();
}

function inicializarListenersTintaSello() {
    console.log('🎯 Inicializando listeners para tinta sello...');
    
    document.querySelectorAll('.option-item[data-option-type="color_tinta"]').forEach(item => {
        item.addEventListener('click', function(e) {
            const radio = this.querySelector('input[type="radio"]');
            if (radio && !radio.checked) {
                radio.checked = true;
                
                document.querySelectorAll('.option-item[data-option-type="color_tinta"]').forEach(otherItem => {
                    otherItem.style.borderColor = '#dee2e6';
                    otherItem.style.background = 'white';
                    const otherRadio = otherItem.querySelector('input[type="radio"]');
                    if (otherRadio) otherRadio.checked = false;
                });
                
                this.style.borderColor = '#007bff';
                this.style.background = '#f8f9fa';
                
                actualizarResumenTintaSello();
            }
        });
    });

    const inputCantidad = document.getElementById('cantidad_sello');
    if (inputCantidad) {
        inputCantidad.addEventListener('input', actualizarResumenTintaSello);
        inputCantidad.addEventListener('change', actualizarResumenTintaSello);
    }

    actualizarResumenTintaSello();
}

function inicializarListenersCojinSello() {
    console.log('🎯 Inicializando listeners para cojín sello...');
    
    document.querySelectorAll('.option-item[data-option-type="tamano_cojin"]').forEach(item => {
        item.addEventListener('click', function(e) {
            const radio = this.querySelector('input[type="radio"]');
            if (radio && !radio.checked) {
                radio.checked = true;
                
                document.querySelectorAll('.option-item[data-option-type="tamano_cojin"]').forEach(otherItem => {
                    otherItem.style.borderColor = '#dee2e6';
                    otherItem.style.background = 'white';
                    const otherRadio = otherItem.querySelector('input[type="radio"]');
                    if (otherRadio) otherRadio.checked = false;
                });
                
                this.style.borderColor = '#007bff';
                this.style.background = '#f8f9fa';
                
                actualizarResumenCojinSello();
            }
        });
    });

    const inputCantidad = document.getElementById('cantidad_sello');
    if (inputCantidad) {
        inputCantidad.addEventListener('input', actualizarResumenCojinSello);
        inputCantidad.addEventListener('change', actualizarResumenCojinSello);
    }

    actualizarResumenCojinSello();
}

// ===============================
// FUNCIONES DE ACTUALIZACIÓN DE RESUMEN
// ===============================
function actualizarResumenSelloMadera() {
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
}

function actualizarResumenSelloAutomatico() {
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
}

function actualizarResumenTintaSello() {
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
}

function actualizarResumenCojinSello() {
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
}

// ===============================
// FUNCIONES AUXILIARES
// ===============================
function obtenerCodigoColor(nombreColor) {
    const coloresMap = {
        'Negro': { background: '#000000', border: '#333333' },
        'Rojo': { background: '#dc3545', border: '#c82333' },
        'Azul': { background: '#007bff', border: '#0056b3' },
        'Verde': { background: '#28a745', border: '#1e7e34' },
        'Morado': { background: '#6f42c1', border: '#5a3598' }
    };
    return coloresMap[nombreColor] || { background: '#6c757d', border: '#495057' };
}

function mostrarErrorSellos(mensaje, container = null) {
    const errorHTML = `<div class="error-message" style="padding: 20px; background: #f8d7da; color: #721c24; border: 1px solid #f5c6cb; border-radius: 5px; margin: 20px 0;">${mensaje}</div>`;
    
    if (container) {
        container.innerHTML = errorHTML;
    } else {
        const contenedores = [
            document.getElementById('opciones-dinamicas-laser'),
            document.getElementById('opciones-dinamicas-sellos'),
            document.querySelector('.formulario')
        ].filter(el => el);
        
        if (contenedores.length > 0) {
            contenedores[0].innerHTML = errorHTML;
        }
    }
}

// ===============================
// INICIALIZACIÓN GLOBAL
// ===============================
console.log('✅ Sistema SELLOS cargado correctamente');



//////////////////////////////////////////////////////////////////////////////////////////////////////////
// solicitudes.js - Archivo Principal que integra todos los módulos (VERSIÓN ACTUALIZADA CON LLAVEROS)

class SistemaSeleccionDisenos {
    constructor() {
        this.modulos = {};
        this.elementos = {};
        this.estado = {
            coloresSeleccionados: {},
            coloresSeleccionadosProductos: {},
            tallasSeleccionadas: []
        };
        
        this.init();
    }

    // ===============================================
    // 1. INICIALIZACIÓN PRINCIPAL
    // ===============================================
    async init() {
        console.log('🚀 Inicializando sistema de selección de diseños...');
        
        try {
            // Asegurar que plotterModule esté disponible
            await this.cargarPlotterModule();
            await this.inicializarElementos();
            await this.cargarModulos();
            this.inicializarEventos();
            this.inicializarModulos();
            this.inicializarCheckboxesSerigrafia();
            this.inicializarGeneracionSolicitud();
            
            console.log('✅ Sistema inicializado correctamente');
        } catch (error) {
            console.error('❌ Error inicializando sistema:', error);
            this.inicializarFallbacks();
        }
    }

    async cargarPlotterModule() {
        // Solo cargar si no está ya cargado y estamos en una página de plotter
        if (!window.plotterModule && window.location.href.includes('plotter')) {
            try {
                const plotterModule = await import('/javascript/modulos/plotter.js');
                window.plotterModule = plotterModule.default;
                console.log('✅ Módulo plotter cargado específicamente');
            } catch (error) {
                console.warn('⚠️ No se pudo cargar módulo plotter:', error);
            }
        }
    }

    // ===============================================
    // 2. INICIALIZACIÓN DE ELEMENTOS DEL DOM
    // ===============================================
    async inicializarElementos() {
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
            dynamicOptionsContainerllaveros: '#opciones-dinamicas-llaveros', // NUEVO: Para llaveros
            
            // Formulario
            formulario: '#solicitudForm',
            btnGenerar: '#btnGenerarSolicitud'
        };

        // Esperar a que el DOM esté listo
        if (document.readyState === 'loading') {
            await new Promise(resolve => document.addEventListener('DOMContentLoaded', resolve));
        }

        // Seleccionar elementos
        for (const [key, selector] of Object.entries(elementosClave)) {
            this.elementos[key] = document.querySelector(selector);
            
            // Asignar también a window para compatibilidad con módulos legacy
            if (key === 'dynamicOptionsContainer') {
                window.dynamicOptionsContainer = this.elementos[key];
            }
            if (key === 'dynamicOptionsContainerProductos') {
                window.dynamicOptionsContainerProductos = this.elementos[key];
            }
            if (key === 'dynamicOptionsContainerllaveros') {
                window.dynamicOptionsContainerllaveros = this.elementos[key];
            }
        }

        // Asignar estado global
        window.coloresSeleccionados = this.estado.coloresSeleccionados;
        window.coloresSeleccionadosProductos = this.estado.coloresSeleccionadosProductos;
        window.tallasSeleccionadas = this.estado.tallasSeleccionadas;
    }

    // ===============================================
    // 3. CARGA DE MÓDULOS - ACTUALIZADA CON LLAVEROS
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
            { nombre: 'llaveros', ruta: './modulos/llaveros.js' } // NUEVO MÓDULO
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
        const metodos = {
            serigrafia: ['generarSelectoresPlayeras', 'generarSelectoresProductos'],
            offset: ['generarSelectoresOffset'],
            laser: ['generarSelectoresLaser'],
            plotter: ['generarSelectoresPlotter'],
            sellos: ['generarSelectoresSellos'],
            impresion: ['generarSelectoresImpresion'],
            llaveros: ['generarSelectoresLlaveros'] // NUEVO: Método para llaveros
        };

        const modulo = {
            inicializar: () => console.log(`🔄 Módulo ${nombre} (fallback) inicializado`)
        };

        // Agregar métodos específicos según el módulo
        if (metodos[nombre]) {
            metodos[nombre].forEach(metodo => {
                modulo[metodo] = (codigo) => this.mostrarErrorEnContenedor(`Módulo ${nombre} no disponible`);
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
    }

    inicializarEventosModal() {
        const { modal, modalBtn, closeBtn } = this.elementos;

        // Abrir modal
        if (modalBtn && modal) {
            modalBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.abrirModal();
            });
        }

        // Cerrar modal
        if (closeBtn && modal) {
            closeBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.cerrarModal();
            });
        }

        // Cerrar al hacer clic fuera
        if (modal) {
            window.addEventListener('click', (event) => {
                if (event.target === modal) {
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

    // ===============================================
    // 5. MANEJO DEL MODAL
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
    // 6. SELECCIÓN DE DISEÑO
    // ===============================================
    seleccionarDiseno(opcion) {
        const designCode = opcion.getAttribute('data-diseno');
        
        // Actualizar UI
        this.actualizarDisplayDiseno(designCode);
        
        // Cerrar modal
        this.cerrarModal();
        
        // Generar selectores dinámicos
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
    // 7. GENERACIÓN DE SELECTORES DINÁMICOS
    // ===============================================
    generarSelectores(codigo) {
        console.log('🔧 Generando selectores para:', codigo);
        
        const data = window.modeloData?.[codigo];
        if (!data) {
            console.error('❌ No hay datos para el modelo:', codigo);
            this.mostrarErrorEnTodosContenedores('⚠️ Este diseño no tiene variantes definidas en el sistema.');
            return;
        }

        // Limpiar estado anterior
        this.limpiarEstadoAnterior();

        // Detectar tipo y generar selectores apropiados
        const tipoDetectado = this.detectarTipoProducto(data, codigo);
        console.log('🎯 Tipo detectado:', tipoDetectado);

        this.ejecutarGeneradorPorTipo(tipoDetectado, codigo);
    }

    // ===============================================
    // 8. DETECCIÓN MEJORADA DE TIPO DE PRODUCTO - ACTUALIZADA CON LLAVEROS
    // ===============================================
    detectarTipoProducto(data, codigo) {
        const { cantidades, colores, tallas, copias, tipo } = data;
        const tipoData = tipo?.toLowerCase() || '';
        const nombre = data.diseno_nombre?.toLowerCase() || '';
        const codigoLower = codigo.toLowerCase();
        
        // DEBUG: Mostrar qué datos tenemos
        console.log('🔍 Detección para:', {
            codigo,
            tipo: tipoData,
            nombre,
            tieneCantidades: Array.isArray(cantidades) && cantidades.length > 0,
            tieneColores: Array.isArray(colores) && colores.length > 0,
            tieneTallas: Array.isArray(tallas) && tallas.length > 0,
            tieneCopias: copias && typeof copias === 'object' && Object.keys(copias).length > 0
        });

        // ===========================================
        // PRIORIDAD 1: TIPO ESPECÍFICO POR CÓDIGO
        // ===========================================
        
        // 1. Sellos (prioridad alta, códigos específicos)
        if (codigo.includes('SELL') || codigo.includes('TINSELL') || codigo.includes('COJSELL')) {
            console.log(`✅ ${codigo} detectado como SELLOS (por código específico)`);
            return 'SELLOS';
        }
        
        // 2. Plotter
        if (codigo.includes('PLOT')) {
            console.log(`✅ ${codigo} detectado como PLOTTER (por código PLOT)`);
            return 'PLOTTER';
        }
        
        // 3. Impresión (VOLC, TRIPC, TARJETA) - NUEVA LÓGICA MÁS ESTRICTA
        const esVolanteCodigo = codigoLower.includes('volc') || codigoLower.includes('vol');
        const esTripticoCodigo = codigoLower.includes('tripc') || codigoLower.includes('tríp') || codigoLower.includes('tript');
        const esTarjetaCodigo = codigoLower.includes('tarjeta') || codigoLower.includes('tar');
        const esImpresionCodigo = esVolanteCodigo || esTripticoCodigo || esTarjetaCodigo;
        
        // Solo considerar IMPRESIÓN si el código específicamente indica eso
        if (esImpresionCodigo) {
            console.log(`✅ ${codigo} detectado como IMPRESIÓN (por código específico)`);
            return 'IMPRESION';
        }
        
        // 4. LLAVEROS (nueva detección)
        const esLlaveroCodigo = codigo.includes('LLAVE') || codigoLower.includes('llaver');
        if (esLlaveroCodigo) {
            console.log(`✅ ${codigo} detectado como LLAVEROS (por código)`);
            return 'LLAVEROS';
        }

        // ===========================================
        // PRIORIDAD 2: TIPO POR DATOS (tipo o nombre)
        // ===========================================
        
        // 1. Sellos por tipo
        if (tipoData.includes('sello')) {
            return 'SELLOS';
        }
        
        // 2. Plotter por tipo
        if (tipoData.includes('plotter')) {
            return 'PLOTTER';
        }
        
        // 3. Laser por tipo o características específicas
        const esLaserAdhesivo = data.tamanos !== undefined;
        const esLaserOpalina = data.impresion !== undefined || 
                              data.papel !== undefined || 
                              data.medida !== undefined ||
                              data.area_de_impresion !== undefined;
        
        if (tipoData.includes('laser') || esLaserAdhesivo || esLaserOpalina) {
            console.log(`✅ ${codigo} detectado como LASER`);
            return 'LASER';
        }
        
        // 4. Offset por tipo
        if (tipoData.includes('offset')) {
            console.log(`✅ ${codigo} detectado como OFFSET (por tipo)`);
            return 'OFFSET';
        }
        
        // 5. Impresión por tipo (volante, tríptico, tarjeta)
        if (tipoData.includes('volante') || tipoData.includes('triptico') || tipoData.includes('tarjeta')) {
            console.log(`✅ ${codigo} detectado como IMPRESIÓN (por tipo)`);
            return 'IMPRESION';
        }
        
        // 6. Llaveros por tipo (nuevo)
        if (tipoData.includes('llavero') || tipoData.includes('llaver')) {
            console.log(`✅ ${codigo} detectado como LLAVEROS (por tipo)`);
            return 'LLAVEROS';
        }
        
        // 7. Llaveros por nombre (nuevo)
        if (nombre.includes('llavero') || nombre.includes('llaver')) {
            console.log(`✅ ${codigo} detectado como LLAVEROS (por nombre)`);
            return 'LLAVEROS';
        }

        // ===========================================
        // PRIORIDAD 3: DETECCIÓN POR ESTRUCTURA DE DATOS
        // ===========================================
        
        // 1. OFFSET CON COPIAS (alta prioridad)
        const esOffsetConCopias = copias && typeof copias === 'object' && Object.keys(copias).length > 0;
        if (esOffsetConCopias) {
            console.log(`✅ ${codigo} detectado como OFFSET (tiene estructura de copias)`);
            return 'OFFSET';
        }
        
        // 2. OFFSET SIMPLE (solo cantidades, sin colores ni tallas)
        const esOffsetSimple = Array.isArray(cantidades) && cantidades.length > 0 && 
                              !Array.isArray(colores) && !Array.isArray(tallas);
        if (esOffsetSimple) {
            console.log(`✅ ${codigo} detectado como OFFSET (solo cantidades)`);
            return 'OFFSET';
        }
        
        // 3. PLAYERAS (tiene tallas)
        if (Array.isArray(tallas) && tallas.length > 0) {
            return 'PLAYERAS';
        }
        
        // 4. PRODUCTOS_BASICOS (tiene colores)
        if (Array.isArray(colores) && colores.length > 0) {
            return 'PRODUCTOS_BASICOS';
        }
        
        // 5. LLAVEROS SIMPLE (solo cantidades, sin otros datos específicos)
        const esLlaveroSimple = Array.isArray(cantidades) && cantidades.length > 0;
        if (esLlaveroSimple && (esLlaveroCodigo || tipoData.includes('personalizado'))) {
            console.log(`✅ ${codigo} detectado como LLAVEROS (estructura simple)`);
            return 'LLAVEROS';
        }

        // ===========================================
        // PRIORIDAD 4: DETECCIÓN POR PALABRAS CLAVE (solo para dudosos)
        // ===========================================
        
        // Solo usar palabras clave si no hemos detectado nada todavía
        const palabrasClaveOffset = [
            'offset', 'autocopiante', 'notas', 'talonario', 
            'notpac', 'ticket', 'factura', 'recibo', 'formato'
        ];
        
        const palabrasClaveLaser = [
            'imp', 'laser', 'opalina', 'adhesivo', 'papel', 
            'couche', 'couché', 'impresión', 'print'
        ];
        
        const palabrasClaveLlaveros = [
            'botella', 'campana', 'personalizado', 'cuadro', 
            'corazón', 'casa', 'llavero', 'keychain', 'llave'
        ];
        
        const tienePalabraClaveOffset = palabrasClaveOffset.some(palabra => 
            codigoLower.includes(palabra) || nombre.includes(palabra)
        );
        
        const tienePalabraClaveLaser = palabrasClaveLaser.some(palabra => 
            codigoLower.includes(palabra) || nombre.includes(palabra)
        );
        
        const tienePalabraClaveLlaveros = palabrasClaveLlaveros.some(palabra => 
            codigoLower.includes(palabra) || nombre.includes(palabra)
        );

        // Usar palabras clave solo como último recurso
        if (tienePalabraClaveOffset) {
            console.log(`✅ ${codigo} detectado como OFFSET (por palabra clave)`);
            return 'OFFSET';
        }
        
        if (tienePalabraClaveLaser) {
            console.log(`✅ ${codigo} detectado como LASER (por palabra clave)`);
            return 'LASER';
        }
        
        if (tienePalabraClaveLlaveros) {
            console.log(`✅ ${codigo} detectado como LLAVEROS (por palabra clave)`);
            return 'LLAVEROS';
        }

        console.warn(`⚠️ ${codigo} - Tipo no detectado, usando DESCONOCIDO`);
        return 'DESCONOCIDO';
    }

    ejecutarGeneradorPorTipo(tipo, codigo) {
        const generadores = {
            'SELLOS': () => {
                console.log('🛡️ Ejecutando generador de SELLOS');
                this.modulos.sellos?.generarSelectoresSellos?.(codigo);
            },
            'PLOTTER': () => {
                console.log('📐 Ejecutando generador de PLOTTER');
                this.modulos.plotter?.generarSelectoresPlotter?.(codigo);
            },
            'LASER': () => {
                console.log('⚡ Ejecutando generador de LASER');
                this.modulos.laser?.generarSelectoresLaser?.(codigo);
            },
            'OFFSET': () => {
                console.log('📄 Ejecutando generador de OFFSET');
                this.modulos.offset?.generarSelectoresOffset?.(codigo);
            },
            'PLAYERAS': () => {
                console.log('👕 Ejecutando generador de PLAYERAS');
                this.modulos.serigrafia?.generarSelectoresPlayeras?.(codigo);
            },
            'PRODUCTOS_BASICOS': () => {
                console.log('📦 Ejecutando generador de PRODUCTOS_BASICOS');
                this.modulos.serigrafia?.generarSelectoresProductos?.(codigo);
            },
            'IMPRESION': () => {
                console.log('🖨️ Ejecutando generador de IMPRESIÓN');
                this.modulos.impresion?.generarSelectoresImpresion?.(codigo);
            },
            'LLAVEROS': () => {
                console.log('🔑 Ejecutando generador de LLAVEROS');
                this.modulos.llaveros?.generarSelectoresLlaveros?.(codigo);
            },
            'DESCONOCIDO': () => this.mostrarInterfazGenerica(codigo)
        };

        const generador = generadores[tipo];
        if (generador) {
            console.log(`🎯 Tipo confirmado: ${tipo}`);
            generador();
        } else {
            console.error(`❌ No hay generador para tipo: ${tipo}`);
            this.mostrarErrorEnTodosContenedores('⚠️ No se pudo cargar la configuración para este producto.');
        }
    }

    mostrarInterfazGenerica(codigo) {
        console.log('🔧 Mostrando interfaz genérica para:', codigo);
        const data = window.modeloData?.[codigo];
        
        if (!data) {
            this.mostrarErrorEnTodosContenedores('⚠️ No hay datos disponibles para este producto.');
            return;
        }

        // Usar el contenedor offset por defecto
        const contenedor = document.getElementById('opciones-dinamicas-offset') || 
                          document.getElementById('opciones-dinamicas') ||
                          document.getElementById('opciones-dinamicas-llaveros');
        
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
    // 9. MANEJO DE ESTADO - ACTUALIZADA CON LLAVEROS
    // ===============================================
    limpiarEstadoAnterior() {
        // Limpiar todos los contenedores dinámicos
        const contenedoresIds = [
            'opciones-dinamicas',
            'opciones-dinamicas-productos',
            'opciones-dinamicas-offset',
            'opciones-dinamicas-laser',
            'opciones-dinamicas-plotter',
            'opciones-dinamicas-sellos',
            'opciones-dinamicas-volantes_tripticos_tarjetas',
            'opciones-dinamicas-llaveros', // NUEVO: Contenedor de llaveros
            'contenedor-impresion-dinamico'
        ];
        
        contenedoresIds.forEach(id => {
            const contenedor = document.getElementById(id);
            if (contenedor) {
                contenedor.innerHTML = '';
            }
        });

        // Limpiar estado
        this.estado.coloresSeleccionados = {};
        this.estado.coloresSeleccionadosProductos = {};
        this.estado.tallasSeleccionadas = [];
        
        // Actualizar referencias globales
        window.coloresSeleccionados = this.estado.coloresSeleccionados;
        window.coloresSeleccionadosProductos = this.estado.coloresSeleccionadosProductos;
        window.tallasSeleccionadas = this.estado.tallasSeleccionadas;

        // Limpiar inputs ocultos
        if (this.elementos.selectedColorHidden) {
            this.elementos.selectedColorHidden.value = '';
        }
    }

    // ===============================================
    // 10. CHECKBOXES DE SERIGRAFÍA
    // ===============================================
    inicializarCheckboxesSerigrafia() {
        console.log('🔧 Inicializando checkboxes de serigrafía...');
        
        const configCheckboxes = [
            { id: 'frente', file: 'file_frente', desc: 'descripcion_frente' },
            { id: 'espalda', file: 'file_espalda', desc: 'descripcion_espalda' },
            { id: 'personalizado', file: 'file_personalizado', desc: 'descripcion_personalizado' },
            { id: 'visera', file: 'file_visera', desc: 'descripcion_visera' }
        ];

        configCheckboxes.forEach(config => {
            this.configurarCheckbox(config);
        });

        console.log('✅ Checkboxes de serigrafía inicializados');
    }

    configurarCheckbox({ id, file, desc }) {
        const checkbox = document.getElementById(id);
        const fileInput = document.getElementById(file);
        const descInput = document.getElementById(desc);

        if (!checkbox || !fileInput || !descInput) {
            console.warn(`⚠️ Elementos no encontrados para checkbox ${id}`);
            return;
        }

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

            console.log(`${activado ? '✅' : '❌'} Checkbox ${id} ${activado ? 'activado' : 'desactivado'}`);
        };

        checkbox.addEventListener('change', actualizarEstado);
        actualizarEstado(); // Estado inicial
    }

    // ===============================================
    // 11. GENERACIÓN DE SOLICITUD - ACTUALIZADA CON LLAVEROS
    // ===============================================
    inicializarGeneracionSolicitud() {
        const { formulario, btnGenerar } = this.elementos;
        
        if (!formulario || !btnGenerar) {
            console.error('❌ No se encontró el formulario o botón de envío');
            return;
        }
        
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

        // Validar modelo seleccionado
        if (!selectedDesignHidden?.value) {
            this.mostrarError('❌ Debes seleccionar un modelo');
            return false;
        }

        const codigo = selectedDesignHidden.value;
        const tipoDetectado = this.detectarTipoProducto(window.modeloData?.[codigo] || {}, codigo);
        
        // Validación específica por tipo
        if (tipoDetectado === 'IMPRESION' && this.modulos.impresion?.validarFormularioImpresion) {
            return this.modulos.impresion.validarFormularioImpresion();
        }
        
        if (tipoDetectado === 'OFFSET' && this.modulos.offset?.validarFormularioOffset) {
            return this.modulos.offset.validarFormularioOffset();
        }
        
        if (tipoDetectado === 'LLAVEROS' && this.modulos.llaveros?.validarFormularioLlaveros) {
            return this.modulos.llaveros.validarFormularioLlaveros();
        }

        // Validar checkboxes de serigrafía para otros tipos
        return this.validarCheckboxesSerigrafia();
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

        // Crear FormData base
        const formData = new FormData(formulario);
        
        // Detectar tipo para agregar datos específicos
        const tipoDetectado = this.detectarTipoProducto(window.modeloData?.[codigo] || {}, codigo);
        
        // Datos específicos por tipo - CORREGIDO
        if (tipoDetectado === 'IMPRESION' && this.modulos.impresion?.formatearDatosParaEnvio) {
            console.log('🖨️ Detectando impresión, agregando datos específicos...');
            try {
                const datosImpresion = this.modulos.impresion.formatearDatosParaEnvio();
                
                if (datosImpresion instanceof FormData) {
                    datosImpresion.forEach((value, key) => {
                        formData.append(key, value);
                    });
                } else if (typeof datosImpresion === 'object') {
                    Object.keys(datosImpresion).forEach(key => {
                        formData.append(key, datosImpresion[key]);
                    });
                }
                
                console.log('📦 Datos impresión agregados al formulario');
            } catch (error) {
                console.error('❌ Error al obtener datos impresión:', error);
            }
        }
        
        // Para OFFSET
        if (tipoDetectado === 'OFFSET' && this.modulos.offset?.formatearDatosParaEnvio) {
            try {
                console.log('📄 Detectando offset, agregando datos específicos...');
                const datosOffset = this.modulos.offset.formatearDatosParaEnvio();
                if (datosOffset instanceof FormData) {
                    datosOffset.forEach((value, key) => {
                        formData.append(key, value);
                    });
                } else if (typeof datosOffset === 'object') {
                    Object.keys(datosOffset).forEach(key => {
                        formData.append(key, datosOffset[key]);
                    });
                }
                console.log('📦 Datos offset agregados al formulario');
            } catch (error) {
                console.error('❌ Error al obtener datos offset:', error);
            }
        }
        
        // Para LLAVEROS
        if (tipoDetectado === 'LLAVEROS' && this.modulos.llaveros?.formatearDatosParaEnvio) {
            try {
                console.log('🔑 Detectando llaveros, agregando datos específicos...');
                const datosLlaveros = this.modulos.llaveros.formatearDatosParaEnvio();
                if (datosLlaveros instanceof FormData) {
                    datosLlaveros.forEach((value, key) => {
                        formData.append(key, value);
                    });
                } else if (typeof datosLlaveros === 'object') {
                    Object.keys(datosLlaveros).forEach(key => {
                        formData.append(key, datosLlaveros[key]);
                    });
                }
                console.log('📦 Datos llaveros agregados al formulario');
            } catch (error) {
                console.error('❌ Error al obtener datos llaveros:', error);
            }
        }
        
        // Para plotter
        if (tipoDetectado === 'PLOTTER' && window.plotterModule?.formatearDatosParaEnvio) {
            try {
                const datosPlotter = window.plotterModule.formatearDatosParaEnvio();
                if (datosPlotter instanceof FormData) {
                    datosPlotter.forEach((value, key) => {
                        formData.append(key, value);
                    });
                }
            } catch (error) {
                console.error('❌ Error al obtener datos plotter:', error);
            }
        }

        // DEBUG: Mostrar datos
        console.log('📤 Datos que se enviarán para:', codigo);
        for (let pair of formData.entries()) {
            console.log(pair[0] + ': ' + pair[1]);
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
    // 12. UTILIDADES DE UI - ACTUALIZADA CON LLAVEROS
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
        const contenedores = [
            'opciones-dinamicas',
            'opciones-dinamicas-productos',
            'opciones-dinamicas-offset',
            'opciones-dinamicas-laser',
            'opciones-dinamicas-plotter',
            'opciones-dinamicas-sellos',
            'opciones-dinamicas-volantes_tripticos_tarjetas',
            'opciones-dinamicas-llaveros' // NUEVO: Contenedor de llaveros
        ];

        let contenedorEncontrado = null;
        
        // Buscar contenedor activo
        contenedores.forEach(id => {
            const contenedor = document.getElementById(id);
            if (contenedor && contenedor.innerHTML.trim() !== '') {
                contenedorEncontrado = contenedor;
            }
        });

        // Si no hay contenedor activo, usar el offset por defecto
        if (!contenedorEncontrado) {
            contenedorEncontrado = document.getElementById('opciones-dinamicas-offset') || 
                                  document.getElementById('opciones-dinamicas') ||
                                  document.getElementById('opciones-dinamicas-llaveros');
        }

        if (contenedorEncontrado) {
            contenedorEncontrado.innerHTML = `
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
            'opciones-dinamicas-llaveros' // NUEVO: Contenedor de llaveros
        ];
        
        for (const id of contenedores) {
            const contenedor = document.getElementById(id);
            if (contenedor && contenedor.innerHTML.trim() !== '') {
                return contenedor;
            }
        }
        
        return document.getElementById('opciones-dinamicas-offset') || 
               document.getElementById('opciones-dinamicas') ||
               document.getElementById('opciones-dinamicas-llaveros');
    }

    // ===============================================
    // 13. INICIALIZACIÓN DE MÓDULOS
    // ===============================================
    inicializarModulos() {
        if (this.modulos.comunes?.inicializar) {
            this.modulos.comunes.inicializar(this.elementos);
        }
        console.log('✅ Módulos inicializados correctamente');
    }

    inicializarFallbacks() {
        console.log('🔄 Inicializando con configuración de fallback...');
        this.inicializarCheckboxesSerigrafia();
        this.inicializarGeneracionSolicitud();
    }
}

// ===============================================
// INICIALIZACIÓN AUTOMÁTICA
// ===============================================
new SistemaSeleccionDisenos();
////////////////////////////////////////////////////////////////////////////////

// modulos/vinil.js - Sistema de Vinil para Impresiones Segura

export default {
    // ===============================================
    // CONFIGURACIÓN Y CONSTANTES
    // ===============================================
    
    config: {
        minCantidad: 1,
        maxCantidad: 9999,
        incremento: 0.25,
        colores: {
            seleccionado: '#28a745',
            error: '#dc3545',
            advertencia: '#ffc107'
        }
    },

    // ===============================================
    // FUNCIÓN PRINCIPAL - INTEGRACIÓN CON SISTEMA PHP
    // ===============================================

    generarSelectoresVinil(codigo) {
        console.log('🎨 Generando selectores VINIL para:', codigo);
        
        try {
            // Obtener datos desde PHP (window.modeloData debe ser definido)
            const data = window.modeloData[codigo];
            if (!data) {
                console.error('❌ No hay datos para el modelo:', codigo);
                this.mostrarErrorVinil('No se encontraron datos para este modelo de vinil');
                return;
            }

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

    generarHTMLVinil(data, codigo) {
        let htmlContent = '';

        // SECCIÓN DE TIPO DE VINIL
        htmlContent += this.generarSeccionTipo(data, codigo);

        // SECCIÓN DE COLORES
        if (data.colores?.length > 0) {
            htmlContent += this.generarSeccionColoresVinil(data.colores, 'Color del Vinil:');
        }

        // SECCIÓN DE CANTIDAD/METROS
        htmlContent += this.generarSeccionCantidad();

        // SECCIÓN DE RESUMEN
        htmlContent += this.generarSeccionResumen(data, codigo);

        // CAMPOS OCULTOS
        htmlContent += this.generarCamposOcultosVinil(codigo);

        return htmlContent;
    },

    generarSeccionTipo(data, codigo) {
        // Determinar tipo basado en el código
        let tipoNombre = 'Vinil Normal';
        let icono = '📏';
        let descripcion = 'Vinil estándar para impresión';
        
        if (codigo.includes('C') || codigo.toLowerCase().includes('corte')) {
            tipoNombre = 'Vinil con Corte';
            icono = '✂️';
            descripcion = 'Vinil con corte especial incluido';
        }

        return `
            <div class="header-minimalista">
                <div class="badge-vinil">${icono} ${tipoNombre}</div>
                <h2>${tipoNombre}</h2>
                <p class="subtitulo-minimalista">Selecciona las características de tu pedido</p>
            </div>
        `;
    },

    generarSeccionColoresVinil(colores, titulo) {
        if (!Array.isArray(colores) || colores.length === 0) {
            return '<div class="error-message">❌ No hay colores disponibles para este tipo de vinil</div>';
        }

        let html = `
            <div class="color-selector">
                <h3>${titulo}</h3>
                <div class="color-options-group">
        `;
        
        colores.forEach(colorNombre => {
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
        
        html += `
                </div>
                <div class="color-selection-feedback">
                    <small>Color seleccionado: <span id="color-seleccionado-texto">Ninguno</span></small>
                </div>
            </div>
        `;

        return html;
    },

    obtenerEstiloColor(colorNombre) {
        let estilo = 'background-color: #cccccc;';
        let clase = 'default-color';
        let borde = '2px solid transparent';

        // Buscar en colores sólidos del sistema
        if (window.coloresSolidos?.[colorNombre]) {
            const colorHex = window.coloresSolidos[colorNombre];
            estilo = `background-color: ${colorHex};`;
            clase = 'solid-color';
            
            // Aplicar borde para colores claros
            if (this.esColorClaro(colorHex, colorNombre)) {
                borde = '2px solid #333333';
            }
        }
        // Buscar en colores jaspeados del sistema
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
        // Fallback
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

    generarSeccionCantidad() {
        return `
            <div class="size-selector">
                <h3>Cantidad/Metros Lineales:</h3>
                <div class="quantity-controls-vinil">
                    <div class="quantity-input-group">
                        <label for="metros-vinil">Metros lineales:</label>
                        <div class="input-with-buttons">
                            <button type="button" class="quantity-btn decrement" aria-label="Reducir 0.25 metros">-</button>
                            <input type="number" 
                                id="metros-vinil"
                                name="metros_vinil"
                                min="${this.config.minCantidad}"
                                max="${this.config.maxCantidad}"
                                value="1"
                                step="${this.config.incremento}"
                                class="cantidad-input"
                                aria-label="Cantidad de metros lineales de vinil">
                            <button type="button" class="quantity-btn increment" aria-label="Aumentar 0.25 metros">+</button>
                        </div>
                    </div>
                    <div class="quantity-help">
                        <small>Mínimo: ${this.config.minCantidad} m • Incrementos de ${this.config.incremento} m</small>
                    </div>
                </div>
            </div>
        `;
    },

    generarSeccionResumen(data, codigo) {
        return `
            <div class="resumen-section-minimalista">
                <div class="resumen-card-minimalista">
                    <h3>📋 Resumen del Pedido de Vinil</h3>
                    <div class="resumen-contenido-minimalista">
                        <div class="resumen-linea-minimalista">
                            <span class="resumen-label">Modelo:</span>
                            <span class="resumen-valor" id="resumen-modelo-vinil">${codigo}</span>
                        </div>
                        <div class="resumen-linea-minimalista">
                            <span class="resumen-label">Color:</span>
                            <span class="resumen-valor" id="resumen-color-vinil">No seleccionado</span>
                        </div>
                        <div class="resumen-linea-minimalista">
                            <span class="resumen-label">Metros:</span>
                            <span class="resumen-valor" id="resumen-metros-vinil">1</span>
                        </div>
                        <div class="resumen-linea-minimalista total">
                            <span class="resumen-label">Total metros:</span>
                            <span class="resumen-valor" id="resumen-total-vinil">1</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    generarCamposOcultosVinil(codigo) {
        return `
            <input type="hidden" id="modelo-vinil-hidden" name="modelo" value="${codigo}">
            <input type="hidden" id="color-vinil-hidden" name="color">
            <input type="hidden" id="metros-hidden" name="metros" value="1">
            <input type="hidden" id="tipo-producto" name="tipo_producto" value="vinil">
        `;
    },

    // ===============================================
    // INYECCIÓN DE HTML - INTEGRACIÓN CON SISTEMA
    // ===============================================

    inyectarHTMLVinil(htmlContent) {
        // BUSCAR EN MÚLTIPOS CONTENEDORES POSIBLES
        let contenedor = document.getElementById('opciones-dinamicas');
        
        if (!contenedor) {
            contenedor = document.querySelector('[id*="opciones-dinamicas"]');
        }
        
        if (!contenedor && window.dynamicOptionsContainer) {
            contenedor = window.dynamicOptionsContainer;
        }

        if (!contenedor) {
            console.error('❌ No se encontró el contenedor para inyectar HTML de vinil');
            console.log('🔍 Contenedores disponibles:', {
                'opciones-dinamicas': document.getElementById('opciones-dinamicas'),
                'todosLosContenedores': document.querySelectorAll('[id*="opciones-dinamicas"]')
            });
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

    mostrarErrorVinil(mensaje) {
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
    // INICIALIZACIÓN DE COMPONENTES
    // ===============================================

    inicializarComponentesVinil() {
        this.configurarSeleccionColores();
        this.configurarControlesCantidad();
        this.actualizarResumenVinil();
    },

    configurarSeleccionColores() {
        const colorButtons = document.querySelectorAll('.color-option');
        
        if (colorButtons.length === 0) {
            console.warn('⚠️ No se encontraron botones de color');
            return;
        }

        // Configurar event listeners
        colorButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.manejarClickColor(button, colorButtons);
            });
            
            // Soporte para accesibilidad (teclado)
            button.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.manejarClickColor(button, colorButtons);
                }
            });
        });

        // Selección automática del primer color
        this.seleccionarPrimerColor(colorButtons);
    },

    manejarClickColor(botonClickeado, todosLosBotones) {
        const colorNombre = botonClickeado.getAttribute('data-color-nombre');
        
        if (!colorNombre) {
            console.warn('⚠️ Botón de color sin data-color-nombre');
            return;
        }

        // Remover selección anterior
        todosLosBotones.forEach(boton => {
            boton.classList.remove('selected');
            boton.setAttribute('aria-pressed', 'false');
            
            // Restaurar borde original
            this.restaurarBordeOriginal(boton);
        });

        // Aplicar selección actual
        botonClickeado.classList.add('selected');
        botonClickeado.style.borderColor = '#007bff';
        botonClickeado.setAttribute('aria-pressed', 'true');

        // Actualizar interfaz
        this.actualizarColorSeleccionado(colorNombre);
        this.actualizarResumenVinil();
        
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
        const selectedColorHidden = document.getElementById('color-vinil-hidden');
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

        // Actualizar resumen
        const resumenColor = document.getElementById('resumen-color-vinil');
        if (resumenColor) {
            resumenColor.textContent = colorNombre;
        }
    },

    seleccionarPrimerColor(colorButtons) {
        if (colorButtons.length > 0) {
            const primerBoton = colorButtons[0];
            setTimeout(() => {
                this.manejarClickColor(primerBoton, colorButtons);
            }, 150);
        }
    },

    configurarControlesCantidad() {
        const inputCantidad = document.getElementById('metros-vinil');
        const btnDecrement = document.querySelector('.quantity-btn.decrement');
        const btnIncrement = document.querySelector('.quantity-btn.increment');

        if (!inputCantidad) {
            console.warn('⚠️ Campo de cantidad no encontrado');
            return;
        }

        // Evento de cambio manual
        inputCantidad.addEventListener('input', (e) => {
            this.validarCantidadVinil(e.target);
            this.actualizarResumenVinil();
        });

        inputCantidad.addEventListener('blur', (e) => {
            this.validarCantidadVinil(e.target);
        });

        // Botones de incremento/decremento (si existen)
        if (btnDecrement) {
            btnDecrement.addEventListener('click', () => {
                let valor = parseFloat(inputCantidad.value) || this.config.minCantidad;
                valor = Math.max(this.config.minCantidad, valor - this.config.incremento);
                inputCantidad.value = valor.toFixed(2);
                this.actualizarResumenVinil();
            });
        }

        if (btnIncrement) {
            btnIncrement.addEventListener('click', () => {
                let valor = parseFloat(inputCantidad.value) || this.config.minCantidad;
                valor = Math.min(this.config.maxCantidad, valor + this.config.incremento);
                inputCantidad.value = valor.toFixed(2);
                this.actualizarResumenVinil();
            });
        }

        // Prevenir valores no válidos
        inputCantidad.addEventListener('keydown', (e) => {
            if (e.key === '-' || e.key === 'e' || e.key === 'E') {
                e.preventDefault();
            }
        });
    },

    validarCantidadVinil(input) {
        let valor = parseFloat(input.value) || this.config.minCantidad;
        
        if (valor < this.config.minCantidad) {
            valor = this.config.minCantidad;
        } else if (valor > this.config.maxCantidad) {
            valor = this.config.maxCantidad;
        }
        
        // Redondear al incremento más cercano
        valor = Math.round(valor / this.config.incremento) * this.config.incremento;
        
        if (valor !== parseFloat(input.value)) {
            input.value = valor.toFixed(2);
        }
        
        // Feedback visual
        input.classList.toggle('has-value', valor > this.config.minCantidad);
        
        // Actualizar campo oculto
        const hiddenField = document.getElementById('metros-hidden');
        if (hiddenField) {
            hiddenField.value = valor;
        }

        return valor;
    },

    // ===============================================
    // ACTUALIZACIÓN DE RESUMEN
    // ===============================================

    actualizarResumenVinil() {
        // Obtener valores actuales
        const inputCantidad = document.getElementById('metros-vinil');
        const cantidad = parseFloat(inputCantidad?.value) || 1;
        
        const colorSeleccionado = document.getElementById('color-vinil-hidden')?.value || 'No seleccionado';

        // Actualizar elementos del resumen
        this.actualizarElementoResumen('resumen-metros-vinil', `${cantidad.toFixed(2)} m`);
        
        const resumenColor = document.getElementById('resumen-color-vinil');
        if (resumenColor) {
            resumenColor.textContent = colorSeleccionado;
        }

        this.actualizarElementoResumen('resumen-total-vinil', `${cantidad.toFixed(2)} metros`);
    },

    actualizarElementoResumen(id, texto) {
        const elemento = document.getElementById(id);
        if (elemento) {
            elemento.textContent = texto;
        }
    },

    // ===============================================
    // VALIDACIÓN DEL FORMULARIO
    // ===============================================

    validarFormularioVinil() {
        console.log('🔍 Validando formulario de vinil...');
        
        // Validar color seleccionado
        const colorSeleccionado = document.getElementById('color-vinil-hidden')?.value;
        if (!colorSeleccionado || colorSeleccionado.trim() === '') {
            this.mostrarErrorVinil('Selecciona un color para continuar');
            return false;
        }

        // Validar cantidad
        const inputCantidad = document.getElementById('metros-vinil');
        const cantidad = parseFloat(inputCantidad?.value) || 0;
        
        if (isNaN(cantidad) || cantidad < this.config.minCantidad) {
            this.mostrarErrorVinil(`La cantidad mínima es ${this.config.minCantidad} metro`);
            return false;
        }
        
        if (cantidad > this.config.maxCantidad) {
            this.mostrarErrorVinil(`La cantidad máxima es ${this.config.maxCantidad} metros`);
            return false;
        }

        console.log('✅ Validación de vinil exitosa');
        return true;
    },

    // ===============================================
    // FUNCIONES DE UTILIDAD
    // ===============================================

    escapeHTML(texto) {
        if (typeof texto !== 'string') return '';
        const div = document.createElement('div');
        div.textContent = texto;
        return div.innerHTML;
    },

    // ===============================================
    // FUNCIONES DE LIMPIEZA
    // ===============================================

    limpiarSeleccionesVinil() {
        // Limpiar selección de colores
        const colorButtons = document.querySelectorAll('.color-option');
        colorButtons.forEach(button => {
            button.classList.remove('selected');
            this.restaurarBordeOriginal(button);
        });

        // Restablecer cantidad
        const inputCantidad = document.getElementById('metros-vinil');
        if (inputCantidad) {
            inputCantidad.value = '1';
            inputCantidad.classList.remove('has-value');
        }

        // Limpiar campos ocultos
        document.getElementById('color-vinil-hidden').value = '';
        document.getElementById('metros-hidden').value = '1';

        // Limpiar feedback visual
        const textoColor = document.getElementById('color-seleccionado-texto');
        if (textoColor) {
            textoColor.textContent = 'Ninguno';
            textoColor.style.color = '';
            textoColor.style.fontWeight = '';
        }

        // Actualizar resumen
        this.actualizarResumenVinil();
    },

    // ===============================================
    // FUNCIONES DE DEBUG
    // ===============================================

    obtenerDatosVinilParaEnvio() {
        return {
            modelo: document.getElementById('modelo-vinil-hidden')?.value || '',
            color: document.getElementById('color-vinil-hidden')?.value || '',
            metros: parseFloat(document.getElementById('metros-hidden')?.value) || 0,
            tipoProducto: document.getElementById('tipo-producto')?.value || 'vinil'
        };
    },

    debugVinil() {
        const datos = this.obtenerDatosVinilParaEnvio();
        console.log('🔧 DEBUG Vinil:', datos);
        return datos;
    }
};

////////////////////////////////////////////////////////////////////////////////////BOLETOS 
// modulos/boletos.js - Sistema corregido para manejo de loterías

export default {
    // ===============================================
    // CONFIGURACIÓN
    // ===============================================
    
    config: {
        colores: {
            seleccionado: '#28a745',
            loteria: '#007bff',
            error: '#dc3545'
        }
    },

    // ===============================================
    // ESTADO
    // ===============================================
    
    estado: {
        cantidadSeleccionada: null,
        loteriaSeleccionada: null,
        esTombola: false,
        cantidadMinima: 100
    },

    // ===============================================
    // FUNCIÓN PRINCIPAL - SIMPLIFICADA
    // ===============================================

    generarSelectoresBoletos(codigo) {
        console.log('🎫 GENERANDO SELECTORES PARA BOLETOS:', codigo);
        
        const data = window.modeloData ? window.modeloData[codigo] : null;
        if (!data) {
            console.error('❌ No hay datos para:', codigo);
            this.mostrarError('No se pudo cargar la configuración para este boleto');
            return;
        }

        // Determinar si es TOMBOLA o LOTERÍA
        this.estado.esTombola = !codigo.includes('L');
        
        console.log('📊 Datos del boleto:', {
            nombre: data.diseno_nombre,
            esTombola: this.estado.esTombola,
            tieneLoteria: !this.estado.esTombola,
            loterias: data.loteria,
            cantidades: data.cantidades
        });

        const htmlContent = [
            this.generarHeader(data),
            this.generarSeccionCantidades(data.cantidades),
            !this.estado.esTombola ? this.generarSeccionLoteria(data.loteria) : '',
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
    // GENERACIÓN DE HTML SIMPLIFICADA
    // ===============================================

    generarHeader(data) {
        const nombre = data.diseno_nombre || 'Boletos';
        const tipo = this.estado.esTombola ? 'Tombola' : 'Lotería';
        const descripcion = this.estado.esTombola ? 
            'Boletos chicos para rifa en tombola' : 
            'Boletos chicos para rifa con numeración de lotería';
        
        return `
            <div class="header-boletos">
                <div class="badge-boletos ${this.estado.esTombola ? 'tombola' : 'loteria'}">
                    🎫 BOLETOS DE ${tipo.toUpperCase()}
                </div>
                <h2>${nombre}</h2>
                <p>${descripcion}</p>
                <p class="subtitulo">Configura tu pedido de boletos de rifa</p>
            </div>
        `;
    },

    generarSeccionCantidades(cantidades) {
        if (!Array.isArray(cantidades) || cantidades.length === 0) {
            return '<div class="error">No hay cantidades disponibles</div>';
        }

        // Ordenar cantidades de mayor a menor
        const cantidadesOrdenadas = [...cantidades]
            .map(c => parseInt(c))
            .filter(c => !isNaN(c) && c > 0)
            .sort((a, b) => b - a);

        const opcionesRapidas = cantidadesOrdenadas.map(cantidad => {
            const cantidadNum = parseInt(cantidad);
            return `
                <div class="opcion-cantidad-boletos" data-cantidad="${cantidadNum}">
                    <div class="info-cantidad">
                        <div class="numero">${this.formatearNumero(cantidadNum)}</div>
                        <div class="texto">boletos</div>
                    </div>
                    <div class="selector">
                        <div class="circulo"></div>
                    </div>
                </div>
            `;
        }).join('');

        // Solo mostrar input personalizado para TOMBOLA
        const inputPersonalizado = this.estado.esTombola ? `
            <div class="cantidad-personalizada-boletos">
                <div class="input-group-personalizado">
                    <label for="cantidad-personalizada-input">
                        <strong>📝 Cantidad personalizada:</strong>
                    </label>
                    <div class="input-wrapper">
                        <input type="number" 
                               id="cantidad-personalizada-input" 
                               class="input-cantidad-personalizada"
                               min="${this.estado.cantidadMinima}" 
                               max="1000000"
                               step="1"
                               placeholder="Ej: 1250">
                        <span class="sufijo">boletos</span>
                    </div>
                    <small class="ayuda">Mínimo ${this.formatearNumero(this.estado.cantidadMinima)} boletos</small>
                </div>
            </div>
            
            <div class="separador-cantidades">
                <span class="texto-separador">O elige una cantidad rápida:</span>
            </div>
        ` : `
            <div class="nota-loteria">
                <p><strong>ℹ️ Nota:</strong> Para boletos de lotería, solo están disponibles las cantidades predefinidas.</p>
            </div>
        `;

        return `
            <div class="seccion-cantidades-boletos">
                <h3>📊 Cantidad de boletos</h3>
                <p>Selecciona cuántos boletos necesitas</p>
                
                ${inputPersonalizado}
                
                <div class="lista-cantidades-boletos">
                    ${opcionesRapidas}
                </div>
            </div>
        `;
    },

    generarSeccionLoteria(loteria) {
        if (!Array.isArray(loteria) || loteria.length === 0) {
            return '';
        }

        const opciones = loteria.map((opcion, index) => {
            const desc = this.generarDescripcionLoteria(opcion);
            
            return `
                <div class="opcion-loteria-boletos" 
                     data-index="${index}">
                    <div class="info-loteria">
                        <div class="titulo">${desc.titulo}</div>
                        <div class="descripcion">${desc.detalle}</div>
                    </div>
                    <div class="selector">
                        <div class="circulo"></div>
                    </div>
                </div>
            `;
        }).join('');

        return `
            <div class="seccion-loteria-boletos">
                <h3>🎲 Configuración de lotería</h3>
                <p>Selecciona cómo distribuir los números</p>
                <div class="lista-loteria-boletos">
                    ${opciones}
                </div>
            </div>
        `;
    },

    generarDescripcionLoteria(opcion) {
        const { numeros, cifras, numero_extra } = opcion;
        
        let titulo = `${numeros} número${numeros > 1 ? 's' : ''} de ${cifras} cifra${cifras > 1 ? 's' : ''}`;
        let detalle = `Cada boleto tiene ${numeros} número${numeros > 1 ? 's' : ''}`;
        
        if (numero_extra > 0) {
            titulo += ` + ${numero_extra} extra`;
            detalle += ` y ${numero_extra} número${numero_extra > 1 ? 's' : ''} adicional`;
        }
        
        return { titulo, detalle };
    },

    generarResumen(data) {
        return `
            <div class="resumen-boletos">
                <div class="tarjeta-resumen">
                    <h3>📋 Resumen del Pedido</h3>
                    <div class="contenido-resumen">
                        <div class="linea-resumen">
                            <span>Cantidad:</span>
                            <span id="resumen-cantidad-boletos">Selecciona una cantidad</span>
                        </div>
                        ${!this.estado.esTombola ? `
                            <div class="linea-resumen">
                                <span>Configuración:</span>
                                <span id="resumen-loteria-boletos">Selecciona configuración</span>
                            </div>
                        ` : ''}
                        <div class="linea-resumen total">
                            <span>Total boletos:</span>
                            <span id="resumen-total-boletos">0</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    generarCamposOcultos(codigo) {
        const camposLoteria = !this.estado.esTombola ? `
            <input type="hidden" id="config-loteria-boletos" name="config_loteria" value="">
            <input type="hidden" id="id-loteria-boletos" name="id_loteria" value="">
        ` : '';

        return `
            <input type="hidden" id="modelo-boleto" name="modelo_boleto" value="${codigo}">
            <input type="hidden" id="cantidad-boleto" name="cantidad_boleto" value="">
            <input type="hidden" id="tipo-boleto" name="tipo_boleto" value="${this.estado.esTombola ? 'tombola' : 'loteria'}">
            <input type="hidden" id="es-personalizada" name="es_personalizada" value="false">
            ${camposLoteria}
        `;
    },

    // ===============================================
    // INICIALIZACIÓN DE EVENTOS SIMPLIFICADA
    // ===============================================

    inicializarListeners() {
        if (this.estado.esTombola) {
            this.inicializarInputCantidadTombola();
        }
        
        this.inicializarSeleccionCantidades();
        
        if (!this.estado.esTombola) {
            this.inicializarSeleccionLoteria();
        }
        
        // Seleccionar primera opción por defecto
        this.seleccionarPrimerasOpciones();
    },

    inicializarInputCantidadTombola() {
        const inputPersonalizada = document.getElementById('cantidad-personalizada-input');
        if (!inputPersonalizada) return;
        
        inputPersonalizada.addEventListener('input', (e) => {
            let valor = e.target.value.replace(/[^\d]/g, '');
            if (valor) {
                valor = parseInt(valor);
                e.target.value = this.formatearNumeroInput(valor);
                
                if (valor >= this.estado.cantidadMinima) {
                    // Deseleccionar opciones rápidas
                    document.querySelectorAll('.opcion-cantidad-boletos').forEach(o => {
                        o.classList.remove('seleccionada');
                    });
                    
                    // Actualizar estado
                    this.estado.cantidadSeleccionada = valor;
                    document.getElementById('cantidad-boleto').value = valor;
                    document.getElementById('es-personalizada').value = 'true';
                    
                    // Actualizar resumen
                    this.actualizarResumen();
                }
            } else {
                this.estado.cantidadSeleccionada = null;
                document.getElementById('es-personalizada').value = 'false';
            }
        });
        
        inputPersonalizada.addEventListener('blur', (e) => {
            let valor = parseInt(e.target.value.replace(/[^\d]/g, ''));
            
            if (isNaN(valor) || valor < this.estado.cantidadMinima) {
                e.target.value = '';
                this.estado.cantidadSeleccionada = null;
                document.getElementById('es-personalizada').value = 'false';
            } else {
                e.target.value = this.formatearNumeroInput(valor);
            }
        });
    },

    inicializarSeleccionCantidades() {
        const opciones = document.querySelectorAll('.opcion-cantidad-boletos');
        const inputPersonalizada = document.getElementById('cantidad-personalizada-input');
        
        opciones.forEach((opcion) => {
            opcion.addEventListener('click', () => {
                // Limpiar input personalizado si existe
                if (inputPersonalizada) {
                    inputPersonalizada.value = '';
                }
                
                // Actualizar selección visual
                opciones.forEach(o => o.classList.remove('seleccionada'));
                opcion.classList.add('seleccionada');
                
                // Actualizar valores
                const cantidad = parseInt(opcion.dataset.cantidad);
                this.estado.cantidadSeleccionada = cantidad;
                document.getElementById('cantidad-boleto').value = cantidad;
                document.getElementById('es-personalizada').value = 'false';
                
                // Actualizar resumen
                this.actualizarResumen();
            });
        });
    },

    inicializarSeleccionLoteria() {
        const opciones = document.querySelectorAll('.opcion-loteria-boletos');
        
        opciones.forEach((opcion) => {
            opcion.addEventListener('click', () => {
                // Actualizar selección visual
                opciones.forEach(o => o.classList.remove('seleccionada'));
                opcion.classList.add('seleccionada');
                
                // Obtener datos de la lotería
                const dataIndex = opcion.dataset.index;
                const codigo = document.getElementById('modelo-boleto').value;
                const data = window.modeloData?.[codigo];
                
                if (data && data.loteria && data.loteria[dataIndex]) {
                    const config = data.loteria[dataIndex];
                    
                    // Almacenar en estado
                    this.estado.loteriaSeleccionada = config;
                    
                    // Actualizar campos ocultos
                    document.getElementById('config-loteria-boletos').value = JSON.stringify(config);
                    document.getElementById('id-loteria-boletos').value = config.id_loteria || '';
                }
                
                // Actualizar resumen
                this.actualizarResumen();
            });
        });
    },

    seleccionarPrimerasOpciones() {
        // Seleccionar primera cantidad
        const primeraCantidad = document.querySelector('.opcion-cantidad-boletos');
        if (primeraCantidad) {
            primeraCantidad.click();
        }
        
        // Seleccionar primera lotería si aplica
        if (!this.estado.esTombola) {
            const primeraLoteria = document.querySelector('.opcion-loteria-boletos');
            if (primeraLoteria) {
                setTimeout(() => {
                    primeraLoteria.click();
                }, 100);
            }
        }
    },

    // ===============================================
    // ACTUALIZACIÓN DE RESUMEN
    // ===============================================

    actualizarResumen() {
        let cantidad = this.estado.cantidadSeleccionada;
        const esPersonalizada = document.getElementById('es-personalizada').value === 'true';
        
        // Actualizar elementos del resumen
        const resumenCantidad = document.getElementById('resumen-cantidad-boletos');
        const resumenTotal = document.getElementById('resumen-total-boletos');
        
        if (cantidad && cantidad > 0) {
            if (resumenCantidad) {
                const textoPersonalizado = esPersonalizada ? ' (personalizada)' : '';
                resumenCantidad.textContent = `${this.formatearNumero(cantidad)} boletos${textoPersonalizado}`;
            }
            
            if (resumenTotal) {
                resumenTotal.textContent = this.formatearNumero(cantidad);
            }
        }
        
        // Actualizar configuración de lotería si aplica
        if (!this.estado.esTombola) {
            const opcionLoteria = document.querySelector('.opcion-loteria-boletos.seleccionada');
            const resumenLoteria = document.getElementById('resumen-loteria-boletos');
            
            if (opcionLoteria && resumenLoteria) {
                const titulo = opcionLoteria.querySelector('.titulo').textContent;
                resumenLoteria.textContent = titulo;
            }
        }
    },

    // ===============================================
    // VALIDACIÓN SIMPLIFICADA
    // ===============================================

    validarFormularioBoletos() {
        console.log('🔍 Validando formulario de boletos...');
        
        // Verificar que se haya seleccionado una cantidad
        const cantidadSeleccionada = document.querySelector('.opcion-cantidad-boletos.seleccionada');
        const inputPersonalizada = document.getElementById('cantidad-personalizada-input');
        
        let cantidad = 0;
        
        if (cantidadSeleccionada) {
            cantidad = parseInt(cantidadSeleccionada.dataset.cantidad);
        } else if (inputPersonalizada && inputPersonalizada.value) {
            cantidad = parseInt(inputPersonalizada.value.replace(/[^\d]/g, ''));
            
            // Validar cantidad personalizada
            if (isNaN(cantidad) || cantidad < this.estado.cantidadMinima) {
                this.mostrarError(`La cantidad mínima es ${this.formatearNumero(this.estado.cantidadMinima)} boletos`);
                return false;
            }
        }
        
        if (cantidad === 0) {
            this.mostrarError('Selecciona una cantidad de boletos');
            return false;
        }
        
        // Verificar si es modelo con lotería
        if (!this.estado.esTombola) {
            const loteriaSeleccionada = document.querySelector('.opcion-loteria-boletos.seleccionada');
            if (!loteriaSeleccionada) {
                this.mostrarError('Selecciona una configuración de lotería');
                return false;
            }
        }

        console.log('✅ Validación de boletos exitosa');
        return true;
    },

    // ===============================================
    // DATOS PARA ENVÍO
    // ===============================================

    formatearDatosParaEnvio() {
        const datos = {
            modelo_boleto: document.getElementById('modelo-boleto')?.value || '',
            cantidad_boleto: document.getElementById('cantidad-boleto')?.value || '0',
            tipo_boleto: document.getElementById('tipo-boleto')?.value || 'tombola',
            es_personalizada: document.getElementById('es-personalizada')?.value || 'false'
        };

        // Agregar configuración de lotería si existe
        if (!this.estado.esTombola) {
            const configLoteria = document.getElementById('config-loteria-boletos')?.value;
            if (configLoteria) {
                try {
                    datos.config_loteria = JSON.parse(configLoteria);
                } catch (e) {
                    console.error('Error al parsear lotería:', e);
                }
            }
        }

        return datos;
    },

    // ===============================================
    // UTILIDADES
    // ===============================================

    formatearNumero(numero) {
        return new Intl.NumberFormat('es-MX').format(numero);
    },

    formatearNumeroInput(numero) {
        return numero.toString().replace(/\D/g, '');
    },

    mostrarError(mensaje) {
        console.error('❌ Error boletos:', mensaje);
        
        // Mostrar error en la interfaz
        const contenedor = this.obtenerContenedorBoletos();
        if (contenedor) {
            const errorHTML = `
                <div class="error-boletos">
                    <strong>Error:</strong> ${mensaje}
                </div>
            `;
            contenedor.insertAdjacentHTML('afterbegin', errorHTML);
            
            // Auto-eliminar después de 5 segundos
            setTimeout(() => {
                const errorElement = contenedor.querySelector('.error-boletos');
                if (errorElement) errorElement.remove();
            }, 5000);
        }
    },

    obtenerContenedorBoletos() {
        const contenedores = [
            'opciones-dinamicas-boletos',
            'opciones-dinamicas-offset',
            'opciones-dinamicas'
        ];
        
        for (const id of contenedores) {
            const contenedor = document.getElementById(id);
            if (contenedor) return contenedor;
        }
        
        return null;
    }
};




////////////////////////////////////////////////////////////////////////////////////IGNORED FILES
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
            DTF: 'DTF',  // NUEVO: Tipo para DTF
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
            dynamicOptionsContainerdtf: '#opciones-dinamicas-dtf',  // NUEVO: Contenedor para DTF
            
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
            { nombre: 'dtf', ruta: './modulos/dtf.js' }  // NUEVO: Módulo DTF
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
            // Métodos genéricos que pueden ser llamados
            validarFormulario: () => {
                console.warn(`⚠️ Validación de ${nombre} usando fallback`);
                return true;
            },
            formatearDatosParaEnvio: () => {
                console.warn(`⚠️ Formateo de datos de ${nombre} usando fallback`);
                return {};
            }
        };

        // Agregar métodos específicos según el módulo
        const metodosEspecificos = {
            serigrafia: ['generarSelectoresPlayeras', 'generarSelectoresProductos'],
            offset: ['generarSelectoresOffset'],
            laser: ['generarSelectoresLaser'],
            plotter: ['generarSelectoresPlotter'],
            sellos: ['generarSelectoresSellos'],
            impresion: ['generarSelectoresImpresion'],
            llaveros: ['generarSelectoresLlaveros'],
            vinil: ['generarSelectoresVinil'],
            boletos: ['generarSelectoresBoletos', 'validarFormularioBoletos', 'formatearDatosParaEnvio'],
            dtf: ['generarSelectoresDTF', 'validarFormularioDTF', 'formatearDatosParaEnvio']  // NUEVO: Métodos para DTF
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

            // Cerrar con Escape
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
        // Si estamos en una página de vinil, configurar eventos específicos
        if (window.location.href.includes('corte_vinil')) {
            // Detectar tipo de vinil de la URL o elemento
            this.detectarTipoVinilActual();
        }
    }

    detectarTipoVinilActual() {
        // Detectar tipo de vinil de la URL
        const url = window.location.href;
        let tipoVinil = 'normal'; // Por defecto
        
        if (url.includes('metalico')) tipoVinil = 'metalico';
        else if (url.includes('carbono')) tipoVinil = 'carbono';
        else if (url.includes('textil')) tipoVinil = 'textil';
        
        // Almacenar en variable global para acceso fácil
        window.tipoVinilActual = tipoVinil;
        console.log('🎨 Tipo de vinil detectado:', tipoVinil);
    }

    // ===============================================
    // 5. MANEJO DEL MODAL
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
    // 6. SELECCIÓN DE DISEÑO
    // ===============================================
    seleccionarDiseno(opcion) {
        const designCode = opcion.getAttribute('data-diseno');
        
        // Actualizar UI
        this.actualizarDisplayDiseno(designCode);
        
        // Cerrar modal
        this.cerrarModal();
        
        // Generar selectores dinámicos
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
    // 7. GENERACIÓN DE SELECTORES DINÁMICOS
    // ===============================================
    generarSelectores(codigo) {
        console.log('🔧 Generando selectores para:', codigo);
        
        const data = window.modeloData?.[codigo];
        if (!data) {
            console.error('❌ No hay datos para el modelo:', codigo);
            this.mostrarErrorEnTodosContenedores('⚠️ Este diseño no tiene variantes definidas en el sistema.');
            return;
        }

        // Limpiar estado anterior
        this.limpiarEstadoAnterior();

        // Detectar tipo y generar selectores
        const tipoDetectado = this.detectarTipoProducto(data, codigo);
        console.log('🎯 Tipo detectado:', tipoDetectado);

        this.ejecutarGeneradorPorTipo(tipoDetectado, codigo);
    }

    // ===============================================
    // 8. DETECCIÓN MEJORADA DE TIPO DE PRODUCTO
    // ===============================================
    detectarTipoProducto(data, codigo) {
        const { cantidades, colores, tallas, copias, tipo, tamanos, cortes, loteria } = data;
        const tipoData = (tipo || '').toLowerCase();
        const nombre = (data.diseno_nombre || '').toLowerCase();
        const codigoLower = codigo.toLowerCase();
        
        // Detección por código (prioridad más alta)
        const deteccionPorCodigo = this.detectarPorCodigo(codigo, codigoLower);
        if (deteccionPorCodigo) return deteccionPorCodigo;
        
        // Detección por tipo y nombre
        const deteccionPorTipoNombre = this.detectarPorTipoNombre(tipoData, nombre);
        if (deteccionPorTipoNombre) return deteccionPorTipoNombre;
        
        // Detección por estructura de datos
        const deteccionPorEstructura = this.detectarPorEstructura(data, cantidades, colores, tallas, copias, tamanos, cortes, loteria);
        if (deteccionPorEstructura) return deteccionPorEstructura;
        
        // Detección por palabras clave (último recurso)
        const deteccionPorPalabrasClave = this.detectarPorPalabrasClave(codigoLower, nombre);
        if (deteccionPorPalabrasClave) return deteccionPorPalabrasClave;
        
        console.warn(`⚠️ ${codigo} - Tipo no detectado, usando DESCONOCIDO`);
        return this.TIPOS_PRODUCTOS.DESCONOCIDO;
    }

    detectarPorCodigo(codigo, codigoLower) {
        // Sellos
        if (codigo.includes('SELL') || codigo.includes('TINSELL') || codigo.includes('COJSELL')) {
            return this.TIPOS_PRODUCTOS.SELLOS;
        }
        
        // Plotter
        if (codigo.includes('PLOT')) {
            return this.TIPOS_PRODUCTOS.PLOTTER;
        }
        
        // Impresión
        const esVolante = codigoLower.includes('volc') || codigoLower.includes('vol');
        const esTriptico = codigoLower.includes('tripc') || codigoLower.includes('tríp') || codigoLower.includes('tript');
        const esTarjeta = codigoLower.includes('tarjeta') || codigoLower.includes('tar');
        if (esVolante || esTriptico || esTarjeta) {
            return this.TIPOS_PRODUCTOS.IMPRESION;
        }
        
        // Llaveros
        if (codigo.includes('LLAVE') || codigoLower.includes('llaver')) {
            return this.TIPOS_PRODUCTOS.LLAVEROS;
        }
        
        // Vinil
        if (codigo.includes('VINIL') || codigoLower.includes('vinil')) {
            return this.TIPOS_PRODUCTOS.VINIL;
        }
        
        // BOLETOS
        if (codigo.includes('BOLETO') || codigoLower.includes('boleto') || 
            codigo.includes('RIFA') || codigoLower.includes('rifa') ||
            codigo.includes('TOMBOLA') || codigoLower.includes('tombola') ||
            codigo.includes('LOTERIA') || codigoLower.includes('lotería') ||
            codigo.includes('L') || codigoLower.includes('boletos') ||
            codigo === 'BOLETOSCH' || codigo === 'BOLETOSCHL') {
            console.log('✅ Detectado como BOLETOS por código:', codigo);
            return this.TIPOS_PRODUCTOS.BOLETOS;
        }
        
        // DTF - NUEVA DETECCIÓN
        if (codigo.includes('DTF') || codigoLower.includes('dtf') || 
            codigo === 'IMPDTFTEX' || codigo === 'IMPDTFUV') {
            console.log('✅ Detectado como DTF por código:', codigo);
            return this.TIPOS_PRODUCTOS.DTF;
        }
        
        return null;
    }

    detectarPorTipoNombre(tipoData, nombre) {
        // Mapeo de tipos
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
            // Tipos para boletos
            { tipo: 'boleto', producto: this.TIPOS_PRODUCTOS.BOLETOS },
            { tipo: 'boletos', producto: this.TIPOS_PRODUCTOS.BOLETOS },
            { tipo: 'rifa', producto: this.TIPOS_PRODUCTOS.BOLETOS },
            { tipo: 'tombola', producto: this.TIPOS_PRODUCTOS.BOLETOS },
            { tipo: 'lotería', producto: this.TIPOS_PRODUCTOS.BOLETOS },
            { tipo: 'loteria', producto: this.TIPOS_PRODUCTOS.BOLETOS },
            // NUEVO: Tipos para DTF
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
        // Offset con copias
        if (copias && typeof copias === 'object' && Object.keys(copias).length > 0) {
            return this.TIPOS_PRODUCTOS.OFFSET;
        }
        
        // Offset simple
        if (Array.isArray(cantidades) && cantidades.length > 0 && 
            !Array.isArray(colores) && !Array.isArray(tallas)) {
            return this.TIPOS_PRODUCTOS.OFFSET;
        }
        
        // Playeras (tiene tallas)
        if (Array.isArray(tallas) && tallas.length > 0) {
            return this.TIPOS_PRODUCTOS.PLAYERAS;
        }
        
        // Vinil (tiene tamanos y/o cortes)
        if ((Array.isArray(tamanos) && tamanos.length > 0) || 
            (Array.isArray(cortes) && cortes.length > 0)) {
            return this.TIPOS_PRODUCTOS.VINIL;
        }
        
        // Productos básicos (tiene colores)
        if (Array.isArray(colores) && colores.length > 0) {
            return this.TIPOS_PRODUCTOS.PRODUCTOS_BASICOS;
        }
        
        // Llaveros simple
        const esLlaveroCodigo = data.diseno_nombre?.toLowerCase().includes('llavero') || 
                               data.tipo?.toLowerCase().includes('llavero');
        if (Array.isArray(cantidades) && cantidades.length > 0 && 
            (esLlaveroCodigo || data.tipo?.toLowerCase().includes('personalizado'))) {
            return this.TIPOS_PRODUCTOS.LLAVEROS;
        }
        
        // Laser por estructura específica
        if (data.tamanos !== undefined || data.impresion !== undefined || 
            data.papel !== undefined || data.medida !== undefined ||
            data.area_de_impresion !== undefined) {
            return this.TIPOS_PRODUCTOS.LASER;
        }
        
        // Boletos por estructura específica
        const esBoletoNombre = data.diseno_nombre?.toLowerCase().includes('boleto') || 
                               data.diseno_nombre?.toLowerCase().includes('rifa') ||
                               data.diseno_nombre?.toLowerCase().includes('tombola');
        
        if ((Array.isArray(cantidades) && cantidades.length > 0) && 
            (esBoletoNombre || data.tipo?.toLowerCase().includes('boleto') || 
             data.loteria !== undefined)) {
            return this.TIPOS_PRODUCTOS.BOLETOS;
        }
        
        // DTF por estructura específica - NUEVO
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
            dtf: ['dtf', 'direct to film', 'transfer', 'estampado', 'film', 'textil', 'uv']  // NUEVO: Palabras clave para DTF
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
                console.log('🎫 EJECUTANDO GENERADOR DE BOLETOS PARA:', codigo);
                
                if (this.modulos.boletos?.generarSelectoresBoletos) {
                    try {
                        this.modulos.boletos.generarSelectoresBoletos(codigo);
                        
                        const contenedorBoletos = document.getElementById('opciones-dinamicas-boletos');
                        if (contenedorBoletos) {
                            console.log('✅ Contenedor de boletos encontrado y configurado');
                        }
                    } catch (error) {
                        console.error('❌ Error en generador de boletos:', error);
                        this.mostrarErrorEnContenedor('Error al cargar configuración de boletos');
                    }
                } else {
                    console.error('❌ Módulo de boletos no disponible o sin función generarSelectoresBoletos');
                    this.mostrarErrorEnContenedor('Módulo de boletos no disponible');
                }
            },
            [this.TIPOS_PRODUCTOS.DTF]: () => {  // NUEVO: Generador para DTF
                console.log('🎨 EJECUTANDO GENERADOR DE DTF PARA:', codigo);
                
                if (this.modulos.dtf?.generarSelectoresDTF) {
                    try {
                        this.modulos.dtf.generarSelectoresDTF(codigo);
                        
                        const contenedorDTF = document.getElementById('opciones-dinamicas-dtf');
                        if (contenedorDTF) {
                            console.log('✅ Contenedor de DTF encontrado y configurado');
                        }
                    } catch (error) {
                        console.error('❌ Error en generador de DTF:', error);
                        this.mostrarErrorEnContenedor('Error al cargar configuración de DTF');
                    }
                } else {
                    console.error('❌ Módulo de DTF no disponible o sin función generarSelectoresDTF');
                    this.mostrarErrorEnContenedor('Módulo de DTF no disponible');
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
    // 9. MANEJO DE ESTADO
    // ===============================================
    limpiarEstadoAnterior() {
        // Limpiar contenedores dinámicos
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
            'opciones-dinamicas-dtf',  // NUEVO: Limpiar contenedor DTF
            'contenedor-impresion-dinamico'
        ];
        
        contenedoresIds.forEach(id => {
            const contenedor = document.getElementById(id);
            if (contenedor) {
                contenedor.innerHTML = '';
            }
        });

        // Limpiar estado
        this.estado.coloresSeleccionados = {};
        this.estado.coloresSeleccionadosProductos = {};
        this.estado.tallasSeleccionadas = [];
        
        // Actualizar referencias globales
        window.coloresSeleccionados = this.estado.coloresSeleccionados;
        window.coloresSeleccionadosProductos = this.estado.coloresSeleccionadosProductos;
        window.tallasSeleccionadas = this.estado.tallasSeleccionadas;

        // Limpiar inputs ocultos
        if (this.elementos.selectedColorHidden) {
            this.elementos.selectedColorHidden.value = '';
        }
    }

    // ===============================================
    // 10. CHECKBOXES DE SERIGRAFÍA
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
        actualizarEstado(); // Estado inicial
    }

    // ===============================================
    // 11. GENERACIÓN DE SOLICITUD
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
        
        // Validación específica por tipo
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
                console.log('🔍 Validando formulario de boletos...');
                
                if (this.modulos.boletos?.validarFormularioBoletos) {
                    return this.modulos.boletos.validarFormularioBoletos();
                } else {
                    console.error('❌ Módulo de boletos no disponible para validación');
                    this.mostrarError('Error en el sistema de boletos');
                    return false;
                }
            },
            [this.TIPOS_PRODUCTOS.DTF]: () => {  // NUEVO: Validación para DTF
                console.log('🔍 Validando formulario de DTF...');
                
                if (this.modulos.dtf?.validarFormularioDTF) {
                    return this.modulos.dtf.validarFormularioDTF();
                } else {
                    console.error('❌ Módulo de DTF no disponible para validación');
                    this.mostrarError('Error en el sistema de DTF');
                    return false;
                }
            }
        };

        if (validacionesPorTipo[tipoDetectado]) {
            return validacionesPorTipo[tipoDetectado]();
        }

        // Validación genérica para otros tipos
        return this.validarCheckboxesSerigrafia();
    }

    validarFormularioVinil() {
        const codigo = this.elementos.selectedDesignHidden?.value;
        if (!codigo) return false;

        // Para el nuevo sistema de vinil con metros por color
        const tipoDetectado = this.detectarTipoProducto(window.modeloData?.[codigo] || {}, codigo);
        
        if (tipoDetectado === this.TIPOS_PRODUCTOS.VINIL) {
            // Usar la validación del módulo de vinil si está disponible
            if (this.modulos.vinil?.validarFormularioVinil) {
                return this.modulos.vinil.validarFormularioVinil();
            } else if (window.vinilModule?.validarFormularioVinil) {
                return window.vinilModule.validarFormularioVinil();
            }
            
            // Validación alternativa para el sistema nuevo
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
        
        // Validación para el sistema antiguo de vinil (mantener compatibilidad)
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

        // Crear FormData base
        const formData = new FormData(formulario);
        
        // Agregar datos específicos del tipo de producto
        this.agregarDatosEspecificos(formData, codigo);

        // Enviar formulario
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
        
        // Mapeo de funciones para agregar datos específicos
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
                console.log('📤 Formateando datos de boletos para envío');
                
                if (this.modulos.boletos?.formatearDatosParaEnvio) {
                    try {
                        const datos = this.modulos.boletos.formatearDatosParaEnvio();
                        console.log('✅ Datos de boletos formateados:', datos);
                        return datos;
                    } catch (error) {
                        console.error('❌ Error al formatear datos de boletos:', error);
                        return {};
                    }
                } else {
                    console.error('❌ Módulo de boletos no disponible para formatear datos');
                    return {};
                }
            },
            [this.TIPOS_PRODUCTOS.DTF]: () => {  // NUEVO: Agregador para DTF
                console.log('📤 Formateando datos de DTF para envío');
                
                if (this.modulos.dtf?.formatearDatosParaEnvio) {
                    try {
                        const datos = this.modulos.dtf.formatearDatosParaEnvio();
                        console.log('✅ Datos de DTF formateados');
                        return datos;
                    } catch (error) {
                        console.error('❌ Error al formatear datos de DTF:', error);
                        return {};
                    }
                } else {
                    console.error('❌ Módulo de DTF no disponible para formatear datos');
                    return {};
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

    obtenerDatosVinilParaEnvio(codigo) {
        // Primero intentar obtener datos del módulo de vinil nuevo
        if (this.modulos.vinil?.obtenerDatosVinilParaEnvio) {
            return this.modulos.vinil.obtenerDatosVinilParaEnvio();
        } else if (window.vinilModule?.obtenerDatosVinilParaEnvio) {
            return window.vinilModule.obtenerDatosVinilParaEnvio();
        }
        
        // Sistema antiguo (para compatibilidad)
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
    // 12. UTILIDADES DE UI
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
            'opciones-dinamicas-dtf'  // NUEVO: Contenedor DTF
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
               document.getElementById('opciones-dinamicas-dtf');  // NUEVO: Contenedor DTF
    }

    // ===============================================
    // 13. INICIALIZACIÓN DE MÓDULOS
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
    // 14. FUNCIONES DE DEPURACIÓN
    // ===============================================
    depurarSistema() {
        console.log('🔍 DEPURACIÓN DEL SISTEMA:');
        console.log('1. Tipos de productos:', this.TIPOS_PRODUCTOS);
        console.log('2. Módulos cargados:', Object.keys(this.modulos));
        console.log('3. Elementos encontrados:', this.elementos);
        console.log('4. Modelos disponibles:', Object.keys(window.modeloData || {}));
        
        // Verificar específicamente módulo de boletos
        if (this.modulos.boletos) {
            console.log('✅ Módulo de boletos cargado');
            console.log('Funciones disponibles:', Object.keys(this.modulos.boletos));
        } else {
            console.log('❌ Módulo de boletos NO cargado');
        }
        
        // Verificar específicamente módulo de DTF - NUEVO
        if (this.modulos.dtf) {
            console.log('✅ Módulo de DTF cargado');
            console.log('Funciones disponibles:', Object.keys(this.modulos.dtf));
        } else {
            console.log('❌ Módulo de DTF NO cargado');
        }
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const personalizadoCheckbox = document.getElementById('personalizado');
    const descripcionTextarea = document.getElementById('descripcion_personalizado');
    const fileInput = document.getElementById('file_personalizado');
    const fileList = document.getElementById('file-list');
    const selectedFilesList = document.getElementById('selected-files');
    
    // Activar/desactivar campos de personalización
    personalizadoCheckbox.addEventListener('change', function() {
        const isEnabled = this.checked;
        
        descripcionTextarea.disabled = !isEnabled;
        fileInput.disabled = !isEnabled;
        
        if (!isEnabled) {
            // Limpiar campos
            descripcionTextarea.value = '';
            fileInput.value = '';
            fileList.style.display = 'none';
            selectedFilesList.innerHTML = '';
        }
    });
    
    // Mostrar archivos seleccionados
    fileInput.addEventListener('change', function() {
        selectedFilesList.innerHTML = '';
        
        if (this.files.length > 0) {
            fileList.style.display = 'block';
            
            // Mostrar cada archivo
            for (let i = 0; i < this.files.length; i++) {
                const file = this.files[i];
                const listItem = document.createElement('li');
                
                // Crear información del archivo
                const fileSize = file.size > 1024 * 1024 
                    ? (file.size / (1024 * 1024)).toFixed(2) + ' MB'
                    : (file.size / 1024).toFixed(2) + ' KB';
                
                const fileExtension = file.name.split('.').pop().toUpperCase();
                
                listItem.innerHTML = `
                    <strong>${file.name}</strong>
                    <br>
                    <small>
                        Tipo: ${fileExtension} | 
                        Tamaño: ${fileSize} | 
                        Número: ${i + 1}
                    </small>
                `;
                
                selectedFilesList.appendChild(listItem);
            }
            
            // Mostrar resumen
            const summary = document.createElement('li');
            summary.innerHTML = `<strong>Total: ${this.files.length} archivo(s) seleccionado(s)</strong>`;
            selectedFilesList.appendChild(summary);
            
        } else {
            fileList.style.display = 'none';
        }
    });
});

// ===============================================
// INICIALIZACIÓN AUTOMÁTICA
// ===============================================
document.addEventListener('DOMContentLoaded', () => {
    new SistemaSeleccionDisenos();
});

////////////////////////////////////////////////////////////////////////////////////////

