<?php
/**
 * Application Configuration
 */

// Database Configuration
define('DB_HOST', $_ENV['DB_HOST'] ?? 'localhost');
define('DB_USER', $_ENV['DB_USER'] ?? 'root');
define('DB_PASS', $_ENV['DB_PASS'] ?? '');
define('DB_NAME', $_ENV['DB_NAME'] ?? 'rogue_site');
define('DB_PORT', $_ENV['DB_PORT'] ?? 3306);

// App Configuration
define('APP_ENV', $_ENV['APP_ENV'] ?? 'development');
define('APP_DEBUG', $_ENV['APP_DEBUG'] ?? true);
define('APP_URL', $_ENV['APP_URL'] ?? 'http://localhost:3000');
define('API_BASE_URL', $_ENV['API_BASE_URL'] ?? 'http://localhost:8000/api');

// JWT Secret
define('JWT_SECRET', $_ENV['JWT_SECRET'] ?? 'your-super-secret-jwt-key-change-in-production');
define('JWT_EXPIRATION', 86400 * 7); // 7 days

// CORS Configuration
define('ALLOWED_ORIGINS', array_filter(explode(',', $_ENV['ALLOWED_ORIGINS'] ?? 'http://localhost:3000,http://localhost:5173')));

// Error Reporting
if (APP_DEBUG) {
    error_reporting(E_ALL);
    ini_set('display_errors', 1);
} else {
    error_reporting(0);
    ini_set('display_errors', 0);
}

// Timezone
date_default_timezone_set('UTC');
?>
