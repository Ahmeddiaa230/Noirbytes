import re

with open("/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/js/script.js", "r", encoding="utf-8") as f:
    text = f.read()

text = text.replace("'Impact',,", "'Impact',")
text = text.replace("'التأثير',,", "'التأثير',")
text = text.replace("'Etki',,", "'Etki',")

# Fix missing comma before Project Page
text = re.sub(r'pg_about_fn_d: "(.*?)"\n\s*// Projects Page', r'pg_about_fn_d: "\1",\n            // Projects Page', text)

with open("/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/js/script.js", "w", encoding="utf-8") as f:
    f.write(text)

print("Fixed syntax errors in script.js")
