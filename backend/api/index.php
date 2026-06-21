<?php

// Enable CORS and headers
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(200);
  exit;
}

// Include necessary files
require_once '../config/Database.php';
require_once '../helpers/ApiResponse.php';

// Get the request path and method
$requestUri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$requestUri = str_replace('/api/', '', $requestUri);
$parts = explode('/', trim($requestUri, '/'));

$method = $_SERVER['REQUEST_METHOD'];
$endpoint = $parts[0] ?? '';
$action = $parts[1] ?? '';
$id = $parts[2] ?? '';

// Route handlers
switch ($endpoint) {
  case 'auth':
    require_once '../routes/auth.php';
    handleAuthRoute($method, $action);
    break;

  case 'services':
    require_once '../routes/services.php';
    handleServicesRoute($method, $action, $id);
    break;

  case 'bookings':
    require_once '../routes/bookings.php';
    handleBookingsRoute($method, $action, $id);
    break;

  case 'gallery':
    require_once '../routes/gallery.php';
    handleGalleryRoute($method, $action, $id);
    break;

  case 'testimonials':
    require_once '../routes/testimonials.php';
    handleTestimonialsRoute($method, $action, $id);
    break;

  case 'contacts':
    require_once '../routes/contacts.php';
    handleContactsRoute($method, $action, $id);
    break;

  case 'users':
    require_once '../routes/users.php';
    handleUsersRoute($method, $action, $id);
    break;

  default:
    echo ApiResponse::error('Endpoint not found', 404);
    break;
}
?>
