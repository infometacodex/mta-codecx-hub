ALTER TABLE projects ADD COLUMN content TEXT;
ALTER TABLE projects ADD COLUMN gallery JSON;
ALTER TABLE projects ADD COLUMN additional_links JSON;
ALTER TABLE projects ADD COLUMN username VARCHAR(100);
ALTER TABLE projects ADD COLUMN password VARCHAR(255);
