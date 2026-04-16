-- Migration: Add username, password, and show_password columns to projects table
-- Run this query to add authentication fields for projects

ALTER TABLE projects ADD COLUMN username VARCHAR(100) DEFAULT NULL AFTER additional_links;
ALTER TABLE projects ADD COLUMN password VARCHAR(255) DEFAULT NULL AFTER username;
ALTER TABLE projects ADD COLUMN show_password BOOLEAN DEFAULT FALSE AFTER password;
