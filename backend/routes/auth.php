<?php

function handleAuthRoute($method, $action) {
  $db = new Database();
  $conn = $db->connect();

  if ($method === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    if ($action === 'register') {
      $name = trim($data['name'] ?? '');
      $email = trim(strtolower($data['email'] ?? ''));
      $phone = trim($data['phone'] ?? '');
      $password = $data['password'] ?? '';
      $confirmPassword = $data['confirmPassword'] ?? '';

      // Validation
      if (!$name || !$email || !$password) {
        ApiResponse::error('Missing required fields', 400);
      }

      if (strlen($password) < 8) {
        ApiResponse::error('Password must be at least 8 characters', 400);
      }

      if ($password !== $confirmPassword) {
        ApiResponse::error('Passwords do not match', 400);
      }

      if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        ApiResponse::error('Invalid email format', 400);
      }

      // Check if email exists
      $stmt = $conn->prepare('SELECT id FROM users WHERE email = ?');
      $stmt->execute([$email]);
      if ($stmt->fetch()) {
        ApiResponse::error('Email already registered', 400);
      }

      $hashedPassword = password_hash($password, PASSWORD_BCRYPT);
      $stmt = $conn->prepare('INSERT INTO users (name, email, phone, password, role) VALUES (?, ?, ?, ?, ?)');
      
      try {
        $stmt->execute([$name, $email, $phone, $hashedPassword, 'user']);
        $userId = $conn->lastInsertId();
        
        $token = ApiResponse::generateToken($userId);
        ApiResponse::success([
          'token' => $token,
          'user' => [
            'id' => $userId,
            'name' => $name,
            'email' => $email,
            'phone' => $phone,
            'role' => 'user'
          ]
        ], 'User registered successfully', 201);
      } catch (PDOException $e) {
        ApiResponse::error('Registration failed: ' . $e->getMessage(), 400);
      }
    } 
    elseif ($action === 'login') {
      $email = trim(strtolower($data['email'] ?? ''));
      $password = $data['password'] ?? '';

      if (!$email || !$password) {
        ApiResponse::error('Email and password required', 400);
      }

      $stmt = $conn->prepare('SELECT id, name, email, phone, role, password FROM users WHERE email = ? AND status = ?');
      $stmt->execute([$email, 'active']);
      $user = $stmt->fetch(PDO::FETCH_ASSOC);

      if (!$user || !password_verify($password, $user['password'])) {
        ApiResponse::error('Invalid email or password', 401);
      }

      $token = ApiResponse::generateToken($user['id']);
      ApiResponse::success([
        'token' => $token,
        'user' => [
          'id' => $user['id'],
          'name' => $user['name'],
          'email' => $user['email'],
          'phone' => $user['phone'],
          'role' => $user['role']
        ]
      ], 'Login successful');
    }
  } 
  elseif ($method === 'GET') {
    if ($action === 'profile') {
      $userId = ApiResponse::validateToken();
      $stmt = $conn->prepare('SELECT id, name, email, phone, role, status, createdAt FROM users WHERE id = ?');
      $stmt->execute([$userId]);
      $user = $stmt->fetch(PDO::FETCH_ASSOC);

      if (!$user) {
        ApiResponse::error('User not found', 404);
      }

      ApiResponse::success($user);
    }
  }
  elseif ($method === 'PUT') {
    if ($action === 'profile') {
      $userId = ApiResponse::validateToken();
      $data = json_decode(file_get_contents('php://input'), true);

      $name = trim($data['name'] ?? '');
      $phone = trim($data['phone'] ?? '');

      if (!$name) {
        ApiResponse::error('Name is required', 400);
      }

      $stmt = $conn->prepare('UPDATE users SET name = ?, phone = ? WHERE id = ?');
      $stmt->execute([$name, $phone, $userId]);

      ApiResponse::success(['message' => 'Profile updated successfully'], 'Success');
    }
  }
}
?>
