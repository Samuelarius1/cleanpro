<?php

function handleUsersRoute($method, $action, $id) {
  $db = new Database();
  $conn = $db->connect();

  // Public route for getting current user profile
  if ($action === 'profile' && $method === 'GET') {
    $userId = ApiResponse::validateToken();
    $stmt = $conn->prepare('SELECT id, name, email, phone, role, status, createdAt FROM users WHERE id = ?');
    $stmt->execute([$userId]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if (!$user) {
      ApiResponse::error('User not found', 404);
    }
    ApiResponse::success($user);
  }

  // Admin-only routes below
  $userId = ApiResponse::validateToken();
  $stmt = $conn->prepare('SELECT role FROM users WHERE id = ?');
  $stmt->execute([$userId]);
  $user = $stmt->fetch(PDO::FETCH_ASSOC);

  if ($user['role'] !== 'admin') {
    ApiResponse::error('Unauthorized - Admin only', 403);
  }

  if ($method === 'GET') {
    if ($action === 'all') {
      $stmt = $conn->prepare('SELECT id, name, email, phone, role, status, createdAt FROM users ORDER BY createdAt DESC');
      $stmt->execute();
      $users = $stmt->fetchAll(PDO::FETCH_ASSOC);
      ApiResponse::success($users, 'All users retrieved');
    } elseif ($id) {
      $stmt = $conn->prepare('SELECT id, name, email, phone, role, status, createdAt FROM users WHERE id = ?');
      $stmt->execute([$id]);
      $user = $stmt->fetch(PDO::FETCH_ASSOC);
      
      if (!$user) {
        ApiResponse::error('User not found', 404);
      }
      ApiResponse::success($user);
    }
  } 
  elseif ($method === 'PUT') {
    if (!$id) {
      ApiResponse::error('User ID required', 400);
    }

    $data = json_decode(file_get_contents('php://input'), true);
    
    $stmt = $conn->prepare('UPDATE users SET name = ?, phone = ?, role = ?, status = ? WHERE id = ?');
    $stmt->execute([
      $data['name'] ?? '',
      $data['phone'] ?? '',
      $data['role'] ?? 'user',
      $data['status'] ?? 'active',
      $id
    ]);

    ApiResponse::success(['message' => 'User updated'], 'User updated successfully');
  } 
  elseif ($method === 'DELETE') {
    if (!$id) {
      ApiResponse::error('User ID required', 400);
    }

    // Prevent self-deletion
    if ($id == $userId) {
      ApiResponse::error('Cannot delete your own account', 400);
    }

    $stmt = $conn->prepare('DELETE FROM users WHERE id = ?');
    $stmt->execute([$id]);

    ApiResponse::success(['message' => 'User deleted'], 'User deleted successfully');
  }
}
?>
