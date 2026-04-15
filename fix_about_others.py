import re
import os

with open("/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/html-pages/about.html", "r", encoding="utf-8") as f:
    text = f.read()

reps = [
    # Values Descriptions
    ('<p class="card-text">\n                        We never compromise on quality. Every line of code, every pixel matters.\n                    </p>',
     '<p class="card-text" data-i18n="pg_about_v1_d">\n                        We never compromise on quality. Every line of code, every pixel matters.\n                    </p>'),
    ('<p class="card-text">\n                        We stay ahead of the curve, embracing new technologies and methodologies.\n                    </p>',
     '<p class="card-text" data-i18n="pg_about_v2_d">\n                        We stay ahead of the curve, embracing new technologies and methodologies.\n                    </p>'),
    ('<p class="card-text">\n                        Open communication and honesty are the foundation of our client relationships.\n                    </p>',
     '<p class="card-text" data-i18n="pg_about_v3_d">\n                        Open communication and honesty are the foundation of our client relationships.\n                    </p>'),
    ('<p class="card-text">\n                        We measure success by the real-world impact our solutions create.\n                    </p>',
     '<p class="card-text" data-i18n="pg_about_v4_d">\n                        We measure success by the real-world impact our solutions create.\n                    </p>'),
    
    # Professional Exp Title
    ('<h2 class="section-title">Professional <span class="gradient-text">Experience</span></h2>',
     '<h2 class="section-title" data-i18n="pg_about_pe_title">Professional <span class="gradient-text">Experience</span></h2>'),
    ('<p class="section-subtitle">\n                    A journey through roles, technologies, and achievements that shaped NoirByte.\n                </p>',
     '<p class="section-subtitle" data-i18n="pg_about_pe_desc">\n                    A journey through roles, technologies, and achievements that shaped NoirByte.\n                </p>'),
     
    # Senior Full Stack Developer (about.html version)
    ('<div class="timeline-title">Senior Full Stack Developer</div>', '<div class="timeline-title" data-i18n="pg_exp_1_t">Senior Full Stack Developer</div>'),
    ('<div class="timeline-org">TechCorp Solutions</div>', '<div class="timeline-org" data-i18n="pg_exp_1_o">TechCorp Solutions</div>'),
    ('<div class="timeline-description">\n                                Leading development of enterprise-scale web applications and mentoring junior developers.\n                            </div>',
     '<div class="timeline-description" data-i18n="pg_exp_1_d">\n                                Leading development of enterprise-scale web applications and mentoring junior developers.\n                            </div>'),
    ('<li>Architected and implemented microservices architecture serving 100K+ users</li>', '<li data-i18n="pg_exp_1_b1">Architected and implemented microservices architecture serving 100K+ users</li>'),
    ('<li>Reduced application load time by 60% through performance optimization</li>', '<li data-i18n="pg_exp_1_b2">Reduced application load time by 60% through performance optimization</li>'),
    ('<li>Led a team of 5 developers in agile development practices</li>', '<li data-i18n="pg_exp_1_b3">Led a team of 5 developers in agile development practices</li>'),
    ('<li>Implemented CI/CD pipelines reducing deployment time by 75%</li>', '<li data-i18n="pg_exp_1_b4">Implemented CI/CD pipelines reducing deployment time by 75%</li>'),
    
    # Frontend Developer
    ('<div class="timeline-title">Frontend Developer</div>', '<div class="timeline-title" data-i18n="pg_exp_2_t">Frontend Developer</div>'),
    ('<div class="timeline-org">Digital Innovations Inc.</div>', '<div class="timeline-org" data-i18n="pg_exp_2_o">Digital Innovations Inc.</div>'),
    ('<div class="timeline-description">\n                                Developed responsive web applications and collaborated with UX designers.\n                            </div>',
     '<div class="timeline-description" data-i18n="pg_exp_2_d">\n                                Developed responsive web applications and collaborated with UX designers.\n                            </div>'),
    ('<li>Built 15+ responsive web applications using React and Vue.js</li>', '<li data-i18n="pg_exp_2_b1">Built 15+ responsive web applications using React and Vue.js</li>'),
    ('<li>Improved accessibility compliance to WCAG 2.1 AA standards</li>', '<li data-i18n="pg_exp_2_b2">Improved accessibility compliance to WCAG 2.1 AA standards</li>'),
    ('<li>Implemented design system used across 20+ projects</li>', '<li data-i18n="pg_exp_2_b3">Implemented design system used across 20+ projects</li>'),
    
    # Junior Web Developer
    ('<div class="timeline-title">Junior Web Developer</div>', '<div class="timeline-title" data-i18n="pg_exp_3_t">Junior Web Developer</div>'),
    ('<div class="timeline-org">StartUp Hub</div>', '<div class="timeline-org" data-i18n="pg_exp_3_o">StartUp Hub</div>'),
    ('<div class="timeline-description">\n                                Contributed to various client projects and learned modern web development practices.\n                            </div>',
     '<div class="timeline-description" data-i18n="pg_exp_3_d">\n                                Contributed to various client projects and learned modern web development practices.\n                            </div>'),
    ('<li>Developed and maintained 10+ client websites</li>', '<li data-i18n="pg_exp_3_b1">Developed and maintained 10+ client websites</li>'),
    ('<li>Collaborated with designers to implement pixel-perfect UIs</li>', '<li data-i18n="pg_exp_3_b2">Collaborated with designers to implement pixel-perfect UIs</li>'),
    
    # Education title
    ('<h2 class="section-title">Education & <span class="gradient-text">Learning</span></h2>',
     '<h2 class="section-title" data-i18n="pg_edu_title">Education & <span class="gradient-text">Learning</span></h2>'),
    ('<p class="section-subtitle">\n                    A commitment to continuous learning and professional development.\n                </p>',
     '<p class="section-subtitle" data-i18n="pg_about_edu_desc">\n                    A commitment to continuous learning and professional development.\n                </p>'),
     
    # Bachelor ...
    ('<div class="timeline-title">Bachelor of Computer Science</div>', '<div class="timeline-title" data-i18n="pg_edu_1_t">Bachelor of Computer Science</div>'),
    ('<div class="timeline-org">University of Technology</div>', '<div class="timeline-org" data-i18n="pg_edu_1_o">University of Technology</div>'),
    ('<div class="timeline-description">\n                                Focused on software engineering, web technologies, and algorithm design.\n                            </div>',
     '<div class="timeline-description" data-i18n="pg_edu_1_d">\n                                Focused on software engineering, web technologies, and algorithm design.\n                            </div>'),
    ('<li>Graduated with First Class Honors (GPA: 3.8/4.0)</li>', '<li data-i18n="pg_edu_1_b1">Graduated with First Class Honors (GPA: 3.8/4.0)</li>'),
    ('<li>Senior project: Real-time collaborative code editor</li>', '<li data-i18n="pg_edu_1_b2">Senior project: Real-time collaborative code editor</li>'),
    ('<li>Published research paper on web performance optimization</li>', '<li data-i18n="pg_edu_1_b3">Published research paper on web performance optimization</li>'),
    
    # Full stack ...
    ('<div class="timeline-title">Full Stack Web Development</div>', '<div class="timeline-title" data-i18n="pg_edu_2_t">Full Stack Web Development</div>'),
    ('<div class="timeline-org">Coding Bootcamp Academy</div>', '<div class="timeline-org" data-i18n="pg_edu_2_o">Coding Bootcamp Academy</div>'),
    ('<div class="timeline-description">\n                                Intensive 6-month program covering modern web development stack.\n                            </div>',
     '<div class="timeline-description" data-i18n="pg_edu_2_d">\n                                Intensive 6-month program covering modern web development stack.\n                            </div>'),
    ('<li>Completed 600+ hours of hands-on coding</li>', '<li data-i18n="pg_edu_2_b1">Completed 600+ hours of hands-on coding</li>'),
    ('<li>Built 12 full-stack projects from scratch</li>', '<li data-i18n="pg_edu_2_b2">Built 12 full-stack projects from scratch</li>'),
    
    # UI UX
    ('<div class="timeline-title">UI/UX Design Fundamentals</div>', '<div class="timeline-title" data-i18n="pg_edu_3_t">UI/UX Design Fundamentals</div>'),
    ('<div class="timeline-org">Design Institute Online</div>', '<div class="timeline-org" data-i18n="pg_edu_3_o">Design Institute Online</div>'),
    ('<div class="timeline-description">\n                                Professional certification in user interface and user experience design.\n                            </div>',
     '<div class="timeline-description" data-i18n="pg_edu_3_d">\n                                Professional certification in user interface and user experience design.\n                            </div>'),
     
    # Certifications
    ('<h2 class="section-title">Professional <span class="gradient-text">Certifications</span></h2>',
     '<h2 class="section-title" data-i18n="pg_about_cert_t">Professional <span class="gradient-text">Certifications</span></h2>'),
    ('<h3 class="card-title">AWS Certified Developer</h3>', '<h3 class="card-title" data-i18n="pg_cert_1_t">AWS Certified Developer</h3>'),
    ('<p class="card-text">Amazon Web Services</p>', '<p class="card-text" data-i18n="pg_cert_1_d">Amazon Web Services</p>'),
    
    ('<h3 class="card-title">Professional Scrum Master</h3>', '<h3 class="card-title" data-i18n="pg_cert_2_t">Professional Scrum Master</h3>'),
    ('<p class="card-text">Scrum.org</p>', '<p class="card-text" data-i18n="pg_cert_2_d">Scrum.org</p>'),
    
    ('<h3 class="card-title">Meta Frontend Developer</h3>', '<h3 class="card-title" data-i18n="pg_cert_3_t">Meta Frontend Developer</h3>'),
    ('<p class="card-text">Meta</p>', '<p class="card-text" data-i18n="pg_cert_3_d">Meta</p>'),
    
    ('<h3 class="card-title">Google Analytics Certified</h3>', '<h3 class="card-title" data-i18n="pg_cert_4_t">Google Analytics Certified</h3>'),
    ('<p class="card-text">Google</p>', '<p class="card-text" data-i18n="pg_cert_4_d">Google</p>'),
    
    # Founder text
    ('<h3 style="font-size: 2rem; margin-bottom: 0.5rem;">Ahmed Diaa</h3>', '<h3 style="font-size: 2rem; margin-bottom: 0.5rem;" data-i18n="pg_about_fn_n">Ahmed Diaa</h3>'),
    ('<p style="color: #00CFFF; font-weight: 600; margin-bottom: 1rem; font-size: 1.1rem;">Founder & Lead Developer</p>', '<p style="color: #00CFFF; font-weight: 600; margin-bottom: 1rem; font-size: 1.1rem;" data-i18n="pg_about_fn_t">Founder & Lead Developer</p>'),
    ('<p style="color: rgba(255, 255, 255, 0.7); line-height: 1.8;">\n                                Passionate about creating digital experiences that leave a lasting impact. \n                                With over 5 years of experience in web development, I founded NoirByte to \n                                bring together exceptional talent and deliver outstanding results for our clients.\n                            </p>',
     '<p style="color: rgba(255, 255, 255, 0.7); line-height: 1.8;" data-i18n="pg_about_fn_d">\n                                Passionate about creating digital experiences that leave a lasting impact. \n                                With over 5 years of experience in web development, I founded NoirByte to \n                                bring together exceptional talent and deliver outstanding results for our clients.\n                            </p>')
]

for old, new in reps:
    if old in text:
        text = text.replace(old, new, 1)
        print("Replaced:", new[:40])
    elif new in text:
        print("Already updated:", new[:40])
    else:
        print("NOT FOUND:", old[:60])

with open("/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/html-pages/about.html", "w", encoding="utf-8") as f:
    f.write(text)

