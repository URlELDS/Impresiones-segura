<?php
session_start();
require_once 'config.php'; // Archivo con conexión PDO en $pdo

if (!isset($_GET['id_manual'])) {
    die("ID del manual no especificado.");
}

$id_manual = intval($_GET['id_manual']);

try {
    // Preparar y ejecutar consulta con PDO correctamente
    $stmt = $pdo->prepare("SELECT archivo, titulo FROM manual WHERE id_manual = :id_manual AND publicado = 1");
    $stmt->execute(['id_manual' => $id_manual]);

    $manual = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$manual) {
        die("Manual no encontrado o no disponible.");
    }

    // Ruta del archivo (relativa al proyecto)
    $ruta_archivo = $manual['archivo'];

    // Carpeta base (ajusta si necesitas otra ruta base)
    $base_dir = __DIR__ . '/';

    // Obtener path absoluto real para seguridad
    $path_completo = realpath($base_dir . $ruta_archivo);

    // Validar existencia y evitar path traversal
    if ($path_completo === false || strpos($path_completo, $base_dir) !== 0 || !is_file($path_completo)) {
        die("Archivo no encontrado o acceso denegado.");
    }

    // Enviar cabeceras para descargar PDF
    header('Content-Description: File Transfer');
    header('Content-Type: application/pdf');
    header('Content-Disposition: attachment; filename="' . basename($ruta_archivo) . '"');
    header('Content-Length: ' . filesize($path_completo));
    header('Cache-Control: must-revalidate');
    header('Pragma: public');
    header('Expires: 0');

    // Limpiar buffers y enviar archivo
    ob_clean();
    flush();
    readfile($path_completo);
    exit;

} catch (PDOException $e) {
    error_log("Error al obtener manual para descarga: " . $e->getMessage());
    die("Ocurrió un error, intenta de nuevo más tarde.");
}
