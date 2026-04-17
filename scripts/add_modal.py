import os

file_path = "/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/html-pages/projects.html"

with open(file_path, "r", encoding="utf-8") as f:
    html = f.read()

# Replace the closing logic of the buttons
old_button = """                        <a href="../Tempalet/Cards websit/index.html" target="_blank" class="btn-primary"
                            style="margin-top: 1rem; display: inline-block;">
                            <span data-i18n="pg_proj_v_temp">View Template</span>
                        </a>
                    </div>
                </div>"""

new_button_template = """                        <a href="{link}" target="_blank" class="btn-primary"
                            style="margin-top: 1rem; display: inline-block;">
                            <span data-i18n="pg_proj_v_temp">View Template</span>
                        </a>
                        <button class="btn-outline preview-btn" style="margin-top: 1rem; display: inline-block; margin-left: 0.5rem; padding: 1rem 1.5rem;" 
                            data-img="{img}" 
                            data-title="{title}" 
                            data-desc="{desc}" 
                            data-link="{link}">
                            <i class="fas fa-eye" style="margin-right: 0.5rem;"></i> <span data-i18n="pg_proj_preview">Preview</span>
                        </button>
                    </div>
                </div>"""

# Project Mapping (Hardcoded for simplicity)
projects = [
    {
        "search": """                        <a href="../Tempalet/Cards websit/index.html" target="_blank" class="btn-primary"
                            style="margin-top: 1rem; display: inline-block;">
                            <span data-i18n="pg_proj_v_temp">View Template</span>
                        </a>
                    </div>
                </div>""",
        "img": "../images/Seasons.png",
        "title": "Cards Website",
        "desc": "Elegant card-based website design with responsive grid layout.",
        "link": "../Tempalet/Cards websit/index.html"
    },
    {
        "search": """                        <a href="../Tempalet/Coffee Card 2024/index.html" target="_blank" class="btn-primary"
                            style="margin-top: 1rem; display: inline-block;">
                            <span data-i18n="pg_proj_v_temp">View Template</span>
                        </a>
                    </div>
                </div>""",
        "img": "../images/Coffee Journy.png",
        "title": "Coffee Card Style",
        "desc": "Modern coffee shop card layout with elegant animations.",
        "link": "../Tempalet/Coffee Card 2024/index.html"
    },
    {
        "search": """                        <a href="../Tempalet/Dragon Animation js/index.html" target="_blank" class="btn-primary"
                            style="margin-top: 1rem; display: inline-block;">
                            <span data-i18n="pg_proj_v_temp">View Template</span>
                        </a>
                    </div>
                </div>""",
        "img": "../images/3D Dragon.png",
        "title": "Dragon 3D Template",
        "desc": "Interactive 3D dragon animation with JavaScript.",
        "link": "../Tempalet/Dragon Animation js/index.html"
    },
    {
        "search": """                        <a href="../Tempalet/Draw with css/index.html" target="_blank" class="btn-primary"
                            style="margin-top: 1rem; display: inline-block;">
                            <span data-i18n="pg_proj_v_temp">View Template</span>
                        </a>
                    </div>
                </div>""",
        "img": "../images/Css Drowing.png",
        "title": "CSS Drawing Collection",
        "desc": "Pure CSS art and drawing showcase without external assets.",
        "link": "../Tempalet/Draw with css/index.html"
    },
    {
        "search": """                        <a href="../Tempalet/E-Commerce DashBord/index.html" target="_blank" class="btn-primary"
                            style="margin-top: 1rem; display: inline-block;">
                            <span data-i18n="pg_proj_v_temp">View Template</span>
                        </a>
                    </div>
                </div>""",
        "img": "../images/Dashbord page.png",
        "title": "Dashboard Template",
        "desc": "Comprehensive admin dashboard with data visualization.",
        "link": "../Tempalet/E-Commerce DashBord/index.html"
    },
    {
        "search": """                        <a href="../Tempalet/Grid Css 2/index.html" target="_blank" class="btn-primary"
                            style="margin-top: 1rem; display: inline-block;">
                            <span data-i18n="pg_proj_v_temp">View Template</span>
                        </a>
                    </div>
                </div>""",
        "img": "../images/Shose.png",
        "title": "Shoes Store Template",
        "desc": "Modern CSS Grid layout for a sneaker store.",
        "link": "../Tempalet/Grid Css 2/index.html"
    },
    {
        "search": """                        <a href="../Tempalet/Image Slaides JS/index.html" target="_blank" class="btn-primary"
                            style="margin-top: 1rem; display: inline-block;">
                            <span data-i18n="pg_proj_v_temp">View Template</span>
                        </a>
                    </div>
                </div>""",
        "img": "../images/Image Slider Animation.png",
        "title": "Image Slider",
        "desc": "Smooth JavaScript based image slider with transitions.",
        "link": "../Tempalet/Image Slaides JS/index.html"
    },
    {
        "search": """                        <a href="../Tempalet/Socota LandingPage/index.html" target="_blank" class="btn-primary"
                            style="margin-top: 1rem; display: inline-block;">
                            <span data-i18n="pg_proj_v_temp">View Template</span>
                        </a>
                    </div>
                </div>""",
        "img": "../images/Socotra.png",
        "title": "Socotra Project",
        "desc": "Beautiful landing page for Socotra Island travel.",
        "link": "../Tempalet/Socota LandingPage/index.html"
    },
    {
        "search": """                        <a href="../Tempalet/Vera Covers HTML SCSS BOOTSTRAP/index.html" target="_blank" class="btn-primary"
                            style="margin-top: 1rem; display: inline-block;">
                            <span data-i18n="pg_proj_v_temp">View Template</span>
                        </a>
                    </div>
                </div>""",
        "img": "../images/Pool Covers.png",
        "title": "Verra Covers",
        "desc": "Industrial website built with SCSS and Bootstrap.",
        "link": "../Tempalet/Vera Covers HTML SCSS BOOTSTRAP/index.html"
    }
]

