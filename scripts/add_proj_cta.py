import re

def insert_translations():
    with open("/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/js/script.js", "r", encoding="utf-8") as f:
        js_text = f.read()
    
    en_insert = """            pg_proj_cta_t: 'Need a Custom Template?',
            pg_proj_cta_d: "Let's create something unique for your brand with the same level of excellence and creativity.",
            pg_proj_cta_btn: 'Start Your Project',
"""
    ar_insert = """            pg_proj_cta_t: 'هل تبحث عن قالب مخصص؟',
            pg_proj_cta_d: 'دعنا نصنع شيئاً فريداً لعلامتك التجارية بنفس مستوى التميز والإبداع.',
            pg_proj_cta_btn: 'ابدأ مشروعك',
"""
    tr_insert = """            pg_proj_cta_t: 'Özel Bir Şablon mu Arıyorsunuz?',
            pg_proj_cta_d: 'Aynı düzeyde mükemmellik ve yaratıcılıkla markanız için benzersiz bir şey yaratalım.',
            pg_proj_cta_btn: 'Projenize Başlayın',
"""
    
    # We will search for pg_proj_4_l3: 'Drow By CSS' and append our new properties after it for each language.
    # EN block
    js_text = js_text.replace("pg_proj_4_l3: 'Drow By CSS',", f"pg_proj_4_l3: 'Drow By CSS',\n{en_insert}")
    
    # AR block
    js_text = js_text.replace("pg_proj_4_l3: 'رسمة בـ CSS خالص',", f"pg_proj_4_l3: 'رسمة בـ CSS خالص',\n{ar_insert}")
    
    # TR block
    js_text = js_text.replace("pg_proj_4_l3: 'CSS ile Çizim',", f"pg_proj_4_l3: 'CSS ile Çizim',\n{tr_insert}")
    
    with open("/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/js/script.js", "w", encoding="utf-8") as f:
        f.write(js_text)
    
if __name__ == "__main__":
    insert_translations()
    print("Updates applied to script.js")
