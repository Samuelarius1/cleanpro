<?php

/**
 * CleanPro Database Setup Script
 * Run this file to automatically create the database and tables
 * Access it via: http://localhost/cleanpro/backend/setup.php
 */

echo "<!DOCTYPE html>
<html>
<head>
  <title>CleanPro Setup</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 40px; background: #f5f5f5; }
    .container { background: white; padding: 30px; border-radius: 8px; max-width: 600px; margin: 0 auto; }
    h1 { color: #C2185B; }
    .success { color: #28a745; }
    .error { color: #dc3545; }
    .info { color: #0066cc; background: #e7f3ff; padding: 10px; border-radius: 4px; margin: 10px 0; }
  </style>
</head>
<body>
  <div class='container'>
    <h1>CleanPro Database Setup</h1>";

try {
  // Database connection
  $host = 'localhost';
  $user = 'root';
  $password = '';
  $port = 3306;

  // Connect without database first
  $conn = new PDO(
    "mysql:host=$host;port=$port",
    $user,
    $password,
    [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
  );

  // Read and execute SQL file
  $sqlFile = __DIR__ . '/database/cleanpro.sql';
  
  if (!file_exists($sqlFile)) {
    throw new Exception('SQL file not found at: ' . $sqlFile);
  }

  $sql = file_get_contents($sqlFile);
  
  // Split statements and execute
  $statements = array_filter(
    array_map('trim', preg_split('/;/', $sql)),
    function($s) { return !empty($s) && substr($s, 0, 2) !== '--'; }
  );

  foreach ($statements as $statement) {
    if (trim($statement) !== '') {
      $conn->exec($statement . ';');
    }
  }

  echo "<p class='success'>✓ Database and tables created successfully!</p>";
  echo "<div class='info'>
    <strong>Default Admin Credentials:</strong><br>
    Email: admin@cleanpro.com<br>
    Password: admin123<br>
    <strong>IMPORTANT:</strong> Change these credentials after login!
  </div>";
  
  echo "<p class='info'>
    <strong>Database Configuration:</strong><br>
    Host: localhost<br>
    Database: cleanpro<br>
    User: root<br>
    Password: (empty)<br>
  </p>";

  echo "<p><strong>Next Steps:</strong></p>
  <ol>
    <li>Update the database credentials in <code>backend/config/Database.php</code> if needed</li>
    <li>Update the secret key in <code>backend/helpers/ApiResponse.php</code> for production</li>
    <li>Place the backend folder at <code>http://localhost/cleanpro/backend/api/</code></li>
    <li>Access the React frontend and start booking services!</li>
  </ol>";

} catch (PDOException $e) {
  echo "<p class='error'>Database Error: " . htmlspecialchars($e->getMessage()) . "</p>";
  echo "<p class='info'>
    <strong>Troubleshooting:</strong><br>
    1. Ensure MySQL is running<br>
    2. Verify credentials in this file<br>
    3. Check that port 3306 is accessible<br>
  </p>";
} catch (Exception $e) {
  echo "<p class='error'>Error: " . htmlspecialchars($e->getMessage()) . "</p>";
}

echo "  </div>
</body>
</html>";
?>
