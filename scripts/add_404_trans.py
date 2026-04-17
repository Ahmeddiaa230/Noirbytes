"""Add 404 page translations"""

with open("/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/js/script.js", "r", encoding="utf-8") as f:
    js = f.read()

en_404 = """            err404_title: 'Lost in the Shadows',
            err404_desc: "The page you\\'re looking for doesn\\'t exist or has been moved. Don\\'t worry — let\\'s guide you back to the light.",
            err404_home: '<i class="fas fa-home" style="margin-right: 0.5rem;"></i>Back to Home',
            err404_contact: '<i class="fas fa-envelope" style="margin-right: 0.5rem;"></i>Contact Us',"""

ar_404 = """            err404_title: 'ضائع في الظلال',
            err404_desc: 'الصفحة التي تبحث عنها غير موجودة أو تم نقلها. لا تقلق — دعنا نرشدك إلى النور.',
            err404_home: '<i class="fas fa-home" style="margin-right: 0.5rem;"></i>العودة للرئيسية',
            err404_contact: '<i class="fas fa-envelope" style="margin-right: 0.5rem;"></i>تواصل معنا',"""

tr_404 = """            err404_title: 'Gölgelerde Kayboldum',
            err404_desc: 'Aradığınız sayfa mevcut değil veya taşınmış. Endişelenmeyin — sizi ışığa geri yönlendirelim.',
            err404_home: '<i class="fas fa-home" style="margin-right: 0.5rem;"></i>Ana Sayfaya Dön',
            err404_contact: '<i class="fas fa-envelope" style="margin-right: 0.5rem;"></i>İletişime Geçin',"""

# Insert after footerResume in each language
js = js.replace(
    "footerResume: 'Resume <i class=\"fas fa-chevron-down\"></i>',",
    "footerResume: 'Resume <i class=\"fas fa-chevron-down\"></i>',\n" + en_404,
    1
)

js = js.replace(
    "footerResume: 'السيرة الذاتية <i class=\"fas fa-chevron-down\"></i>',",
    "footerResume: 'السيرة الذاتية <i class=\"fas fa-chevron-down\"></i>',\n" + ar_404,
    1
)

js = js.replace(
    "footerResume: 'Özgeçmiş <i class=\"fas fa-chevron-down\"></i>',",
    "footerResume: 'Özgeçmiş <i class=\"fas fa-chevron-down\"></i>',\n" + tr_404,
    1
)

with open("/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/js/script.js", "w", encoding="utf-8") as f:
    f.write(js)

print("404 translations added!")
