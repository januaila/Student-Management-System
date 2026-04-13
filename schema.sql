-- Create database
CREATE DATABASE IF NOT EXISTS student_db;
USE student_db;

-- Create students table
CREATE TABLE IF NOT EXISTS students (
    id         BIGINT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(100) NOT NULL,
    last_name  VARCHAR(100) NOT NULL,
    email      VARCHAR(150) NOT NULL UNIQUE,
    phone      VARCHAR(20)  NOT NULL,
    course     VARCHAR(100) NOT NULL,
    year       INT          NOT NULL CHECK (year BETWEEN 1 AND 6),
    created_at TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP    DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Sample data
INSERT INTO students (first_name, last_name, email, phone, course, year) VALUES
  ('Arjun',   'Sharma',    'arjun.sharma@example.com',    '9876543210', 'Computer Science', 2),
  ('Priya',   'Reddy',     'priya.reddy@example.com',     '9123456780', 'Information Technology', 3),
  ('Rahul',   'Nair',      'rahul.nair@example.com',      '9988776655', 'Electronics', 1),
  ('Sneha',   'Kulkarni',  'sneha.kulkarni@example.com',  '9871234560', 'Computer Science', 4),
  ('Vikram',  'Singh',     'vikram.singh@example.com',    '9765432100', 'Mechanical Engineering', 2);
