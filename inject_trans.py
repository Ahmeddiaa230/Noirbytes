import json

t_en = {
    "pg_edu_1_t": "Bachelor of Computer Science", "pg_edu_1_o": "University of Technology",
    "pg_edu_1_d": "Focused on software engineering, web technologies, and algorithm design.",
    "pg_edu_1_b1": "Graduated with First Class Honors (GPA: 3.8/4.0)", "pg_edu_1_b2": "Senior project: Real-time collaborative code editor", "pg_edu_1_b3": "Published research paper on web performance optimization",
    "pg_edu_2_t": "Full Stack Web Development", "pg_edu_2_o": "Coding Bootcamp Academy",
    "pg_edu_2_d": "Intensive 6-month program covering modern web development stack.",
    "pg_edu_2_b1": "Completed 600+ hours of hands-on coding", "pg_edu_2_b2": "Built 12 full-stack projects from scratch",
    
    "pg_exp_1_t": "Senior Full Stack Developer", "pg_exp_1_o": "TechCorp Solutions", "pg_exp_1_dt": "Jan 2023 - Present",
    "pg_exp_1_d": "Leading development of enterprise-scale web applications and mentoring junior developers.",
    "pg_exp_1_b1": "Architected and implemented microservices architecture serving 100K+ users", "pg_exp_1_b2": "Reduced application load time by 60% through performance optimization", "pg_exp_1_b3": "Led a team of 5 developers in agile development practices", "pg_exp_1_b4": "Implemented CI/CD pipelines reducing deployment time by 75%",
    "pg_exp_2_t": "Frontend Developer", "pg_exp_2_o": "Digital Innovations Inc.", "pg_exp_2_dt": "Jun 2021 - Dec 2022",
    "pg_exp_2_d": "Developed responsive web applications and collaborated with UX designers.",
    "pg_exp_2_b1": "Built 15+ responsive web applications using React and Vue.js", "pg_exp_2_b2": "Improved accessibility compliance to WCAG 2.1 AA standards", "pg_exp_2_b3": "Implemented design system used across 20+ projects"
}

t_ar = {
    "pg_edu_1_t": "بكالوريوس علوم الحاسب", "pg_edu_1_o": "جامعة التكنولوجيا",
    "pg_edu_1_d": "التركيز على هندسة البرمجيات وتقنيات الويب وتصميم الخوارزميات.",
    "pg_edu_1_b1": "تخرج بمرتبة الشرف الأولى (المعدل التراكمي: 3.8/4.0)", "pg_edu_1_b2": "مشروع التخرج: محرر أكواد تعاوني في الوقت الفعلي", "pg_edu_1_b3": "نشر ورقة بحثية حول تحسين أداء الويب",
    "pg_edu_2_t": "تطوير الويب المتكامل (Full Stack)", "pg_edu_2_o": "أكاديمية تدريب البرمجة",
    "pg_edu_2_d": "برنامج مكثف لمدة 6 أشهر يغطي أحدث تقنيات تطوير الويب.",
    "pg_edu_2_b1": "إكمال أكثر من 600 ساعة من البرمجة العملية", "pg_edu_2_b2": "بناء 12 مشروع ويب متكامل من الصفر",
    
    "pg_exp_1_t": "مطور Full Stack أول", "pg_exp_1_o": "حلول تك كورب", "pg_exp_1_dt": "يناير 2023 - الحاضر",
    "pg_exp_1_d": "قيادة تطوير تطبيقات ويب ذات نطاق واسع وتوجيه المطورين المبتدئين.",
    "pg_exp_1_b1": "هندسة وتنفيذ بنية خدمات مصغرة (Microservices) تخدم أكثر من 100 ألف مستخدم", "pg_exp_1_b2": "تقليل وقت تحميل التطبيق بنسبة 60% من خلال تحسين الأداء", "pg_exp_1_b3": "إدارة فريق من 5 مطورين باستخدام المنهجية الرشيقة (Agile)", "pg_exp_1_b4": "تنفيذ مسارات CI/CD لتقليل وقت النشر بنسبة 75%",
    "pg_exp_2_t": "مطور واجهات أمامية", "pg_exp_2_o": "شركة الابتكارات الرقمية", "pg_exp_2_dt": "يونيو 2021 - ديسمبر 2022",
    "pg_exp_2_d": "تطوير تطبيقات ويب متجاوبة والتعاون مع مصممي تجربة المستخدم.",
    "pg_exp_2_b1": "بناء أكثر من 15 تطبيق ويب متجاوب باستخدام React و Vue.js", "pg_exp_2_b2": "تحسين التوافق مع معايير الوصول (WCAG 2.1 AA)", "pg_exp_2_b3": "تنفيذ نظام تصميم (Design System) مُستخدم عبر أكثر من 20 مشروع"
}

