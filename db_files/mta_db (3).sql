-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Feb 18, 2026 at 12:43 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `mta_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `about_content`
--

CREATE TABLE `about_content` (
  `id` int(11) NOT NULL DEFAULT 1,
  `hero_title` varchar(255) DEFAULT NULL,
  `hero_subtitle` text DEFAULT NULL,
  `story_title` varchar(255) DEFAULT NULL,
  `story_content_1` text DEFAULT NULL,
  `story_content_2` text DEFAULT NULL,
  `stats_projects` varchar(50) DEFAULT NULL,
  `stats_clients` varchar(50) DEFAULT NULL,
  `stats_employees` varchar(50) DEFAULT NULL,
  `mission_text` text DEFAULT NULL,
  `vision_text` text DEFAULT NULL,
  `stats_returning_clients` varchar(255) DEFAULT '+85%',
  `stats_satisfaction` varchar(255) DEFAULT '98%'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `about_content`
--

INSERT INTO `about_content` (`id`, `hero_title`, `hero_subtitle`, `story_title`, `story_content_1`, `story_content_2`, `stats_projects`, `stats_clients`, `stats_employees`, `mission_text`, `vision_text`, `stats_returning_clients`, `stats_satisfaction`) VALUES
(1, 'من نحن', 'شركة MTA Codecx هي شركة مصرية رائدة في مجال تطوير البرمجيات والحلول الذكية', 'رحلة من الشغف والإبداع', 'بدأت رحلتنا في عام 2014 بفريق صغير من المطورين الشغوفين بالتكنولوجيا. كان هدفنا واضحاً منذ البداية: تقديم حلول برمجية عالية الجودة تساعد الشركات على النمو والتميز في العالم الرقمي.', 'اليوم، نفخر بأننا أصبحنا واحدة من الشركات الرائدة في مجال البرمجة في مصر والمنطقة العربية، مع فريق يضم أكثر من 30 مطوراً ومصمماً محترفاً.', '+100', '+50', '+30', 'نسعى لتمكين الشركات والمؤسسات من تحقيق أهدافها الرقمية من خلال تقديم حلول برمجية مبتكرة وعالية الجودة، مع الحفاظ على أعلى معايير الاحترافية والشفافية في التعامل.', 'أن نكون الشريك التقني الأول والأكثر موثوقية في المنطقة العربية، ونساهم في بناء مستقبل رقمي أفضل للأعمال والمجتمعات.', '+85%', '98%');

-- --------------------------------------------------------

--
-- Table structure for table `about_milestones`
--

CREATE TABLE `about_milestones` (
  `id` int(11) NOT NULL,
  `year` varchar(10) DEFAULT NULL,
  `title` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `about_milestones`
--

INSERT INTO `about_milestones` (`id`, `year`, `title`, `description`) VALUES
(1, '2014', 'تأسيس الشركة', 'بداية رحلتنا في عالم البرمجة'),
(2, '2016', 'أول 20 عميل', 'توسيع قاعدة عملائنا'),
(3, '2018', 'إطلاق قسم AI', 'دخول عالم الذكاء الاصطناعي'),
(4, '2020', '100+ مشروع', 'تجاوز حاجز المئة مشروع'),
(5, '2024', 'التوسع الإقليمي', 'خدمة عملاء في المنطقة العربية');

-- --------------------------------------------------------

--
-- Table structure for table `about_values`
--

CREATE TABLE `about_values` (
  `id` int(11) NOT NULL,
  `icon` varchar(50) DEFAULT NULL,
  `title` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `about_values`
--

INSERT INTO `about_values` (`id`, `icon`, `title`, `description`) VALUES
(1, 'Lightbulb', 'الابتكار', 'نسعى دائماً لاستخدام أحدث التقنيات وأكثر الحلول إبداعاً.'),
(2, 'Heart', 'الشغف', 'نحب ما نفعله ونضع كل طاقتنا في كل مشروع نعمل عليه.'),
(3, 'Users', 'العمل الجماعي', 'نؤمن بقوة الفريق ونعمل معاً لتحقيق أفضل النتائج.'),
(4, 'Award', 'الجودة', 'نلتزم بأعلى معايير الجودة في كل ما نقدمه.');

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` int(11) NOT NULL,
  `title` varchar(200) NOT NULL,
  `department` varchar(100) NOT NULL,
  `location` varchar(100) NOT NULL,
  `type` varchar(50) NOT NULL DEFAULT 'دوام كامل',
  `experience` varchar(50) NOT NULL,
  `description` text NOT NULL,
  `requirements` text DEFAULT NULL,
  `responsibilities` text DEFAULT NULL,
  `benefits` text DEFAULT NULL,
  `status` enum('active','inactive','closed') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `jobs`
