-- CleanPro Database Schema

CREATE DATABASE IF NOT EXISTS cleanpro;
USE cleanpro;

-- Users Table
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  phone VARCHAR(20),
  password VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') DEFAULT 'user',
  status ENUM('active', 'inactive') DEFAULT 'active',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_role (role)
);

-- Services Table
CREATE TABLE services (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  icon VARCHAR(50),
  category VARCHAR(50),
  price DECIMAL(10, 2) NOT NULL,
  duration INT,
  features LONGTEXT,
  image VARCHAR(255),
  status ENUM('active', 'inactive') DEFAULT 'active',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_category (category),
  INDEX idx_status (status)
);

-- Bookings Table
CREATE TABLE bookings (
  id INT PRIMARY KEY AUTO_INCREMENT,
  userId INT NOT NULL,
  serviceId INT NOT NULL,
  date DATE NOT NULL,
  time TIME NOT NULL,
  address TEXT NOT NULL,
  notes TEXT,
  status ENUM('pending', 'confirmed', 'in-progress', 'completed', 'cancelled') DEFAULT 'pending',
  totalPrice DECIMAL(10, 2),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (serviceId) REFERENCES services(id) ON DELETE RESTRICT,
  INDEX idx_userId (userId),
  INDEX idx_serviceId (serviceId),
  INDEX idx_status (status),
  INDEX idx_date (date)
);

-- Gallery Table
CREATE TABLE gallery (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(100) NOT NULL,
  description TEXT,
  image VARCHAR(255) NOT NULL,
  category VARCHAR(50),
  serviceId INT,
  displayOrder INT DEFAULT 0,
  status ENUM('active', 'inactive') DEFAULT 'active',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (serviceId) REFERENCES services(id) ON DELETE SET NULL,
  INDEX idx_category (category),
  INDEX idx_status (status)
);

-- Testimonials Table
CREATE TABLE testimonials (
  id INT PRIMARY KEY AUTO_INCREMENT,
  userId INT NOT NULL,
  serviceId INT,
  name VARCHAR(100),
  email VARCHAR(100),
  rating INT CHECK (rating >= 1 AND rating <= 5),
  comment TEXT NOT NULL,
  status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (serviceId) REFERENCES services(id) ON DELETE SET NULL,
  INDEX idx_userId (userId),
  INDEX idx_status (status),
  INDEX idx_rating (rating)
);

-- Contacts Table
CREATE TABLE contacts (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  phone VARCHAR(20),
  subject VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  status ENUM('unread', 'read', 'replied') DEFAULT 'unread',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_status (status)
);

-- Insert Sample Services
INSERT INTO services (name, description, icon, category, price, duration, features) VALUES
('Home Cleaning', 'Complete home cleaning services tailored to your needs', '🏠', 'home', 79.00, 180, 'Living room and bedroom cleaning,Kitchen deep clean,Bathroom sanitation,Floor and carpet cleaning,Window and blind cleaning,Dusting all surfaces'),
('Office Cleaning', 'Professional office maintenance for corporate spaces', '🏢', 'office', 129.00, 240, 'Desk and workstation cleaning,Floor maintenance,Restroom sanitation,Break room cleaning,Conference room setup,Trash and recycling management'),
('Deep Cleaning', 'Thorough deep cleaning services for all areas', '🧹', 'deep', 199.00, 360, 'Baseboards and trim cleaning,Wall and ceiling cleaning,Appliance interior cleaning,Light fixture cleaning,Grout and tile deep clean,Carpet shampooing'),
('Carpet Cleaning', 'Expert carpet and upholstery cleaning services', '🧶', 'carpet', 149.00, 180, 'Stain removal treatment,Odor elimination,Deep carpet cleaning,Upholstery cleaning,Area rug cleaning,Pet-safe cleaning products'),
('Window Cleaning', 'Crystal clear window cleaning for any building', '🪟', 'window', 99.00, 120, 'Interior window cleaning,Exterior window cleaning,Frame and sill cleaning,High-rise window service,Blind and shade cleaning,Streak-free guarantee'),
('Commercial Cleaning', 'Large-scale commercial and industrial cleaning', '🏭', 'commercial', 299.00, 480, 'Warehouse cleaning,Industrial space cleaning,Parking garage cleaning,Lobby and entryway cleaning,Floor care and maintenance,Custom cleaning schedules');

-- Create Admin User (password: admin123)
INSERT INTO users (name, email, phone, password, role) VALUES
('Admin User', 'admin@cleanpro.com', '+1-555-000-0000', '$2y$10$YIjlrJyUbn0/RuNwWJV5/.6Z5C0F5XqJqJqJq6Z5C0F5XqJqJqJq6', 'admin');
