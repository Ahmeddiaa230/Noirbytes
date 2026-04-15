import re

file_path = "/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/html-pages/blog.html"

with open(file_path, "r", encoding="utf-8") as f:
    html = f.read()

# We need to replace the data-title attribute. It currently holds <div class="blog-read-more"> ... </div>
# The title of the article is in the h3 element above it.

articles = html.split('<article class="blog-card">')
new_html = articles[0]

for i in range(1, len(articles)):
    art = articles[i]
    
    # Extract Title to pass it
    title_match = re.search(r'<h3[^>]*>(.*?)</h3>', art)
    title = title_match.group(1).strip() if title_match else "Blog Post"
    safe_title = title.replace('"', "'")
    
    # fix data-title
    art = re.sub(r'data-title="<div class=\\"blog-read-more\\">.*?</div>"', f'data-title="{safe_title}"', art, flags=re.DOTALL)
    
    new_html += '<article class="blog-card">' + art

with open(file_path, "w", encoding="utf-8") as f:
    f.write(new_html)

print("Blog data-title fixed successfully!")
