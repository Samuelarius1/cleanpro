<?php

class Database {
  private $host = 'localhost';
  private $db = 'cleanpro';
  private $user = 'root';
  private $password = '';
  private $port = 3306;
  
  private $conn;

  public function connect() {
    try {
      $dsn = 'mysql:host=' . $this->host . ';port=' . $this->port . ';dbname=' . $this->db . ';charset=utf8mb4';
      
      $this->conn = new PDO(
        $dsn,
        $this->user,
        $this->password,
        array(
          PDO::ATTR_PERSISTENT => false,
          PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
          PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
        )
      );

      return $this->conn;
    } catch (PDOException $e) {
      die('Connection Error: ' . $e->getMessage());
    }
  }

  public function getConnection() {
    return $this->conn;
  }
}
?>
