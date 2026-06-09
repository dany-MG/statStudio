DROP DATABASE IF EXISTS statstudio;
CREATE DATABASE statstudio;
USE statstudio;
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) NOT NULL,
    pass VARCHAR(255) NOT NULL
);

INSERT INTO users (username, pass) VALUES ('admin', '1234');

