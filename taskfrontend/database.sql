CREATE DATABASE taskmanager;

USE taskmanager;

-- Users table
CREATE TABLE users (
  id VARCHAR(36) PRIMARY KEY,
  email VARCHAR(255) UNIQUE,
  password VARCHAR(255)
);

-- Tasks table
CREATE TABLE tasks (
  id VARCHAR(36) PRIMARY KEY,
  title VARCHAR(255),
  status BOOLEAN DEFAULT false,
  user_id VARCHAR(36),
  FOREIGN KEY (user_id) REFERENCES users(id)
);