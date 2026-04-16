import db from './config/database.js';

async function migrate() {
    try {
        console.log('Starting services details migration...');

        // Add columns if they don't exist
        const [columns] = await db.execute('SHOW COLUMNS FROM services');
        const columnNames = columns.map(c => c.Field);

        if (!columnNames.includes('features')) {
            console.log('Adding features column...');
            await db.execute('ALTER TABLE services ADD COLUMN features JSON');
        }

        if (!columnNames.includes('full_content')) {
            console.log('Adding full_content column...');
            await db.execute('ALTER TABLE services ADD COLUMN full_content TEXT');
        }

        // Check if we need to seed initial data
        const [count] = await db.execute('SELECT COUNT(*) as count FROM services');
        if (count[0].count === 0) {
            console.log('Seeding initial services data...');
            const initialServices = [
                {
                    icon: "Globe",
                    title: "تطوير تطبيقات الويب",
                    description: "نقوم بتطوير مواقع وتطبيقات ويب احترافية باستخدام أحدث التقنيات مثل React, Vue.js, و Node.js. نضمن أداءً عالياً وتصميماً متجاوباً يعمل على جميع الأجهزة.",
                    features: JSON.stringify(["تصميم متجاوب", "أداء عالي", "SEO محسّن", "أمان متقدم"]),
                    full_content: "تطوير تطبيقات الويب هو جوهر عملنا. نحن نبني حلولاً برمجية قوية وفعالة وقابلة للتطوير باستخدام أحدث الأطر والتقنيات."
                },
                {
                    icon: "Smartphone",
                    title: "تطبيقات الموبايل",
                    description: "نطور تطبيقات iOS و Android أصلية وهجينة بتجربة مستخدم استثنائية. سواء كنت تحتاج تطبيقاً للتجارة الإلكترونية أو خدمات التوصيل أو أي فكرة أخرى.",
                    features: JSON.stringify(["iOS & Android", "تجربة سلسة", "إشعارات فورية", "تحديثات مستمرة"]),
                    full_content: "نحن نصمم ونطور تطبيقات الهاتف المحمول التي توفر قيمة حقيقية للمستخدم وتساعد في تحقيق أهداف العمل."
                },
                {
                    icon: "Brain",
                    title: "حلول الذكاء الاصطناعي",
                    description: "نقدم حلولاً ذكية مدعومة بتقنيات التعلم الآلي والذكاء الاصطناعي لتحسين العمليات وأتمتة المهام المتكررة واتخاذ قرارات أفضل.",
                    features: JSON.stringify(["تعلم آلي", "معالجة اللغة", "تحليل البيانات", "أتمتة ذكية"]),
                    full_content: "نحن ندمج الذكاء الاصطناعي والتعلم الآلي في تطبيقاتك لجعلها أكثر ذكاءً وكفاءة."
                },
                {
                    icon: "Palette",
                    title: "تصميم UI/UX",
                    description: "نصمم واجهات مستخدم جذابة وسهلة الاستخدام تضمن تجربة استخدام سلسة تزيد من رضا المستخدمين ومعدلات التحويل.",
                    features: JSON.stringify(["تصميم عصري", "سهولة الاستخدام", "تجربة متميزة", "هوية بصرية"]),
                    full_content: "التصميم الرائع ليس مجرد مظهر، بل هو وظيفة. نركز على إنشاء تجارب مستخدم بديهية وفعالة."
                },
                {
                    icon: "Database",
                    title: "أنظمة إدارة البيانات",
                    description: "نطور قواعد بيانات متقدمة وأنظمة إدارة محتوى مخصصة تساعدك على تنظيم بياناتك وإدارتها بكفاءة عالية.",
                    features: JSON.stringify(["قواعد بيانات", "نسخ احتياطي", "تقارير متقدمة", "أداء محسّن"]),
                    full_content: "إدارة البيانات هي العمود الفقري لأي عمل ناجح. نحن نبني أنظمة قوية للتعامل مع كميات كبيرة من البيانات بكفاءة."
                },
                {
                    icon: "Shield",
                    title: "الأمن السيبراني",
                    description: "نوفر حماية متكاملة لبياناتك وأنظمتك من التهديدات الإلكترونية ونضمن امتثالك لمعايير الأمان العالمية.",
                    features: JSON.stringify(["حماية متقدمة", "اختبار اختراق", "مراقبة 24/7", "تشفير البيانات"]),
                    full_content: "نحن نحمي أصولك الرقمية من التهديدات المتطورة باستمرار من خلال استراتيجيات أمنية استباقية."
                }
            ];

            for (const s of initialServices) {
                await db.execute(
                    'INSERT INTO services (title, description, icon, features, full_content) VALUES (?, ?, ?, ?, ?)',
                    [s.title, s.description, s.icon, s.features, s.full_content]
                );
            }
        } else {
            // Update existing ones with dummy features if they are null
            console.log('Updating existing services with default features...');
            const defaultFeatures = JSON.stringify(["ميزة 1", "ميزة 2", "ميزة 3", "ميزة 4"]);
            await db.execute('UPDATE services SET features = ? WHERE features IS NULL', [defaultFeatures]);
        }

        console.log('Migration completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Migration failed:', error);
        process.exit(1);
    }
}

migrate();