--

INSERT INTO `jobs` (`id`, `title`, `department`, `location`, `type`, `experience`, `description`, `requirements`, `responsibilities`, `benefits`, `status`, `created_at`, `updated_at`) VALUES
(1, 'مطور React.js2', 'تطوير الويب', 'القاهرة، مصر', 'دوام كامل', '3', 'نبحث عن مطور React.js محترف للانضمام إلى فريقنا وتطوير تطبيقات ويب حديثة.', 'خبرة فى reactks', 'العمل مع الفريق', 'تأمين صحي', 'active', '2026-02-18 10:23:30', '2026-02-18 10:23:40');

-- --------------------------------------------------------

--
-- Table structure for table `partners`
--

CREATE TABLE `partners` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `logo_url` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `partners`
--

INSERT INTO `partners` (`id`, `name`, `logo_url`, `created_at`) VALUES
(1, 'Test Partner', '/uploads/partners/partner-1770720546861-546204026.webp', '2026-02-09 13:57:35'),
(6, '324', '/uploads/partners/partner-1770719373901-538385914.png', '2026-02-10 10:29:33');

-- --------------------------------------------------------

--
-- Table structure for table `projects`
--

CREATE TABLE `projects` (
  `id` int(11) NOT NULL,
  `title` varchar(200) NOT NULL,
  `description` text NOT NULL,
  `content` longtext DEFAULT NULL,
  `category` varchar(50) NOT NULL,
  `technologies` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`technologies`)),
  `image_url` varchar(500) DEFAULT NULL,
  `details_url` varchar(500) DEFAULT NULL,
  `featured` tinyint(1) DEFAULT 0,
  `status` enum('active','inactive','deleted') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `color` varchar(100) DEFAULT 'from-blue-500 to-cyan-500'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `projects`
--

