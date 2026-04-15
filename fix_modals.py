import re

file_path = "/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/html-pages/projects.html"

with open(file_path, "r", encoding="utf-8") as f:
    html = f.read()

# We need to split the file by project-card to extract the specific link, image, title, and description.
# Then append the preview button if not already there.

cards = html.split('<div class="project-card"')
new_html = cards[0]

for i in range(1, len(cards)):
    card = cards[i]
    if 'preview-btn' in card:
        new_html += '<div class="project-card"' + card
        continue
        
    # Extract details using regex
    img_match = re.search(r'<img[^>]+src="([^"]+)"', card)
    title_match = re.search(r'<h3 class="project-title[^>]*>(.*?)</h3>', card, re.DOTALL)
    desc_match = re.search(r'<p class="project-description[^>]*>(.*?)</p>', card, re.DOTALL)
    link_match = re.search(r'<a href="([^"]+)"[^>]*class="btn-primary"', card)
    
    img = img_match.group(1) if img_match else ""
    title = title_match.group(1).strip() if title_match else ""
    desc = desc_match.group(1).strip() if desc_match else ""
    link = link_match.group(1) if link_match else "#"
    
    # Also fix the View Template string not having i18n tag
    card = re.sub(r'(\s*)View Template(\s*)</a>', r'\1<span data-i18n="pg_proj_v_temp">View Template</span>\2</a>', card)
    
    btn_html = f"""
                        <button class="btn-outline preview-btn" style="margin-top: 1rem; display: inline-block; margin-left: 0.5rem; padding: 1rem 1.5rem;" 
                            data-img="{img}" 
                            data-title="{title}" 
                            data-desc="{desc}" 
                            data-link="{link}">
                            <i class="fas fa-eye" style="margin-right: 0.5rem;"></i> <span data-i18n="pg_proj_preview">Preview</span>
                        </button>"""
                        
    card = re.sub(r'(</a>\s*</div>)', r'</a>' + btn_html + r'\n                    </div>', card)
    new_html += '<div class="project-card"' + card

with open(file_path, "w", encoding="utf-8") as f:
    f.write(new_html)

print("All preview buttons have been injected with regex!")
