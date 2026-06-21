<?php

function handleServicesRoute($method, $action, $id) {
  $db = new Database();
  $conn = $db->connect();

  if ($method === 'GET') {
    if ($id) {
      $stmt = $conn->prepare('SELECT * FROM services WHERE id = ? AND status = ?');
      $stmt->execute([$id, 'active']);
      $service = $stmt->fetch(PDO::FETCH_ASSOC);

      if (!$service) {
        ApiResponse::error('Service not found', 404);
      }
      ApiResponse::success($service);
    } else {
      // Get all active services with optional category filter
      $category = $_GET['category'] ?? null;
      
      if ($category) {
        $stmt = $conn->prepare('SELECT * FROM services WHERE status = ? AND category = ? ORDER BY createdAt DESC');
        $stmt->execute(['active', $category]);
      } else {
        $stmt = $conn->prepare('SELECT * FROM services WHERE status = ? ORDER BY createdAt DESC');
        $stmt->execute(['active']);
      }
      
      $services = $stmt->fetchAll(PDO::FETCH_ASSOC);
      ApiResponse::success($services, 'Services retrieved');
    }
  } 
  elseif ($method === 'POST') {
    $userId = ApiResponse::validateToken();
    
    // Check admin authorization
    $stmt = $conn->prepare('SELECT role FROM users WHERE id = ?');
    $stmt->execute([$userId]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user['role'] !== 'admin') {
      ApiResponse::error('Unauthorized', 403);
    }

    $data = json_decode(file_get_contents('php://input'), true);
    
    // Validate required fields
    if (!$data['name'] || !$data['category'] || !$data['price']) {
      ApiResponse::error('Missing required fields', 400);
    }

    $stmt = $conn->prepare('
      INSERT INTO services (name, description, icon, category, price, duration, features, image, status) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    ');
    $stmt->execute([
      $data['name'],
      $data['description'] ?? '',
      $data['icon'] ?? '',
      $data['category'],
      $data['price'],
      $data['duration'] ?? 120,
      $data['features'] ?? '',
      $data['image'] ?? '',
      'active'
    ]);

    ApiResponse::success(['id' => $conn->lastInsertId()], 'Service created successfully', 201);
  }
  elseif ($method === 'PUT') {
    $userId = ApiResponse::validateToken();
    
    if (!$id) {
      ApiResponse::error('Service ID required', 400);
    }

    // Check admin authorization
    $stmt = $conn->prepare('SELECT role FROM users WHERE id = ?');
    $stmt->execute([$userId]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user['role'] !== 'admin') {
      ApiResponse::error('Unauthorized', 403);
    }

    $data = json_decode(file_get_contents('php://input'), true);
    
    $stmt = $conn->prepare('
      UPDATE services 
      SET name = ?, description = ?, price = ?, duration = ?, features = ?, status = ? 
      WHERE id = ?
    ');
    $stmt->execute([
      $data['name'],
      $data['description'],
      $data['price'],
      $data['duration'],
      $data['features'],
      $data['status'] ?? 'active',
      $id
    ]);

    ApiResponse::success(['message' => 'Service updated'], 'Service updated successfully');
  }
  elseif ($method === 'DELETE') {
    $userId = ApiResponse::validateToken();
    
    if (!$id) {
      ApiResponse::error('Service ID required', 400);
    }

    // Check admin authorization
    $stmt = $conn->prepare('SELECT role FROM users WHERE id = ?');
    $stmt->execute([$userId]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user['role'] !== 'admin') {
      ApiResponse::error('Unauthorized', 403);
    }

    // Soft delete - just mark as inactive
    $stmt = $conn->prepare('UPDATE services SET status = ? WHERE id = ?');
    $stmt->execute(['inactive', $id]);

    ApiResponse::success(['message' => 'Service deleted'], 'Service deleted successfully');
  }
}
?>