INSERT INTO `projects` (`id`, `title`, `description`, `content`, `category`, `technologies`, `image_url`, `details_url`, `featured`, `status`, `created_at`, `updated_at`, `color`) VALUES
(1, 'نظام تحليل البيانات', 'نظام متقدم لتحليل البيانات باستخدام تقنيات الذكاء الاصطناعي وتعلم الآلة', NULL, 'Artificial Intelligence', '[\"Python\",\"TensorFlow\",\"Power BI\",\"Pandas\",\"NumPy\"]', '/uploads/image-1771408992713-247547909.jpg', '/projects/data-analysis', 1, 'active', '2026-02-17 11:16:49', '2026-02-18 10:03:12', 'from-orange-500 to-yellow-500'),
(2, 'تطبيق توصيل الطعام', 'تطبيق موبايل حديث لتوصيل الطعام مع واجهة مستخدم سلسة وميزات تتبع مباشرة', NULL, 'Mobile Applications', '[\"React Native\",\"Firebase\",\"Maps API\",\"Node.js\"]', '/images/food-delivery.jpg', '/projects/food-delivery', 1, 'active', '2026-02-17 11:16:49', '2026-02-18 09:10:07', 'from-purple-500 to-pink-500'),
(3, 'منصة التجارة الإلكترونية', 'منصة تجارة إلكترونية متكاملة مع نظام دفع آمن وإدارة المخزون', NULL, 'Web Applications', '[\"React\", \"Node.js\", \"MongoDB\", \"Stripe API\"]', '/images/ecommerce.jpg', '/projects/ecommerce', 1, 'active', '2026-02-17 11:16:49', '2026-02-17 11:16:49', 'from-blue-500 to-cyan-500'),
(4, 'نظام إدارة المستشفيات', 'نظام شامل لإدارة المستشفيات يشمل المرضى والأطباق والمواعيد', NULL, 'Management Systems', '[\"Angular\", \"Spring Boot\", \"MySQL\", \"Docker\"]', '/images/hospital-management.jpg', '/projects/hospital-management', 0, 'active', '2026-02-17 11:16:49', '2026-02-17 11:16:49', 'from-blue-500 to-cyan-500'),
(5, 'تطبيق تعليمي تفاعلي', 'تطبيق موبايل للتعليم التفاعلي مع دروس فيديو واختبارات', NULL, 'Mobile Applications', '[\"Flutter\", \"Firebase\", \"YouTube API\", \"Dart\"]', '/images/educational-app.jpg', '/projects/educational-app', 0, 'active', '2026-02-17 11:16:49', '2026-02-17 11:16:49', 'from-blue-500 to-cyan-500'),
(6, 'محرك توصيات الذكاء الاصطناعي', 'محرك ذكاء اصطناعي للتنبؤات والتوصيات بناءً على سلوك المستخدم', NULL, 'Artificial Intelligence', '[\"Python\", \"Scikit-learn\", \"TensorFlow\", \"Redis\"]', '/images/ai-recommendation.jpg', '/projects/ai-recommendation', 0, 'active', '2026-02-17 11:16:49', '2026-02-17 11:16:49', 'from-blue-500 to-cyan-500'),
(7, 'نظام إدارة المشاريع', 'نظام متقدم لإدارة المشاريع مع تتبع المهام والتقارير', NULL, 'Management Systems', '[\"Vue.js\", \"Express.js\", \"PostgreSQL\", \"Socket.io\"]', '/images/project-management.jpg', '/projects/project-management', 1, 'active', '2026-02-17 11:16:49', '2026-02-17 11:16:49', 'from-blue-500 to-cyan-500'),
(8, 'بوابة حكومية إلكترونية', 'بوابة حكومية متكاملة لتقديم الخدمات للمواطنين', NULL, 'Web Applications', '[\"React\", \"Next.js\", \"TypeScript\", \"PostgreSQL\"]', '/images/government-portal.jpg', '/projects/government-portal', 0, 'active', '2026-02-17 11:16:49', '2026-02-17 11:16:49', 'from-blue-500 to-cyan-500'),
(9, 'تطبيق تواصل اجتماعي', 'تطبيق موبايل للتواصل الاجتماعي مع ميزات الدردشة ومشاركة المحتوى', NULL, 'Mobile Applications', '[\"React Native\", \"Socket.io\", \"MongoDB\", \"Redux\"]', '/images/social-app.jpg', '/projects/social-app', 0, 'active', '2026-02-17 11:16:49', '2026-02-17 11:16:49', 'from-blue-500 to-cyan-500'),
(10, 'نظام ذكاء أعمال', 'نظام متكامل لذكاء الأعمال وتحليل البيانات المالية', NULL, 'Artificial Intelligence', '[\"Python\", \"Pandas\", \"NumPy\", \"Matplotlib\", \"Scikit-learn\"]', '/images/business-intelligence.jpg', '/projects/business-intelligence', 0, 'active', '2026-02-17 11:16:49', '2026-02-17 11:16:49', 'from-blue-500 to-cyan-500'),
(11, 'منصة تعليم عبر الإنترنت', 'منصة تعليمية عبر الإنترنت مع فصول افتراضية ونظام اختبارات', NULL, 'Web Applications', '[\"Angular\", \"Node.js\", \"MySQL\", \"WebRTC\"]', '/images/online-learning.jpg', '/projects/online-learning', 0, 'active', '2026-02-17 11:16:49', '2026-02-17 11:16:49', 'from-blue-500 to-cyan-500'),
(12, 'نظام إدارة الموارد البشرية', 'نظام متقدم لإدارة الموارد البشرية والموظفين', NULL, 'Management Systems', '[\"React\", \"Spring Boot\", \"PostgreSQL\", \"JWT\"]', '/images/hr-management.jpg', '/projects/hr-management', 0, 'active', '2026-02-17 11:16:49', '2026-02-17 11:16:49', 'from-blue-500 to-cyan-500');

