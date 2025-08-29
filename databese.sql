CREATE DATABASE user_auth;

USE user_auth;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,     
    name VARCHAR(100) NOT NULL,            
    email VARCHAR(100) UNIQUE NOT NULL,     
    password VARCHAR(255) NOT NULL,         
    role ENUM('Admin', 'User', 'Guest') NOT NULL, 
    date_registered TIMESTAMP DEFAULT CURRENT_TIMESTAMP 
);