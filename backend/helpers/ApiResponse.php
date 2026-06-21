<?php

require_once __DIR__ . '/JWT.php';

class ApiResponse {
  public static function success($data, $message = 'Success', $statusCode = 200) {
    http_response_code($statusCode);
    header('Content-Type: application/json');
    
    echo json_encode([
      'success' => true,
      'message' => $message,
      'data' => $data
    ]);
    exit;
  }

  public static function error($message = 'Error', $statusCode = 400, $errors = null) {
    http_response_code($statusCode);
    header('Content-Type: application/json');
    
    $response = [
      'success' => false,
      'message' => $message
    ];

    if ($errors) {
      $response['errors'] = $errors;
    }

    echo json_encode($response);
    exit;
  }

  public static function sendHeaders() {
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS, PATCH');
    header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
    header('Content-Type: application/json');
    header('X-Content-Type-Options: nosniff');
    header('X-Frame-Options: DENY');

    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
      http_response_code(200);
      exit;
    }
  }

  public static function validateToken() {
    $headers = getallheaders();
    
    if (!isset($headers['Authorization'])) {
      self::error('No token provided', 401);
    }

    $authHeader = $headers['Authorization'];
    $token = str_replace('Bearer ', '', $authHeader);
    
    $decoded = JWT::decode($token);
    if (!$decoded) {
      self::error('Invalid or expired token', 401);
    }

    return $decoded['id'] ?? null;
  }

  public static function generateToken($userId) {
    return JWT::encode(['id' => $userId], 86400); // 24 hours
  }
}
?>
