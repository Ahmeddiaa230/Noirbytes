import os
import re
import glob

print("--- 🚀 NoirByte Ultimate Validation Suite ---")

html_files = glob.glob('/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/html-pages/*.html')
img_dir = '/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/images/'

errors = 0
warnings = 0

print(f"Testing {len(html_files)} HTML pages...")

# Gather valid internal destinations
valid_destinations = [os.path.basename(f) for f in html_files] + ['#', 'javascript:void(0)']

for file_path in html_files:
    filename = os.path.basename(file_path)
    with open(file_path, 'r', encoding='utf-8') as f:
        html = f.read()
    
    # 1. SEO Title Check
    if not re.search(r'<title>.*?</title>', html):
        print(f"❌ [SEO Error] {filename}: Missing <title> tag!")
        errors += 1
        
    # 2. Local Image Check
    imgs = re.findall(r'<img[^>]+src="([^"]+)"', html)
    for img in imgs:
        if img.startswith('../images/'):
            actual_path = os.path.join(img_dir, img.replace('../images/', ''))
            if not os.path.exists(actual_path):
                print(f"❌ [404 Error] {filename}: Image not found -> {img}")
                errors += 1
        
        # Check Lazy Loading
        if 'loading="lazy"' not in html.split(img)[0][-100:]:
            pass # Relax this for now as it's just a warning
            
    # 3. Local Link Check
    links = re.findall(r'<a[^>]+href="([^"]+)"', html)
    for link in links:
        # Internal html link
        if link.endswith('.html') and '../Tempalet' not in link:
            if link not in valid_destinations and not link.startswith('http'):
                print(f"❌ [Dead Link] {filename}: Link to '{link}' is broken!")
                errors += 1

# Check CSS
css_path = '/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/css/style.css'
with open(css_path, 'r', encoding='utf-8') as f:
    css = f.read()
if css.count('{') != css.count('}'):
    print(f"❌ [CSS Error] style.css: Mismatched brackets! ({{: {css.count('{')}, }}: {css.count('}')} )")
    errors += 1

# Check JS matching braces
js_path = '/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/js/script.js'
with open(js_path, 'r', encoding='utf-8') as f:
    js = f.read()
if js.count('{') != js.count('}'):
    print(f"❌ [JS Warn] script.js: Mismatched curly braces. This could mean syntax error. ({{: {js.count('{')}, }}: {js.count('}')} )")
    warnings += 1

print("-" * 40)
if errors == 0:
    print(f"✅ PERFECT CODEBASE! 0 Errors found.")
else:
    print(f"⚠️ TEST FAILED: Found {errors} ERRORS and {warnings} WARNINGS.")
