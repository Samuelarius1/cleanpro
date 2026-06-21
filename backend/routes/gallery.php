<?php

function handleGalleryRoute($method, $action, $id) {
  $db = new Database();
  $conn = $db->connect();

  if ($method === 'GET') {
    if ($id) {
      $stmt = $conn->prepare('SELECT * FROM gallery WHERE id = ? AND status = "active"');
      $stmt->execute([$id]);
      $image = $stmt->fetch();
      echo ApiResponse::success($image);
    } else {
      $category = $_GET['category'] ?? null;
      if ($category) {
        $stmt = $conn->prepare('SELECT * FROM gallery WHERE status = "active" AND category = ? ORDER BY displayOrder ASC');
        $stmt->execute([$category]);
      } else {
        $stmt = $conn->prepare('SELECT * FROM gallery WHERE status = "active" ORDER BY displayOrder ASC');
        $stmt->execute();
      }
      $images = $stmt->fetchAll();
      echo ApiResponse::success($images);
    }
  } 
  elseif ($method === 'POST') {
    $userId = ApiResponse::validateToken();
    $stmt = $conn->prepare('SELECT role FROM users WHERE id = ?');
    $stmt->execute([$userId]);
    $user = $stmt->fetch();

    if ($user['role'] !== 'admin') {
      echo ApiResponse::error('Unauthorized', 403);
      return;
    }

    $title = $_POST['title'] ?? '';
    $category = $_POST['category'] ?? '';
    $serviceId = $_POST['serviceId'] ?? null;

    if (!$title) {
      echo ApiResponse::error('Title required', 400);
      return;
    }

    $image = '';
    if (isset($_FILES['image'])) {
      $uploadDir = '../uploads/gallery/';
      if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0755, true);
      }
      $image = basename($_FILES['image']['name']);
      move_uploaded_file($_FILES['image']['tmp_name'], $uploadDir . $image);
    }

    $stmt = $conn->prepare('INSERT INTO gallery (title, category, image, serviceId) VALUES (?, ?, ?, ?)');
    $stmt->execute([$title, $category, $image, $serviceId]);

    echo ApiResponse::success(['id' => $conn->lastInsertId()], 'Gallery item created', 201);
  }
}
?>
