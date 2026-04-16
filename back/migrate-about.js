import db from './config/database.js';

async function migrate() {
    try {
        console.log('Starting migration...');

        const [tables] = await db.execute('SHOW TABLES');
        const tableList = tables.map(t => Object.values(t)[0]);
        console.log('Current tables:', tableList);

        if (!tableList.includes('about_content')) {
            console.log('Creating about_content table...');
            await db.execute('CREATE TABLE about_content (id INT PRIMARY KEY DEFAULT 1, hero_title VARCHAR(255), hero_subtitle TEXT, story_title VARCHAR(255), story_content_1 TEXT, story_content_2 TEXT, stats_projects VARCHAR(50), stats_clients VARCHAR(50), stats_employees VARCHAR(50), mission_text TEXT, vision_text TEXT)');
            await db.execute('INSERT INTO about_content (id, hero_title, hero_subtitle, story_title, story_content_1, story_content_2, stats_projects, stats_clients, stats_employees, mission_text, vision_text) VALUES (1, "من نحن", "شركة MTA Codecx هي شركة مصرية رائدة في مجال تطوير البرمجيات والحلول الذكية", "رحلة من الشغف والإبداع", "بدأت رحلتنا في عام 2014 بفريق صغير من المطورين الشغوفين بالتكنولوجيا. كان هدفنا واضحاً منذ البداية: تقديم حلول برمجية عالية الجودة تساعد الشركات على النمو والتميز في العالم الرقمي.", "اليوم، نفخر بأننا أصبحنا واحدة من الشركات الرائدة في مجال البرمجة في مصر والمنطقة العربية، مع فريق يضم أكثر من 30 مطوراً ومصمماً محترفاً.", "+100", "+50", "+30", "نسعى لتمكين الشركات والمؤسسات من تحقيق أهدافها الرقمية من خلال تقديم حلول برمجية مبتكرة وعالية الجودة، مع الحفاظ على أعلى معايير الاحترافية والشفافية في التعامل.", "أن نكون الشريك التقني الأول والأكثر موثوقية في المنطقة العربية، ونساهم في بناء مستقبل رقمي أفضل للأعمال والمجتمعات.")');
        }

        if (!tableList.includes('about_values')) {
            console.log('Creating about_values table...');
            await db.execute('CREATE TABLE about_values (id INT AUTO_INCREMENT PRIMARY KEY, icon VARCHAR(50), title VARCHAR(255), description TEXT)');
            await db.execute('INSERT INTO about_values (icon, title, description) VALUES ("Lightbulb", "الابتكار", "نسعى دائماً لاستخدام أحدث التقنيات وأكثر الحلول إبداعاً."), ("Heart", "الشغف", "نحب ما نفعله ونضع كل طاقتنا في كل مشروع نعمل عليه."), ("Users", "العمل الجماعي", "نؤمن بقوة الفريق ونعمل معاً لتحقيق أفضل النتائج."), ("Award", "الجودة", "نلتزم بأعلى معايير الجودة في كل ما نقدمه.")');
        }

        if (!tableList.includes('about_milestones')) {
            console.log('Creating about_milestones table...');
            await db.execute('CREATE TABLE about_milestones (id INT AUTO_INCREMENT PRIMARY KEY, year VARCHAR(10), title VARCHAR(255), description TEXT)');
            await db.execute('INSERT INTO about_milestones (year, title, description) VALUES ("2014", "تأسيس الشركة", "بداية رحلتنا في عالم البرمجة"), ("2016", "أول 20 عميل", "توسيع قاعدة عملائنا"), ("2018", "إطلاق قسم AI", "دخول عالم الذكاء الاصطناعي"), ("2020", "100+ مشروع", "تجاوز حاجز المئة مشروع"), ("2024", "التوسع الإقليمي", "خدمة عملاء في المنطقة العربية")');
        }

        console.log('Migration completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Migration failed:', error);
        process.exit(1);
    }
}

migrate();
