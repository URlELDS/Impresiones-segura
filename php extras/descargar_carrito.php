<?php
session_start();
require_once 'config.php';

ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

if (!isset($_SESSION['cart']) || empty($_SESSION['cart'])) {
    die("Carrito vacío.");
}

$ids = array_keys($_SESSION['cart']);

try {
    $in = str_repeat('?,', count($ids) - 1) . '?';
    $stmt = $pdo->prepare("SELECT id_manual, archivo, titulo FROM manual WHERE id_manual IN ($in) AND publicado = 1");
    $stmt->execute($ids);
    $manuales = $stmt->fetchAll(PDO::FETCH_ASSOC);

    if (!$manuales) {
        die("No se encontraron manuales disponibles para descargar.");
    }

    $zip = new ZipArchive();
    $zip_name = sys_get_temp_dir() . '/manuales_' . uniqid() . '.zip';

    if ($zip->open($zip_name, ZipArchive::CREATE) !== TRUE) {
        die("No se pudo crear el archivo ZIP.");
    }

    $base_dir = __DIR__ . '/';
    $archivos_agregados = 0;
    $log_fallidos = [];

    foreach ($manuales as $manual) {
        $ruta_relativa = trim($manual['archivo']);
        $titulo = $manual['titulo'];
        $ruta_absoluta = realpath($base_dir . $ruta_relativa);

        // Normalizar rutas para Windows y Linux
        $base_dir_normal = str_replace('\\', '/', strtolower($base_dir));
        $ruta_absoluta_normal = str_replace('\\', '/', strtolower($ruta_absoluta ?: ''));

        if (
            $ruta_absoluta &&
            is_file($ruta_absoluta) &&
            strpos($ruta_absoluta_normal, $base_dir_normal) === 0
        ) {
            $titulo_sanitizado = preg_replace('/[^A-Za-z0-9_\-]/', '_', $titulo);
            $extension = pathinfo($ruta_absoluta, PATHINFO_EXTENSION);
            $nombre_zip = $titulo_sanitizado . '.' . $extension;

            if ($zip->addFile($ruta_absoluta, $nombre_zip)) {
                $archivos_agregados++;
            } else {
                $log_fallidos[] = $ruta_relativa;
                error_log("❌ No se pudo agregar al ZIP: $ruta_relativa");
            }
        } else {
            $log_fallidos[] = $ruta_relativa;
            error_log("❌ Archivo inválido o no encontrado: $ruta_relativa");
        }
    }

    $zip->close();

    if ($archivos_agregados === 0 || !file_exists($zip_name) || filesize($zip_name) == 0) {
        if (file_exists($zip_name)) unlink($zip_name);

        echo "❌ No se pudo generar un archivo ZIP válido. Verifica que los archivos existan.<br>";
        if (!empty($log_fallidos)) {
            echo "<strong>Archivos NO encontrados o no agregados:</strong><ul>";
            foreach ($log_fallidos as $fallido) {
                echo "<li>" . htmlspecialchars($fallido) . "</li>";
            }
            echo "</ul>";
        }
        exit;
    }

    // Forzar descarga del ZIP
    header('Content-Type: application/zip');
    header('Content-Disposition: attachment; filename="manuales.zip"');
    header('Content-Length: ' . filesize($zip_name));
    header('Pragma: public');
    header('Expires: 0');
    header('Cache-Control: must-revalidate');

    readfile($zip_name);
    unlink($zip_name);
    exit;

} catch (PDOException $e) {
    error_log("Error al generar ZIP del carrito: " . $e->getMessage());
    die("Ocurrió un error al generar la descarga.");
}
