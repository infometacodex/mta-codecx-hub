-- Migration: Create jobs table for career opportunities

CREATE TABLE IF NOT EXISTS jobs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  department VARCHAR(100) NOT NULL,
  location VARCHAR(100) NOT NULL,
  type VARCHAR(50) NOT NULL DEFAULT 'دوام كامل',
  experience VARCHAR(50) NOT NULL,
  description TEXT NOT NULL,
  requirements TEXT,
  responsibilities TEXT,
  benefits TEXT,
  status ENUM('active', 'inactive', 'closed') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_department (department),
  INDEX idx_status (status),
  INDEX idx_location (location)
);

-- Insert sample job listings
INSERT INTO jobs (title, department, location, type, experience, description, requirements, responsibilities, benefits) VALUES 
('مطور React.js', 'تطوير الويب', 'القاهرة، مصر', 'دوام كامل', '3+ سنوات', 
'نبحث عن مطور React.js محترف للانضمام إلى فريقنا وتطوير تطبيقات ويب حديثة.', 
'- خبرة 3+ سنوات في تطوير React.js\n- إتقان JavaScript/TypeScript\n- معرفة بـ Redux أو Context API\n- خبرة في Tailwind CSS أو Material UI',
'- تطوير وصيانة واجهات المستخدم\n- العمل مع فريق Backend\n- كتابة كود نظيف وقابل للاختبار',
'- راتب تنافسي\n- تأمين صحي\n- فرصة للعمل عن بُعد'),

('مطور تطبيقات موبايل', 'تطوير الموبايل', 'القاهرة، مصر', 'دوام كامل', '2+ سنوات',
'نبحث عن مطور تطبيقات موبايل لتطوير تطبيقات iOS و Android باستخدام React Native أو Flutter.',
'- خبرة 2+ سنوات في React Native أو Flutter\n- معرفة بـ Firebase\n- خبرة في APIs و RESTful services',
'- تطوير تطبيقات موبايل متكاملة\n- نشر التطبيقات على App Store و Google Play',
'- راتب ممتاز\n- بيئة عمل مرنة\n- دورات تدريبية'),

('مهندس DevOps', 'البنية التحتية', 'عن بُعد', 'دوام كامل', '4+ سنوات',
'نبحث عن مهندس DevOps لإدارة البنية التحتية السحابية وأتمتة عمليات النشر.',
'- خبرة 4+ سنوات في DevOps\n- إتقان Docker و Kubernetes\n- معرفة بـ AWS أو Azure\n- خبرة في CI/CD pipelines',
'- إدارة البنية التحتية السحابية\n- أتمتة عمليات النشر\n- مراقبة الأداء والأمان',
'- عمل عن بُعد بالكامل\n- راتب مغرٍ\n- تأمين صحي شامل'),

('مصمم UI/UX', 'التصميم', 'القاهرة، مصر', 'دوام كامل', '2+ سنوات',
'نبحث عن مصمم UI/UX مبدع لتصميم واجهات مستخدم جذابة وتجربة استخدام متميزة.',
'- خبرة 2+ سنوات في UI/UX Design\n- إتقان Figma أو Adobe XD\n- فهم عميق لـ User Experience\n- معرفة بتصميم Mobile First',
'- تصميم واجهات المستخدم\n- إجراء أبحاث المستخدم\n- إنشاء Prototypes و Wireframes',
'- بيئة إبداعية\n- راتب تنافسي\n- إجازات مدفوعة'),

('مهندس ذكاء اصطناعي', 'الذكاء الاصطناعي', 'القاهرة / عن بُعد', 'دوام كامل', '3+ سنوات',
'نبحث عن مهندس AI لتطوير وتنفيذ حلول التعلم الآلي والذكاء الاصطناعي.',
'- خبرة 3+ سنوات في AI/ML\n- إتقان Python\n- معرفة بـ TensorFlow أو PyTorch\n- خبرة في Data Processing',
'- تطوير نماذج تعلم آلي\n- معالجة وتحليل البيانات\n- تحسين أداء النماذج',
'- راتب ممتاز\n- فرصة للعمل عن بُعد\n- مشاريع تقنية متقدمة');
