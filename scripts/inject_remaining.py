import os

t_en = {
    # Values Descriptions
    "pg_about_v1_d": "We never compromise on quality. Every line of code, every pixel matters.",
    "pg_about_v2_d": "We stay ahead of the curve, embracing new technologies and methodologies.",
    "pg_about_v3_d": "Open communication and honesty are the foundation of our client relationships.",
    "pg_about_v4_d": "We measure success by the real-world impact our solutions create.",
    
    # Professional Experience (about section titles)
    "pg_about_pe_title": "Professional <span class=\"gradient-text\">Experience</span>",
    "pg_about_pe_desc": "A journey through roles, technologies, and achievements that shaped NoirByte.",
    
    # Junior Web Developer (The new one found in about.html)
    "pg_exp_3_t": "Junior Web Developer", "pg_exp_3_o": "StartUp Hub", "pg_exp_3_dt": "Jan 2020 - May 2021",
    "pg_exp_3_d": "Contributed to various client projects and learned modern web development practices.",
    "pg_exp_3_b1": "Developed and maintained 10+ client websites",
    "pg_exp_3_b2": "Collaborated with designers to implement pixel-perfect UIs",
    
    # Education titles (about version)
    "pg_about_edu_desc": "A commitment to continuous learning and professional development.",
    "pg_edu_3_t": "UI/UX Design Fundamentals", "pg_edu_3_o": "Design Institute Online",
    "pg_edu_3_d": "Professional certification in user interface and user experience design.",
    
    # Certifications
    "pg_about_cert_t": "Professional <span class=\"gradient-text\">Certifications</span>",
    "pg_cert_1_t": "AWS Certified Developer", "pg_cert_1_d": "Amazon Web Services",
    "pg_cert_2_t": "Professional Scrum Master", "pg_cert_2_d": "Scrum.org",
    "pg_cert_3_t": "Meta Frontend Developer", "pg_cert_3_d": "Meta",
    "pg_cert_4_t": "Google Analytics Certified", "pg_cert_4_d": "Google",
    
    # Founder
    "pg_about_fn_n": "Ahmed Diaa",
    "pg_about_fn_t": "Founder & Lead Developer",
    "pg_about_fn_d": "With a passion for clean code and beautiful design, Ahmed founded NoirByte in 2024 to create digital experiences that matter. His vision of blending shadows and light has shaped the studio's unique identity and approach to web development."
}

t_ar = {
    "pg_about_v1_d": "نحن لا نساوم أبدًا على الجودة. كل سطر من الأكواد وكل بكسل له أهميته.",
    "pg_about_v2_d": "نبقى في طليعة التطور، من خلال تبني أحدث التقنيات والمنهجيات.",
    "pg_about_v3_d": "التواصل المفتوح والصدق هما أساس علاقتنا بعملائنا.",
    "pg_about_v4_d": "نحن نقيس النجاح من خلال التأثير الواقعي الذي تحدثه حلولنا.",
    
    "pg_about_pe_title": "الخبرة <span class=\"gradient-text\">المهنية</span>",
    "pg_about_pe_desc": "رحلة عبر الأدوار، التقنيات، والإنجازات التي شكلت نويار بايتس.",
    
    "pg_exp_3_t": "مطور ويب مبتدئ", "pg_exp_3_o": "محور الشركات الناشئة (StartUp Hub)", "pg_exp_3_dt": "يناير 2020 - مايو 2021",
    "pg_exp_3_d": "المساهمة في مشاريع عملاء متنوعة وتعلم ممارسات تطوير الويب الحديثة.",
    "pg_exp_3_b1": "تطوير وصيانة أكثر من 10 مواقع للعملاء",
    "pg_exp_3_b2": "التعاون مع المصمמים لتنفيذ واجهات مستخدم بدقة متناهية",
    
    "pg_about_edu_desc": "الالتزام بالتعلم المستمر والتطوير المهني.",
    "pg_edu_3_t": "أساسيات تصميم واجهة وتجربة المستخدم (UI/UX)", "pg_edu_3_o": "معهد التصميم عبر الإنترنت",
    "pg_edu_3_d": "شهادة مهنية في تصميم واجهة المستخدم وتجربة المستخدم.",
    
    "pg_about_cert_t": "الشهادات <span class=\"gradient-text\">المهنية</span>",
    "pg_cert_1_t": "مطور معتمد من AWS", "pg_cert_1_d": "خدمات أمازون ويب",
    "pg_cert_2_t": "سيد سكروم المحترف (Scrum Master)", "pg_cert_2_d": "موقع Scrum.org",
    "pg_cert_3_t": "مطور واجهات أمامية من ميتا", "pg_cert_3_d": "شركة ميتا",
    "pg_cert_4_t": "معتمد في تحليلات جوجل", "pg_cert_4_d": "شركة جوجل",
    
    "pg_about_fn_n": "أحمد ضياء",
    "pg_about_fn_t": "المؤسس والمطور الرئيسي",
    "pg_about_fn_d": "بشغفٍ للكود النظيف والتصميم المذهل، أسس أحمد 'نويار بايتس' في عام 2024 لخلق تجارب رقمية ذات أثر حقيقي. رؤيته بدمج الظلال والنور شكلت الهوية الفريدة للاستوديو ونهجه نحو تطوير الويب."
}

