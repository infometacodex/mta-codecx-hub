-- Migration: Add gallery column to projects table
-- Run this query to add the gallery field for multiple project images

ALTER TABLE projects ADD COLUMN gallery JSON DEFAULT NULL AFTER image_url;