for p in projects:
    if p["search"] in html and 'preview-btn' not in p["search"]: # make sure not previously replaced
        repl = new_button_template.format(link=p["link"], img=p["img"], title=p["title"], desc=p["desc"])
        html = html.replace(p["search"], repl)

modal_html = """
    <!-- Project Modal -->
    <div id="projectModal" class="project-modal" style="display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(11,11,11,0.85); backdrop-filter: blur(8px); z-index: 100000; justify-content: center; align-items: center; opacity: 0; transition: opacity 0.3s ease;">
        <div class="modal-content" style="background: var(--dark-card); border: 1px solid rgba(255,255,255,0.1); border-radius: 1rem; width: 90%; max-width: 900px; max-height: 90vh; overflow-y: auto; position: relative; transform: scale(0.9); transition: transform 0.3s ease; box-shadow: 0 20px 50px rgba(0,0,0,0.5);">
            <button id="closeModal" style="position: absolute; top: 1rem; right: 1rem; background: rgba(255,255,255,0.1); border: none; color: white; width: 40px; height: 40px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; z-index: 2; transition: all 0.3s;"><i class="fas fa-times"></i></button>
            <div class="modal-body" style="display: flex; flex-direction: column;">
                <div class="modal-img-container" style="width: 100%; height: 400px; overflow: hidden; background: #000; border-radius: 1rem 1rem 0 0;">
                    <img id="modalImg" src="" alt="Project Preview" style="width: 100%; height: 100%; object-fit: cover;">
                </div>
                <div class="modal-info" style="padding: 2rem;">
                    <h3 id="modalTitle" class="modal-title" style="font-size: 2rem; margin-bottom: 0.5rem;"></h3>
                    <p id="modalDesc" class="modal-desc" style="color: rgba(255,255,255,0.7); margin-bottom: 1.5rem; line-height: 1.6;"></p>
                    <a id="modalLink" href="#" target="_blank" class="btn-primary" style="display: inline-block;">
                        <span data-i18n="pg_proj_v_temp">View Template</span> <i class="fas fa-external-link-alt" style="margin-left: 0.5rem;"></i>
                    </a>
                </div>
            </div>
        </div>
    </div>
"""

if 'id="projectModal"' not in html:
    html = html.replace('<!-- WhatsApp Floating Button -->', modal_html + '\n    <!-- WhatsApp Floating Button -->')

with open(file_path, "w", encoding="utf-8") as f:
    f.write(html)

print("Modal elements added successfully with basic python!")