-- --------------------------------------------------------

--
-- Table structure for table `project_images`
--

CREATE TABLE `project_images` (
  `id` int(11) NOT NULL,
  `project_id` int(11) NOT NULL,
  `image_url` varchar(500) NOT NULL,
  `alt_text` varchar(200) DEFAULT NULL,
  `is_primary` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `project_images`
--

INSERT INTO `project_images` (`id`, `project_id`, `image_url`, `alt_text`, `is_primary`, `created_at`) VALUES
(1, 1, '/images/data-analysis-1.jpg', 'واجهة نظام تحليل البيانات', 1, '2026-02-17 11:17:04'),
(2, 1, '/images/data-analysis-2.jpg', 'رسوم بيانية للتحليل', 0, '2026-02-17 11:17:04'),
(3, 2, '/images/food-delivery-1.jpg', 'واجهة تطبيق توصيل الطعام', 1, '2026-02-17 11:17:04'),
(4, 2, '/images/food-delivery-2.jpg', 'تتبع الطلب', 0, '2026-02-17 11:17:04'),
(5, 3, '/images/ecommerce-1.jpg', 'صفحة المنتجات', 1, '2026-02-17 11:17:04'),
(6, 3, '/images/ecommerce-2.jpg', 'سلة التسوق', 0, '2026-02-17 11:17:04');

-- --------------------------------------------------------

--
-- Table structure for table `project_technologies`
--

CREATE TABLE `project_technologies` (
  `id` int(11) NOT NULL,
  `project_id` int(11) NOT NULL,
  `technology_name` varchar(50) NOT NULL,
  `technology_category` varchar(50) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `project_technologies`
--

INSERT INTO `project_technologies` (`id`, `project_id`, `technology_name`, `technology_category`, `created_at`) VALUES
(1, 1, 'Python', 'Programming Language', '2026-02-17 11:17:04'),
(2, 1, 'TensorFlow', 'AI/ML Framework', '2026-02-17 11:17:04'),
(3, 1, 'Power BI', 'Visualization', '2026-02-17 11:17:04'),
(4, 1, 'Pandas', 'Data Processing', '2026-02-17 11:17:04'),
(5, 1, 'NumPy', 'Data Processing', '2026-02-17 11:17:04'),
(6, 2, 'React Native', 'Mobile Framework', '2026-02-17 11:17:04'),
(7, 2, 'Firebase', 'Backend', '2026-02-17 11:17:04'),
(8, 2, 'Maps API', 'API', '2026-02-17 11:17:04'),
(9, 2, 'Node.js', 'Runtime', '2026-02-17 11:17:04'),
(10, 3, 'React', 'Frontend Framework', '2026-02-17 11:17:04'),
(11, 3, 'Node.js', 'Runtime', '2026-02-17 11:17:04'),
(12, 3, 'MongoDB', 'Database', '2026-02-17 11:17:04'),
(13, 3, 'Stripe API', 'Payment', '2026-02-17 11:17:04');

-- --------------------------------------------------------

--
-- Table structure for table `services`
--

CREATE TABLE `services` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `icon` varchar(50) DEFAULT 'Globe',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `features` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`features`)),
  `full_content` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `services`
--

