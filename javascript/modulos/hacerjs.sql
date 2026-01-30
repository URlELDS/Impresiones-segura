<?php
session_start();

// Configurar manejo de errores
ini_set('display_errors', 0);
ini_set('log_errors', 1);
error_log("=== INICIANDO PROCESO DE SOLICITUD DTF ===");

// Verificar rutas
$configPath = __DIR__ . '/../../config.php';
$tcpdfPath = __DIR__ . '/../../vendor/tecnickcom/tcpdf/tcpdf.php';

// Verificar que config.php existe
if (!file_exists($configPath)) {
    http_response_code(500);
    header('Content-Type: application/json');
    echo json_encode(['error' => 'Archivo de configuracion no encontrado: ' . $configPath]);
    exit;
}

// Verificar que TCPDF existe
if (!file_exists($tcpdfPath)) {
    http_response_code(500);
    header('Content-Type: application/json');
    echo json_encode(['error' => 'Librería TCPDF no encontrada: ' . $tcpdfPath]);
    exit;
}

// Incluir archivos
require_once $configPath;
require_once $tcpdfPath;

// Configuración adicional
date_default_timezone_set('America/Mexico_City');

// Verificar que sea una solicitud POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    header('Content-Type: application/json');
    echo json_encode(['error' => 'Método no permitido']);
    exit;
}

// Verificar acción
if (!isset($_POST['action']) || $_POST['action'] !== 'generar_solicitud') {
    http_response_code(400);
    header('Content-Type: application/json');
    echo json_encode(['error' => 'Acción no válida']);
    exit;
}

// DEPURACIÓN: Log de datos recibidos
error_log("=== DATOS POST RECIBIDOS PARA DTF ===");
foreach ($_POST as $key => $value) {
    if (is_array($value)) {
        error_log("POST['$key'] = " . json_encode($value));
    } else {
        error_log("POST['$key'] = '$value'");
    }
}

error_log("=== ARCHIVOS RECIBIDOS PARA DTF ===");
foreach ($_FILES as $key => $file) {
    if (is_array($file['name'])) {
        foreach ($file['name'] as $index => $nombre) {
            error_log("FILE['$key'][$index] = '" . $nombre . "' (error: " . $file['error'][$index] . ", tamaño: " . $file['size'][$index] . ")");
        }
    } else {
        error_log("FILE['$key'] = '" . $file['name'] . "' (error: " . $file['error'] . ", tamaño: " . $file['size'] . ")");
    }
}

// Función de depuración para verificar archivos
function debugArchivosSubidos($archivos) {
    error_log("=== DEPURACIÓN COMPLETA DE ARCHIVOS SUBIDOS ===");
    
    foreach ($archivos as $campo => $datos) {
        error_log("Campo: " . $campo);
        
        if (is_array($datos['name'])) {
            // Es array múltiple
            error_log("  Tipo: Array múltiple");
            foreach ($datos['name'] as $index => $nombre) {
                error_log("  Archivo [" . $index . "]:");
                error_log("    Nombre: " . $nombre);
                error_log("    Tamaño: " . $datos['size'][$index] . " bytes");
                error_log("    Error: " . $datos['error'][$index]);
                error_log("    Temporal: " . ($datos['tmp_name'][$index] ?? 'No disponible'));
                error_log("    Tipo MIME: " . ($datos['type'][$index] ?? 'No disponible'));
            }
        } else {
            // Es archivo único
            error_log("  Tipo: Archivo único");
            error_log("    Nombre: " . $datos['name']);
            error_log("    Tamaño: " . $datos['size'] . " bytes");
            error_log("    Error: " . $datos['error']);
            error_log("    Temporal: " . ($datos['tmp_name'] ?? 'No disponible'));
            error_log("    Tipo MIME: " . ($datos['type'] ?? 'No disponible'));
        }
    }
}

// Llamar a la función de depuración
debugArchivosSubidos($_FILES);

