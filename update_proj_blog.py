import re

t_en = {
    "pg_proj_v_proj": "View Project", "pg_proj_v_temp": "View Template", "pg_proj_v_coll": "View Collection ",
    "pg_proj_1_t": "NoirByte Studio", "pg_proj_1_d": "Modern portfolio website with glassmorphism design and smooth animations.",
    "pg_proj_2_t": "Coffee Card Style", "pg_proj_2_d": "Beautiful coffee shop template with product card styling.",
    "pg_proj_3_t": "Dragon 3D Template", "pg_proj_3_d": "Interactive 3D dragon template with stunning visual effects.",
    "pg_proj_4_t": "Drawing Collection", "pg_proj_4_d": "Creative CSS drawings including characters, animations, and more.",
    "pg_proj_4_l1": "Among Us Speed Art", "pg_proj_4_l2": "Stitch By HTML&CSS", "pg_proj_4_l3": "Drow By CSS",
    
    "pg_blog_rm": "Read More ",
    "pg_blog_mr4": "4 min read", "pg_blog_mr5": "5 min read", "pg_blog_mr6": "6 min read", "pg_blog_mr7": "7 min read", "pg_blog_mr8": "8 min read",
    "pg_blog_1_t": "10 CSS Tricks Every Developer Should Know in 2024", "pg_blog_1_d": "From modern layout techniques to stunning visual effects, these CSS tricks will level up your frontend game. Learn about container queries, cascade layers, and more.",
    "pg_blog_2_t": "The Art of Dark Mode: Designing for the Shadows", "pg_blog_2_d": "Dark mode isn't just about inverting colors. Learn the science behind effective dark themes, contrast ratios, and how to create stunning dark UI that reduces eye strain.",
    "pg_blog_3_t": "JavaScript Performance: From Good to Blazing Fast", "pg_blog_3_d": "Optimize your JavaScript code for maximum performance. We cover requestAnimationFrame, Web Workers, lazy loading, and the art of writing efficient DOM manipulations.",
    "pg_blog_4_t": "Responsive Design Beyond Media Queries", "pg_blog_4_d": "Modern CSS gives us powerful tools like clamp(), min(), max(), and container queries. Learn how to create truly fluid designs that adapt to any screen size without breakpoints.",
    "pg_blog_5_t": "Creating Stunning Animations with Pure CSS", "pg_blog_5_d": "No JavaScript needed! Explore advanced CSS animation techniques including @keyframes, custom properties, and scroll-driven animations that bring your designs to life.",
    "pg_blog_6_t": "SEO Essentials for Frontend Developers", "pg_blog_6_d": "Meta tags, structured data, Core Web Vitals, and semantic HTML — everything a frontend developer needs to know to build SEO-friendly websites that rank higher."
}

t_ar = {
    "pg_proj_v_proj": "عرض المشروع", "pg_proj_v_temp": "عرض القالب", "pg_proj_v_coll": "عرض المجموعة ",
    "pg_proj_1_t": "استوديو نويار بايتس", "pg_proj_1_d": "موقع تعريفي حديث باستخدام تصميم Glassmorphism مع حركات سلسلة.",
    "pg_proj_2_t": "ستايل بطاقة القهوة", "pg_proj_2_d": "قالب مقهى جميل مع تصميم أنيق لبطاقات المنتجات.",
    "pg_proj_3_t": "قالب التنين 3D", "pg_proj_3_d": "قالب تنين ثلاثي الأبعاد تفاعلي مع تأثيرات بصرية مذهلة.",
    "pg_proj_4_t": "مجموعة رسومات", "pg_proj_4_d": "رسوم CSS إبداعية تتضمن شخصيات ورسوم متحركة والمزيد.",
    "pg_proj_4_l1": "رسمة Among Us", "pg_proj_4_l2": "رسمة ستيتش בـ HTML و CSS", "pg_proj_4_l3": "رسمة בـ CSS خالص",
    
    "pg_blog_rm": "اقرأ المزيد ",
    "pg_blog_mr4": "4 دقائق للقراءة", "pg_blog_mr5": "5 دقائق للقراءة", "pg_blog_mr6": "6 دقائق للقراءة", "pg_blog_mr7": "7 دقائق للقراءة", "pg_blog_mr8": "8 دقائق للقراءة",
    "pg_blog_1_t": "10 حيل CSS يجب أن يعرفها كل مطور في 2024", "pg_blog_1_d": "من تقنيات التخطيط الحديثة إلى التأثيرات المرئية المذهلة، ستعمل حيل CSS هذه على رفع مستوى تطوير الواجهات. تعرف على تخصيص الحاويات والمزيد.",
    "pg_blog_2_t": "فن الوضع الليلي: التصميم للظلال", "pg_blog_2_d": "الوضع الداكن لا يقتصر على عكس الألوان. تعرف على العلم وراء السمات المظلمة الفعالة والتباين لتقليل إجهاد العين.",
    "pg_blog_3_t": "أداء جافا سكريبت: من جيد إلى السرعة القصوى", "pg_blog_3_d": "قم بتحسين كود جافا سكريبت للحصول على أقصى أداء. نحن نغطي Web Workers، والتحميل الكسول، وفن التعامل بكفاءة مع DOM.",
    "pg_blog_4_t": "التصميم المتجاوب يتجاوز الاستعلامات الإعلامية", "pg_blog_4_d": "تمنحنا CSS الحديثة أدوات قوية مثل clamp() و min(). تعرف على كيفية إنشاء تصميمات مرنة تتكيف مع أي شاشة.",
    "pg_blog_5_t": "إنشاء رسومات متحركة مذهلة باستخدام CSS خالص", "pg_blog_5_d": "لا داعي لاستخدام جافا سكريبت! اكتشف تقنيات الرسوم المتحركة في CSS واستخدم الخصائص المخصصة لإضفاء الحيوية.",
    "pg_blog_6_t": "أساسيات تحسين محركات البحث لمطوري الواجهات", "pg_blog_6_d": "العلامات الوصفية، والبيانات المنظمة، والمؤشرات الحيوية — كل ما يحتاجه المطور لبناء مواقع تتصدر الترتيب."
}