INSERT INTO `services` (`id`, `title`, `description`, `icon`, `created_at`, `features`, `full_content`) VALUES
(1, 'تطوير الويب', 'مواقع وتطبيقات ويب احترافية بأحدث التقنيات مع تصميم متجاوب وأداء عالي.', 'Globe', '2026-02-09 13:47:19', '[\"ميزة 1\",\"ميزة 2\",\"ميزة 3\",\"ميزة 4\"]', NULL),
(2, 'تطبيقات الموبايل', 'تطبيقات iOS و Android أصلية وهجينة بتجربة مستخدم استثنائية.', 'Smartphone', '2026-02-09 13:47:19', '[\"ميزة 1\",\"ميزة 2\",\"ميزة 3\",\"ميزة 4\"]', NULL),
(3, 'الذكاء الاصطناعي', 'حلول ذكية مدعومة بتقنيات التعلم الآلي لتحسين العمليات واتخاذ القرارات.', 'Brain', '2026-02-09 13:47:19', '[\"ميزة 1\",\"ميزة 2\",\"ميزة 3\",\"ميزة 4\"]', NULL),
(4, 'تصميم UI/UX', 'تصميم واجهات مستخدم جذابة وتجربة استخدام سلسة تزيد من تفاعل المستخدمين.', 'Palette', '2026-02-09 13:47:19', '[\"ميزة 1\",\"ميزة 2\",\"ميزة 3\",\"ميزة 4\"]', NULL),
(5, 'أنظمة إدارة البيانات', 'قواعد بيانات متقدمة وأنظمة إدارة محتوى مخصصة لاحتياجاتك.', 'Database', '2026-02-09 13:47:19', '[\"ميزة 1\",\"ميزة 2\",\"ميزة 3\",\"ميزة 4\"]', NULL),
(6, 'الأمن السيبراني', 'حماية متكاملة لبياناتك وأنظمتك من التهديدات الإلكترونية.', 'Shield', '2026-02-09 13:47:19', '[\"ميزة 1\",\"ميزة 2\",\"ميزة 3\",\"ميزة 4\"]', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `settings`
--

CREATE TABLE `settings` (
  `id` int(11) NOT NULL DEFAULT 1,
  `site_name` varchar(255) DEFAULT 'MTA Codecx',
  `footer_description_ar` text DEFAULT NULL,
  `address_ar` varchar(255) DEFAULT NULL,
  `phone` varchar(50) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `facebook_url` varchar(255) DEFAULT NULL,
  `twitter_url` varchar(255) DEFAULT NULL,
  `linkedin_url` varchar(255) DEFAULT NULL,
  `instagram_url` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `settings`
--

INSERT INTO `settings` (`id`, `site_name`, `footer_description_ar`, `address_ar`, `phone`, `email`, `facebook_url`, `twitter_url`, `linkedin_url`, `instagram_url`) VALUES
(1, 'MTA Codecx', 'شركة مصرية رائدة في مجال البرمجة والحلول الذكية نقدم خدمات تقنية متكاملة لتحويل أفكارك إلى واقع رقمي.', 'مصر - القاهرة', '+20 123 456 7890', 'info@mtacodecx.com', NULL, NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `tasks`
--

CREATE TABLE `tasks` (
  `id` int(11) NOT NULL,
  `project_id` int(11) DEFAULT NULL,
  `title` varchar(200) NOT NULL,
  `description` text DEFAULT NULL,
  `status` enum('pending','in_progress','completed') DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `testimonials`
--

CREATE TABLE `testimonials` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `role` varchar(255) DEFAULT NULL,
  `content` text DEFAULT NULL,
  `rating` int(11) DEFAULT 5,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `image_url` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `testimonials`
--

INSERT INTO `testimonials` (`id`, `name`, `role`, `content`, `rating`, `created_at`, `image_url`) VALUES
(1, 'أحمد محمد', 'مدير شركة التجارة الإلكترونية', 'فريق MTA Codecx قدم لنا منصة تجارة إلكترونية متكاملة ساهمت في مضاعفة مبيعاتنا. احترافية عالية والتزام تام بالمواعيد.', 5, '2026-02-09 13:52:56', NULL),
(2, 'سارة أحمد', 'مؤسسة تطبيق توصيل', 'تعاون رائع منذ البداية! فهموا رؤيتنا وحولوها إلى تطبيق موبايل مذهل. أنصح بشدة بالتعامل معهم.', 5, '2026-02-09 13:52:56', NULL),
(3, 'محمد علي', 'مدير تقنية المعلومات', 'الحلول الذكية التي قدموها لنا وفرت علينا ساعات من العمل اليدوي. فريق محترف ودعم فني ممتاز.', 5, '2026-02-09 13:52:56', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `username` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `role` enum('admin','user') DEFAULT 'user',
  `status` enum('active','inactive') DEFAULT 'active',
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `email`, `role`, `status`, `password`, `created_at`, `updated_at`) VALUES
(1, 'admin', 'admin@mta.com', 'admin', 'active', '$2a$10$yBgXQZfh0/0Q40U0hYLUve/MaRtsm./s/hgMzjwazeyQgZRxTvy5a', '2026-02-09 13:18:05', '2026-02-16 10:02:50'),
(2, 'ahmed', 'ahmed@aa.com', 'user', 'active', '$2a$10$MYayPQW8jjd7wgx/Vdy9bO7sMU5.tiHjUfsZp04IYAe.CzjVygsgW', '2026-02-09 13:32:12', '2026-02-09 13:32:30');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `about_content`
--
ALTER TABLE `about_content`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `about_milestones`
--
ALTER TABLE `about_milestones`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `about_values`
--
ALTER TABLE `about_values`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_department` (`department`),
  ADD KEY `idx_status` (`status`),
  ADD KEY `idx_location` (`location`);

--
-- Indexes for table `partners`
--
ALTER TABLE `partners`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `projects`
--
ALTER TABLE `projects`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_category` (`category`),
  ADD KEY `idx_status` (`status`),
  ADD KEY `idx_featured` (`featured`);

--
-- Indexes for table `project_images`
--
ALTER TABLE `project_images`
  ADD PRIMARY KEY (`id`),
  ADD KEY `project_id` (`project_id`);

--
-- Indexes for table `project_technologies`
--
ALTER TABLE `project_technologies`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_project_tech` (`project_id`,`technology_name`);

--
-- Indexes for table `services`
--
ALTER TABLE `services`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `settings`
--
ALTER TABLE `settings`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `tasks`
--
ALTER TABLE `tasks`
  ADD PRIMARY KEY (`id`),
  ADD KEY `project_id` (`project_id`);

--
-- Indexes for table `testimonials`
--
ALTER TABLE `testimonials`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `about_milestones`
--
ALTER TABLE `about_milestones`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `about_values`
--
ALTER TABLE `about_values`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `partners`
--
ALTER TABLE `partners`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `projects`
--
ALTER TABLE `projects`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `project_images`
--
ALTER TABLE `project_images`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `project_technologies`
--
ALTER TABLE `project_technologies`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `services`
--
ALTER TABLE `services`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `tasks`
--
ALTER TABLE `tasks`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `testimonials`
--
ALTER TABLE `testimonials`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `project_images`
--
ALTER TABLE `project_images`
  ADD CONSTRAINT `project_images_ibfk_1` FOREIGN KEY (`project_id`) REFERENCES `projects` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `project_technologies`
--
ALTER TABLE `project_technologies`
  ADD CONSTRAINT `project_technologies_ibfk_1` FOREIGN KEY (`project_id`) REFERENCES `projects` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `tasks`
--
ALTER TABLE `tasks`
  ADD CONSTRAINT `tasks_ibfk_1` FOREIGN KEY (`project_id`) REFERENCES `projects` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
