CREATE DATABASE store_rating_db;

USE store_rating_db;

CREATE TABLE users(
    id INT PRIMARY KEY AUTO_INCREMENT,

    name VARCHAR(60) NOT NULL,

    email VARCHAR(100) UNIQUE NOT NULL,

    password VARCHAR(255) NOT NULL,

    address VARCHAR(400),

    role ENUM('ADMIN','USER','OWNER')
    DEFAULT 'USER',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE stores(
    id INT PRIMARY KEY AUTO_INCREMENT,

    name VARCHAR(100) NOT NULL,

    email VARCHAR(100) NOT NULL,

    address VARCHAR(400),

    owner_id INT UNIQUE,

    FOREIGN KEY(owner_id)
    REFERENCES users(id)
    ON DELETE CASCADE
);

CREATE TABLE ratings(
    id INT PRIMARY KEY AUTO_INCREMENT,

    user_id INT NOT NULL,

    store_id INT NOT NULL,

    rating INT NOT NULL CHECK(rating BETWEEN 1 AND 5),

    UNIQUE(user_id,store_id),

    FOREIGN KEY(user_id)
    REFERENCES users(id)
    ON DELETE CASCADE,

    FOREIGN KEY(store_id)
    REFERENCES stores(id)
    ON DELETE CASCADE
);