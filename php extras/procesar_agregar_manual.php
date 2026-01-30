<?php
session_start();
date_default_timezone_set('America/Mexico_City');
require_once 'config.php';

try {
    // 1. Validar campos
    $titulo = trim($_POST['titulo']);
    $descripcion = trim($_POST['descripcion'] ?? '');
    $precio = floatval($_POST['precio']);
    $id_categoria = intval($_POST['id_categoria']);

    // 2. Validar y mover archivos
    $carpeta_pdf = 'pdf/';
    $carpeta_img = 'imagenes/';

    $archivo_pdf = $_FILES['archivo'];
    $archivo_imagen = $_FILES['imagen'];

    $nombre_pdf = basename($archivo_pdf['name']);
    $ruta_pdf = $carpeta_pdf . $nombre_pdf;

    $nombre_img = basename($archivo_imagen['name']);
    $ruta_imagen = $carpeta_img . $nombre_img;

    if (!move_uploaded_file($archivo_pdf['tmp_name'], $ruta_pdf)) {
        throw new Exception("Error al subir el archivo PDF.");
    }

    if (!move_uploaded_file($archivo_imagen['tmp_name'], $ruta_imagen)) {
        throw new Exception("Error al subir la imagen.");
    }

    // 3. Insertar en la base de datos
    $stmt = $pdo->prepare("INSERT INTO manual (id_admin, id_categoria, titulo, descripcion, archivo, imagen, precio, publicado, created_at, updated_at) 
                           VALUES (1, ?, ?, ?, ?, ?, ?, 1, NOW(), NOW())");

    $stmt->execute([$id_categoria, $titulo, $descripcion, $ruta_pdf, $ruta_imagen, $precio]);

    $_SESSION['success_message'] = "✅ Manual agregado correctamente.";
    header("Location: dashboard.php");
    exit;

} catch (Exception $e) {
    $_SESSION['error_message'] = "❌ Error: " . $e->getMessage();
    header("Location: agregar_manual.php");
    exit;
}
