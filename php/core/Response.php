<?php
namespace Core;

class Response {
    private static $statusCodes = [
        200 => 'OK',
        201 => 'Created',
        204 => 'No Content',
        400 => 'Bad Request',
        401 => 'Unauthorized',
        403 => 'Forbidden',
        404 => 'Not Found',
        500 => 'Internal Server Error',
        422 => 'Unprocessable Entity',
    ];

    public static function success($data = null, $message = 'Success', $statusCode = 200) {
        self::setStatus($statusCode);
        echo json_encode([
            'success' => true,
            'statusCode' => $statusCode,
            'message' => $message,
            'data' => $data,
        ]);
        exit;
    }

    public static function error($message = 'Error', $statusCode = 400, $errors = null) {
        self::setStatus($statusCode);
        echo json_encode([
            'success' => false,
            'statusCode' => $statusCode,
            'message' => $message,
            'errors' => $errors,
        ]);
        exit;
    }

    public static function paginated($data, $total, $page, $perPage, $message = 'Success', $statusCode = 200) {
        self::setStatus($statusCode);
        echo json_encode([
            'success' => true,
            'statusCode' => $statusCode,
            'message' => $message,
            'data' => $data,
            'pagination' => [
                'total' => $total,
                'page' => $page,
                'perPage' => $perPage,
                'totalPages' => ceil($total / $perPage),
            ],
        ]);
        exit;
    }

    private static function setStatus($code) {
        $text = self::$statusCodes[$code] ?? 'Unknown';
        header("HTTP/1.1 $code $text");
        header('Content-Type: application/json; charset=utf-8');
    }
}
?>
