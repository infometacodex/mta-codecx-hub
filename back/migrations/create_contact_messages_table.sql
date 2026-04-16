-- Migration: Create contact_messages table

CREATE TABLE IF NOT EXISTS contact_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  phone VARCHAR(20),
  subject VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  status ENUM('new', 'read', 'replied', 'archived') DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_status (status),
  INDEX idx_created_at (created_at)
);

-- Insert sample messages for testing
INSERT INTO contact_messages (name, email, phone, subject, message, status) VALUES 
('أحمد محمد', 'ahmed@example.com', '+20 100 123 4567', 'استفسار عن خدمة', 'أريد الاستفسار عن خدمة تطوير تطبيقات الموبايل', 'new'),
('سارة علي', 'sara@example.com', NULL, 'طلب عرض سعر', 'أحتاج عرض سعر لتطوير موقع تجارة إلكترونية', 'read'),
('محمد خالد', 'mohamed@example.com', '+20 111 987 6543', 'شراكة', 'هل يمكننا التحدث عن فرصة شراكة؟', 'new');
