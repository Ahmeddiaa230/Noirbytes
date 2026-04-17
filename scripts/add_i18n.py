import os

base = "/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/html-pages"

# Fix remaining items that failed due to multiline or different formatting
fixes = {
    "about.html": [
        ('<h1 class="hero-title">', '<h1 class="hero-title" data-i18n="pg_about_title">'),
        ('<p class="hero-subtitle">', '<p class="hero-subtitle" data-i18n="pg_about_subtitle">'),
        ('<p class="hero-description">\n                NoirByte is a modern', '<p class="hero-description" data-i18n="pg_about_desc">\n                NoirByte is a modern'),
    ],
    "projects.html": [
        ('<p class="hero-description">\n                Explore our collection of innovative', '<p class="hero-description" data-i18n="pg_proj_desc">\n                Explore our collection of innovative'),
    ],
    "contact.html": [
        ('<p class="hero-description">\n                Have a project', '<p class="hero-description" data-i18n="pg_contact_desc">\n                Have a project'),
        ('<p class="text-medium">\n                        Whether you have', '<p class="text-medium" data-i18n="pg_contact_info">\n                        Whether you have'),
    ],
    "blog.html": [
        ('<p class="hero-description">\n                Tips, tricks', '<p class="hero-description" data-i18n="pg_blog_desc">\n                Tips, tricks'),
    ],
    "education.html": [
        ('<p class="hero-description">\n                A commitment to', '<p class="hero-description" data-i18n="pg_edu_desc">\n                A commitment to'),
    ],
    "experience.html": [
        ('<p class="hero-description">\n                A journey through', '<p class="hero-description" data-i18n="pg_exp_desc">\n                A journey through'),
    ],
}

for fname, repls in fixes.items():
    fpath = os.path.join(base, fname)
    with open(fpath, 'r', encoding='utf-8') as f:
        content = f.read()
    for old, new in repls:
        if old in content:
            content = content.replace(old, new, 1)
            print(f"  ✓ {fname}: fixed")
        else:
            print(f"  ✗ {fname}: NOT FOUND: {old[:50]}")
    with open(fpath, 'w', encoding='utf-8') as f:
        f.write(content)

# Also find remaining card titles in about.html
fpath = os.path.join(base, "about.html")
with open(fpath, 'r', encoding='utf-8') as f:
    content = f.read()

# Find value card titles that might have different names
import re
cards = re.findall(r'class="card-title">(.*?)</h3>', content)
print(f"\nAbout value cards found: {cards}")
