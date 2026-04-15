import re

with open("/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/html-pages/projects.html", "r", encoding="utf-8") as f:
    proj_html = f.read()

proj_reps = [
    ('<h3 class="project-title">NoirByte Studio</h3>', '<h3 class="project-title" data-i18n="pg_proj_1_t">NoirByte Studio</h3>'),
    ('<p class="project-description">\n                            Modern portfolio website with glassmorphism design and smooth animations.\n                        </p>', '<p class="project-description" data-i18n="pg_proj_1_d">\n                            Modern portfolio website with glassmorphism design and smooth animations.\n                        </p>'),
    ('View Project', '<span data-i18n="pg_proj_v_proj">View Project</span>'),
    
    ('<h3 class="project-title">Coffee Card Style</h3>', '<h3 class="project-title" data-i18n="pg_proj_2_t">Coffee Card Style</h3>'),
    ('<p class="project-description">\n                            Beautiful coffee shop template with product card styling.\n                        </p>', '<p class="project-description" data-i18n="pg_proj_2_d">\n                            Beautiful coffee shop template with product card styling.\n                        </p>'),
    ('View Template', '<span data-i18n="pg_proj_v_temp">View Template</span>'),
    
    ('<h3 class="project-title">Dragon 3D Template</h3>', '<h3 class="project-title" data-i18n="pg_proj_3_t">Dragon 3D Template</h3>'),
    ('<p class="project-description">\n                            Interactive 3D dragon template with stunning visual effects.\n                        </p>', '<p class="project-description" data-i18n="pg_proj_3_d">\n                            Interactive 3D dragon template with stunning visual effects.\n                        </p>'),
    
    ('<h3 class="project-title">Drawing Collection</h3>', '<h3 class="project-title" data-i18n="pg_proj_4_t">Drawing Collection</h3>'),
    ('<p class="project-description">\n                            Creative CSS drawings including characters, animations, and more.\n                        </p>', '<p class="project-description" data-i18n="pg_proj_4_d">\n                            Creative CSS drawings including characters, animations, and more.\n                        </p>'),
    ('View Collection ', '<span data-i18n="pg_proj_v_coll">View Collection </span>'),
    
    ('<i class="fas fa-user-astronaut"></i> Among Us Speed Art', '<i class="fas fa-user-astronaut"></i> <span data-i18n="pg_proj_4_l1">Among Us Speed Art</span>'),
    ('<i class="fas fa-paw"></i> Stitch By HTML&CSS', '<i class="fas fa-paw"></i> <span data-i18n="pg_proj_4_l2">Stitch By HTML&CSS</span>'),
    ('<i class="fas fa-paint-brush"></i> Drow By CSS', '<i class="fas fa-paint-brush"></i> <span data-i18n="pg_proj_4_l3">Drow By CSS</span>'),
]
for o, n in proj_reps:
    proj_html = proj_html.replace(o, n, 1)

with open("/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/html-pages/projects.html", "w", encoding="utf-8") as f:
    f.write(proj_html)

with open("/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/html-pages/blog.html", "r", encoding="utf-8") as f:
    blog_html = f.read()

blog_reps = [
    ('5 min read', '<span data-i18n="pg_blog_mr5">5 min read</span>'),
    ('7 min read', '<span data-i18n="pg_blog_mr7">7 min read</span>'),
    ('6 min read', '<span data-i18n="pg_blog_mr6">6 min read</span>'),
    ('4 min read', '<span data-i18n="pg_blog_mr4">4 min read</span>'),
    ('8 min read', '<span data-i18n="pg_blog_mr8">8 min read</span>'),
    
    ('<h3>10 CSS Tricks Every Developer Should Know in 2024</h3>', '<h3 data-i18n="pg_blog_1_t">10 CSS Tricks Every Developer Should Know in 2024</h3>'),
    ('<p>\n                            From modern layout techniques to stunning visual effects, these CSS tricks will level up your frontend game. Learn about container queries, cascade layers, and more.\n                        </p>', '<p data-i18n="pg_blog_1_d">\n                            From modern layout techniques to stunning visual effects, these CSS tricks will level up your frontend game. Learn about container queries, cascade layers, and more.\n                        </p>'),
    
    ('<h3>The Art of Dark Mode: Designing for the Shadows</h3>', '<h3 data-i18n="pg_blog_2_t">The Art of Dark Mode: Designing for the Shadows</h3>'),
    ('<p>\n                            Dark mode isn\'t just about inverting colors. Learn the science behind effective dark themes, contrast ratios, and how to create stunning dark UI that reduces eye strain.\n                        </p>', '<p data-i18n="pg_blog_2_d">\n                            Dark mode isn\'t just about inverting colors. Learn the science behind effective dark themes, contrast ratios, and how to create stunning dark UI that reduces eye strain.\n                        </p>'),
    
    ('<h3>JavaScript Performance: From Good to Blazing Fast</h3>', '<h3 data-i18n="pg_blog_3_t">JavaScript Performance: From Good to Blazing Fast</h3>'),
    ('<p>\n                            Optimize your JavaScript code for maximum performance. We cover requestAnimationFrame, Web Workers, lazy loading, and the art of writing efficient DOM manipulations.\n                        </p>', '<p data-i18n="pg_blog_3_d">\n                            Optimize your JavaScript code for maximum performance. We cover requestAnimationFrame, Web Workers, lazy loading, and the art of writing efficient DOM manipulations.\n                        </p>'),
    
    ('<h3>Responsive Design Beyond Media Queries</h3>', '<h3 data-i18n="pg_blog_4_t">Responsive Design Beyond Media Queries</h3>'),
    ('<p>\n                            Modern CSS gives us powerful tools like clamp(), min(), max(), and container queries. Learn how to create truly fluid designs that adapt to any screen size without breakpoints.\n                        </p>', '<p data-i18n="pg_blog_4_d">\n                            Modern CSS gives us powerful tools like clamp(), min(), max(), and container queries. Learn how to create truly fluid designs that adapt to any screen size without breakpoints.\n                        </p>'),
    
    ('<h3>Creating Stunning Animations with Pure CSS</h3>', '<h3 data-i18n="pg_blog_5_t">Creating Stunning Animations with Pure CSS</h3>'),
    ('<p>\n                            No JavaScript needed! Explore advanced CSS animation techniques including @keyframes, custom properties, and scroll-driven animations that bring your designs to life.\n                        </p>', '<p data-i18n="pg_blog_5_d">\n                            No JavaScript needed! Explore advanced CSS animation techniques including @keyframes, custom properties, and scroll-driven animations that bring your designs to life.\n                        </p>'),
    
    ('<h3>SEO Essentials for Frontend Developers</h3>', '<h3 data-i18n="pg_blog_6_t">SEO Essentials for Frontend Developers</h3>'),
    ('<p>\n                            Meta tags, structured data, Core Web Vitals, and semantic HTML — everything a frontend developer needs to know to build SEO-friendly websites that rank higher.\n                        </p>', '<p data-i18n="pg_blog_6_d">\n                            Meta tags, structured data, Core Web Vitals, and semantic HTML — everything a frontend developer needs to know to build SEO-friendly websites that rank higher.\n                        </p>'),
    
    ('Read More ', '<span data-i18n="pg_blog_rm">Read More </span>')
]
for o, n in blog_reps:
    blog_html = blog_html.replace(o, n) # Global replace for "Read More "

with open("/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/html-pages/blog.html", "w", encoding="utf-8") as f:
    f.write(blog_html)

print("HTML tags inserted.")