try {
    // DEPURACIÓN: Ver archivos recibidos
    debugArchivosSubidos($_FILES);
    
    // 1. Obtener y validar datos del formulario DTF
    $datosFormulario = obtenerYValidarDatosDTF($_POST, $_SESSION);
    
    // 2. Calcular el metraje total
    $metrajeTotal = calcularMetrajeTotal($datosFormulario);
    error_log("📏 Metraje total calculado: " . $metrajeTotal . " cm");
    
    // 3. Crear archivo ZIP
    $zip = new ZipArchive();
    
    $zipFileName = tempnam(sys_get_temp_dir(), 'solicitud_dtf_') . '.zip';
    error_log("📁 Creando ZIP en: " . $zipFileName);
    
    if ($zip->open($zipFileName, ZipArchive::CREATE | ZipArchive::OVERWRITE) !== TRUE) {
        throw new Exception("No se pudo crear el archivo ZIP");
    }

    // 4. Generar PDF de la solicitud DTF
    $pdfContent = generarPDFSolicitudDTF($datosFormulario, $_FILES, $metrajeTotal);
    if (!$zip->addFromString('solicitud_dtf.pdf', $pdfContent)) {
        throw new Exception("No se pudo agregar el PDF al ZIP");
    }
    error_log("✅ PDF agregado al ZIP");

    // 5. Agregar archivos subidos
    $archivosAgregados = agregarArchivosDTFAlZip($zip, $_FILES);
    error_log("📎 Archivos agregados al ZIP: " . $archivosAgregados);

    // 6. Cerrar el ZIP correctamente
    if (!$zip->close()) {
        throw new Exception("Error al cerrar el archivo ZIP");
    }

    // 7. Verificar que el archivo existe y tiene contenido
    if (!file_exists($zipFileName) || filesize($zipFileName) === 0) {
        throw new Exception("El archivo ZIP está vacío o no se creó correctamente");
    }
    error_log("🎉 ZIP creado exitosamente. Tamaño: " . filesize($zipFileName) . " bytes");

    // 8. Guardar registro en la base de datos
    $registroId = guardarRegistroSolicitudDTF($datosFormulario, $metrajeTotal);
    
    if ($registroId) {
        error_log("💾 Registro guardado en BD con ID: " . $registroId);
    } else {
        error_log("⚠️ No se pudo guardar el registro en BD");
    }

    // Limpiar cualquier output anterior
    if (ob_get_level()) {
        ob_end_clean();
    }

    // Enviar archivo al cliente
    header('Content-Type: application/zip');
    header('Content-Disposition: attachment; filename="solicitud_dtf_' . date('Y-m-d_H-i') . '.zip"');
    header('Content-Length: ' . filesize($zipFileName));
    header('Cache-Control: no-cache, must-revalidate');
    header('Expires: 0');
    header('Pragma: public');
    
    readfile($zipFileName);
    
    // Limpiar archivo temporal
    unlink($zipFileName);
    exit;
    
} catch (Exception $e) {
    // Limpiar buffer de salida
    if (ob_get_level()) {
        ob_end_clean();
    }
    
    error_log("❌ ERROR: " . $e->getMessage());
    error_log("❌ Stack trace: " . $e->getTraceAsString());
    
    http_response_code(500);
    header('Content-Type: application/json');
    echo json_encode(['error' => 'Error al generar la solicitud: ' . $e->getMessage()]);
    exit;
}

// ==================== FUNCIONES AUXILIARES DTF ====================

/**
 * Obtiene y valida los datos del formulario para DTF
 */
