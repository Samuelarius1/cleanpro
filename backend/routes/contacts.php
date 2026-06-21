<?php

function handleContactsRoute($method, $action, $id) {
  $db = new Database();
  $conn = $db->connect();

  if ($method === 'GET') {
    $userId = ApiResponse::validateToken();
    $stmt = $conn->prepare('SELECT role FROM users WHERE id = ?');
    $stmt->execute([$userId]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user['role'] !== 'admin') {
      ApiResponse::error('Unauthorized - Admin only', 403);
    }

    if ($action === 'all') {
      $stmt = $conn->prepare('SELECT * FROM contacts ORDER BY createdAt DESC');
      $stmt->execute();
      $contacts = $stmt->fetchAll(PDO::FETCH_ASSOC);
      ApiResponse::success($contacts, 'All contacts retrieved');
    } elseif ($id) {
      $stmt = $conn->prepare('SELECT * FROM contacts WHERE id = ?');
      $stmt->execute([$id]);
      $contact = $stmt->fetch(PDO::FETCH_ASSOC);
      
      if (!$contact) {
        ApiResponse::error('Contact not found', 404);
      }
      ApiResponse::success($contact);
    }
  } 
  elseif ($method === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    // Validate required fields
    if (!$data['name'] || !$data['email'] || !$data['subject'] || !$data['message']) {
      ApiResponse::error('Missing required fields', 400);
    }

    if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
      ApiResponse::error('Invalid email format', 400);
    }

    $stmt = $conn->prepare('INSERT INTO contacts (name, email, phone, subject, message, status) VALUES (?, ?, ?, ?, ?, ?)');
    $stmt->execute([
      trim($data['name']),
      trim(strtolower($data['email'])),
      trim($data['phone'] ?? ''),
      trim($data['subject']),
      trim($data['message']),
      'unread'
    ]);

    ApiResponse::success(['id' => $conn->lastInsertId()], 'Message sent successfully', 201);
  }
  elseif ($method === 'PUT') {
    $userId = ApiResponse::validateToken();
    $stmt = $conn->prepare('SELECT role FROM users WHERE id = ?');
    $stmt->execute([$userId]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user['role'] !== 'admin') {
      ApiResponse::error('Unauthorized - Admin only', 403);
    }

    if (!$id) {
      ApiResponse::error('Contact ID required', 400);
    }

    $data = json_decode(file_get_contents('php://input'), true);
    
    $stmt = $conn->prepare('UPDATE contacts SET status = ? WHERE id = ?');
    $stmt->execute([$data['status'] ?? 'unread', $id]);

    ApiResponse::success(['message' => 'Contact updated'], 'Status updated successfully');
  }
  elseif ($method === 'DELETE') {
    $userId = ApiResponse::validateToken();
    $stmt = $conn->prepare('SELECT role FROM users WHERE id = ?');
    $stmt->execute([$userId]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user['role'] !== 'admin') {
      ApiResponse::error('Unauthorized - Admin only', 403);
    }

    if (!$id) {
      ApiResponse::error('Contact ID required', 400);
    }

    $stmt = $conn->prepare('DELETE FROM contacts WHERE id = ?');
    $stmt->execute([$id]);

    ApiResponse::success(['message' => 'Contact deleted'], 'Contact deleted successfully');
  }
}
?>
