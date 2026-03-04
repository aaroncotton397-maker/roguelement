<?php
/**
 * Database Setup Script
 * Run this once after installation to set up the database schema
 * Usage: php setup.php
 */

// Load environment variables
if (file_exists(__DIR__ . '/.env')) {
    $env = parse_ini_file(__DIR__ . '/.env');
    foreach ($env as $key => $value) {
        $_ENV[$key] = $value;
    }
}

// Load configuration
require_once __DIR__ . '/config.php';

// Autoloader
spl_autoload_register(function($class) {
    $path = __DIR__ . '/' . str_replace('\\', '/', $class) . '.php';
    if (file_exists($path)) {
        require_once $path;
    }
});

echo "=== Rogue Site - Database Setup ===\n\n";

try {
    $db = \Core\Database::getInstance();
    echo "✓ Database connection successful\n";

    // Read and execute schema
    $schema = file_get_contents(__DIR__ . '/database/schema.sql');
    $statements = array_filter(array_map('trim', explode(';', $schema)), fn($s) => !empty($s));

    foreach ($statements as $statement) {
        $db->query($statement . ';');
    }

    echo "✓ Database schema created successfully\n\n";

    // Seed initial data
    seedDatabase($db);

    echo "\n=== Setup Complete ===\n";
    echo "You can now start using the API!\n";

} catch (Exception $e) {
    echo "✗ Error: " . $e->getMessage() . "\n";
    exit(1);
}

function seedDatabase($db) {
    echo "Seeding initial data...\n";

    // Create admin user
    $auth = new \Core\Auth();
    $userModel = new \Models\User();

    // Check if admin already exists
    $admin = $userModel->findByEmail('admin@roguesite.com');
    if (!$admin) {
        $hashedPassword = $auth->hashPassword('admin123');
        $userId = $userModel->create([
            'email' => 'admin@roguesite.com',
            'name' => 'Admin User',
            'password' => $hashedPassword,
            'role' => 'admin',
        ]);
        echo "✓ Admin user created (email: admin@roguesite.com, password: admin123)\n";
    } else {
        echo "✓ Admin user already exists\n";
    }

    // Seed sample operations
    $operationModel = new \Models\Operation();
    if ($operationModel->count() === 0) {
        $operationModel->create([
            'title' => 'Operation Alpha',
            'description' => 'First major operation',
            'status' => 'active',
            'date_start' => date('Y-m-d'),
            'location' => 'Location TBD',
            'featured' => true,
        ]);

        $operationModel->create([
            'title' => 'Operation Beta',
            'description' => 'Second major operation',
            'status' => 'active',
            'date_start' => date('Y-m-d'),
            'featured' => false,
        ]);

        echo "✓ Sample operations created\n";
    }

    // Seed sample members
    $memberModel = new \Models\Member();
    if ($memberModel->count() === 0) {
        $memberModel->create([
            'name' => 'John Doe',
            'email' => 'john@example.com',
            'role' => 'Leader',
            'bio' => 'Senior member and operations lead',
            'status' => 'active',
        ]);

        $memberModel->create([
            'name' => 'Jane Smith',
            'email' => 'jane@example.com',
            'role' => 'Coordinator',
            'bio' => 'Operations coordinator',
            'status' => 'active',
        ]);

        echo "✓ Sample members created\n";
    }

    // Seed sample announcements
    $announcementModel = new \Models\Announcement();
    if ($announcementModel->count() === 0) {
        $announcementModel->create([
            'title' => 'Welcome to Rogue Element',
            'content' => 'This is the official website for Rogue Element. Check back regularly for updates on operations and member news.',
            'status' => 'published',
            'featured' => true,
            'author_id' => $admin ? $admin['id'] : $userId,
            'published_date' => date('Y-m-d H:i:s'),
        ]);

        echo "✓ Sample announcements created\n";
    }

    // Create public settings
    $settingsModel = new \Models\PublicSettings();
    $appId = $_ENV['VITE_BASE44_APP_ID'] ?? 'default-app-id';
    $existing = $settingsModel->getByAppId($appId);

    if (!$existing) {
        $settingsModel->create([
            'app_id' => $appId,
            'site_title' => 'Rogue Element',
            'site_description' => 'Official Rogue Element website',
            'contact_email' => 'info@roguesite.com',
            'social_links' => json_encode([
                'twitter' => 'https://twitter.com',
                'facebook' => 'https://facebook.com',
                'instagram' => 'https://instagram.com',
            ]),
        ]);
        echo "✓ Public settings created\n";
    } else {
        echo "✓ Public settings already exist\n";
    }
}
?>
