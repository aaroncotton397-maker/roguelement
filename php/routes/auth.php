<?php
namespace Routes;

use Core\Router;
use Core\Response;
use Core\Auth;
use Models\User;

class AuthRoutes {
    private $auth;
    private $userModel;

    public function __construct() {
        $this->auth = new Auth();
        $this->userModel = new User();
    }

    public function register() {
        $input = Router::getInput();

        // Validation
        if (!isset($input['email']) || !isset($input['password']) || !isset($input['name'])) {
            Response::error('Missing required fields: email, password, name', 422);
        }

        // Check if email already exists
        $existing = $this->userModel->findByEmail($input['email']);
        if ($existing) {
            Response::error('Email already registered', 422, ['email' => 'This email is already in use']);
        }

        // Create user
        $hashedPassword = $this->auth->hashPassword($input['password']);
        $userId = $this->userModel->create([
            'email' => $input['email'],
            'name' => $input['name'],
            'password' => $hashedPassword,
            'role' => 'user',
        ]);

        $token = $this->auth->generateToken($userId, $input['email']);

        Response::success([
            'user' => $this->userModel->getPublicProfile($userId),
            'token' => $token,
        ], 'User registered successfully', 201);
    }

    public function login() {
        $input = Router::getInput();

        // Validation
        if (!isset($input['email']) || !isset($input['password'])) {
            Response::error('Missing required fields: email, password', 422);
        }

        // Find user
        $user = $this->userModel->findByEmail($input['email']);
        if (!$user) {
            Response::error('Invalid credentials', 401);
        }

        // Verify password
        if (!$this->auth->verifyPassword($input['password'], $user['password'])) {
            Response::error('Invalid credentials', 401);
        }

        $token = $this->auth->generateToken($user['id'], $user['email']);

        Response::success([
            'user' => $this->userModel->getPublicProfile($user['id']),
            'token' => $token,
        ], 'Login successful');
    }

    public function me() {
        $user = $this->auth->getCurrentUser();
        if (!$user) {
            Response::error('Unauthorized', 401);
        }

        Response::success($user, 'User profile');
    }

    public function logout() {
        // Token-based auth doesn't require server-side logout
        Response::success(null, 'Logged out successfully');
    }

    public function refreshToken() {
        $user = $this->auth->requireAuth();
        $token = $this->auth->generateToken($user['id'], $user['email']);

        Response::success([
            'token' => $token,
        ], 'Token refreshed');
    }
}

// Register routes
return function($router) {
    $authRoutes = new AuthRoutes();

    $router->post('/auth/register', function() use ($authRoutes) {
        $authRoutes->register();
    });

    $router->post('/auth/login', function() use ($authRoutes) {
        $authRoutes->login();
    });

    $router->get('/auth/me', function() use ($authRoutes) {
        $authRoutes->me();
    });

    $router->post('/auth/logout', function() use ($authRoutes) {
        $authRoutes->logout();
    });

    $router->post('/auth/refresh-token', function() use ($authRoutes) {
        $authRoutes->refreshToken();
    });
};
?>