t_tr = {
    "pg_about_v1_d": "Kaliteden asla ödün vermeyiz. Her kod satırı, her piksel önemlidir.",
    "pg_about_v2_d": "Yeni teknolojileri ve metodolojileri kucaklayarak çağın hep bir adım önünde yürüyoruz.",
    "pg_about_v3_d": "Açık iletişim ve dürüstlük müşteri ilişkilerimizin temelini oluşturur.",
    "pg_about_v4_d": "Başarıyı, çözümlerimizin yarattığı gerçek dünyadaki etkiyle ölçüyoruz.",
    
    "pg_about_pe_title": "Profesyonel <span class=\"gradient-text\">Deneyim</span>",
    "pg_about_pe_desc": "NoirByte'ı şekillendiren roller, teknolojiler ve başarılar arasında bir yolculuk.",

    "pg_exp_3_t": "Junior Web Geliştiricisi", "pg_exp_3_o": "StartUp Hub", "pg_exp_3_dt": "Oca 2020 - May 2021",
    "pg_exp_3_d": "Çeşitli müşteri projelerine katkıda bulunuldu ve modern web geliştirme uygulamaları öğrenildi.",
    "pg_exp_3_b1": "10'dan fazla müşteri web sitesi geliştirildi ve bakımı yapıldı",
    "pg_exp_3_b2": "Mükemmel piksel kullanıcı arayüzleri oluşturmak için tasarımcılarla işbirliği yapıldı",
    
    "pg_about_edu_desc": "Sürekli öğrenme ve mesleki gelişime olan bağlılık.",
    "pg_edu_3_t": "UI/UX Tasarım Temelleri", "pg_edu_3_o": "Çevrimiçi Tasarım Enstitüsü",
    "pg_edu_3_d": "Kullanıcı arayüzü ve kullanıcı deneyimi tasarımında profesyonel sertifika.",
    
    "pg_about_cert_t": "Profesyonel <span class=\"gradient-text\">Sertifikalar</span>",
    "pg_cert_1_t": "AWS Sertifikalı Geliştirici", "pg_cert_1_d": "Amazon Web Services",
    "pg_cert_2_t": "Profesyonel Scrum Master", "pg_cert_2_d": "Scrum.org",
    "pg_cert_3_t": "Meta Frontend Geliştiricisi", "pg_cert_3_d": "Meta",
    "pg_cert_4_t": "Google Analytics Sertifikalı", "pg_cert_4_d": "Google",
    
    "pg_about_fn_n": "Ahmed Diaa",
    "pg_about_fn_t": "Kurucu ve Lider Geliştirici",
    "pg_about_fn_d": "Temiz kod ve güzel tasarıma olan tutkusuyla Ahmed, NoirByte'ı 2024 yılında önemli dijital deneyimler yaratmak için kurdu. Gölgeleri ve ışığı harmanlama vizyonu, stüdyonun benzersiz kimliğini ve web geliştirmeye yaklaşımını şekillendirmiştir."
}

with open("/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/js/script.js", "r", encoding="utf-8") as f:
    content = f.read()

def append_trans_after(content, lang_key, t_dict):
    lang_start = content.find(lang_key + ": {")
    if lang_start == -1: return content
    insert_idx = content.find("pg_about_v4: 'Impact',", lang_start)
    if insert_idx == -1:
        insert_idx = content.find("pg_about_v4: 'التأثير',", lang_start)
    if insert_idx == -1:
        insert_idx = content.find("pg_about_v4: 'Etki',", lang_start)
        
    insert_pos = content.find("\n", insert_idx)
    if insert_pos == -1: return content
    str_to_add = ",\n            " + ",\n            ".join(f"{k}: {repr(v)}" for k, v in t_dict.items())
    return content[:insert_pos] + str_to_add + content[insert_pos:]

content = append_trans_after(content, "en", t_en)
content = append_trans_after(content, "ar", t_ar)
content = append_trans_after(content, "tr", t_tr)

with open("/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/js/script.js", "w", encoding="utf-8") as f:
    f.write(content)
print("Updated js script!")
