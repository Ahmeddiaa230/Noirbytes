"""Add translations for FAQ and Skills to script.js"""

with open("/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/js/script.js", "r", encoding="utf-8") as f:
    js = f.read()

en_keys = """            faq_title: 'Frequently Asked <span class="gradient-text">Questions</span>',
            faq_q1: 'How long does it take to build a website?',
            faq_a1: 'The timeline varies depending on the complexity of the project. A standard corporate website usually takes 2-4 weeks, while complex E-commerce solutions can take 6-10 weeks.',
            faq_q2: 'What is your pricing structure?',
            faq_a2: 'Every project is unique. We provide customized quotes after a free consultation where we determine your exact needs and scope. We ensure our solutions offer maximum ROI.',
            faq_q3: 'Do you provide ongoing maintenance?',
            faq_a3: 'Yes! We offer monthly maintenance packages which include security updates, content changes, performance monitoring, and regular backups.',
            faq_q4: 'Do you design logos and branding?',
            faq_a4: 'Yes, we provide full digital branding services including logo design, color palette selection, and brand guidelines to ensure your identity shines online.',
            pg_skills_title: 'Technical <span class="gradient-text">Expertise</span>',
            pg_skills_desc: 'A look at the tools and technologies in our development arsenal.',
            pg_skills_frontend: 'Frontend Development',
            pg_skills_backend: 'Backend & Tools',
            pg_proj_preview: 'Preview',"""

ar_keys = """            faq_title: 'الأسئلة <span class="gradient-text">الشائعة</span>',
            faq_q1: 'كم يستغرق بناء موقع إلكتروني؟',
            faq_a1: 'يختلف الإطار الزمني باختلاف تعقيد المشروع. المواقع التعريفية العادية تستغرق أسبوعين إلى ٤ أسابيع، بينما تصل متاجر التجارة الإلكترونية المعقدة إلى ٦-١٠ أسابيع.',
            faq_q2: 'ما هي هيكلة الأسعار لديكم؟',
            faq_a2: 'كل مشروع فريد من نوعه. نقدم تسعيراً مخصصاً بعد استشارة مجانية نحدد فيها احتياجاتك ونطاق العمل للتأكد من حصولك على أعلى عائد استثماري.',
            faq_q3: 'هل تقدمون صيانة مستمرة للموقع؟',
            faq_a3: 'نعم! نقدم باقات صيانة شهرية تشمل التحديثات الأمنية، تغيير المحتوى، مراقبة الأداء، والنسخ الاحتياطي الدوري.',
            faq_q4: 'هل تصممون الشعارات (اللوجو) والهوية البصرية؟',
            faq_a4: 'نعم، نقدم خدمات الهوية البصرية المتكاملة لتشمل تصميم اللوجو واختيار الألوان وقواعد الهوية لتتألق إلكترونياً.',
            pg_skills_title: 'المهارات <span class="gradient-text">التقنية</span>',
            pg_skills_desc: 'نظرة على أهم التقنيات والأدوات في ترسانتنا البرمجية للتطوير.',
            pg_skills_frontend: 'تطوير الواجهات الأمامية',
            pg_skills_backend: 'الأنظمة الخلفية والأدوات',
            pg_proj_preview: 'معاينة',"""

tr_keys = """            faq_title: 'Sık Sorulan <span class="gradient-text">Sorular</span>',
            faq_q1: 'Bir web sitesi yapmak ne kadar sürer?',
            faq_a1: 'Zaman çizelgesi projenin karmaşıklığına bağlı olarak değişir. Standart bir kurumsal web sitesi 2-4 hafta sürerken karmaşık E-ticaret çözümleri 6-10 hafta sürebilir.',
            faq_q2: 'Fiyatlandırma yapınız nedir?',
            faq_a2: 'Her proje benzersizdir. İhtiyaçlarınızı belirlediğimiz ücretsiz bir görüşmeden sonra özel fiyat teklifleri sunuyoruz. Çözümlerimizin maksimum getiri sağlamasını hedefliyoruz.',
            faq_q3: 'Sürekli bakım sağlıyor musunuz?',
            faq_a3: 'Evet! Güvenlik güncellemeleri, içerik değişiklikleri, performans izleme ve yedeklemeleri içeren aylık bakım paketleri sunuyoruz.',
            faq_q4: 'Markalama ve Logo tasarımı yapıyor musunuz?',
            faq_a4: 'Evet, dijital ortamda parlamanızı sağlamak için logo tasarımı, renk paleti ve marka ilkeleri gibi tam dijital markalama hizmetleri sunuyoruz.',
            pg_skills_title: 'Teknik <span class="gradient-text">Uzmanlık</span>',
            pg_skills_desc: 'Geliştirme cephaneliğimizdeki araçlara ve teknolojilere bir bakış.',
            pg_skills_frontend: 'Ön Yüz Geliştirme (Frontend)',
            pg_skills_backend: 'Arka Yüz (Backend) ve Araçlar',
            pg_proj_preview: 'Önizleme',"""

# Insert after scrollDown key in each language block
# EN: after "err404_contact: '<i class=\"fas fa-envelope\" style=\"margin-right: 0.5rem;\"></i>Contact Us',"
js = js.replace(
    "err404_contact: '<i class=\"fas fa-envelope\" style=\"margin-right: 0.5rem;\"></i>Contact Us',",
    "err404_contact: '<i class=\"fas fa-envelope\" style=\"margin-right: 0.5rem;\"></i>Contact Us',\n" + en_keys
)

js = js.replace(
    "err404_contact: '<i class=\"fas fa-envelope\" style=\"margin-right: 0.5rem;\"></i>تواصل معنا',",
    "err404_contact: '<i class=\"fas fa-envelope\" style=\"margin-right: 0.5rem;\"></i>تواصل معنا',\n" + ar_keys
)

js = js.replace(
    "err404_contact: '<i class=\"fas fa-envelope\" style=\"margin-right: 0.5rem;\"></i>İletişime Geçin',",
    "err404_contact: '<i class=\"fas fa-envelope\" style=\"margin-right: 0.5rem;\"></i>İletişime Geçin',\n" + tr_keys
)

with open("/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/js/script.js", "w", encoding="utf-8") as f:
    f.write(js)

print("Translations for UI Features added!")
