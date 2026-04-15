import re

with open("/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/js/script.js", "r", encoding="utf-8") as f:
    content = f.read()

# Fix double commas (e.g. '',,) anywhere
content = re.sub(r"',,\n", "',\n", content)

# Fix missing comma after pg_abt_t4_desc lines in all languages
content = re.sub(r"('pg_abt_t4_desc':\n?.*?)'\n\s*pg_about_v1:", r"\1',\n            pg_about_v1:", content)

with open("/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/js/script.js", "w", encoding="utf-8") as f:
    f.write(content)
print("Syntax errors fixed.")
