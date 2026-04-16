-- Add color column to projects table
ALTER TABLE projects ADD COLUMN color VARCHAR(100) DEFAULT 'from-blue-500 to-cyan-500';
