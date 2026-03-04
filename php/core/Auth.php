<?php
namespace Core;

class Auth {
    private $db;

    public function __construct() {
        $this->db = Database::getInstance();
    }

    public function generateToken($userId, $email) {
        $header = json_encode(['alg' => 'HS256', 'typ' => 'JWT']);
        $payload = json_encode([
            'userId' => $userId,
            'email' => $email,
            'iat' => time(),
            'exp' => time() + JWT_EXPIRATION,
        ]);

        $base64Header = rtrim(strtr(base64_encode($header), '+/', '-_'), '=');
        $base64Payload = rtrim(strtr(base64_encode($payload), '+/', '-_'), '=');

        $signature = hash_hmac('sha256', "$base64Header.$base64Payload", JWT_SECRET, true);
        $base64Signature = rtrim(strtr(base64_encode($signature), '+/', '-_'), '=');

        return "$base64Header.$base64Payload.$base64Signature";
    }

    public function verifyToken($token) {
        $parts = explode('.', $token);
        if (count($parts) !== 3) {
            return false;
        }

        [$base64Header, $base64Payload, $base64Signature] = $parts;

        $signature = hash_hmac('sha256', "$base64Header.$base64Payload", JWT_SECRET, true);
        $expectedSignature = rtrim(strtr(base64_encode($signature), '+/', '-_'), '=');

        if (!hash_equals($base64Signature, $expectedSignature)) {
            return false;
        }

        $payload = json_decode(base64_decode(strtr($base64Payload, '-_', '+/')), true);

        if ($payload['exp'] < time()) {
            return false;
        }

        return $payload;
    }

    public function hashPassword($password) {
        return password_hash($password, PASSWORD_BCRYPT, ['cost' => 12]);
    }

    public function verifyPassword($password, $hash) {
        return password_verify($password, $hash);
    }

    public function getCurrentUser() {
        $headers = getallheaders();
        $token = null;

        if (isset($headers['Authorization'])) {
            $parts = explode(' ', $headers['Authorization']);
            if (count($parts) === 2 && $parts[0] === 'Bearer') {
                $token = $parts[1];
            }
        }

        if (!$token) {
            return null;
        }

        $payload = $this->verifyToken($token);
        if (!$payload) {
            return null;
        }

        return $this->db->fetch(
            'SELECT id, email, name, role FROM users WHERE id = ?',
            [$payload['userId']]
        );
    }

    public function requireAuth() {
        $user = $this->getCurrentUser();
        if (!$user) {
            Response::error('Unauthorized', 401);
        }
        return $user;
    }

    public function requireRole($role) {
        $user = $this->requireAuth();
        if ($user['role'] !== $role) {
            Response::error('Forbidden', 403);
        }
        return $user;
    }
}
?>
