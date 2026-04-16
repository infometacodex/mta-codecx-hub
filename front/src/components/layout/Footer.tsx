import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo-mta.jpg";

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://metacodecx.com';

const Footer = () => {
  const [settings, setSettings] = useState<any>(null);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/settings`);
        const data = await response.json();
        if (data.success) {
          setSettings(data.data);
        }
      } catch (error) {
        console.error('Error fetching settings for footer:', error);
      }
    };
    fetchSettings();
  }, []);

  const socialLinks = [
    { icon: Facebook, url: settings?.facebook_url || "#" },
    { icon: Twitter, url: settings?.twitter_url || "#" },
    { icon: Linkedin, url: settings?.linkedin_url || "#" },
    { icon: Instagram, url: settings?.instagram_url || "#" },
  ];

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3">
              <img src={logo} alt="MTA Codecx" className="h-14 w-14 rounded-full object-cover" />
              <span className="font-display font-bold text-2xl">{settings?.site_name || "MTA Codecx"}</span>
            </Link>
            <p className="text-background/70 leading-relaxed">
              {settings?.footer_description_ar || "شركة مصرية رائدة في مجال البرمجة والحلول الذكية، نقدم خدمات تقنية متكاملة لتحويل أفكارك إلى واقع رقمي."}
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-background/10 hover:bg-primary transition-colors"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-6">روابط سريعة</h3>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-background/70 hover:text-primary transition-colors">من نحن</Link></li>
              <li><Link to="/services" className="text-background/70 hover:text-primary transition-colors">خدماتنا</Link></li>
              <li><Link to="/portfolio" className="text-background/70 hover:text-primary transition-colors">معرض الأعمال</Link></li>
              <li><Link to="/careers" className="text-background/70 hover:text-primary transition-colors">التوظيف</Link></li>
              <li><Link to="/contact" className="text-background/70 hover:text-primary transition-colors">اتصل بنا</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-6">خدماتنا</h3>
            <ul className="space-y-3">
              <li className="text-background/70">تطوير تطبيقات الويب</li>
              <li className="text-background/70">تطبيقات الموبايل</li>
              <li className="text-background/70">حلول الذكاء الاصطناعي</li>
              <li className="text-background/70">تصميم واجهات المستخدم</li>
              <li className="text-background/70">الاستشارات التقنية</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-6">تواصل معنا</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-background/70">
                <MapPin size={20} className="text-primary shrink-0" />
                <span>{settings?.address_ar || "مصر - القاهرة"}</span>
              </li>
              <li className="flex items-center gap-3 text-background/70">
                <Phone size={20} className="text-primary shrink-0" />
                <span dir="ltr">{settings?.phone || "+20 123 456 7890"}</span>
              </li>
              <li className="flex items-center gap-3 text-background/70">
                <Mail size={20} className="text-primary shrink-0" />
                <span>{settings?.email || "info@mtacodecx.com"}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8 text-center text-background/50">
          <p>© {new Date().getFullYear()} {settings?.site_name || "MTA Codecx"}. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
