<?php

function handleBookingsRoute($method, $action, $id) {
  $db = new Database();
  $conn = $db->connect();

  if ($method === 'GET') {
    $userId = ApiResponse::validateToken();
    
    if ($action === 'user') {
      $stmt = $conn->prepare('
        SELECT b.*, s.name as serviceName, s.price as servicePrice 
        FROM bookings b 
        JOIN services s ON b.serviceId = s.id 
        WHERE b.userId = ? 
        ORDER BY b.date DESC
      ');
      $stmt->execute([$userId]);
      $bookings = $stmt->fetchAll(PDO::FETCH_ASSOC);
      ApiResponse::success($bookings, 'User bookings retrieved');
    } 
    elseif ($action === 'admin-list') {
      $userId = ApiResponse::validateToken();
      
      // Check if user is admin
      $stmt = $conn->prepare('SELECT role FROM users WHERE id = ?');
      $stmt->execute([$userId]);
      $user = $stmt->fetch(PDO::FETCH_ASSOC);
      
      if ($user['role'] !== 'admin') {
        ApiResponse::error('Unauthorized access', 403);
      }

      $stmt = $conn->prepare('
        SELECT b.*, s.name as serviceName, u.name as userName, u.email as userEmail, u.phone as userPhone
        FROM bookings b 
        JOIN services s ON b.serviceId = s.id 
        JOIN users u ON b.userId = u.id 
        ORDER BY b.date DESC
      ');
      $stmt->execute();
      $bookings = $stmt->fetchAll(PDO::FETCH_ASSOC);
      ApiResponse::success($bookings, 'All bookings retrieved');
    } 
    elseif ($id) {
      $stmt = $conn->prepare('SELECT b.*, s.name as serviceName FROM bookings b JOIN services s ON b.serviceId = s.id WHERE b.id = ? AND b.userId = ?');
      $stmt->execute([$id, $userId]);
      $booking = $stmt->fetch(PDO::FETCH_ASSOC);
      
      if (!$booking) {
        ApiResponse::error('Booking not found', 404);
      }
      ApiResponse::success($booking);
    }
  } 
  elseif ($method === 'POST') {
    $userId = ApiResponse::validateToken();
    $data = json_decode(file_get_contents('php://input'), true);

    // Validate required fields
    if (!$data['serviceId'] || !$data['date'] || !$data['time'] || !$data['address']) {
      ApiResponse::error('Missing required fields', 400);
    }

    // Validate date is not in the past
    if (strtotime($data['date']) < strtotime(date('Y-m-d'))) {
      ApiResponse::error('Booking date cannot be in the past', 400);
    }

    $stmt = $conn->prepare('SELECT price FROM services WHERE id = ? AND status = ?');
    $stmt->execute([$data['serviceId'], 'active']);
    $service = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$service) {
      ApiResponse::error('Service not found or inactive', 404);
    }

    $stmt = $conn->prepare('
      INSERT INTO bookings (userId, serviceId, date, time, address, notes, totalPrice, status) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ');
    $stmt->execute([
      $userId,
      $data['serviceId'],
      $data['date'],
      $data['time'],
      $data['address'],
      $data['notes'] ?? '',
      $service['price'],
      'pending'
    ]);

    $bookingId = $conn->lastInsertId();
    ApiResponse::success(['id' => $bookingId, 'status' => 'pending'], 'Booking created successfully', 201);
  }
  elseif ($method === 'PUT') {
    $userId = ApiResponse::validateToken();
    $data = json_decode(file_get_contents('php://input'), true);

    if (!$id) {
      ApiResponse::error('Booking ID required', 400);
    }

    // Verify booking belongs to user
    $stmt = $conn->prepare('SELECT userId FROM bookings WHERE id = ?');
    $stmt->execute([$id]);
    $booking = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$booking || $booking['userId'] !== $userId) {
      ApiResponse::error('Unauthorized', 403);
    }

    if (isset($data['status'])) {
      $stmt = $conn->prepare('UPDATE bookings SET status = ? WHERE id = ?');
      $stmt->execute([$data['status'], $id]);
    }

    ApiResponse::success(['message' => 'Booking updated'], 'Booking updated successfully');
  }
  elseif ($method === 'DELETE') {
    $userId = ApiResponse::validateToken();

    if (!$id) {
      ApiResponse::error('Booking ID required', 400);
    }

    // Verify booking belongs to user
    $stmt = $conn->prepare('SELECT userId, status FROM bookings WHERE id = ?');
    $stmt->execute([$id]);
    $booking = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$booking || $booking['userId'] !== $userId) {
      ApiResponse::error('Unauthorized', 403);
    }

    // Only allow cancellation of pending bookings
    if ($booking['status'] !== 'pending') {
      ApiResponse::error('Cannot cancel non-pending bookings', 400);
    }

    $stmt = $conn->prepare('DELETE FROM bookings WHERE id = ?');
    $stmt->execute([$id]);

    ApiResponse::success(['message' => 'Booking cancelled'], 'Booking cancelled successfully');
  }
}
?>
