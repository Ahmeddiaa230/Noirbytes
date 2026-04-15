import os

t_en = {
    "pg_about_mission_d1": "To empower brands with digital experiences that transcend aesthetics and create meaningful connections between businesses and their audiences.",
    "pg_about_mission_d2": "We believe that great design isn't just seen — it's felt. Every project we undertake is an opportunity to push boundaries and redefine what's possible in the digital space.",
    "pg_about_vision_d1": "To become the go-to studio for brands seeking innovative, high-performance digital solutions that stand out in a crowded digital landscape.",
    "pg_about_vision_d2": "We envision a future where technology and creativity seamlessly merge to create experiences that not only look beautiful but solve real problems and drive measurable results."
}

t_ar = {
    "pg_about_mission_d1": "لتمكين العلامات التجارية بتجارب رقمية تتجاوز الجمال وتخلق روابط ذات معنى بين الشركات وجمهورها.",
    "pg_about_mission_d2": "نحن نؤمن بأن التصميم العظيم لا يُرى فقط — بل يُشعر به. كل مشروع نتولاه هو فرصة لدفع الحدود وإعادة تعريف الممكن في الفضاء الرقمي.",
    "pg_about_vision_d1": "أن نصبح الاستوديو المفضل للعلامات التجارية التي تبحث عن حلول رقمية مبتكرة وعالية الأداء تبرز في مشهد رقمي مزدحم.",
    "pg_about_vision_d2": "نتصور مستقبلاً تندمج فيه التكنولوجيا والإبداع بسلاسة لإنشاء تجارب لا تبدو جميلة فحسب، بل تحل مشاكل حقيقية وتحقق نتائج قابلة للقياس."
}

t_tr = {
    "pg_about_mission_d1": "Markaları salt estetiğin ötesine geçen dijital deneyimlerle güçlendirmek ve işletmeler ile hedef kitleleri arasında anlamlı bağlar kurmak.",
    "pg_about_mission_d2": "Harika tasarımın sadece görülmediğine — hissedildiğine inanıyoruz. Üstlendiğimiz her proje sınırları zorlamak ve dijital alanda nelerin mümkün olduğunu yeniden tanımlamak için bir fırsattır.",
    "pg_about_vision_d1": "Yoğun dijital ortamda öne çıkan yenilikçi, yüksek performanslı dijital çözümler arayan markalar için başvurulacak ilk stüdyo olmak.",
    "pg_about_vision_d2": "Teknolojinin ve yaratıcılığın, sadece güzel görünen değil, aynı zamanda gerçek sorunları çözen ve ölçülebilir sonuçlar sağlayan deneyimler yaratmak için kusursuz bir şekilde birleştiği bir gelecek hayal ediyoruz."
}

with open("/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/js/script.js", "r", encoding="utf-8") as f:
    content = f.read()

def append_trans_after(content, lang_key, t_dict):
    lang_start = content.find(lang_key + ": {")
    if lang_start == -1: return content
    insert_idx = content.find("pg_about_vision_t:", lang_start)
    insert_pos = content.find("\n", insert_idx)
    if insert_pos == -1: return content
    str_to_add = ",\n            " + ",\n            ".join(f"{k!r}: {v!r}" for k, v in t_dict.items())
    return content[:insert_pos] + str_to_add + content[insert_pos:]

content = append_trans_after(content, "en", t_en)
content = append_trans_after(content, "ar", t_ar)
content = append_trans_after(content, "tr", t_tr)

with open("/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/js/script.js", "w", encoding="utf-8") as f:
    f.write(content)
print("Updated js script for about.html Mission and Vision text!")
