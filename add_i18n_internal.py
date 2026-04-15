import os
import re

base = "/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/html-pages"

fixes = {
    # ======= ABOUT PAGE TIMELINE =======
    "about.html": [
        ('class="timeline-title"><i class="fas fa-rocket" style="color: #00CFFF; margin-right: 0.5rem;"></i>NoirByte Founded</div>',
         'class="timeline-title"><i class="fas fa-rocket" style="color: #00CFFF; margin-right: 0.5rem;"></i><span data-i18n="pg_abt_t1_ttl">NoirByte Founded</span></div>'),
        ('<div class="timeline-description">\n                                Ahmed Diaa establishes NoirByte',
         '<div class="timeline-description" data-i18n="pg_abt_t1_desc">\n                                Ahmed Diaa establishes NoirByte'),
        
        ('class="timeline-title"><i class="fas fa-bullseye" style="color: #00CFFF; margin-right: 0.5rem;"></i>First Major Client</div>',
         'class="timeline-title"><i class="fas fa-bullseye" style="color: #00CFFF; margin-right: 0.5rem;"></i><span data-i18n="pg_abt_t2_ttl">First Major Client</span></div>'),
        ('<div class="timeline-description">\n                                Successfully delivered enterprise-scale',
         '<div class="timeline-description" data-i18n="pg_abt_t2_desc">\n                                Successfully delivered enterprise-scale'),
        
        ('class="timeline-title"><i class="fas fa-users" style="color: #00CFFF; margin-right: 0.5rem;"></i>Team Expansion</div>',
         'class="timeline-title"><i class="fas fa-users" style="color: #00CFFF; margin-right: 0.5rem;"></i><span data-i18n="pg_abt_t3_ttl">Team Expansion</span></div>'),
        ('<div class="timeline-description">\n                                Grew from solo operation',
         '<div class="timeline-description" data-i18n="pg_abt_t3_desc">\n                                Grew from solo operation'),
        
        ('class="timeline-title"><i class="fas fa-lightbulb" style="color: #00CFFF; margin-right: 0.5rem;"></i>Innovation & Growth</div>',
         'class="timeline-title"><i class="fas fa-lightbulb" style="color: #00CFFF; margin-right: 0.5rem;"></i><span data-i18n="pg_abt_t4_ttl">Innovation & Growth</span></div>'),
        ('<div class="timeline-description">\n                                Launched proprietary tools',
         '<div class="timeline-description" data-i18n="pg_abt_t4_desc">\n                                Launched proprietary tools'),
    ],
    # ======= EDUCATION PAGE =======
    "education.html": [
        ('class="timeline-title">Master of Computer Science</div>', 'class="timeline-title" data-i18n="pg_edu_t1_ttl">Master of Computer Science</div>'),
        ('class="timeline-subtitle">Stanford University</div>', 'class="timeline-subtitle" data-i18n="pg_edu_t1_sub">Stanford University</div>'),
        ('<div class="timeline-description">\n                                Specialized in Human-Computer Interaction', '<div class="timeline-description" data-i18n="pg_edu_t1_desc">\n                                Specialized in Human-Computer Interaction'),
        
        ('class="timeline-title">Bachelor of Science in IT</div>', 'class="timeline-title" data-i18n="pg_edu_t2_ttl">Bachelor of Science in IT</div>'),
        ('class="timeline-subtitle">MIT</div>', 'class="timeline-subtitle" data-i18n="pg_edu_t2_sub">MIT</div>'),
        ('<div class="timeline-description">\n                                Foundation in software engineering, algorithms', '<div class="timeline-description" data-i18n="pg_edu_t2_desc">\n                                Foundation in software engineering, algorithms'),
    ],
    # ======= EXPERIENCE PAGE =======
    "experience.html": [
        ('class="timeline-title">Senior Frontend Developer</div>', 'class="timeline-title" data-i18n="pg_exp_t1_ttl">Senior Frontend Developer</div>'),
        ('class="timeline-subtitle">TechFlow Inc.</div>', 'class="timeline-subtitle" data-i18n="pg_exp_t1_sub">TechFlow Inc.</div>'),
        ('<li>Led a team of 5 developers', '<li data-i18n="pg_exp_t1_b1">Led a team of 5 developers'),
        ('<li>Architected the migration', '<li data-i18n="pg_exp_t1_b2">Architected the migration'),
        ('<li>Improved Core Web Vitals', '<li data-i18n="pg_exp_t1_b3">Improved Core Web Vitals'),
        
        ('class="timeline-title">UI/UX Engineer</div>', 'class="timeline-title" data-i18n="pg_exp_t2_ttl">UI/UX Engineer</div>'),
        ('class="timeline-subtitle">Creative Digital Studio</div>', 'class="timeline-subtitle" data-i18n="pg_exp_t2_sub">Creative Digital Studio</div>'),
        ('<li>Designed and implemented interactive', '<li data-i18n="pg_exp_t2_b1">Designed and implemented interactive'),
        ('<li>Created comprehensive design systems', '<li data-i18n="pg_exp_t2_b2">Created comprehensive design systems'),
        
        ('class="timeline-title">Web Developer</div>', 'class="timeline-title" data-i18n="pg_exp_t3_ttl">Web Developer</div>'),
        ('class="timeline-subtitle">StartUp Hub</div>', 'class="timeline-subtitle" data-i18n="pg_exp_t3_sub">StartUp Hub</div>'),
        ('<li>Developed full-stack web applications', '<li data-i18n="pg_exp_t3_b1">Developed full-stack web applications'),
        ('<li>Collaborated closely with designers', '<li data-i18n="pg_exp_t3_b2">Collaborated closely with designers'),
    ]
}

def apply_fixes():
    for fname, repls in fixes.items():
        fpath = os.path.join(base, fname)
        if not os.path.exists(fpath):
            continue
        with open(fpath, 'r', encoding='utf-8') as f:
            content = f.read()
        for old, new in repls:
            if old in content:
                content = content.replace(old, new, 1)
                print(f"  ✓ {fname}: fixed")
            else:
                print(f"  ✗ {fname}: NOT FOUND: {old[:60]}")
        with open(fpath, 'w', encoding='utf-8') as f:
            f.write(content)

apply_fixes()
