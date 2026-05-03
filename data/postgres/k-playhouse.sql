CREATE DATABASE kplayhouse

CREATE TABLE auth_users (
    id varchar(100) PRIMARY KEY,
    username varchar(50) NOT NULL,
    email varchar(100) NOT NULL UNIQUE,
    password_hash varchar(300) NOT NULL,
    role varchar(10) NOT NULL
);