function obtenerYValidarDatosDTF($postData, $sessionData) {
    global $pdo;
    
    $datos = [];
    
    // Información personal
    $datos['nombre'] = trim($postData['nombre'] ?? '');
    $datos['apellidos'] = trim($postData['apellidos'] ?? '');
    $datos['celular'] = trim($postData['cel'] ?? '');
    
    // Si no hay datos en el formulario, intentar obtener de la sesión
    if (empty($datos['nombre']) && isset($sessionData['user'])) {
        $datos['nombre'] = $sessionData['user']['name'] ?? '';
        $datos['apellidos'] = ($sessionData['user']['apellido_paterno'] ?? '') . ' ' . ($sessionData['user']['apellido_materno'] ?? '');
        $datos['celular'] = $sessionData['user']['cel'] ?? '';
    }

    if (empty($datos['celular'])) {
        $datos['celular'] = 'No especificado';
    }
    
    // ===================================================================
    // 🎨 PROCESAMIENTO PARA DTF
    // ===================================================================
    error_log("🎨 Procesando datos para DTF");
    
    // Datos específicos de DTF
    $datos['modelo'] = trim($postData['modelo'] ?? 'No especificado');
    $datos['diseno_nombre'] = trim($postData['diseno_nombre'] ?? '');
    $datos['tipo_dtf'] = trim($postData['tipo_dtf'] ?? 'dtf_textil');
    
    // Campos de medidas y cantidad (del módulo JavaScript)
    $datos['largo'] = floatval($postData['dtf_largo_valor'] ?? 0);
    $datos['veces'] = intval($postData['dtf_veces_valor'] ?? 1);
    $datos['ancho'] = trim($postData['dtf_ancho_valor'] ?? '');
    
    // Calcular metraje total
    $datos['metraje_cm'] = $datos['largo'] * $datos['veces'];
    $datos['metraje_m'] = $datos['metraje_cm'] / 100;
    
    // Personalización para DTF
    $datos['personalizado'] = isset($postData['personalizado']) && $postData['personalizado'] === 'on' ? 'on' : 'off';
    $datos['descripcion_personalizado'] = trim($postData['descripcion_personalizado'] ?? '');
    
    // Opciones adicionales
    $datos['urgencia'] = isset($postData['urgencia']) && $postData['urgencia'] === 'on' ? 'Sí' : 'No';
    $datos['horario'] = trim($postData['horario'] ?? 'No especificado');
    $datos['notas_adicionales'] = trim($postData['notas_adicionales'] ?? '');
    
    // Especificaciones técnicas
    $datos['tamano_maximo'] = trim($postData['tamano_maximo'] ?? '58 x 250 cm');
    $datos['archivos_aceptados'] = trim($postData['archivos_aceptados_dtf'] ?? 'PDF, PNG');
    $datos['resolucion'] = trim($postData['resolucion_dtf'] ?? '300 DPI');
    $datos['modo_color'] = trim($postData['modo_color_dtf'] ?? 'CMYK');
    
    // ===================================================================
    // 🎯 OBTENER INFORMACIÓN COMPLETA DEL DISEÑO DESDE LA BASE DE DATOS
    // ===================================================================
    $datos['tipo_producto'] = 'DTF Textil'; // Valor por defecto
    
    try {
        if (isset($pdo) && !empty($datos['modelo'])) {
            $stmt = $pdo->prepare("
                SELECT d.nombre, d.codigo, d.ruta_imagen, 
                       i.tipo_archivo_desc, i.correo_enviado_desc, 
                       i.resolucion_recomendada_desc, i.modo_color_desc,
                       i.cantidad_desc, i.horario_impresion_desc,
                       i.urgencia_desc, i.nota_adicional,
                       tm.tamano_maximo_ancho_x_largo
                FROM disenos_impresion_dtf_textil d
                LEFT JOIN variantes_impresion_dtf_textil v ON d.id_diseno = v.id_diseno
                LEFT JOIN informacion_dtf i ON v.id_informacion_dtf = i.id_informacion
                LEFT JOIN tamanos_maximos_dtf tm ON i.id_tamano_maximo = tm.id_tamano_maximo
                WHERE d.codigo = ?
                LIMIT 1
            ");
            $stmt->execute([$datos['modelo']]);
            $diseno = $stmt->fetch(PDO::FETCH_ASSOC);
            
            if ($diseno) {
                // Actualizar con datos reales de la base de datos
                if (!empty($diseno['nombre'])) {
                    $datos['diseno_nombre'] = $diseno['nombre'];
                }
                if (!empty($diseno['tamano_maximo_ancho_x_largo'])) {
                    $datos['tamano_maximo'] = $diseno['tamano_maximo_ancho_x_largo'];
                }
                $datos['tipo_producto'] = 'DTF Textil - ' . $datos['diseno_nombre'];
                
                error_log("✅ Información del diseño obtenida de BD:");
                error_log("   - Nombre: " . $datos['diseno_nombre']);
                error_log("   - Tamaño máximo: " . $datos['tamano_maximo']);
            } else {
                error_log("⚠️ No se encontró el diseño en BD, usando valores del formulario");
                $datos['tipo_producto'] = 'DTF ' . ucfirst(str_replace('dtf_', '', $datos['tipo_dtf']));
            }
        }
    } catch (Exception $e) {
        error_log("❌ Error al obtener información del diseño: " . $e->getMessage());
        $datos['tipo_producto'] = 'DTF ' . ucfirst(str_replace('dtf_', '', $datos['tipo_dtf']));
    }
    
    // Validar campos obligatorios
    if ($datos['largo'] <= 0) {
        throw new Exception("El largo del diseño es obligatorio");
    }
    
    if ($datos['veces'] <= 0) {
        throw new Exception("La cantidad de veces a imprimir es obligatoria");
    }
    
    error_log("📊 Datos DTF:");
    error_log(" - Modelo: " . $datos['modelo']);
    error_log(" - Diseño: " . $datos['diseno_nombre']);
    error_log(" - Tipo DTF: " . $datos['tipo_dtf']);
    error_log(" - Largo: " . $datos['largo'] . " cm");
    error_log(" - Veces: " . $datos['veces']);
    error_log(" - Ancho: " . ($datos['ancho'] ?: 'Por definir'));
    error_log(" - Metraje total: " . $datos['metraje_cm'] . " cm (" . $datos['metraje_m'] . " m)");
    error_log(" - Urgencia: " . $datos['urgencia']);
    error_log(" - Horario: " . $datos['horario']);
    
    return $datos;
}

/**
 * Calcula el metraje total para DTF
 */
function calcularMetrajeTotal($datos) {
    $metraje = $datos['metraje_cm'] ?? 0;
    error_log("📏 Metraje total calculado: " . $metraje . " cm");
    return $metraje;
}

/**
 * Genera el PDF de la solicitud para DTF
 */
function generarPDFSolicitudDTF($datos, $archivos, $metrajeTotal) {
    error_log("📄 Generando PDF para DTF");
    
    // Crear nueva instancia de TCPDF
    $pdf = new TCPDF(PDF_PAGE_ORIENTATION, PDF_UNIT, PDF_PAGE_FORMAT, true, 'UTF-8', false);
    
    // Configurar documento
    $pdf->SetCreator('Sistema de Impresiones DTF');
    $pdf->SetAuthor('Impresiones Segura');
    $pdf->SetTitle('Solicitud de Impresión DTF - ' . $datos['diseno_nombre']);
    
    // Agregar página
    $pdf->AddPage();
    
    // Configurar fuentes
    $pdf->SetFont('helvetica', 'B', 16);
    
    // Título
    $pdf->Cell(0, 10, 'SOLICITUD DE TRABAJO - IMPRESIÓN DTF', 0, 1, 'C');
    $pdf->Ln(5);
    
    // Información general
    $pdf->SetFont('helvetica', 'B', 12);
    $pdf->Cell(0, 10, 'Fecha: ' . date('d/m/Y H:i'), 0, 1);
    $pdf->Ln(5);

    // INFORMACIÓN DEL CLIENTE
    $pdf->SetFont('helvetica', 'B', 14);
    $pdf->Cell(0, 10, 'INFORMACIÓN DEL CLIENTE:', 0, 1, 'L');
    $pdf->SetFont('helvetica', '', 12);
    
    $nombre = !empty($datos['nombre']) ? htmlspecialchars($datos['nombre']) : 'No especificado';
    $apellidos = !empty($datos['apellidos']) ? htmlspecialchars($datos['apellidos']) : 'No especificado';
    $pdf->Cell(0, 8, 'Nombre: ' . $nombre . ' ' . $apellidos, 0, 1);
    
    $celular = !empty($datos['celular']) ? htmlspecialchars($datos['celular']) : 'No especificado';
    $pdf->Cell(0, 8, 'Celular: ' . $celular, 0, 1);
    $pdf->Ln(5);

    // INFORMACIÓN DEL PRODUCTO DTF
    $pdf->SetFont('helvetica', 'B', 14);
    $pdf->Cell(0, 10, 'INFORMACIÓN DEL PRODUCTO DTF:', 0, 1, 'L');
    $pdf->SetFont('helvetica', '', 12);
    
    $pdf->Cell(0, 8, 'Tipo de DTF: ' . htmlspecialchars(ucfirst(str_replace('dtf_', '', $datos['tipo_dtf']))), 0, 1);
    $pdf->Cell(0, 8, 'Diseño: ' . htmlspecialchars($datos['diseno_nombre']), 0, 1);
    $pdf->Cell(0, 8, 'Modelo: ' . htmlspecialchars($datos['modelo']), 0, 1);
    $pdf->Ln(3);
    
    // ESPECIFICACIONES TÉCNICAS
    $pdf->SetFont('helvetica', 'B', 14);
    $pdf->Cell(0, 10, 'ESPECIFICACIONES TÉCNICAS:', 0, 1, 'L');
    $pdf->SetFont('helvetica', '', 12);
    
    $pdf->Cell(0, 8, '• Tamaño máximo: ' . htmlspecialchars($datos['tamano_maximo']), 0, 1);
    $pdf->Cell(0, 8, '• Formatos aceptados: ' . htmlspecialchars($datos['archivos_aceptados']), 0, 1);
    $pdf->Cell(0, 8, '• Resolución: ' . htmlspecialchars($datos['resolucion']), 0, 1);
    $pdf->Cell(0, 8, '• Modo de color: ' . htmlspecialchars($datos['modo_color']), 0, 1);
    $pdf->Ln(3);
    
    // MEDIDAS Y CANTIDAD
    $pdf->SetFont('helvetica', 'B', 14);
    $pdf->Cell(0, 10, 'MEDIDAS Y CANTIDAD:', 0, 1, 'L');
    $pdf->SetFont('helvetica', '', 12);
    
    $medidas = '';
    if (!empty($datos['ancho'])) {
        $medidas = $datos['ancho'] . ' cm × ' . $datos['largo'] . ' cm';
    } else {
        $medidas = $datos['largo'] . ' cm de largo (ancho por definir)';
    }
    
    $pdf->Cell(0, 8, 'Medidas: ' . $medidas, 0, 1);
    $pdf->Cell(0, 8, 'Cantidad de impresiones: ' . $datos['veces'] . ' vez(es)', 0, 1);
    $pdf->Cell(0, 8, 'Metraje total: ' . $datos['metraje_cm'] . ' cm (' . $datos['metraje_m'] . ' metros)', 0, 1);
    $pdf->Ln(3);
    
    // OPCIONES ADICIONALES
    $pdf->SetFont('helvetica', 'B', 14);
    $pdf->Cell(0, 10, 'OPCIONES ADICIONALES:', 0, 1, 'L');
    $pdf->SetFont('helvetica', '', 12);
    
    $pdf->Cell(0, 8, '• Urgencia: ' . $datos['urgencia'], 0, 1);
    $pdf->Cell(0, 8, '• Horario preferido: ' . htmlspecialchars($datos['horario']), 0, 1);
    $pdf->Ln(3);
    
    // PERSONALIZACIÓN
    if ($datos['personalizado'] === 'on') {
        $pdf->SetFont('helvetica', 'B', 14);
        $pdf->Cell(0, 10, 'PERSONALIZACIÓN:', 0, 1, 'L');
        $pdf->SetFont('helvetica', '', 12);
        
        $descPersonalizado = !empty($datos['descripcion_personalizado']) ? 
            htmlspecialchars($datos['descripcion_personalizado']) : 'Sin descripción detallada';
        $pdf->MultiCell(0, 8, 'Descripción: ' . $descPersonalizado, 0, 'L');
        $pdf->Ln(2);
    }
    
    // NOTAS ADICIONALES
    if (!empty($datos['notas_adicionales'])) {
        $pdf->SetFont('helvetica', 'B', 14);
        $pdf->Cell(0, 10, 'NOTAS ADICIONALES:', 0, 1, 'L');
        $pdf->SetFont('helvetica', '', 12);
        
        $pdf->MultiCell(0, 8, htmlspecialchars($datos['notas_adicionales']), 0, 'L');
        $pdf->Ln(2);
    }
    
    // RESUMEN FINAL
    $pdf->SetFont('helvetica', 'B', 14);
    $pdf->Cell(0, 10, 'RESUMEN FINAL:', 0, 1, 'L');
    $pdf->SetFont('helvetica', 'B', 12);
    
    // Mostrar información de urgencia si aplica
    if ($datos['urgencia'] === 'Sí') {
        if ($datos['metraje_m'] >= 3) {
            $pdf->Cell(0, 10, '✅ CALIFICA PARA SERVICIO URGENTE (3+ metros)', 0, 1);
            $pdf->Cell(0, 10, '   Horario de atención: 11:00 a.m. - 3:00 p.m.', 0, 1);
        } else {
            $pdf->Cell(0, 10, '⚠️ NO CALIFICA PARA SERVICIO URGENTE', 0, 1);
            $pdf->Cell(0, 10, '   Se necesitan mínimo 3 metros (actual: ' . $datos['metraje_m'] . ' m)', 0, 1);
        }
        $pdf->Ln(5);
    }
    
    $pdf->Cell(0, 10, 'TOTAL DE METRAJE: ' . $datos['metraje_cm'] . ' cm (' . $datos['metraje_m'] . ' m)', 0, 1);
    $pdf->Cell(0, 10, 'CANTIDAD DE IMPRESIONES: ' . $datos['veces'], 0, 1);
    
    $pdf->Ln(10);
    
    // ARCHIVOS ADJUNTOS
    $pdf->SetFont('helvetica', 'B', 14);
    $pdf->Cell(0, 10, 'ARCHIVOS ADJUNTOS:', 0, 1, 'L');
    $pdf->SetFont('helvetica', '', 12);
    
    $archivosAdjuntos = contarArchivosDTFSubidos($archivos);
    if ($archivosAdjuntos > 0) {
        $pdf->Cell(0, 8, 'Se adjuntaron ' . $archivosAdjuntos . ' archivo(s) en el ZIP', 0, 1);
        
        // Mostrar nombres de archivos
        if (isset($archivos['file_personalizado']) && $archivos['file_personalizado']['error'] === UPLOAD_ERR_OK) {
            $pdf->Cell(0, 8, '• Archivo personalizado: ' . htmlspecialchars($archivos['file_personalizado']['name']), 0, 1);
        }
        
        // Mostrar archivos de diseño si existen
        if (isset($archivos['archivos_dtf']) && is_array($archivos['archivos_dtf']['name'])) {
            foreach ($archivos['archivos_dtf']['name'] as $index => $nombre) {
                if ($archivos['archivos_dtf']['error'][$index] === UPLOAD_ERR_OK) {
                    $pdf->Cell(0, 8, '• Archivo de diseño: ' . htmlspecialchars($nombre), 0, 1);
                }
            }
        }
    } else {
        $pdf->Cell(0, 8, 'No se adjuntaron archivos', 0, 1);
    }
    
    $pdf->Ln(10);
    
    // INSTRUCCIONES IMPORTANTES PARA DTF
    $pdf->SetFont('helvetica', 'B', 14);
    $pdf->Cell(0, 10, '📌 INSTRUCCIONES IMPORTANTES:', 0, 1, 'L');
    $pdf->SetFont('helvetica', '', 12);
    
    $instrucciones = "ESTA SOLICITUD DEBE SER ENVIADA POR WHATSAPP AL 722 348 2704\n" .
                    "JUNTO CON LOS ARCHIVOS ADJUNTOS EN ESTE ZIP\n\n" .
                    "PARA: IMPRESIÓN DTF - " . strtoupper($datos['diseno_nombre']) . "\n\n" .
                    "📧 ENVÍE SUS ARCHIVOS A: impre.segura@gmail.com\n\n" .
                    "📋 ESPECIFICACIONES REQUERIDAS:\n" .
                    "• Solo se aceptan archivos en formato PDF o PNG\n" .
                    "• Resolución mínima: 300 DPI\n" .
                    "• Modo de color: CMYK\n" .
                    "• Tamaño máximo: " . $datos['tamano_maximo'] . "\n" .
                    "• Nombre los archivos así: (cantidad) ancho × largo\n" .
                    "  Ejemplo: (3) 28 × 48.pdf o (3 veces) 28 × 48.png\n\n" .
                    "⏰ HORARIO DE SERVICIO URGENTE (si aplica):\n" .
                    "• Solo para metraje mínimo de 3 metros\n" .
                    "• Horario: 11:00 a.m. - 3:00 p.m.\n\n" .
                    "🏢 IMPRESIONES 'SEGURA'\n" .
                    "Villa Guerrero, Edo. de México\n" .
                    "Tel: 722 348 2704";
    
    $pdf->MultiCell(0, 8, $instrucciones, 0, 'L');
    
    // Generar el contenido del PDF
    return $pdf->Output('', 'S');
}

/**
 * Cuenta archivos DTF subidos
 */
function contarArchivosDTFSubidos($archivos): int {
    $contador = 0;
    
    // Verificar file_personalizado
    if (isset($archivos['file_personalizado']) && $archivos['file_personalizado']['error'] === UPLOAD_ERR_OK) {
        $contador++;
        error_log("✅ Archivo personalizado válido: " . $archivos['file_personalizado']['name']);
    }
    
    // Verificar archivos_dtf (puede ser array múltiple)
    if (isset($archivos['archivos_dtf'])) {
        if (is_array($archivos['archivos_dtf']['name'])) {
            // Es array múltiple
            foreach ($archivos['archivos_dtf']['error'] as $error) {
                if ($error === UPLOAD_ERR_OK) {
                    $contador++;
                }
            }
            error_log("✅ Encontrados " . $contador . " archivos en archivos_dtf[]");
        } elseif ($archivos['archivos_dtf']['error'] === UPLOAD_ERR_OK) {
            // Es archivo único
            $contador++;
            error_log("✅ Archivo DTF único válido: " . $archivos['archivos_dtf']['name']);
        }
    }
    
    error_log("📊 Total de archivos contados: " . $contador);
    return $contador;
}

/**
 * Agrega archivos DTF al ZIP - VERSIÓN CORREGIDA
 */
function agregarArchivosDTFAlZip($zip, $archivos) {
    error_log("=== INICIANDO PROCESAMIENTO DE ARCHIVOS PARA ZIP ===");
    
    $archivosPermitidos = [
        'file_personalizado' => 'personalizado',
        'archivos_dtf' => 'diseno_dtf'
    ];
    
    $archivosAgregados = 0;
    
    // Crear directorio para archivos
    if (!$zip->addEmptyDir('archivos_dtf')) {
        error_log("⚠️ No se pudo crear directorio archivos_dtf en el ZIP");
    } else {
        error_log("✅ Directorio archivos_dtf creado en el ZIP");
    }
    
    foreach ($archivosPermitidos as $campoArchivo => $nombreBase) {
        error_log("Procesando campo: " . $campoArchivo);
        
        if (!isset($archivos[$campoArchivo])) {
            error_log("⚠️ Campo " . $campoArchivo . " no está presente en archivos subidos");
            continue;
        }
        
        $datosArchivo = $archivos[$campoArchivo];
        
        // Para archivos múltiples (como archivos_dtf[])
        if (is_array($datosArchivo['name'])) {
            error_log("📁 Campo " . $campoArchivo . " es un array de múltiples archivos");
            
            foreach ($datosArchivo['name'] as $index => $nombreArchivo) {
                $error = $datosArchivo['error'][$index];
                $rutaTemporal = $datosArchivo['tmp_name'][$index] ?? '';
                
                if ($error === UPLOAD_ERR_OK && !empty($rutaTemporal)) {
                    error_log("📄 Procesando archivo [" . $index . "]: " . $nombreArchivo);
                    
                    // Verificar que el archivo temporal existe y es accesible
                    if (!file_exists($rutaTemporal)) {
                        error_log("❌ Archivo temporal no encontrado: " . $rutaTemporal);
                        continue;
                    }
                    
                    if (!is_readable($rutaTemporal)) {
                        error_log("❌ Archivo temporal no es legible: " . $rutaTemporal);
                        continue;
                    }
                    
                    // Sanitizar nombre del archivo
                    $extension = pathinfo($nombreArchivo, PATHINFO_EXTENSION);
                    $nombreSinExtension = pathinfo($nombreArchivo, PATHINFO_FILENAME);
                    $nombreSeguro = preg_replace('/[^a-zA-Z0-9._()-×\s]/', '_', $nombreSinExtension);
                    $nombreSeguro = substr($nombreSeguro, 0, 100); // Limitar longitud
                    $nombreFinal = $nombreBase . '_' . ($index + 1) . '_' . $nombreSeguro . '.' . $extension;
                    $nombreFinal = 'archivos_dtf/' . $nombreFinal;
                    
                    error_log("📁 Intentando agregar: " . $nombreFinal . " desde: " . $rutaTemporal);
                    
                    // Intentar agregar el archivo al ZIP
                    if ($zip->addFile($rutaTemporal, $nombreFinal)) {
                        error_log("✅ Archivo agregado al ZIP: " . $nombreFinal);
                        $archivosAgregados++;
                    } else {
                        error_log("❌ No se pudo agregar archivo al ZIP: " . $nombreFinal);
                        
                        // Intentar alternativa: agregar desde contenido
                        $contenido = @file_get_contents($rutaTemporal);
                        if ($contenido !== false) {
                            if ($zip->addFromString($nombreFinal, $contenido)) {
                                error_log("✅ Archivo agregado al ZIP (desde contenido): " . $nombreFinal);
                                $archivosAgregados++;
                            } else {
                                error_log("❌ No se pudo agregar archivo desde contenido: " . $nombreFinal);
                            }
                        }
                    }
                } else {
                    error_log("⚠️ Archivo [" . $index . "] tiene error o no existe: error=" . $error . ", temp=" . $rutaTemporal);
                }
            }
            
        } elseif ($datosArchivo['error'] === UPLOAD_ERR_OK) {
            // Procesar archivo único
            error_log("📄 Procesando archivo único: " . $campoArchivo);
            
            $nombreArchivo = $datosArchivo['name'];
            $rutaTemporal = $datosArchivo['tmp_name'] ?? '';
            
            if (empty($rutaTemporal) || !file_exists($rutaTemporal)) {
                error_log("❌ Archivo temporal no encontrado: " . $rutaTemporal);
                continue;
            }
            
            if (!is_readable($rutaTemporal)) {
                error_log("❌ Archivo temporal no es legible: " . $rutaTemporal);
                continue;
            }
            
            // Sanitizar nombre del archivo
            $extension = pathinfo($nombreArchivo, PATHINFO_EXTENSION);
            $nombreSinExtension = pathinfo($nombreArchivo, PATHINFO_FILENAME);
            $nombreSeguro = preg_replace('/[^a-zA-Z0-9._()-×\s]/', '_', $nombreSinExtension);
            $nombreSeguro = substr($nombreSeguro, 0, 100); // Limitar longitud
            $nombreFinal = $nombreBase . '_' . $nombreSeguro . '.' . $extension;
            $nombreFinal = 'archivos_dtf/' . $nombreFinal;
            
            error_log("📁 Intentando agregar archivo único: " . $nombreFinal . " desde: " . $rutaTemporal);
            
            // Intentar agregar el archivo al ZIP
            if ($zip->addFile($rutaTemporal, $nombreFinal)) {
                error_log("✅ Archivo único agregado al ZIP: " . $nombreFinal);
                $archivosAgregados++;
            } else {
                error_log("❌ No se pudo agregar archivo único al ZIP: " . $nombreFinal);
                
                // Intentar alternativa: agregar desde contenido
                $contenido = @file_get_contents($rutaTemporal);
                if ($contenido !== false) {
                    if ($zip->addFromString($nombreFinal, $contenido)) {
                        error_log("✅ Archivo único agregado al ZIP (desde contenido): " . $nombreFinal);
                        $archivosAgregados++;
                    } else {
                        error_log("❌ No se pudo agregar archivo único desde contenido: " . $nombreFinal);
                    }
                }
            }
        } else {
            error_log("⚠️ Campo " . $campoArchivo . " tiene error de subida: " . $datosArchivo['error']);
        }
    }
    
    error_log("🎉 Total de archivos agregados al ZIP: " . $archivosAgregados);
    
    // Si no se agregaron archivos, agregar un archivo de información
    if ($archivosAgregados === 0) {
        $infoContent = "No se adjuntaron archivos en esta solicitud.\nFecha: " . date('Y-m-d H:i:s');
        if ($zip->addFromString('archivos_dtf/info.txt', $infoContent)) {
            error_log("📝 Se agregó archivo info.txt al ZIP");
        }
    }
    
    return $archivosAgregados;
}

/**
 * Guarda registro en la base de datos para DTF
 */
function guardarRegistroSolicitudDTF($datos, $metrajeTotal) {
    global $pdo;
    
    try {
        if (!isset($pdo)) {
            error_log("❌ Error: Conexión PDO no disponible");
            return null;
        }
        
        // Insertar en tabla para DTF
        $sql = "INSERT INTO solicitudes_dtf (
            nombre, apellidos, celular, modelo, diseno_nombre, tipo_dtf,
            largo, veces, ancho, metraje_cm, metraje_m,
            personalizado, descripcion_personalizado,
            urgencia, horario, notas_adicionales,
            tamano_maximo, archivos_aceptados, resolucion, modo_color,
            fecha_creacion
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())";
        
        $stmt = $pdo->prepare($sql);
        
        $params = [
            $datos['nombre'] ?? 'No especificado',
            $datos['apellidos'] ?? 'No especificado',
            $datos['celular'] ?? 'No especificado',
            $datos['modelo'] ?? 'No especificado',
            $datos['diseno_nombre'] ?? '',
            $datos['tipo_dtf'] ?? 'dtf_textil',
            $datos['largo'] ?? 0,
            $datos['veces'] ?? 1,
            $datos['ancho'] ?? '',
            $datos['metraje_cm'] ?? 0,
            $datos['metraje_m'] ?? 0,
            $datos['personalizado'] ?? 'off',
            $datos['descripcion_personalizado'] ?? '',
            $datos['urgencia'] ?? 'No',
            $datos['horario'] ?? 'No especificado',
            $datos['notas_adicionales'] ?? '',
            $datos['tamano_maximo'] ?? '58 x 250 cm',
            $datos['archivos_aceptados'] ?? 'PDF, PNG',
            $datos['resolucion'] ?? '300 DPI',
            $datos['modo_color'] ?? 'CMYK'
        ];
        
        $stmt->execute($params);
        $insertId = $pdo->lastInsertId();
        
        error_log("✅ Datos guardados en BD para DTF:");
        error_log(" - Nombre: " . $params[0]);
        error_log(" - Apellidos: " . $params[1]);
        error_log(" - Celular: " . $params[2]);
        error_log(" - Modelo: " . $params[3]);
        error_log(" - Diseño: " . $params[4]);
        error_log(" - Tipo DTF: " . $params[5]);
        error_log(" - Largo: " . $params[6] . " cm");
        error_log(" - Veces: " . $params[7]);
        error_log(" - Ancho: " . $params[8]);
        error_log(" - Metraje: " . $params[9] . " cm");
        error_log(" - Urgencia: " . $params[13]);
        
        return $insertId;
        
    } catch (PDOException $e) {
        error_log("❌ Error PDO al guardar en BD: " . $e->getMessage());
        return null;
    }
}
?>