"""Add translations for Services and Testimonials to script.js"""

with open("/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/js/script.js", "r", encoding="utf-8") as f:
    js = f.read()

en_keys = """            servicesTitle: 'What We <span class="gradient-text">Do</span>',
            servicesDesc: 'We deliver end-to-end digital solutions that help your brand stand out.',
            svc1_t: 'Web Design', svc1_d: 'Beautiful, modern interfaces crafted with precision and attention to every detail.',
            svc2_t: 'Frontend Development', svc2_d: 'Clean, performant code using the latest technologies and best practices.',
            svc3_t: 'E-Commerce', svc3_d: 'Complete online store solutions that convert visitors into customers.',
            svc4_t: 'Responsive Design', svc4_d: 'Pixel-perfect experiences across every device, from desktop to mobile.',
            svc5_t: 'Performance', svc5_d: 'Lightning-fast load times and smooth interactions that keep users engaged.',
            svc6_t: 'SEO Optimization', svc6_d: 'Search-engine friendly code and structure that helps you rank higher.',
            testimonialsTitle: 'What Clients <span class="gradient-text">Say</span>',
            testimonialsDesc: "Don\\'t just take our word for it — hear from the brands we\\'ve helped grow.",
            test1_text: 'NoirByte completely transformed our online presence. The attention to detail and the quality of work exceeded all our expectations. Highly recommended!',
            test1_name: 'Sarah Mitchell', test1_role: 'CEO, TechVentures',
            test2_text: 'Working with NoirByte was a game-changer for our startup. They delivered a stunning website on time and within budget. The results speak for themselves.',
            test2_name: 'Alex Kim', test2_role: 'Founder, StartUp Flow',
            test3_text: 'The e-commerce platform NoirByte built for us increased our online sales by 200%. Their understanding of both design and technology is remarkable.',
            test3_name: 'Rania Laith', test3_role: 'Marketing Director, Bloom Co.',
            test4_text: 'Professional, creative, and incredibly responsive. NoirByte is our go-to partner for all things digital. They truly understand the art of web development.',
            test4_name: 'Mehmet Yılmaz', test4_role: 'CTO, Digital Hub Istanbul',"""

ar_keys = """            servicesTitle: 'ما <span class="gradient-text">نقدمه</span>',
            servicesDesc: 'نقدم حلولاً رقمية شاملة تساعد علامتك التجارية على التميز.',
            svc1_t: 'تصميم الويب', svc1_d: 'واجهات حديثة وجميلة مصممة بدقة واهتمام بكل التفاصيل.',
            svc2_t: 'تطوير الواجهات', svc2_d: 'أكواد نظيفة وعالية الأداء باستخدام أحدث التقنيات وأفضل الممارسات.',
            svc3_t: 'التجارة الإلكترونية', svc3_d: 'حلول متاجر إلكترونية متكاملة تحوّل الزوار إلى عملاء.',
            svc4_t: 'تصميم متجاوب', svc4_d: 'تجربة مثالية على كل جهاز، من الحاسوب إلى الهاتف المحمول.',
            svc5_t: 'الأداء', svc5_d: 'سرعة تحميل خاطفة وتفاعلات سلسة تحافظ على تفاعل المستخدمين.',
            svc6_t: 'تحسين محركات البحث', svc6_d: 'أكواد وبنية صديقة لمحركات البحث تساعدك على تصدر الترتيب.',
            testimonialsTitle: 'ماذا يقول <span class="gradient-text">العملاء</span>',
            testimonialsDesc: 'لا تأخذ كلامنا فقط — استمع للعلامات التجارية التي ساعدناها على النمو.',
            test1_text: 'نويار بايتس غيّر تواجدنا الرقمي بالكامل. الاهتمام بالتفاصيل وجودة العمل فاقا جميع توقعاتنا. ننصح بهم بشدة!',
            test1_name: 'سارة ميتشل', test1_role: 'المديرة التنفيذية، تيك فنتشرز',
            test2_text: 'العمل مع نويار بايتس كان نقطة تحول لشركتنا الناشئة. قدموا موقعاً مذهلاً في الوقت المحدد وضمن الميزانية.',
            test2_name: 'أليكس كيم', test2_role: 'المؤسس، ستارت أب فلو',
            test3_text: 'منصة التجارة الإلكترونية التي بناها لنا نويار بايتس زادت مبيعاتنا بنسبة 200%. فهمهم للتصميم والتكنولوجيا مذهل.',
            test3_name: 'رانيا ليث', test3_role: 'مديرة التسويق، بلوم',
            test4_text: 'محترفون ومبدعون وسريعو الاستجابة. نويار بايتس شريكنا المفضل في كل ما يخص الرقمية.',
            test4_name: 'محمد يلماز', test4_role: 'المدير التقني، ديجيتال هاب إسطنبول',"""

