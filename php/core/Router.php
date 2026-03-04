<?php
namespace Core;

class Router {
    private $routes = [];
    private $method;
    private $path;

    public function __construct() {
        $this->method = $_SERVER['REQUEST_METHOD'];
        $this->path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
        // Remove /api prefix if present
        if (strpos($this->path, '/api') === 0) {
            $this->path = substr($this->path, 4);
        }
    }

    public function get($pattern, $callback) {
        $this->registerRoute('GET', $pattern, $callback);
    }

    public function post($pattern, $callback) {
        $this->registerRoute('POST', $pattern, $callback);
    }

    public function put($pattern, $callback) {
        $this->registerRoute('PUT', $pattern, $callback);
    }

    public function delete($pattern, $callback) {
        $this->registerRoute('DELETE', $pattern, $callback);
    }

    public function patch($pattern, $callback) {
        $this->registerRoute('PATCH', $pattern, $callback);
    }

    private function registerRoute($method, $pattern, $callback) {
        $this->routes[] = [
            'method' => $method,
            'pattern' => $pattern,
            'callback' => $callback,
        ];
    }

    public function dispatch() {
        foreach ($this->routes as $route) {
            if ($this->method === $route['method'] && $this->matchRoute($route['pattern'])) {
                $params = $this->extractParams($route['pattern']);
                call_user_func_array($route['callback'], $params);
                return;
            }
        }
        
        Response::error('Route not found', 404);
    }

    private function matchRoute($pattern) {
        $pattern = preg_replace('/\{[^}]+\}/', '([^/]+)', $pattern);
        $pattern = '^' . $pattern . '$';
        return preg_match('/' . $pattern . '/', $this->path);
    }

    private function extractParams($pattern) {
        $pattern = preg_replace('/\{([^}]+)\}/', '(?P<$1>[^/]+)', $pattern);
        preg_match('/' . $pattern . '/', $this->path, $matches);
        
        $params = [];
        foreach ($matches as $key => $value) {
            if (!is_numeric($key)) {
                $params[$key] = $value;
            }
        }
        return $params;
    }

    public static function getInput() {
        $input = file_get_contents('php://input');
        return json_decode($input, true) ?? [];
    }

    public static function getQuery($key = null) {
        if ($key === null) {
            return $_GET;
        }
        return $_GET[$key] ?? null;
    }
}
?>
