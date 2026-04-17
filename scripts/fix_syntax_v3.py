import re

with open("/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/js/script.js", "r", encoding="utf-8") as f:
    text = f.read()

# Fix double commas
text = text.replace("pg_about_vision_t: 'Our Vision',,", "pg_about_vision_t: 'Our Vision',")
text = text.replace("pg_about_vision_t: 'رؤيتنا',,", "pg_about_vision_t: 'رؤيتنا',")
text = text.replace("pg_about_vision_t: 'Vizyonumuz',,", "pg_about_vision_t: 'Vizyonumuz',")

# Fix missing commas after pg_about_vision_d2
# En
text = text.replace("'pg_about_vision_d2': 'We envision a future where technology and creativity seamlessly merge to create experiences that not only look beautiful but solve real problems and drive measurable results.'\n            pg_about_journey_t:", 
                    "'pg_about_vision_d2': 'We envision a future where technology and creativity seamlessly merge to create experiences that not only look beautiful but solve real problems and drive measurable results.',\n            pg_about_journey_t:")

# Ar
text = text.replace("'pg_about_vision_d2': 'نتصور مستقبلاً تندمج فيه التكنولوجيا والإبداع بسلاسة لإنشاء تجارب لا تبدو جميلة فحسب، بل تحل مشاكل حقيقية وتحقق نتائج قابلة للقياس.'\n            pg_about_journey_t:", 
                    "'pg_about_vision_d2': 'نتصور مستقبلاً تندمج فيه التكنولوجيا والإبداع بسلاسة لإنشاء تجارب لا تبدو جميلة فحسب، بل تحل مشاكل حقيقية وتحقق نتائج قابلة للقياس.',\n            pg_about_journey_t:")

# Tr
text = text.replace("'pg_about_vision_d2': 'Teknolojinin ve yaratıcılığın, sadece güzel görünen değil, aynı zamanda gerçek sorunları çözen ve ölçülebilir sonuçlar sağlayan deneyimler yaratmak için kusursuz bir şekilde birleştiği bir gelecek hayal ediyoruz.'\n            pg_about_journey_t:", 
                    "'pg_about_vision_d2': 'Teknolojinin ve yaratıcılığın, sadece güzel görünen değil, aynı zamanda gerçek sorunları çözen ve ölçülebilir sonuçlar sağlayan deneyimler yaratmak için kusursuz bir şekilde birleştiği bir gelecek hayal ediyoruz.',\n            pg_about_journey_t:")


with open("/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/js/script.js", "w", encoding="utf-8") as f:
    f.write(text)

print("Fixed syntax errors again.")
