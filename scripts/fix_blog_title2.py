import re

file_path = "/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/html-pages/blog.html"

with open(file_path, "r", encoding="utf-8") as f:
    html = f.read()

# I will just write a function to fix the data-title value.
# The issue is that the pattern `data-title="<div class="blog-read-more">...</div>"`
# Let's just find `data-title="<div class="blog-read-more"> ... </div>"` and replace the whole block

# First, extract correct expected titles for the 6 cards:
expected_titles = [
    "Understanding the Modern Web Stack in 2024",
    "The Art of Dark Mode: Designing for the Shadows",
    "JavaScript Performance: From Good to Blazing Fast",
    "CSS Grid Mastery: Building Complex Layouts",
    "The Future of UI: Trends to Watch",
    "Securing Your Web Applications"
]

cards = html.split('<article class="blog-card">')
new_html = cards[0]

for i in range(1, len(cards)):
    art = cards[i]
    if i-1 < len(expected_titles):
        title = expected_titles[i-1]
        
        # Replace the broken data-title string with the correct one
        # `data-title="<div class="blog-read-more"> \n <span data-i18n="pg_blog_rm">Read More </span><i class="fas fa-arrow-right"></i>\n </div>"`
        # use regex to aggressively seek data-title="<div class="blog-read-more"> ... </div>"
        
        # Replace everything between data-title=" and " data-full
        art = re.sub(r'data-title=".*?data-full="', f'data-title="{title}" data-full="', art, flags=re.DOTALL)
        
    new_html += '<article class="blog-card">' + art

with open(file_path, "w", encoding="utf-8") as f:
    f.write(new_html)

print("Blog data-titles explicitly overridden successfully!")
