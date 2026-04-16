-- Migration: Add content column to projects table
-- Run this query to add the content field for project details

ALTER TABLE projects ADD COLUMN content LONGTEXT DEFAULT NULL AFTER description;