t_tr = {
    "pg_edu_1_t": "Bilgisayar Bilimleri Lisansı", "pg_edu_1_o": "Teknoloji Üniversitesi",
    "pg_edu_1_d": "Yazılım mühendisliği, web teknolojileri ve algoritma tasarımına odaklanıldı.",
    "pg_edu_1_b1": "Birinci Sınıf Onur Derecesi (GPA: 3.8/4.0) ile mezun oldu", "pg_edu_1_b2": "Bitirme projesi: Gerçek zamanlı ortak kod editörü", "pg_edu_1_b3": "Web performansı optimizasyonu üzerine araştırma makalesi yayınlandı",
    "pg_edu_2_t": "Tam Yığın (Full Stack) Web Geliştirme", "pg_edu_2_o": "Kodlama Eğitim Kampı Akademisi",
    "pg_edu_2_d": "Modern web geliştirme yığınını kapsayan yoğun 6 aylık program.",
    "pg_edu_2_b1": "600'den fazla saatlik uygulamalı kodlama tamamlandı", "pg_edu_2_b2": "Sıfırdan 12 tam yığın proje oluşturuldu",
    
    "pg_exp_1_t": "Kıdemli Full Stack Geliştirici", "pg_exp_1_o": "TechCorp Çözümleri", "pg_exp_1_dt": "Oca 2023 - Günümüz",
    "pg_exp_1_d": "Kurumsal ölçekli web uygulamalarının geliştirilmesine liderlik etmek ve yetdiz geliştiricilere mentorluk yapmak.",
    "pg_exp_1_b1": "100 binden fazla kullanıcıya hizmet veren mikro hizmetler mimarisi tasarlandı ve uygulandı", "pg_exp_1_b2": "Performans optimizasyonu sayesinde uygulama yükleme süresi %60 oranında azaltıldı", "pg_exp_1_b3": "Çevik geliştirme uygulamalarında 5 kişilik bir geliştirici ekibi yönetildi", "pg_exp_1_b4": "Dağıtım süresini %75 azaltan CI/CD hatları oluşturuldu",
    "pg_exp_2_t": "Önyüz Geliştiricisi", "pg_exp_2_o": "Dijital İnovasyonlar A.Ş.", "pg_exp_2_dt": "Haz 2021 - Ara 2022",
    "pg_exp_2_d": "Duyarlı web uygulamaları geliştirildi ve UX tasarımcılarıyla ortak çalışıldı.",
    "pg_exp_2_b1": "React ve Vue.js kullanılarak 15 ten fazla duyarlı web uygulaması oluşturuldu", "pg_exp_2_b2": "Erişilebilirlik uyumluluğu WCAG 2.1 AA standartlarına uygun hale getirildi", "pg_exp_2_b3": "20 den fazla projede kullanılan tasarım sistemi uygulandı"
}

with open("js/script.js", "r", encoding="utf-8") as f:
    content = f.read()

def append_trans(content, lang_key, t_dict):
    lang_start = content.find(lang_key + ": {")
    if lang_start == -1:
        return content
    exp_cta_idx = content.find("pg_exp_cta_d:", lang_start)
    insert_pos = content.find("\n", exp_cta_idx)
    if insert_pos == -1:
        return content
    end_line = content.find("\n", insert_pos + 1)
    if end_line == -1: end_line = len(content)
    str_to_add = ",\n            " + ",\n            ".join(f"{k!r}: {v!r}" for k, v in t_dict.items())
    return content[:insert_pos] + str_to_add + content[insert_pos:]

content = append_trans(content, "en", t_en)
content = append_trans(content, "ar", t_ar)
content = append_trans(content, "tr", t_tr)

with open("js/script.js", "w", encoding="utf-8") as f:
    f.write(content)
print("Updated js script!")