tr_keys = """            servicesTitle: 'Ne <span class="gradient-text">Yapıyoruz</span>',
            servicesDesc: 'Markanızın öne çıkmasına yardımcı olan uçtan uca dijital çözümler sunuyoruz.',
            svc1_t: 'Web Tasarım', svc1_d: 'Hassasiyet ve her detaya özen ile tasarlanmış güzel, modern arayüzler.',
            svc2_t: 'Önyüz Geliştirme', svc2_d: 'En son teknolojiler ve en iyi uygulamalarla temiz, performanslı kod.',
            svc3_t: 'E-Ticaret', svc3_d: 'Ziyaretçileri müşteriye dönüştüren eksiksiz çevrimiçi mağaza çözümleri.',
            svc4_t: 'Duyarlı Tasarım', svc4_d: 'Masaüstünden mobile her cihazda piksel mükemmelliğinde deneyimler.',
            svc5_t: 'Performans', svc5_d: 'Kullanıcıları meşgul tutan yıldırım hızında yükleme süreleri ve akıcı etkileşimler.',
            svc6_t: 'SEO Optimizasyonu', svc6_d: 'Daha üst sıralarda yer almanıza yardımcı olan arama motoru dostu kod ve yapı.',
            testimonialsTitle: 'Müşteriler Ne <span class="gradient-text">Diyor</span>',
            testimonialsDesc: 'Sadece bizim sözümüze güvenmeyin — büyümesine yardımcı olduğumuz markalardan dinleyin.',
            test1_text: 'NoirByte çevrimiçi varlığımızı tamamen dönüştürdü. Detaylara gösterilen özen ve iş kalitesi tüm beklentilerimizi aştı. Kesinlikle tavsiye ederiz!',
            test1_name: 'Sarah Mitchell', test1_role: 'CEO, TechVentures',
            test2_text: 'NoirByte ile çalışmak startup\\'ımız için ezber bozucu oldu. Zamanında ve bütçe dahilinde çarpıcı bir web sitesi teslim ettiler.',
            test2_name: 'Alex Kim', test2_role: 'Kurucu, StartUp Flow',
            test3_text: 'NoirByte\\'ın bizim için oluşturduğu e-ticaret platformu çevrimiçi satışlarımızı %200 artırdı. Hem tasarım hem teknoloji anlayışları olağanüstü.',
            test3_name: 'Rania Laith', test3_role: 'Pazarlama Direktörü, Bloom Co.',
            test4_text: 'Profesyonel, yaratıcı ve inanılmaz duyarlı. NoirByte dijital her konuda başvurduğumuz ortağımız.',
            test4_name: 'Mehmet Yılmaz', test4_role: 'CTO, Digital Hub İstanbul',"""

# Insert after scrollDown key in each language block
# EN: after "scrollDown: 'Scroll Down',"
js = js.replace(
    "scrollDown: 'Scroll Down',",
    "scrollDown: 'Scroll Down',\n" + en_keys
)

# AR: after "scrollDown: 'مرر للأسفل',"
js = js.replace(
    "scrollDown: 'مرر للأسفل',",
    "scrollDown: 'مرر للأسفل',\n" + ar_keys
)

# TR: after "scrollDown: 'Aşağı Kaydır',"
js = js.replace(
    "scrollDown: 'Aşağı Kaydır',",
    "scrollDown: 'Aşağı Kaydır',\n" + tr_keys
)

with open("/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/js/script.js", "w", encoding="utf-8") as f:
    f.write(js)

print("Translations added for Services + Testimonials in EN, AR, TR!")
