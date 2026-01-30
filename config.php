<?php
// config.php (sin session_start)
header('Content-Type: text/html; charset=utf-8');
mb_internal_encoding('UTF-8');

// Configuración de Google Drive
define('GOOGLE_DRIVE_FOLDER_ID', 'TU_FOLDER_ID_AQUI');
define('GOOGLE_DRIVE_CREDENTIALS_PATH', __DIR__ . '/credentials/google-drive-credentials.json');

// Define las constantes para la conexión a la base de datos
define('DB_HOST', 'localhost');
define('DB_NAME', 'impsegura');
define('DB_USER', 'root');
define('DB_PASS', '2511');
define('DB_CHARSET', 'utf8mb4');
define('DB_PORT', 3306);

$dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=" . DB_CHARSET . ";port=" . DB_PORT;

$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
    $pdo = new PDO($dsn, DB_USER, DB_PASS, $options);
} catch (PDOException $e) {
    die("Error de conexión a la base de datos: " . $e->getMessage());
}
?>
