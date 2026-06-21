<?php

function handleTestimonialsRoute($method, $action, $id) {
  $db = new Database();
  $conn = $db->connect();

  if ($method === 'GET') {
    $stmt = $conn->prepare('SELECT * FROM testimonials WHERE status = "approved" ORDER BY createdAt DESC');
    $stmt->execute();
    $testimonials = $stmt->fetchAll();
    echo ApiResponse::success($testimonials);
  } 
  elseif ($method === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    
    $userId = 0;
    $headers = getallheaders();
    if (isset($headers['Authorization'])) {
      try {
        $userId = ApiResponse::validateToken();
      } catch (Exception $e) {
        $userId = 0;
      }
    }

    $stmt = $conn->prepare('INSERT INTO testimonials (userId, serviceId, name, email, rating, comment) VALUES (?, ?, ?, ?, ?, ?)');
    $stmt->execute([
      $userId,
      $data['serviceId'] ?? null,
      $data['name'] ?? '',
      $data['email'] ?? '',
      $data['rating'] ?? 5,
      $data['comment'] ?? ''
    ]);

    echo ApiResponse::success(['id' => $conn->lastInsertId()], 'Testimonial submitted for approval', 201);
  }
}
?>
