<?php
// Load environment variables (if using .env file)
if (file_exists(__DIR__ . '/.env')) {
    $env = parse_ini_file(__DIR__ . '/.env');
    foreach ($env as $key => $value) {
        $_ENV[$key] = $value;
    }
}

// Load configuration
require_once __DIR__ . '/config.php';

// Autoloader for namespaced classes
spl_autoload_register(function($class) {
    $path = __DIR__ . '/' . str_replace('\\', '/', $class) . '.php';
    if (file_exists($path)) {
        require_once $path;
    }
});

// Enable CORS
header('Access-Control-Allow-Origin: ' . (in_array($_SERVER['HTTP_ORIGIN'] ?? '', ALLOWED_ORIGINS) ? $_SERVER['HTTP_ORIGIN'] : ALLOWED_ORIGINS[0]));
header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Max-Age: 3600');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Initialize router
$router = new \Core\Router();

// Load and register all routes
$routeFiles = glob(__DIR__ . '/routes/*.php');
foreach ($routeFiles as $file) {
    if (basename($file) !== 'routes.php') {
        $registerRoutes = require_once $file;
        if (is_callable($registerRoutes)) {
            $registerRoutes($router);
        }
    }
}

// Dispatch the route
$router->dispatch();
?>
