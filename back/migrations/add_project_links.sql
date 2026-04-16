-- Migration: Add additional_links column to projects table
-- Run this query to add additional_links field for multiple project links

ALTER TABLE projects ADD COLUMN additional_links JSON DEFAULT NULL AFTER gallery;
