import os

t_en = {
    "pg_about_journey_d": "From a small creative vision to a symbol of bold design and technical excellence.",
    "pg_abt_t1_ttl": "NoirByte Founded", "pg_abt_t1_desc": "Ahmed Diaa establishes NoirByte with a vision to create meaningful digital experiences.",
    "pg_abt_t2_ttl": "First Major Client", "pg_abt_t2_desc": "Successfully delivered enterprise-scale e-commerce platform, establishing credibility.",
    "pg_abt_t3_ttl": "Team Expansion", "pg_abt_t3_desc": "Grew from solo operation to a collaborative team of designers and developers.",
    "pg_abt_t4_ttl": "Innovation & Growth", "pg_abt_t4_desc": "Launched proprietary tools and expanded service offerings to meet client needs."
}

t_ar = {
    "pg_about_journey_d": "من رؤية إبداعية صغيرة إلى رمز للتصميم الجريء والتميز التقني.",
    "pg_abt_t1_ttl": "تأسيس نويار بايتس", "pg_abt_t1_desc": "أحمد ضياء يؤسس نويار بايتس برؤية لإنشاء تجارب رقمية ذات معنى.",
    "pg_abt_t2_ttl": "أول عميل رئيسي", "pg_abt_t2_desc": "تسليم منصة تجارة إلكترونية على مستوى الشركات بنجاح، مما أرسى مصداقيتنا.",
    "pg_abt_t3_ttl": "توسع الفريق", "pg_abt_t3_desc": "النمو من عملية فردية إلى فريق تعاوني من المصممين والمطورين.",
    "pg_abt_t4_ttl": "الابتكار والنمو", "pg_abt_t4_desc": "إطلاق أدوات خاصة وتوسيع عروض الخدمات لتلبية احتياجات العملاء."
}

t_tr = {
    "pg_about_journey_d": "Küçük bir yaratıcı vizyondan, cesur tasarım ve teknik mükemmellik sembolüne.",
    "pg_abt_t1_ttl": "NoirByte Kuruldu", "pg_abt_t1_desc": "Ahmed Diaa, anlamlı dijital deneyimler yaratma vizyonuyla NoirByte'ı kurdu.",
    "pg_abt_t2_ttl": "İlk Büyük Müşteri", "pg_abt_t2_desc": "Kurumsal ölçekli e-ticaret platformu başarıyla teslim edilerek güvenilirlik sağlandı.",
    "pg_abt_t3_ttl": "Ekip Genişlemesi", "pg_abt_t3_desc": "Tek kişilik operasyondan tasarımcı ve geliştiricilerin ortak ekibine dönüştü.",
    "pg_abt_t4_ttl": "İnovasyon & Büyüme", "pg_abt_t4_desc": "Tescilli araçlar piyasaya sürüldü ve müşteri ihtiyaçlarını karşılamak için hizmet kapsamı genişletildi."
}

with open("/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/js/script.js", "r", encoding="utf-8") as f:
    content = f.read()

def append_trans(content, lang_key, t_dict):
    lang_start = content.find(lang_key + ": {")
    if lang_start == -1:
        return content
    # Find pg_about_values_d: in the block
    insert_idx = content.find("pg_about_values_d:", lang_start)
    insert_pos = content.find("\n", insert_idx)
    if insert_pos == -1:
        return content
    str_to_add = ",\n            " + ",\n            ".join(f"{k!r}: {v!r}" for k, v in t_dict.items())
    return content[:insert_pos] + str_to_add + content[insert_pos:]

content = append_trans(content, "en", t_en)
content = append_trans(content, "ar", t_ar)
content = append_trans(content, "tr", t_tr)

with open("/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/js/script.js", "w", encoding="utf-8") as f:
    f.write(content)
print("Updated js script for about.html timeline!")