t_tr = {
    "pg_proj_v_proj": "Projeyi Görüntüle", "pg_proj_v_temp": "Şablonu Görüntüle", "pg_proj_v_coll": "Koleksiyonu Görüntüle ",
    "pg_proj_1_t": "NoirByte Stüdyo", "pg_proj_1_d": "Glassmorphism tasarımı ve pürüzsüz animasyonlarıyla modern portföy web sitesi.",
    "pg_proj_2_t": "Kahve Kart Stili", "pg_proj_2_d": "Ürün kartı stili ile güzel kahve dükkanı şablonu.",
    "pg_proj_3_t": "Ejderha 3D Şablonu", "pg_proj_3_d": "Çarpıcı görsel efektlere sahip etkileşimli 3D ejderha şablonu.",
    "pg_proj_4_t": "Çizim Koleksiyonu", "pg_proj_4_d": "Karakterler, animasyonlar ve daha fazlasını içeren yaratıcı CSS çizimleri.",
    "pg_proj_4_l1": "Among Us Hızlı Çizim", "pg_proj_4_l2": "HTML ve CSS ile Stitch", "pg_proj_4_l3": "CSS ile Çizim",
    
    "pg_blog_rm": "Devamını Oku ",
    "pg_blog_mr4": "4 dakika okuma", "pg_blog_mr5": "5 dakika okuma", "pg_blog_mr6": "6 dakika okuma", "pg_blog_mr7": "7 dakika okuma", "pg_blog_mr8": "8 dakika okuma",
    "pg_blog_1_t": "2024'te Her Geliştiricinin Bilmesi Gereken 10 CSS İpucu", "pg_blog_1_d": "Modern düzen tekniklerinden görsel efektlere kadar, bu ipuçları önyüzünüzü geliştirecek. Kapsayıcı sorguları ve daha fazlasını öğrenin.",
    "pg_blog_2_t": "Karanlık Mod Sanatı: Gölgeler İçin Tasarım", "pg_blog_2_d": "Karanlık mod sadece renkleri tersine çevirmek değildir. Etkili kontrast oranlarının arkasındaki bilimi öğrenin.",
    "pg_blog_3_t": "JavaScript Performansı: İyiden İnanılmaz Hızlıya", "pg_blog_3_d": "JavaScript kodunuzu maksimum performans için optimize edin. Web Workers, tembel yükleme ve DOM manipülasyonlarını ele alıyoruz.",
    "pg_blog_4_t": "Medya Sorgularının Ötesinde Duyarlı Tasarım", "pg_blog_4_d": "Modern CSS bize clamp() ve min() gibi güçlü araçlar sunuyor. Ekran boyutuna sorunsuz uyum sağlayan tasarımlar yapın.",
    "pg_blog_5_t": "Saf CSS İle Çarpıcı Animasyonlar Yaratmak", "pg_blog_5_d": "JavaScript'e gerek yok! Tasarımlarınıza hayat veren CSS animasyon tekniklerini ve özelliklerini keşfedin.",
    "pg_blog_6_t": "Önyüz Geliştiriciler İçin SEO Temelleri", "pg_blog_6_d": "Meta etiketler, yapılandırılmış veriler ve web hayati bileşenleri — SEO dostu siteler oluşturmak için bilmeniz gerekenler."
}

with open("/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/js/script.js", "r", encoding="utf-8") as f:
    js_text = f.read()

def append_to_lang(lang_key, dict_data):
    global js_text
    # find where language block closes
    # Pattern is typically \n        },\n        ar או tr 
    block_start = js_text.find(lang_key + ": {")
    if block_start == -1: return
    # Find the next language block definition or end of translations object
    if lang_key == "en":
        end_idx = js_text.find("ar: {", block_start)
    elif lang_key == "ar":
        end_idx = js_text.find("tr: {", block_start)
    else:
        end_idx = js_text.find("}\n    };\n", block_start)
    
    # We want to insert right before the closing brace belonging to this language.
    # The last defined key should be pg_cert_4_d or similar, wait.
    # Or just search back for the last comma or newline before end_idx
    close_brace = js_text.rfind("}", block_start, end_idx)
    
    insert_pos = close_brace - 1 # before the }
    
    # ensure it connects with a comma to whatever was previous
    str_to_add = ",\n            " + ",\n            ".join(f"{k}: {repr(v)}" for k, v in dict_data.items()) + "\n        "
    
    js_text = js_text[:insert_pos] + str_to_add + js_text[insert_pos:]

append_to_lang("en", t_en)
append_to_lang("ar", t_ar)
append_to_lang("tr", t_tr)

# Fix any stray commas like ,, just to be totally safe
js_text = js_text.replace(",,", ",")

with open("/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/js/script.js", "w", encoding="utf-8") as f:
    f.write(js_text)

print("Translation dictionaries updated for blog and projects!")
