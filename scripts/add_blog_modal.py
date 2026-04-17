import re

file_path = "/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/html-pages/blog.html"

with open(file_path, "r", encoding="utf-8") as f:
    html = f.read()

# Add a unique ID to each article to easily target content
articles = html.split('<article class="blog-card">')
new_html = articles[0]

# Standard long form text based on translations
sample_long_en = "<p>This is a detailed expansion of the article demonstrating the blog reading experience. In a real environment, this content would be fetched from a CMS or database.</p><br><p>We explore deep concepts, code examples, and provide actionable insights for developers aiming to improve their craft. Staying updated with the latest trends is essential for continuous professional growth.</p><br><h4>Key Takeaways:</h4><ul><li>Understanding core principles</li><li>Implementing best practices</li><li>Optimizing for performance and scale</li></ul><br><p>Thank you for reading the NoirByte technical blog.</p>"
sample_long_ar = "<p>هذا توسع تفصيلي للمقال يوضح تجربة القراءة في المدونة. في بيئة حقيقية، سيتم جلب هذا المحتوى من قاعدة بيانات أو نظام إدارة محتوى.</p><br><p>نحن نستكشف مفاهيم عميقة، وأمثلة برمجية، ونقدم رؤى قابلة للتنفيذ للمطورين الذين يهدفون إلى تحسين مهاراتهم. البقاء على اطلاع بأحدث الاتجاهات هو أمر أساسي للنمو المهني المستمر.</p><br><h4>أهم النقاط المستفادة:</h4><ul><li>فهم المبادئ الأساسية</li><li>تطبيق أفضل الممارسات البرمجية</li><li>التحسين من أجل الأداء وقابلية التوسع</li></ul><br><p>شكراً لقراءتك مدونة نويار بايتس التقنية.</p>"
sample_long_tr = "<p>Bu, blog okuma deneyimini gösteren makalenin ayrıntılı bir genişletmesidir. Gerçek bir ortamda bu içerik bir veritabanından veya CMS'den getirilecektir.</p><br><p>Derin kavramları, kod örneklerini araştırıyor ve yeteneklerini geliştirmeyi amaçlayan geliştiriciler için eyleme geçirilebilir içgörüler sunuyoruz. En son trendleri takip etmek, sürekli mesleki gelişim için gereklidir.</p><br><h4>Önemli Çıkarımlar:</h4><ul><li>Temel ilkeleri anlamak</li><li>En iyi uygulamaları hayata geçirmek</li><li>Performans ve ölçek için optimizasyon</li></ul><br><p>NoirByte teknik blogunu okuduğunuz için teşekkür ederiz.</p>"

# We will package this into a data attribute
combined_content = f"""<div class='lang-en'>{sample_long_en}</div><div class='lang-ar' style='display:none;'>{sample_long_ar}</div><div class='lang-tr' style='display:none;'>{sample_long_tr}</div>"""

for i in range(1, len(articles)):
    art = articles[i]
    
    # Check if already modified
    if 'onclick="openBlogModal' in art:
        new_html += '<article class="blog-card">' + art
        continue
        
    # Extract Title to pass it
    title_match = re.search(r'<h3[^>]*>(.*?)</h3>', art)
    title = title_match.group(1).strip() if title_match else "Blog Post"
    safe_title = title.replace('"', "'")
    
    # We replace the read more div to make it clickable
    read_more_re = r'(<div class="blog-read-more">.*?</div>)'
    # replace with button
    art = re.sub(read_more_re, r'<button class="btn-outline" style="width:100%; justify-content:center; margin-top:1rem;" onclick="openBlogModal(this)" data-title="\1" data-full="'+combined_content+'">Read Article <i class="fas fa-book-open" style="margin-left:0.5rem"></i></button>', art, flags=re.DOTALL)
    
    # fix the data-title attribute as we captured the html but we want only the title text
    art = art.replace(f'data-title="{title_match.group(0) if title_match else ""}"', f'data-title="{safe_title}"')

    new_html += '<article class="blog-card">' + art

modal_html = """
    <!-- Blog Modal -->
    <div id="blogModal" class="project-modal" style="display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(11,11,11,0.9); backdrop-filter: blur(10px); z-index: 100000; justify-content: center; align-items: center; opacity: 0; transition: opacity 0.3s ease;">
        <div class="modal-content" style="background: var(--dark-card); border: 1px solid rgba(255,255,255,0.1); border-radius: 1rem; width: 95%; max-width: 800px; max-height: 90vh; overflow-y: auto; position: relative; transform: translateY(20px); transition: transform 0.3s ease; box-shadow: 0 20px 50px rgba(0,0,0,0.5); padding: 3rem 2rem;">
            <button onclick="closeBlogModal()" style="position: absolute; top: 1.5rem; right: 1.5rem; background: rgba(255,255,255,0.1); border: none; color: white; width: 40px; height: 40px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; z-index: 2; transition: all 0.3s;"><i class="fas fa-times"></i></button>
            <div class="modal-body" style="display: flex; flex-direction: column;">
                <h2 id="bModalTitle" style="font-size: 2.2rem; margin-bottom: 2rem; color: var(--primary-light);"></h2>
                <div id="bModalContent" style="color: rgba(255,255,255,0.85); font-size: 1.1rem; line-height: 1.8;"></div>
            </div>
        </div>
    </div>
    
    <script>
        function openBlogModal(btn) {
            const modal = document.getElementById('blogModal');
            const titleEl = document.getElementById('bModalTitle');
            const contentEl = document.getElementById('bModalContent');
            
            // Extract info from the parent article to find the title element html
            const article = btn.closest('.blog-card');
            const titleHtml = article.querySelector('h3').innerHTML;
            
            titleEl.innerHTML = titleHtml;
            contentEl.innerHTML = btn.getAttribute('data-full');
            
            // Fix language display
            const currentLang = localStorage.getItem('language') || 'en';
            contentEl.querySelectorAll('div[class^="lang-"]').forEach(div => {
                if(div.classList.contains('lang-' + currentLang)) {
                    div.style.display = 'block';
                } else {
                    div.style.display = 'none';
                }
            });
            
            modal.style.display = 'flex';
            setTimeout(() => {
                modal.style.opacity = '1';
                modal.querySelector('.modal-content').style.transform = 'translateY(0)';
            }, 10);
        }
        
        function closeBlogModal() {
            const modal = document.getElementById('blogModal');
            modal.style.opacity = '0';
            modal.querySelector('.modal-content').style.transform = 'translateY(20px)';
            setTimeout(() => {
                modal.style.display = 'none';
            }, 300);
        }
        
        // Close on outside click
        window.addEventListener('click', function(e) {
            const modal = document.getElementById('blogModal');
            if (e.target === modal) {
                closeBlogModal();
            }
        });
    </script>
"""

if 'id="blogModal"' not in new_html:
    new_html = new_html.replace('<!-- Back to Top Button -->', modal_html + '\n    <!-- Back to Top Button -->')

with open(file_path, "w", encoding="utf-8") as f:
    f.write(new_html)

print("Blog modals added successfully!")
