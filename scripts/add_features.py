import os, re

pages_dir = "/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/html-pages"

for fname in os.listdir(pages_dir):
    if not fname.endswith(".html"):
        continue
    fpath = os.path.join(pages_dir, fname)
    with open(fpath, "r", encoding="utf-8") as f:
        html = f.read()
    
    original = html
    
    # 1. Add loading="lazy" to project-image and footer-logo images (not preloader or navbar logo)
    # Match img tags that have class="project-image" or class="footer-logo" but don't have loading="lazy"
    html = re.sub(
        r'(<img\s+(?:(?!loading=)[^>])*class="project-image")',
        lambda m: m.group(0).replace('<img ', '<img loading="lazy" ') if 'loading=' not in m.group(0) else m.group(0),
        html
    )
    html = re.sub(
        r'(<img\s+(?:(?!loading=)[^>])*class="footer-logo")',
        lambda m: m.group(0).replace('<img ', '<img loading="lazy" ') if 'loading=' not in m.group(0) else m.group(0),
        html
    )
    
    # 2. Add Back to Top button before the WhatsApp button
    back_to_top_html = '''
    <!-- Back to Top Button -->
    <button class="back-to-top" id="backToTop" aria-label="Back to top">
        <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"/>
        </svg>
    </button>
'''
    if 'back-to-top' not in html and 'whatsapp-float' in html:
        html = html.replace('<!-- WhatsApp Floating Button -->', back_to_top_html + '\n    <!-- WhatsApp Floating Button -->')
    
    if html != original:
        with open(fpath, "w", encoding="utf-8") as f:
            f.write(html)
        print(f"Updated: {fname}")
    else:
        print(f"Skipped: {fname}")

print("\nDone! Added lazy loading + back-to-top button to all pages.")
