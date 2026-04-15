// ============================================
// NoirByte - Main JavaScript
// ============================================

// --- Preloader ---
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('hidden');
            document.body.classList.add('page-transition');
        }, 800);
    } else {
        document.body.classList.add('page-transition');
    }
});

// --- Scroll Progress Bar ---
const scrollProgress = document.getElementById('scrollProgress');
if (scrollProgress) {
    window.addEventListener('scroll', () => {
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = (scrollTop / scrollHeight) * 100;
        scrollProgress.style.width = progress + '%';
    });
}

// --- Code Rain Animation ---
const canvas = document.getElementById('codeRain');
if (canvas) {
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = '010101010101{}[]()<>/\\\\|;:,.#$@*&^%!?~`';
    const charArray = chars.split('');
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);

    function draw() {
        ctx.fillStyle = 'rgba(11, 11, 11, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = 'rgba(0, 114, 255, 0.8)';
        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < drops.length; i++) {
            const char = charArray[Math.floor(Math.random() * charArray.length)];
            ctx.fillText(char, i * fontSize, drops[i] * fontSize);

            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }

    let lastTime = 0;
    function animate(currentTime) {
        if (currentTime - lastTime > 33) {
            draw();
            lastTime = currentTime;
        }
        requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// --- Mobile Menu Toggle ---
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        navLinks.classList.toggle('active');
        mobileMenuBtn.classList.toggle('active');
    });

    navLinks.addEventListener('click', (e) => {
        if (e.target.tagName === 'A') {
            navLinks.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
        }
    });

    document.addEventListener('click', (e) => {
        if (!mobileMenuBtn.contains(e.target) && !navLinks.contains(e.target)) {
            navLinks.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            navLinks.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
        }
    });
}

// --- Logo Change on Scroll ---
const navbar = document.querySelector('.navbar');
const logoImage = document.querySelector('.logo-image');

if (logoImage) {
    const fullLogo = '../images/Logo Full Version RAW.png';
    const compactLogo = '../images/Logo RAW.png';

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            logoImage.src = compactLogo;
        } else {
            navbar.classList.remove('scrolled');
            logoImage.src = fullLogo;
        }
    });
}

// --- Page Transition on Link Click ---
document.querySelectorAll('a').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.endsWith('.html') && !link.getAttribute('target')) {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const destination = this.href;
            document.body.classList.add('page-transition-out');
            setTimeout(() => {
                window.location.href = destination;
            }, 300);
        });
    }
});

// --- Smooth Scroll ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// --- Animated Stats Counter ---
function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'));
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 2000;
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    function update() {
        current += increment;
        if (current >= target) {
            el.textContent = target + suffix;
            return;
        }
        el.textContent = Math.floor(current) + suffix;
        requestAnimationFrame(update);
    }
    update();
}

const statValues = document.querySelectorAll('.stat-value[data-target]');
if (statValues.length > 0) {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statValues.forEach(el => {
        el.textContent = '0';
        statsObserver.observe(el);
    });
}

// --- Project Filtering ---
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card[data-category]');

if (filterButtons.length > 0) {
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.classList.remove('filter-hidden');
                    card.classList.add('filter-show');
                } else {
                    card.classList.add('filter-hidden');
                    card.classList.remove('filter-show');
                }
            });
        });
    });
}

// --- Toast Notification ---
function showToast(message, type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const icon = type === 'success' ? '✓' : '✕';
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span style="font-size:1.2rem">${icon}</span> ${message}`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('toast-out');
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// --- Contact Form Submission (Formspree) ---
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        fetch(contactForm.action || 'https://formspree.io/f/YOUR_FORM_ID', {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
        })
        .then(response => {
            if (response.ok) {
                showToast('Message sent successfully! We\'ll get back to you soon.');
                contactForm.reset();
            } else {
                showToast('Failed to send message. Please try again.', 'error');
            }
        })
        .catch(() => {
            showToast('Network error. Please check your connection.', 'error');
        })
        .finally(() => {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        });
    });
}

// --- Animate elements on scroll (Staggered) ---
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections with staggered delays
document.querySelectorAll('.glass-card, .project-card, .timeline-item, .blog-card, .service-card, .testimonial-card').forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    const delay = (index % 6) * 0.1; // Stagger within groups of 6
    el.style.transition = `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`;
    observer.observe(el);
});

// --- Back to Top Button ---
const backToTopBtn = document.getElementById('backToTop');
if (backToTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// --- JS Logic for FAQ, Skills, and Modal ---
// 1. FAQ Accordion
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const item = question.parentElement;
        const isActive = item.classList.contains('active');
        
        // Close all other FAQs
        document.querySelectorAll('.faq-item').forEach(otherItem => {
            otherItem.classList.remove('active');
        });
        
        // Toggle clicked FAQ
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// 2. Animated Skills Progress Bars
const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progress = entry.target.getAttribute('data-progress');
            entry.target.style.width = progress;
            skillsObserver.unobserve(entry.target); // Only animate once
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.skill-bar').forEach(bar => {
    skillsObserver.observe(bar);
});

// 3. Project Modal
const modal = document.getElementById('projectModal');
const modalClose = document.getElementById('closeModal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalLink = document.getElementById('modalLink');
const previewBtns = document.querySelectorAll('.preview-btn');

if (modal && modalClose) {
    previewBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const img = btn.getAttribute('data-img');
            const titleHTML = btn.getAttribute('data-title');
            const descHTML = btn.getAttribute('data-desc');
            const linkHref = btn.getAttribute('data-link');
            
            modalImg.src = img;
            modalTitle.innerHTML = titleHTML;
            modalDesc.innerHTML = descHTML;
            modalLink.href = linkHref;
            
            modal.style.display = 'flex';
            // slight delay to allow display flex to apply before opacity transition
            setTimeout(() => {
                modal.style.opacity = '1';
                modal.querySelector('.modal-content').style.transform = 'scale(1)';
            }, 10);
        });
    });

    const closeModalFunc = () => {
        modal.style.opacity = '0';
        modal.querySelector('.modal-content').style.transform = 'scale(0.9)';
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    };

    modalClose.addEventListener('click', closeModalFunc);
    
    // Close on click outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModalFunc();
        }
    });
}

// --- Custom Backend Contact Form Handler ---
document.addEventListener('DOMContentLoaded', function() {
    const customContactForm = document.getElementById('customContactForm');
    
    if (customContactForm) {
        customContactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const submitBtn = customContactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            // Loading state
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
            
            // Gather data
            const formData = new FormData(customContactForm);
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                subject: formData.get('subject'),
                message: formData.get('message')
            };
            
            try {
                // Pointing to local backend server
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });
                
                const result = await response.json();
                
                if (result.success) {
                    alert(result.message || 'Message sent successfully!');
                    customContactForm.reset();
                } else {
                    alert('Error: ' + (result.message || 'Failed to send message.'));
                }
            } catch (error) {
                console.error("Form Submit Error:", error);
                alert('We could not reach the server. Make sure the backend connects.');
            } finally {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        });
    }
});

// --- Resume Dropdown Functionality ---
document.addEventListener('DOMContentLoaded', function() {
    const dropdownTrigger = document.querySelector('.dropdown-trigger');
    const dropdownMenu = document.querySelector('.dropdown-menu');

    if (dropdownTrigger && dropdownMenu) {
        dropdownTrigger.addEventListener('click', function(e) {
            e.preventDefault();
        });

        document.addEventListener('click', function(e) {
            if (!dropdownTrigger.contains(e.target) && !dropdownMenu.contains(e.target)) {
                dropdownMenu.style.opacity = '0';
                dropdownMenu.style.visibility = 'hidden';
                dropdownMenu.style.transform = 'translateY(10px)';
            }
        });

        dropdownTrigger.addEventListener('click', function() {
            if (dropdownMenu.style.opacity === '1' && dropdownMenu.style.visibility === 'visible') {
                dropdownMenu.style.opacity = '0';
                dropdownMenu.style.visibility = 'hidden';
                dropdownMenu.style.transform = 'translateY(10px)';
            } else {
                dropdownMenu.style.opacity = '1';
                dropdownMenu.style.visibility = 'visible';
                dropdownMenu.style.transform = 'translateY(0)';
            }
        });
    }
});

// --- Language Switcher ---
const langBtn = document.getElementById('langBtn');
const langDropdown = document.getElementById('langDropdown');

if (langBtn && langDropdown) {
    langBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        langDropdown.classList.toggle('show');
    });

    document.addEventListener('click', () => {
        langDropdown.classList.remove('show');
    });

    // Full translation data
    const translations = {
        en: {
            home: 'Home', about: 'About', projects: 'Projects', contact: 'Contact', blog: 'Blog',
            heroTitle: 'NoirByte',
            heroSubtitle: 'Code in shadows, brilliance in light.',
            heroDesc: "We craft sleek, powerful, and visually striking websites that reflect a brand's identity with precision and elegance.",
            viewProjects: 'View Projects', getInTouch: 'Get in Touch',
            statProjects: 'Projects Completed', statClients: 'Happy Clients',
            statYears: 'Years Experience', statCommits: 'Code Commits',
            aboutTitle: 'Where <span class="gradient-text">Creativity</span> Meets Code',
            aboutDesc1: "Founded in 2024 by Ahmed Diaa, NoirByte stands at the intersection of design and technology. We believe that great design isn't just seen — it's felt.",
            aboutDesc2: "Our journey has been driven by one belief: Real creativity happens in the dark, and true brilliance shines when it's brought to light.",
            learnMore: 'Learn More About Us',
            missionTitle: 'Our Mission',
            missionDesc: 'To empower brands with digital experiences that transcend aesthetics and create meaningful connections.',
            feat1: 'Modern Design', feat2: 'Clean Code', feat3: 'User-Centric', feat4: 'Performance-First',
            featuredTitle: 'Featured <span class="gradient-text">Templates</span>',
            featuredDesc: 'Explore our collection of web templates and see how we bring creative designs to life.',
            viewAll: 'View All Templates',
            ctaTitle: 'Ready to Start Your Project?',
            ctaDesc: "Let's collaborate and create something extraordinary together. Your vision, our expertise.",
            getStarted: 'Get Started', seeWork: 'See Our Work',
            footerDesc: 'Code in shadows, brilliance in light. We craft sleek, powerful, and visually striking websites.',
            copyright: '© 2024 NoirByte. Founded by Ahmed Diaa. All rights reserved.',
            scrollDown: 'Scroll Down',
            servicesTitle: 'What We <span class="gradient-text">Do</span>',
            servicesDesc: 'We deliver end-to-end digital solutions that help your brand stand out.',
            svc1_t: 'Web Design', svc1_d: 'Beautiful, modern interfaces crafted with precision and attention to every detail.',
            svc2_t: 'Frontend Development', svc2_d: 'Clean, performant code using the latest technologies and best practices.',
            svc3_t: 'E-Commerce', svc3_d: 'Complete online store solutions that convert visitors into customers.',
            svc4_t: 'Responsive Design', svc4_d: 'Pixel-perfect experiences across every device, from desktop to mobile.',
            svc5_t: 'Performance', svc5_d: 'Lightning-fast load times and smooth interactions that keep users engaged.',
            svc6_t: 'SEO Optimization', svc6_d: 'Search-engine friendly code and structure that helps you rank higher.',
            testimonialsTitle: 'What Clients <span class="gradient-text">Say</span>',
            testimonialsDesc: "Don\'t just take our word for it — hear from the brands we\'ve helped grow.",
            test1_text: 'NoirByte completely transformed our online presence. The attention to detail and the quality of work exceeded all our expectations. Highly recommended!',
            test1_name: 'Sarah Mitchell', test1_role: 'CEO, TechVentures',
            test2_text: 'Working with NoirByte was a game-changer for our startup. They delivered a stunning website on time and within budget. The results speak for themselves.',
            test2_name: 'Alex Kim', test2_role: 'Founder, StartUp Flow',
            test3_text: 'The e-commerce platform NoirByte built for us increased our online sales by 200%. Their understanding of both design and technology is remarkable.',
            test3_name: 'Rania Laith', test3_role: 'Marketing Director, Bloom Co.',
            test4_text: 'Professional, creative, and incredibly responsive. NoirByte is our go-to partner for all things digital. They truly understand the art of web development.',
            test4_name: 'Mehmet Yılmaz', test4_role: 'CTO, Digital Hub Istanbul',
            footerNav: 'Navigation', footerQuick: 'Quick Links',
            footerExp: 'Experience', footerEdu: 'Education',
            footerResume: 'Resume <i class="fas fa-chevron-down"></i>',
            err404_title: 'Lost in the Shadows',
            err404_desc: "The page you\'re looking for doesn\'t exist or has been moved. Don\'t worry — let\'s guide you back to the light.",
            err404_home: '<i class="fas fa-home" style="margin-right: 0.5rem;"></i>Back to Home',
            err404_contact: '<i class="fas fa-envelope" style="margin-right: 0.5rem;"></i>Contact Us',
            faq_title: 'Frequently Asked <span class="gradient-text">Questions</span>',
            faq_q1: 'How long does it take to build a website?',
            faq_a1: 'The timeline varies depending on the complexity of the project. A standard corporate website usually takes 2-4 weeks, while complex E-commerce solutions can take 6-10 weeks.',
            faq_q2: 'What is your pricing structure?',
            faq_a2: 'Every project is unique. We provide customized quotes after a free consultation where we determine your exact needs and scope. We ensure our solutions offer maximum ROI.',
            faq_q3: 'Do you provide ongoing maintenance?',
            faq_a3: 'Yes! We offer monthly maintenance packages which include security updates, content changes, performance monitoring, and regular backups.',
            faq_q4: 'Do you design logos and branding?',
            faq_a4: 'Yes, we provide full digital branding services including logo design, color palette selection, and brand guidelines to ensure your identity shines online.',
            pg_skills_title: 'Technical <span class="gradient-text">Expertise</span>',
            pg_skills_desc: 'A look at the tools and technologies in our development arsenal.',
            pg_skills_frontend: 'Frontend Development',
            pg_skills_backend: 'Backend & Tools',
            pg_proj_preview: 'Preview',
            // About Page
            pg_about_title: 'About <span class="gradient-text">NoirByte</span>',
            pg_about_subtitle: 'Code in shadows, brilliance in light.',
            pg_about_desc: 'NoirByte is a modern web design and development studio built on the art of contrast — where creativity begins in the shadows and shines in the light.',
            pg_about_mission_t: 'Our Mission',
            pg_about_vision_t: 'Our Vision',
            'pg_about_mission_d1': 'To empower brands with digital experiences that transcend aesthetics and create meaningful connections between businesses and their audiences.',
            'pg_about_mission_d2': "We believe that great design isn't just seen — it's felt. Every project we undertake is an opportunity to push boundaries and redefine what's possible in the digital space.",
            'pg_about_vision_d1': 'To become the go-to studio for brands seeking innovative, high-performance digital solutions that stand out in a crowded digital landscape.',
            'pg_about_vision_d2': 'We envision a future where technology and creativity seamlessly merge to create experiences that not only look beautiful but solve real problems and drive measurable results.',
            pg_about_journey_t: 'Our <span class="gradient-text">Journey</span>',
            pg_about_values_t: 'Our <span class="gradient-text">Values</span>',
            pg_about_values_d: 'The principles that guide everything we do at NoirByte.',
            'pg_about_journey_d': 'From a small creative vision to a symbol of bold design and technical excellence.',
            'pg_abt_t1_ttl': 'NoirByte Founded',
            'pg_abt_t1_desc': 'Ahmed Diaa establishes NoirByte with a vision to create meaningful digital experiences.',
            'pg_abt_t2_ttl': 'First Major Client',
            'pg_abt_t2_desc': 'Successfully delivered enterprise-scale e-commerce platform, establishing credibility.',
            'pg_abt_t3_ttl': 'Team Expansion',
            'pg_abt_t3_desc': 'Grew from solo operation to a collaborative team of designers and developers.',
            'pg_abt_t4_ttl': 'Innovation & Growth',
            'pg_abt_t4_desc': 'Launched proprietary tools and expanded service offerings to meet client needs.',
            pg_about_v1: 'Excellence', pg_about_v2: 'Innovation', pg_about_v3: 'Transparency', pg_about_v4: 'Impact',
            pg_about_v1_d: 'We never compromise on quality. Every line of code, every pixel matters.',
            pg_about_v2_d: 'We stay ahead of the curve, embracing new technologies and methodologies.',
            pg_about_v3_d: 'Open communication and honesty are the foundation of our client relationships.',
            pg_about_v4_d: 'We measure success by the real-world impact our solutions create.',
            pg_about_pe_title: 'Professional <span class="gradient-text">Experience</span>',
            pg_about_pe_desc: 'A journey through roles, technologies, and achievements that shaped NoirByte.',
            pg_exp_3_t: 'Junior Web Developer',
            pg_exp_3_o: 'StartUp Hub',
            pg_exp_3_dt: 'Jan 2020 - May 2021',
            pg_exp_3_d: 'Contributed to various client projects and learned modern web development practices.',
            pg_exp_3_b1: 'Developed and maintained 10+ client websites',
            pg_exp_3_b2: 'Collaborated with designers to implement pixel-perfect UIs',
            pg_about_edu_desc: 'A commitment to continuous learning and professional development.',
            pg_edu_3_t: 'UI/UX Design Fundamentals',
            pg_edu_3_o: 'Design Institute Online',
            pg_edu_3_d: 'Professional certification in user interface and user experience design.',
            pg_about_cert_t: 'Professional <span class="gradient-text">Certifications</span>',
            pg_cert_1_t: 'AWS Certified Developer',
            pg_cert_1_d: 'Amazon Web Services',
            pg_cert_2_t: 'Professional Scrum Master',
            pg_cert_2_d: 'Scrum.org',
            pg_cert_3_t: 'Meta Frontend Developer',
            pg_cert_3_d: 'Meta',
            pg_cert_4_t: 'Google Analytics Certified',
            pg_cert_4_d: 'Google',
            pg_about_fn_n: 'Ahmed Diaa',
            pg_about_fn_t: 'Founder & Lead Developer',
            pg_about_fn_d: "With a passion for clean code and beautiful design, Ahmed founded NoirByte in 2024 to create digital experiences that matter. His vision of blending shadows and light has shaped the studio's unique identity and approach to web development.",
            // Projects Page
            pg_proj_title: 'Our <span class="gradient-text">Templates</span>',
            pg_proj_desc: 'Explore our collection of innovative web templates and case studies. Each project showcases our commitment to excellence and creativity.',
            // Contact Page
            pg_contact_title: 'Let\'s <span class="gradient-text">Connect</span>',
            pg_contact_desc: 'Have a project in mind? We\'d love to hear from you. Let\'s create something extraordinary together.',
            pg_contact_getintouch: 'Get in Touch',
            pg_contact_info: 'Whether you have a question, a project idea, or just want to say hello, we\'re here to listen.',
            pg_contact_lbl_email: 'Email', pg_contact_lbl_phone: 'Phone', pg_contact_lbl_loc: 'Location', pg_contact_val_loc: 'Remote / Global',
            pg_contact_follow: 'Follow Us',
            pg_contact_send: 'Send us a Message',
            pg_contact_name: 'Your Name', pg_contact_email: 'Your Email', pg_contact_subject: 'Subject',
            pg_contact_message: 'Message', pg_contact_submit: 'Send Message',
            pg_contact_hours_t: 'Working Hours',
            pg_contact_hours_1: 'We\'re available Monday through Friday, 9:00 AM - 6:00 PM (EST)',
            pg_contact_hours_2: 'Response time: Usually within 24 hours',
            pg_contact_hours_3: 'For urgent inquiries, please call or email directly',
            // Blog Page
            pg_blog_title: 'Our <span class="gradient-text">Blog</span>',
            pg_blog_desc: 'Tips, tricks, and insights from our journey in web development. Stay updated with the latest trends.',
            // Education Page
            pg_edu_title: 'Education & <span class="gradient-text">Learning</span>',
            pg_edu_desc: 'A commitment to continuous learning and staying at the forefront of web technologies.',
            pg_edu_academic: 'Academic <span class="gradient-text">Background</span>',
            pg_edu_certs: 'Certifications & <span class="gradient-text">Awards</span>',
            // Experience Page
            pg_exp_title: 'Professional <span class="gradient-text">Experience</span>',
            pg_exp_desc: 'A journey through roles, technologies, and successful project deliveries.',
            pg_exp_cta_t: 'Want to Work Together?',
            pg_exp_cta_d: 'Let\'s bring your vision to life.',
            'pg_edu_1_t': 'Bachelor of Computer Science',
            'pg_edu_1_o': 'University of Technology',
            'pg_edu_1_d': 'Focused on software engineering, web technologies, and algorithm design.',
            'pg_edu_1_b1': 'Graduated with First Class Honors (GPA: 3.8/4.0)',
            'pg_edu_1_b2': 'Senior project: Real-time collaborative code editor',
            'pg_edu_1_b3': 'Published research paper on web performance optimization',
            'pg_edu_2_t': 'Full Stack Web Development',
            'pg_edu_2_o': 'Coding Bootcamp Academy',
            'pg_edu_2_d': 'Intensive 6-month program covering modern web development stack.',
            'pg_edu_2_b1': 'Completed 600+ hours of hands-on coding',
            'pg_edu_2_b2': 'Built 12 full-stack projects from scratch',
            'pg_exp_1_t': 'Senior Full Stack Developer',
            'pg_exp_1_o': 'TechCorp Solutions',
            'pg_exp_1_dt': 'Jan 2023 - Present',
            'pg_exp_1_d': 'Leading development of enterprise-scale web applications and mentoring junior developers.',
            'pg_exp_1_b1': 'Architected and implemented microservices architecture serving 100K+ users',
            'pg_exp_1_b2': 'Reduced application load time by 60% through performance optimization',
            'pg_exp_1_b3': 'Led a team of 5 developers in agile development practices',
            'pg_exp_1_b4': 'Implemented CI/CD pipelines reducing deployment time by 75%',
            'pg_exp_2_t': 'Frontend Developer',
            'pg_exp_2_o': 'Digital Innovations Inc.',
            'pg_exp_2_dt': 'Jun 2021 - Dec 2022',
            'pg_exp_2_d': 'Developed responsive web applications and collaborated with UX designers.',
            'pg_exp_2_b1': 'Built 15+ responsive web applications using React and Vue.js',
            'pg_exp_2_b2': 'Improved accessibility compliance to WCAG 2.1 AA standards',
            'pg_exp_2_b3': 'Implemented design system used across 20+ projects'
       ,
            pg_proj_v_proj: 'View Project',
            pg_proj_v_temp: 'View Template',
            pg_proj_v_coll: 'View Collection ',
            pg_proj_1_t: 'NoirByte Studio',
            pg_proj_1_d: 'Modern portfolio website with glassmorphism design and smooth animations.',
            pg_proj_2_t: 'Coffee Card Style',
            pg_proj_2_d: 'Beautiful coffee shop template with product card styling.',
            pg_proj_3_t: 'Dragon 3D Template',
            pg_proj_3_d: 'Interactive 3D dragon template with stunning visual effects.',
            pg_proj_4_t: 'Drawing Collection',
            pg_proj_4_d: 'Creative CSS drawings including characters, animations, and more.',
            pg_proj_4_l1: 'Among Us Speed Art',
            pg_proj_4_l2: 'Stitch By HTML&CSS',
            pg_proj_4_l3: 'Drow By CSS',
            pg_proj_cta_t: 'Need a Custom Template?',
            pg_proj_cta_d: "Let's create something unique for your brand with the same level of excellence and creativity.",
            pg_proj_cta_btn: 'Start Your Project',

            pg_blog_rm: 'Read More ',
            pg_blog_mr4: '4 min read',
            pg_blog_mr5: '5 min read',
            pg_blog_mr6: '6 min read',
            pg_blog_mr7: '7 min read',
            pg_blog_mr8: '8 min read',
            pg_blog_1_t: '10 CSS Tricks Every Developer Should Know in 2024',
            pg_blog_1_d: 'From modern layout techniques to stunning visual effects, these CSS tricks will level up your frontend game. Learn about container queries, cascade layers, and more.',
            pg_blog_2_t: 'The Art of Dark Mode: Designing for the Shadows',
            pg_blog_2_d: "Dark mode isn't just about inverting colors. Learn the science behind effective dark themes, contrast ratios, and how to create stunning dark UI that reduces eye strain.",
            pg_blog_3_t: 'JavaScript Performance: From Good to Blazing Fast',
            pg_blog_3_d: 'Optimize your JavaScript code for maximum performance. We cover requestAnimationFrame, Web Workers, lazy loading, and the art of writing efficient DOM manipulations.',
            pg_blog_4_t: 'Responsive Design Beyond Media Queries',
            pg_blog_4_d: 'Modern CSS gives us powerful tools like clamp(), min(), max(), and container queries. Learn how to create truly fluid designs that adapt to any screen size without breakpoints.',
            pg_blog_5_t: 'Creating Stunning Animations with Pure CSS',
            pg_blog_5_d: 'No JavaScript needed! Explore advanced CSS animation techniques including @keyframes, custom properties, and scroll-driven animations that bring your designs to life.',
            pg_blog_6_t: 'SEO Essentials for Frontend Developers',
            pg_blog_6_d: 'Meta tags, structured data, Core Web Vitals, and semantic HTML — everything a frontend developer needs to know to build SEO-friendly websites that rank higher.'
         },
        ar: {
            home: 'الرئيسية', about: 'من نحن', projects: 'المشاريع', contact: 'تواصل معنا', blog: 'المدونة',
            heroTitle: 'نويار بايتس',
            heroSubtitle: 'نبرمج في الظل لتتألق في النور.',
            heroDesc: 'نصمم مواقع أنيقة قوية وجذابة تعكس هوية العلامة التجارية بدقة وأناقة.',
            viewProjects: 'استعراض المشاريع', getInTouch: 'تواصل معنا',
            statProjects: 'مشروع مكتمل', statClients: 'عميل سعيد',
            statYears: 'سنوات خبرة', statCommits: 'عملية برمجية',
            aboutTitle: 'حيث يلتقي <span class="gradient-text">الإبداع</span> بالبرمجة',
            aboutDesc1: 'تأسست نوار بايت عام 2024 على يد أحمد ضياء، لتقف عند نقطة التقاء التصميم والتكنولوجيا. نؤمن بأن التصميم الرائع لا يُرى فحسب — بل يُحس ويُشعر به.',
            aboutDesc2: 'رحلتنا مدفوعة بإيمان واحد: الإبداع الحقيقي يولد في الظلام، والتألق الحقيقي يسطع حين يخرج إلى النور.',
            learnMore: 'اعرف المزيد عنا',
            missionTitle: 'مهمتنا',
            missionDesc: 'تمكين العلامات التجارية من خلال تجارب رقمية تتجاوز الجماليات وتخلق روابط ذات معنى.',
            feat1: 'تصميم عصري', feat2: 'كود نظيف', feat3: 'تركيز على المستخدم', feat4: 'أداء أولاً',
            featuredTitle: 'قوالب <span class="gradient-text">مميزة</span>',
            featuredDesc: 'استكشف مجموعتنا من قوالب الويب وشاهد كيف نحوّل التصاميم الإبداعية إلى واقع.',
            viewAll: 'عرض جميع القوالب',
            ctaTitle: 'مستعد لبدء مشروعك؟',
            ctaDesc: 'دعنا نتعاون ونصنع شيئاً استثنائياً معاً. رؤيتك، خبرتنا.',
            getStarted: 'ابدأ الآن', seeWork: 'شاهد أعمالنا',
            footerDesc: 'نبرمج في الظل، ونتألق في النور. نصمم مواقع أنيقة وقوية وجذابة بصرياً.',
            copyright: '© 2024 نويار بايتس. أسسها أحمد ضياء. جميع الحقوق محفوظة.',
            scrollDown: 'مرر للأسفل',
            servicesTitle: 'ما <span class="gradient-text">نقدمه</span>',
            servicesDesc: 'نقدم حلولاً رقمية شاملة تساعد علامتك التجارية على التميز.',
            svc1_t: 'تصميم الويب', svc1_d: 'واجهات حديثة وجميلة مصممة بدقة واهتمام بكل التفاصيل.',
            svc2_t: 'تطوير الواجهات', svc2_d: 'أكواد نظيفة وعالية الأداء باستخدام أحدث التقنيات وأفضل الممارسات.',
            svc3_t: 'التجارة الإلكترونية', svc3_d: 'حلول متاجر إلكترونية متكاملة تحوّل الزوار إلى عملاء.',
            svc4_t: 'تصميم متجاوب', svc4_d: 'تجربة مثالية على كل جهاز، من الحاسوب إلى الهاتف المحمول.',
            svc5_t: 'الأداء', svc5_d: 'سرعة تحميل خاطفة وتفاعلات سلسة تحافظ على تفاعل المستخدمين.',
            svc6_t: 'تحسين محركات البحث', svc6_d: 'أكواد وبنية صديقة لمحركات البحث تساعدك على تصدر الترتيب.',
            testimonialsTitle: 'ماذا يقول <span class="gradient-text">العملاء</span>',
            testimonialsDesc: 'لا تأخذ كلامنا فقط — استمع للعلامات التجارية التي ساعدناها على النمو.',
            test1_text: 'نويار بايتس غيّر تواجدنا الرقمي بالكامل. الاهتمام بالتفاصيل وجودة العمل فاقا جميع توقعاتنا. ننصح بهم بشدة!',
            test1_name: 'سارة ميتشل', test1_role: 'المديرة التنفيذية، تيك فنتشرز',
            test2_text: 'العمل مع نويار بايتس كان نقطة تحول لشركتنا الناشئة. قدموا موقعاً مذهلاً في الوقت المحدد وضمن الميزانية.',
            test2_name: 'أليكس كيم', test2_role: 'المؤسس، ستارت أب فلو',
            test3_text: 'منصة التجارة الإلكترونية التي بناها لنا نويار بايتس زادت مبيعاتنا بنسبة 200%. فهمهم للتصميم والتكنولوجيا مذهل.',
            test3_name: 'رانيا ليث', test3_role: 'مديرة التسويق، بلوم',
            test4_text: 'محترفون ومبدعون وسريعو الاستجابة. نويار بايتس شريكنا المفضل في كل ما يخص الرقمية.',
            test4_name: 'محمد يلماز', test4_role: 'المدير التقني، ديجيتال هاب إسطنبول',
            footerNav: 'التنقل', footerQuick: 'روابط سريعة',
            footerExp: 'الخبرة', footerEdu: 'التعليم',
            footerResume: 'السيرة الذاتية <i class="fas fa-chevron-down"></i>',
            err404_title: 'ضائع في الظلال',
            err404_desc: 'الصفحة التي تبحث عنها غير موجودة أو تم نقلها. لا تقلق — دعنا نرشدك إلى النور.',
            err404_home: '<i class="fas fa-home" style="margin-right: 0.5rem;"></i>العودة للرئيسية',
            err404_contact: '<i class="fas fa-envelope" style="margin-right: 0.5rem;"></i>تواصل معنا',
            faq_title: 'الأسئلة <span class="gradient-text">الشائعة</span>',
            faq_q1: 'كم يستغرق بناء موقع إلكتروني؟',
            faq_a1: 'يختلف الإطار الزمني باختلاف تعقيد المشروع. المواقع التعريفية العادية تستغرق أسبوعين إلى ٤ أسابيع، بينما تصل متاجر التجارة الإلكترونية المعقدة إلى ٦-١٠ أسابيع.',
            faq_q2: 'ما هي هيكلة الأسعار لديكم؟',
            faq_a2: 'كل مشروع فريد من نوعه. نقدم تسعيراً مخصصاً بعد استشارة مجانية نحدد فيها احتياجاتك ونطاق العمل للتأكد من حصولك على أعلى عائد استثماري.',
            faq_q3: 'هل تقدمون صيانة مستمرة للموقع؟',
            faq_a3: 'نعم! نقدم باقات صيانة شهرية تشمل التحديثات الأمنية، تغيير المحتوى، مراقبة الأداء، والنسخ الاحتياطي الدوري.',
            faq_q4: 'هل تصممون الشعارات (اللوجو) والهوية البصرية؟',
            faq_a4: 'نعم، نقدم خدمات الهوية البصرية المتكاملة لتشمل تصميم اللوجو واختيار الألوان وقواعد الهوية لتتألق إلكترونياً.',
            pg_skills_title: 'المهارات <span class="gradient-text">التقنية</span>',
            pg_skills_desc: 'نظرة على أهم التقنيات والأدوات في ترسانتنا البرمجية للتطوير.',
            pg_skills_frontend: 'تطوير الواجهات الأمامية',
            pg_skills_backend: 'الأنظمة الخلفية والأدوات',
            pg_proj_preview: 'معاينة',
            // About Page
            pg_about_title: 'عن <span class="gradient-text">نويار بايتس</span>',
            pg_about_subtitle: 'نبرمج في الظل لتتألق في النور.',
            pg_about_desc: 'نويار بايتس هو استوديو حديث لتصميم وتطوير الويب مبني على فن التباين — حيث يبدأ الإبداع في الظل ويتألق في النور.',
            pg_about_mission_t: 'مهمتنا',
            pg_about_vision_t: 'رؤيتنا',
            'pg_about_mission_d1': 'لتمكين العلامات التجارية بتجارب رقمية تتجاوز الجمال وتخلق روابط ذات معنى بين الشركات وجمهورها.',
            'pg_about_mission_d2': 'نحن نؤمن بأن التصميم العظيم لا يُرى فقط — بل يُشعر به. كل مشروع نتولاه هو فرصة لدفع الحدود وإعادة تعريف الممكن في الفضاء الرقمي.',
            'pg_about_vision_d1': 'أن نصبح الاستوديو المفضل للعلامات التجارية التي تبحث عن حلول رقمية مبتكرة وعالية الأداء تبرز في مشهد رقمي مزدحم.',
            'pg_about_vision_d2': 'نتصور مستقبلاً تندمج فيه التكنولوجيا والإبداع بسلاسة لإنشاء تجارب لا تبدو جميلة فحسب، بل تحل مشاكل حقيقية وتحقق نتائج قابلة للقياس.',
            pg_about_journey_t: '<span class="gradient-text">رحلتنا</span>',
            pg_about_values_t: '<span class="gradient-text">قيمنا</span>',
            pg_about_values_d: 'المبادئ التي توجه كل ما نقوم به في نويار بايتس.',
            'pg_about_journey_d': 'من رؤية إبداعية صغيرة إلى رمز للتصميم الجريء والتميز التقني.',
            'pg_abt_t1_ttl': 'تأسيس نويار بايتس',
            'pg_abt_t1_desc': 'أحمد ضياء يؤسس نويار بايتس برؤية لإنشاء تجارب رقمية ذات معنى.',
            'pg_abt_t2_ttl': 'أول عميل رئيسي',
            'pg_abt_t2_desc': 'تسليم منصة تجارة إلكترونية على مستوى الشركات بنجاح، مما أرسى مصداقيتنا.',
            'pg_abt_t3_ttl': 'توسع الفريق',
            'pg_abt_t3_desc': 'النمو من عملية فردية إلى فريق تعاوني من المصممين والمطورين.',
            'pg_abt_t4_ttl': 'الابتكار والنمو',
            'pg_abt_t4_desc': 'إطلاق أدوات خاصة وتوسيع عروض الخدمات لتلبية احتياجات العملاء.',
            pg_about_v1: 'التميز', pg_about_v2: 'الابتكار', pg_about_v3: 'الشفافية', pg_about_v4: 'التأثير',
            pg_about_v1_d: 'نحن لا نساوم أبدًا على الجودة. كل سطر من الأكواد وكل بكسل له أهميته.',
            pg_about_v2_d: 'نبقى في طليعة التطور، من خلال تبني أحدث التقنيات والمنهجيات.',
            pg_about_v3_d: 'التواصل المفتوح والصدق هما أساس علاقتنا بعملائنا.',
            pg_about_v4_d: 'نحن نقيس النجاح من خلال التأثير الواقعي الذي تحدثه حلولنا.',
            pg_about_pe_title: 'الخبرة <span class="gradient-text">المهنية</span>',
            pg_about_pe_desc: 'رحلة عبر الأدوار، التقنيات، والإنجازات التي شكلت نويار بايتس.',
            pg_exp_3_t: 'مطور ويب مبتدئ',
            pg_exp_3_o: 'محور الشركات الناشئة (StartUp Hub)',
            pg_exp_3_dt: 'يناير 2020 - مايو 2021',
            pg_exp_3_d: 'المساهمة في مشاريع عملاء متنوعة وتعلم ممارسات تطوير الويب الحديثة.',
            pg_exp_3_b1: 'تطوير وصيانة أكثر من 10 مواقع للعملاء',
            pg_exp_3_b2: 'التعاون مع المصمמים لتنفيذ واجهات مستخدم بدقة متناهية',
            pg_about_edu_desc: 'الالتزام بالتعلم المستمر والتطوير المهني.',
            pg_edu_3_t: 'أساسيات تصميم واجهة وتجربة المستخدم (UI/UX)',
            pg_edu_3_o: 'معهد التصميم عبر الإنترنت',
            pg_edu_3_d: 'شهادة مهنية في تصميم واجهة المستخدم وتجربة المستخدم.',
            pg_about_cert_t: 'الشهادات <span class="gradient-text">المهنية</span>',
            pg_cert_1_t: 'مطور معتمد من AWS',
            pg_cert_1_d: 'خدمات أمازون ويب',
            pg_cert_2_t: 'سيد سكروم المحترف (Scrum Master)',
            pg_cert_2_d: 'موقع Scrum.org',
            pg_cert_3_t: 'مطور واجهات أمامية من ميتا',
            pg_cert_3_d: 'شركة ميتا',
            pg_cert_4_t: 'معتمد في تحليلات جوجل',
            pg_cert_4_d: 'شركة جوجل',
            pg_about_fn_n: 'أحمد ضياء',
            pg_about_fn_t: 'المؤسس والمطور الرئيسي',
            pg_about_fn_d: "بشغفٍ للكود النظيف والتصميم المذهل، أسس أحمد 'نويار بايتس' في عام 2024 لخلق تجارب رقمية ذات أثر حقيقي. رؤيته بدمج الظلال والنور شكلت الهوية الفريدة للاستوديو ونهجه نحو تطوير الويب.",
            // Projects Page
            pg_proj_title: '<span class="gradient-text">قوالبنا</span>',
            pg_proj_desc: 'استكشف مجموعتنا من قوالب الويب المبتكرة ودراسات الحالة. يعكس كل مشروع التزامنا بالتميز والإبداع.',
            // Contact Page
            pg_contact_title: 'دعنا <span class="gradient-text">نتواصل</span>',
            pg_contact_desc: 'هل لديك مشروع في ذهنك؟ نود الاستماع إليك. دعنا نصنع شيئاً استثنائياً معاً.',
            pg_contact_getintouch: 'ابقا على تواصل معنا',
            pg_contact_info: 'سواء كان لديك سؤال، فكرة مشروع، أو فقط تريد إلقاء التحية، نحن هنا للاستماع.',
            pg_contact_lbl_email: 'البريد الإلكتروني', pg_contact_lbl_phone: 'رقم الهاتف', pg_contact_lbl_loc: 'الموقع', pg_contact_val_loc: 'عن بعد / عالمي',
            pg_contact_follow: 'تابعنا',
            pg_contact_send: 'أرسل لنا رسالة',
            pg_contact_name: 'اسمك', pg_contact_email: 'بريدك الإلكتروني', pg_contact_subject: 'الموضوع',
            pg_contact_message: 'الرسالة', pg_contact_submit: 'إرسال الرسالة',
            pg_contact_hours_t: 'ساعات العمل',
            pg_contact_hours_1: 'متاحون من الاثنين للجمعة، 9:00 صباحاً - 6:00 مساءً',
            pg_contact_hours_2: 'وقت الاستجابة: غالباً خلال 24 ساعة',
            pg_contact_hours_3: 'للاستفسارات العاجلة، يرجى الاتصال أو إرسال بريد إلكتروني مباشرةً',
            // Blog Page
            pg_blog_title: '<span class="gradient-text">مدونتنا</span>',
            pg_blog_desc: 'نصائح، حيل، ورؤى من رحلتنا في تطوير الويب. ابق على اطلاع بأحدث الاتجاهات.',
            // Education Page
            pg_edu_title: 'التعليم و <span class="gradient-text">التعلم</span>',
            pg_edu_desc: 'التزام بالتعلم المستمر والبقاء في طليعة تقنيات الويب.',
            pg_edu_academic: 'الخلفية <span class="gradient-text">الأكاديمية</span>',
            pg_edu_certs: 'شهادات و <span class="gradient-text">جوائز</span>',
            // Experience Page
            pg_exp_title: 'الخبرة <span class="gradient-text">المهنية</span>',
            pg_exp_desc: 'رحلة عبر الأدوار، التقنيات، وتسليم المشاريع بنجاح.',
            pg_exp_cta_t: 'تريد العمل معاً؟',
            pg_exp_cta_d: 'دعنا نحول رؤيتك إلى حقيقة.',
            'pg_edu_1_t': 'بكالوريوس علوم الحاسب',
            'pg_edu_1_o': 'جامعة التكنولوجيا',
            'pg_edu_1_d': 'التركيز على هندسة البرمجيات وتقنيات الويب وتصميم الخوارزميات.',
            'pg_edu_1_b1': 'تخرج بمرتبة الشرف الأولى (المعدل التراكمي: 3.8/4.0)',
            'pg_edu_1_b2': 'مشروع التخرج: محرر أكواد تعاوني في الوقت الفعلي',
            'pg_edu_1_b3': 'نشر ورقة بحثية حول تحسين أداء الويب',
            'pg_edu_2_t': 'تطوير الويب المتكامل (Full Stack)',
            'pg_edu_2_o': 'أكاديمية تدريب البرمجة',
            'pg_edu_2_d': 'برنامج مكثف لمدة 6 أشهر يغطي أحدث تقنيات تطوير الويب.',
            'pg_edu_2_b1': 'إكمال أكثر من 600 ساعة من البرمجة العملية',
            'pg_edu_2_b2': 'بناء 12 مشروع ويب متكامل من الصفر',
            'pg_exp_1_t': 'مطور Full Stack أول',
            'pg_exp_1_o': 'حلول تك كورب',
            'pg_exp_1_dt': 'يناير 2023 - الحاضر',
            'pg_exp_1_d': 'قيادة تطوير تطبيقات ويب ذات نطاق واسع وتوجيه المطورين المبتدئين.',
            'pg_exp_1_b1': 'هندسة وتنفيذ بنية خدمات مصغرة (Microservices) تخدم أكثر من 100 ألف مستخدم',
            'pg_exp_1_b2': 'تقليل وقت تحميل التطبيق بنسبة 60% من خلال تحسين الأداء',
            'pg_exp_1_b3': 'إدارة فريق من 5 مطورين باستخدام المنهجية الرشيقة (Agile)',
            'pg_exp_1_b4': 'تنفيذ مسارات CI/CD لتقليل وقت النشر بنسبة 75%',
            'pg_exp_2_t': 'مطور واجهات أمامية',
            'pg_exp_2_o': 'شركة الابتكارات الرقمية',
            'pg_exp_2_dt': 'يونيو 2021 - ديسمبر 2022',
            'pg_exp_2_d': 'تطوير تطبيقات ويب متجاوبة والتعاون مع مصممي تجربة المستخدم.',
            'pg_exp_2_b1': 'بناء أكثر من 15 تطبيق ويب متجاوب باستخدام React و Vue.js',
            'pg_exp_2_b2': 'تحسين التوافق مع معايير الوصول (WCAG 2.1 AA)',
            'pg_exp_2_b3': 'تنفيذ نظام تصميم (Design System) مُستخدم عبر أكثر من 20 مشروع'
       ,
            pg_proj_v_proj: 'عرض المشروع',
            pg_proj_v_temp: 'عرض القالب',
            pg_proj_v_coll: 'عرض المجموعة ',
            pg_proj_1_t: 'استوديو نويار بايتس',
            pg_proj_1_d: 'موقع تعريفي حديث باستخدام تصميم Glassmorphism مع حركات سلسلة.',
            pg_proj_2_t: 'ستايل بطاقة القهوة',
            pg_proj_2_d: 'قالب مقهى جميل مع تصميم أنيق لبطاقات المنتجات.',
            pg_proj_3_t: 'قالب التنين 3D',
            pg_proj_3_d: 'قالب تنين ثلاثي الأبعاد تفاعلي مع تأثيرات بصرية مذهلة.',
            pg_proj_4_t: 'مجموعة رسومات',
            pg_proj_4_d: 'رسوم CSS إبداعية تتضمن شخصيات ورسوم متحركة والمزيد.',
            pg_proj_4_l1: 'رسمة Among Us',
            pg_proj_4_l2: 'رسمة ستيتش בـ HTML و CSS',
            pg_proj_4_l3: 'رسمة בـ CSS خالص',
            pg_proj_cta_t: 'هل تبحث عن قالب مخصص؟',
            pg_proj_cta_d: 'دعنا نصنع شيئاً فريداً لعلامتك التجارية بنفس مستوى التميز والإبداع.',
            pg_proj_cta_btn: 'ابدأ مشروعك',

            pg_blog_rm: 'اقرأ المزيد ',
            pg_blog_mr4: '4 دقائق للقراءة',
            pg_blog_mr5: '5 دقائق للقراءة',
            pg_blog_mr6: '6 دقائق للقراءة',
            pg_blog_mr7: '7 دقائق للقراءة',
            pg_blog_mr8: '8 دقائق للقراءة',
            pg_blog_1_t: '10 حيل CSS يجب أن يعرفها كل مطور في 2024',
            pg_blog_1_d: 'من تقنيات التخطيط الحديثة إلى التأثيرات المرئية المذهلة، ستعمل حيل CSS هذه على رفع مستوى تطوير الواجهات. تعرف على تخصيص الحاويات والمزيد.',
            pg_blog_2_t: 'فن الوضع الليلي: التصميم للظلال',
            pg_blog_2_d: 'الوضع الداكن لا يقتصر على عكس الألوان. تعرف على العلم وراء السمات المظلمة الفعالة والتباين لتقليل إجهاد العين.',
            pg_blog_3_t: 'أداء جافا سكريبت: من جيد إلى السرعة القصوى',
            pg_blog_3_d: 'قم بتحسين كود جافا سكريبت للحصول على أقصى أداء. نحن نغطي Web Workers، والتحميل الكسول، وفن التعامل بكفاءة مع DOM.',
            pg_blog_4_t: 'التصميم المتجاوب يتجاوز الاستعلامات الإعلامية',
            pg_blog_4_d: 'تمنحنا CSS الحديثة أدوات قوية مثل clamp() و min(). تعرف على كيفية إنشاء تصميمات مرنة تتكيف مع أي شاشة.',
            pg_blog_5_t: 'إنشاء رسومات متحركة مذهلة باستخدام CSS خالص',
            pg_blog_5_d: 'لا داعي لاستخدام جافا سكريبت! اكتشف تقنيات الرسوم المتحركة في CSS واستخدم الخصائص المخصصة لإضفاء الحيوية.',
            pg_blog_6_t: 'أساسيات تحسين محركات البحث لمطوري الواجهات',
            pg_blog_6_d: 'العلامات الوصفية، والبيانات المنظمة، والمؤشرات الحيوية — كل ما يحتاجه المطور لبناء مواقع تتصدر الترتيب.'
         },
        tr: {
            home: 'Ana Sayfa', about: 'Hakkımızda', projects: 'Projeler', contact: 'İletişim', blog: 'Blog',
            heroTitle: 'NoirByte',
            heroSubtitle: 'Gölgelerde kodla, ışıkta parlat.',
            heroDesc: 'Bir markanın kimliğini hassasiyet ve zarafetle yansıtan şık, güçlü ve görsel olarak çarpıcı web siteleri tasarlıyoruz.',
            viewProjects: 'Projeleri Gör', getInTouch: 'İletişime Geç',
            statProjects: 'Tamamlanan Proje', statClients: 'Mutlu Müşteri',
            statYears: 'Yıllık Deneyim', statCommits: 'Kod İşlemi',
            aboutTitle: '<span class="gradient-text">Yaratıcılık</span> Kodla Buluşuyor',
            aboutDesc1: '2024 yılında Ahmed Diaa tarafından kurulan NoirByte, tasarım ve teknolojinin kesişim noktasında duruyor. Harika tasarımın sadece görülmediğine — aynı zamanda hissedildiğine inanıyoruz.',
            aboutDesc2: 'Yolculuğumuz tek bir inançla yönlendirilmiştir: Gerçek yaratıcılık karanlıkta doğar ve gerçek parlaklık ışığa çıktığında parlar.',
            learnMore: 'Hakkımızda Daha Fazla',
            missionTitle: 'Misyonumuz',
            missionDesc: 'Markaları estetik ötesinde anlamlı bağlantılar kuran dijital deneyimlerle güçlendirmek.',
            feat1: 'Modern Tasarım', feat2: 'Temiz Kod', feat3: 'Kullanıcı Odaklı', feat4: 'Performans Öncelikli',
            featuredTitle: 'Öne Çıkan <span class="gradient-text">Şablonlar</span>',
            featuredDesc: 'Web şablon koleksiyonumuzu keşfedin ve yaratıcı tasarımları nasıl hayata geçirdiğimizi görün.',
            viewAll: 'Tüm Şablonları Gör',
            ctaTitle: 'Projenize Başlamaya Hazır mısınız?',
            ctaDesc: 'Birlikte işbirliği yapalım ve olağanüstü bir şey yaratalım. Sizin vizyonunuz, bizim uzmanlığımız.',
            getStarted: 'Başlayın', seeWork: 'Çalışmalarımızı Görün',
            footerDesc: 'Gölgelerde kodla, ışıkta parlat. Şık, güçlü ve görsel olarak çarpıcı web siteleri tasarlıyoruz.',
            copyright: '© 2024 NoirByte. Ahmed Diaa tarafından kuruldu. Tüm hakları saklıdır.',
            scrollDown: 'Aşağı Kaydır',
            servicesTitle: 'Ne <span class="gradient-text">Yapıyoruz</span>',
            servicesDesc: 'Markanızın öne çıkmasına yardımcı olan uçtan uca dijital çözümler sunuyoruz.',
            svc1_t: 'Web Tasarım', svc1_d: 'Hassasiyet ve her detaya özen ile tasarlanmış güzel, modern arayüzler.',
            svc2_t: 'Önyüz Geliştirme', svc2_d: 'En son teknolojiler ve en iyi uygulamalarla temiz, performanslı kod.',
            svc3_t: 'E-Ticaret', svc3_d: 'Ziyaretçileri müşteriye dönüştüren eksiksiz çevrimiçi mağaza çözümleri.',
            svc4_t: 'Duyarlı Tasarım', svc4_d: 'Masaüstünden mobile her cihazda piksel mükemmelliğinde deneyimler.',
            svc5_t: 'Performans', svc5_d: 'Kullanıcıları meşgul tutan yıldırım hızında yükleme süreleri ve akıcı etkileşimler.',
            svc6_t: 'SEO Optimizasyonu', svc6_d: 'Daha üst sıralarda yer almanıza yardımcı olan arama motoru dostu kod ve yapı.',
            testimonialsTitle: 'Müşteriler Ne <span class="gradient-text">Diyor</span>',
            testimonialsDesc: 'Sadece bizim sözümüze güvenmeyin — büyümesine yardımcı olduğumuz markalardan dinleyin.',
            test1_text: 'NoirByte çevrimiçi varlığımızı tamamen dönüştürdü. Detaylara gösterilen özen ve iş kalitesi tüm beklentilerimizi aştı. Kesinlikle tavsiye ederiz!',
            test1_name: 'Sarah Mitchell', test1_role: 'CEO, TechVentures',
            test2_text: 'NoirByte ile çalışmak startup\'ımız için ezber bozucu oldu. Zamanında ve bütçe dahilinde çarpıcı bir web sitesi teslim ettiler.',
            test2_name: 'Alex Kim', test2_role: 'Kurucu, StartUp Flow',
            test3_text: 'NoirByte\'ın bizim için oluşturduğu e-ticaret platformu çevrimiçi satışlarımızı %200 artırdı. Hem tasarım hem teknoloji anlayışları olağanüstü.',
            test3_name: 'Rania Laith', test3_role: 'Pazarlama Direktörü, Bloom Co.',
            test4_text: 'Profesyonel, yaratıcı ve inanılmaz duyarlı. NoirByte dijital her konuda başvurduğumuz ortağımız.',
            test4_name: 'Mehmet Yılmaz', test4_role: 'CTO, Digital Hub İstanbul',
            footerNav: 'Gezinme', footerQuick: 'Hızlı Bağlantılar',
            footerExp: 'Deneyim', footerEdu: 'Eğitim',
            footerResume: 'Özgeçmiş <i class="fas fa-chevron-down"></i>',
            err404_title: 'Gölgelerde Kayboldum',
            err404_desc: 'Aradığınız sayfa mevcut değil veya taşınmış. Endişelenmeyin — sizi ışığa geri yönlendirelim.',
            err404_home: '<i class="fas fa-home" style="margin-right: 0.5rem;"></i>Ana Sayfaya Dön',
            err404_contact: '<i class="fas fa-envelope" style="margin-right: 0.5rem;"></i>İletişime Geçin',
            faq_title: 'Sık Sorulan <span class="gradient-text">Sorular</span>',
            faq_q1: 'Bir web sitesi yapmak ne kadar sürer?',
            faq_a1: 'Zaman çizelgesi projenin karmaşıklığına bağlı olarak değişir. Standart bir kurumsal web sitesi 2-4 hafta sürerken karmaşık E-ticaret çözümleri 6-10 hafta sürebilir.',
            faq_q2: 'Fiyatlandırma yapınız nedir?',
            faq_a2: 'Her proje benzersizdir. İhtiyaçlarınızı belirlediğimiz ücretsiz bir görüşmeden sonra özel fiyat teklifleri sunuyoruz. Çözümlerimizin maksimum getiri sağlamasını hedefliyoruz.',
            faq_q3: 'Sürekli bakım sağlıyor musunuz?',
            faq_a3: 'Evet! Güvenlik güncellemeleri, içerik değişiklikleri, performans izleme ve yedeklemeleri içeren aylık bakım paketleri sunuyoruz.',
            faq_q4: 'Markalama ve Logo tasarımı yapıyor musunuz?',
            faq_a4: 'Evet, dijital ortamda parlamanızı sağlamak için logo tasarımı, renk paleti ve marka ilkeleri gibi tam dijital markalama hizmetleri sunuyoruz.',
            pg_skills_title: 'Teknik <span class="gradient-text">Uzmanlık</span>',
            pg_skills_desc: 'Geliştirme cephaneliğimizdeki araçlara ve teknolojilere bir bakış.',
            pg_skills_frontend: 'Ön Yüz Geliştirme (Frontend)',
            pg_skills_backend: 'Arka Yüz (Backend) ve Araçlar',
            pg_proj_preview: 'Önizleme',
            // About Page
            pg_about_title: '<span class="gradient-text">NoirByte</span> Hakkında',
            pg_about_subtitle: 'Gölgelerde kodla, ışıkta parlat.',
            pg_about_desc: 'NoirByte, yaratıcılığın gölgelerde başlayıp ışıkta parladığı kontrast sanatı üzerine kurulmuş modern bir web tasarım ve geliştirme stüdyosudur.',
            pg_about_mission_t: 'Misyonumuz',
            pg_about_vision_t: 'Vizyonumuz',
            'pg_about_mission_d1': 'Markaları salt estetiğin ötesine geçen dijital deneyimlerle güçlendirmek ve işletmeler ile hedef kitleleri arasında anlamlı bağlar kurmak.',
            'pg_about_mission_d2': 'Harika tasarımın sadece görülmediğine — hissedildiğine inanıyoruz. Üstlendiğimiz her proje sınırları zorlamak ve dijital alanda nelerin mümkün olduğunu yeniden tanımlamak için bir fırsattır.',
            'pg_about_vision_d1': 'Yoğun dijital ortamda öne çıkan yenilikçi, yüksek performanslı dijital çözümler arayan markalar için başvurulacak ilk stüdyo olmak.',
            'pg_about_vision_d2': 'Teknolojinin ve yaratıcılığın, sadece güzel görünen değil, aynı zamanda gerçek sorunları çözen ve ölçülebilir sonuçlar sağlayan deneyimler yaratmak için kusursuz bir şekilde birleştiği bir gelecek hayal ediyoruz.',
            pg_about_journey_t: '<span class="gradient-text">Yolculuğumuz</span>',
            pg_about_values_t: '<span class="gradient-text">Değerlerimiz</span>',
            pg_about_values_d: 'NoirByte\'ta yaptığımız her şeye rehberlik eden nitelikler.',
            'pg_about_journey_d': 'Küçük bir yaratıcı vizyondan, cesur tasarım ve teknik mükemmellik sembolüne.',
            'pg_abt_t1_ttl': 'NoirByte Kuruldu',
            'pg_abt_t1_desc': "Ahmed Diaa, anlamlı dijital deneyimler yaratma vizyonuyla NoirByte'ı kurdu.",
            'pg_abt_t2_ttl': 'İlk Büyük Müşteri',
            'pg_abt_t2_desc': 'Kurumsal ölçekli e-ticaret platformu başarıyla teslim edilerek güvenilirlik sağlandı.',
            'pg_abt_t3_ttl': 'Ekip Genişlemesi',
            'pg_abt_t3_desc': 'Tek kişilik operasyondan tasarımcı ve geliştiricilerin ortak ekibine dönüştü.',
            'pg_abt_t4_ttl': 'İnovasyon & Büyüme',
            'pg_abt_t4_desc': 'Tescilli araçlar piyasaya sürüldü ve müşteri ihtiyaçlarını karşılamak için hizmet kapsamı genişletildi.',
            pg_about_v1: 'Mükemmellik', pg_about_v2: 'İnovasyon', pg_about_v3: 'Şeffaflık', pg_about_v4: 'Etki',
            pg_about_v1_d: 'Kaliteden asla ödün vermeyiz. Her kod satırı, her piksel önemlidir.',
            pg_about_v2_d: 'Yeni teknolojileri ve metodolojileri kucaklayarak çağın hep bir adım önünde yürüyoruz.',
            pg_about_v3_d: 'Açık iletişim ve dürüstlük müşteri ilişkilerimizin temelini oluşturur.',
            pg_about_v4_d: 'Başarıyı, çözümlerimizin yarattığı gerçek dünyadaki etkiyle ölçüyoruz.',
            pg_about_pe_title: 'Profesyonel <span class="gradient-text">Deneyim</span>',
            pg_about_pe_desc: "NoirByte'ı şekillendiren roller, teknolojiler ve başarılar arasında bir yolculuk.",
            pg_exp_3_t: 'Junior Web Geliştiricisi',
            pg_exp_3_o: 'StartUp Hub',
            pg_exp_3_dt: 'Oca 2020 - May 2021',
            pg_exp_3_d: 'Çeşitli müşteri projelerine katkıda bulunuldu ve modern web geliştirme uygulamaları öğrenildi.',
            pg_exp_3_b1: "10'dan fazla müşteri web sitesi geliştirildi ve bakımı yapıldı",
            pg_exp_3_b2: 'Mükemmel piksel kullanıcı arayüzleri oluşturmak için tasarımcılarla işbirliği yapıldı',
            pg_about_edu_desc: 'Sürekli öğrenme ve mesleki gelişime olan bağlılık.',
            pg_edu_3_t: 'UI/UX Tasarım Temelleri',
            pg_edu_3_o: 'Çevrimiçi Tasarım Enstitüsü',
            pg_edu_3_d: 'Kullanıcı arayüzü ve kullanıcı deneyimi tasarımında profesyonel sertifika.',
            pg_about_cert_t: 'Profesyonel <span class="gradient-text">Sertifikalar</span>',
            pg_cert_1_t: 'AWS Sertifikalı Geliştirici',
            pg_cert_1_d: 'Amazon Web Services',
            pg_cert_2_t: 'Profesyonel Scrum Master',
            pg_cert_2_d: 'Scrum.org',
            pg_cert_3_t: 'Meta Frontend Geliştiricisi',
            pg_cert_3_d: 'Meta',
            pg_cert_4_t: 'Google Analytics Sertifikalı',
            pg_cert_4_d: 'Google',
            pg_about_fn_n: 'Ahmed Diaa',
            pg_about_fn_t: 'Kurucu ve Lider Geliştirici',
            pg_about_fn_d: "Temiz kod ve güzel tasarıma olan tutkusuyla Ahmed, NoirByte'ı 2024 yılında önemli dijital deneyimler yaratmak için kurdu. Gölgeleri ve ışığı harmanlama vizyonu, stüdyonun benzersiz kimliğini ve web geliştirmeye yaklaşımını şekillendirmiştir.",
            // Projects Page
            pg_proj_title: '<span class="gradient-text">Şablonlarımız</span>',
            pg_proj_desc: 'Yenilikçi web şablonları koleksiyonumuzu ve örnek olay incelemelerimizi keşfedin. Her proje mükemmelliğe ve yaratıcılığa olan bağlılığımızı sergiler.',
            // Contact Page
            pg_contact_title: '<span class="gradient-text">Bağlanalım</span>',
            pg_contact_desc: 'Aklınızda bir proje mi var? Sizden haber almayı çok isteriz. Birlikte olağanüstü bir şey yaratalım.',
            pg_contact_getintouch: 'İletişimde Kalın',
            pg_contact_info: 'Bir sorunuz, bir proje fikriniz varsa veya sadece merhaba demek istiyorsanız, dinlemek için buradayız.',
            pg_contact_lbl_email: 'E-posta', pg_contact_lbl_phone: 'Telefon', pg_contact_lbl_loc: 'Konum', pg_contact_val_loc: 'Uzaktan / Küresel',
            pg_contact_follow: 'Bizi Takip Edin',
            pg_contact_send: 'Bize Mesaj Gönderin',
            pg_contact_name: 'Adınız', pg_contact_email: 'E-postanız', pg_contact_subject: 'Konu',
            pg_contact_message: 'Mesajınız', pg_contact_submit: 'Mesaj Gönder',
            pg_contact_hours_t: 'Çalışma Saatleri',
            pg_contact_hours_1: 'Pazartesi - Cuma, 09:00 - 18:00 arası hizmetinizdeyiz',
            pg_contact_hours_2: 'Yanıt süresi: Genellikle 24 saat içinde',
            pg_contact_hours_3: 'Acil sorularınız için lütfen doğrudan arayın veya e-posta gönderin',
            // Blog Page
            pg_blog_title: '<span class="gradient-text">Blog</span> Sayfamız',
            pg_blog_desc: 'Web geliştirme yolculuğumuzdan ipuçları, püf noktaları ve içgörüler. En son trendlerden haberdar olun.',
            // Education Page
            pg_edu_title: 'Eğitim & <span class="gradient-text">Öğrenim</span>',
            pg_edu_desc: 'Sürekli öğrenmeye ve web teknolojilerinde ön planda kalmaya olan bağlılık.',
            pg_edu_academic: 'Akademik <span class="gradient-text">Geçmiş</span>',
            pg_edu_certs: 'Sertifikalar & <span class="gradient-text">Ödüller</span>',
            // Experience Page
            pg_exp_title: 'Profesyonel <span class="gradient-text">Deneyim</span>',
            pg_exp_desc: 'Roller, teknolojiler ve başarılı proje teslimatları arasında bir yolculuk.',
            pg_exp_cta_t: 'Birlikte Çalışmak İster misiniz?',
            pg_exp_cta_d: 'Vizyonunuzu hayata geçirelim.',
            'pg_edu_1_t': 'Bilgisayar Bilimleri Lisansı',
            'pg_edu_1_o': 'Teknoloji Üniversitesi',
            'pg_edu_1_d': 'Yazılım mühendisliği, web teknolojileri ve algoritma tasarımına odaklanıldı.',
            'pg_edu_1_b1': 'Birinci Sınıf Onur Derecesi (GPA: 3.8/4.0) ile mezun oldu',
            'pg_edu_1_b2': 'Bitirme projesi: Gerçek zamanlı ortak kod editörü',
            'pg_edu_1_b3': 'Web performansı optimizasyonu üzerine araştırma makalesi yayınlandı',
            'pg_edu_2_t': 'Tam Yığın (Full Stack) Web Geliştirme',
            'pg_edu_2_o': 'Kodlama Eğitim Kampı Akademisi',
            'pg_edu_2_d': 'Modern web geliştirme yığınını kapsayan yoğun 6 aylık program.',
            'pg_edu_2_b1': "600'den fazla saatlik uygulamalı kodlama tamamlandı",
            'pg_edu_2_b2': 'Sıfırdan 12 tam yığın proje oluşturuldu',
            'pg_exp_1_t': 'Kıdemli Full Stack Geliştirici',
            'pg_exp_1_o': 'TechCorp Çözümleri',
            'pg_exp_1_dt': 'Oca 2023 - Günümüz',
            'pg_exp_1_d': 'Kurumsal ölçekli web uygulamalarının geliştirilmesine liderlik etmek ve yetdiz geliştiricilere mentorluk yapmak.',
            'pg_exp_1_b1': '100 binden fazla kullanıcıya hizmet veren mikro hizmetler mimarisi tasarlandı ve uygulandı',
            'pg_exp_1_b2': 'Performans optimizasyonu sayesinde uygulama yükleme süresi %60 oranında azaltıldı',
            'pg_exp_1_b3': 'Çevik geliştirme uygulamalarında 5 kişilik bir geliştirici ekibi yönetildi',
            'pg_exp_1_b4': 'Dağıtım süresini %75 azaltan CI/CD hatları oluşturuldu',
            'pg_exp_2_t': 'Önyüz Geliştiricisi',
            'pg_exp_2_o': 'Dijital İnovasyonlar A.Ş.',
            'pg_exp_2_dt': 'Haz 2021 - Ara 2022',
            'pg_exp_2_d': 'Duyarlı web uygulamaları geliştirildi ve UX tasarımcılarıyla ortak çalışıldı.',
            'pg_exp_2_b1': 'React ve Vue.js kullanılarak 15 ten fazla duyarlı web uygulaması oluşturuldu',
            'pg_exp_2_b2': 'Erişilebilirlik uyumluluğu WCAG 2.1 AA standartlarına uygun hale getirildi',
            'pg_exp_2_b3': '20 den fazla projede kullanılan tasarım sistemi uygulandı',
            pg_proj_v_proj: 'Projeyi Görüntüle',
            pg_proj_v_temp: 'Şablonu Görüntüle',
            pg_proj_v_coll: 'Koleksiyonu Görüntüle ',
            pg_proj_1_t: 'NoirByte Stüdyo',
            pg_proj_1_d: 'Glassmorphism tasarımı ve pürüzsüz animasyonlarıyla modern portföy web sitesi.',
            pg_proj_2_t: 'Kahve Kart Stili',
            pg_proj_2_d: 'Ürün kartı stili ile güzel kahve dükkanı şablonu.',
            pg_proj_3_t: 'Ejderha 3D Şablonu',
            pg_proj_3_d: 'Çarpıcı görsel efektlere sahip etkileşimli 3D ejderha şablonu.',
            pg_proj_4_t: 'Çizim Koleksiyonu',
            pg_proj_4_d: 'Karakterler, animasyonlar ve daha fazlasını içeren yaratıcı CSS çizimleri.',
            pg_proj_4_l1: 'Among Us Hızlı Çizim',
            pg_proj_4_l2: 'HTML ve CSS ile Stitch',
            pg_proj_4_l3: 'CSS ile Çizim',
            pg_proj_cta_t: 'Özel Bir Şablon mu Arıyorsunuz?',
            pg_proj_cta_d: 'Aynı düzeyde mükemmellik ve yaratıcılıkla markanız için benzersiz bir şey yaratalım.',
            pg_proj_cta_btn: 'Projenize Başlayın',

            pg_blog_rm: 'Devamını Oku ',
            pg_blog_mr4: '4 dakika okuma',
            pg_blog_mr5: '5 dakika okuma',
            pg_blog_mr6: '6 dakika okuma',
            pg_blog_mr7: '7 dakika okuma',
            pg_blog_mr8: '8 dakika okuma',
            pg_blog_1_t: "2024'te Her Geliştiricinin Bilmesi Gereken 10 CSS İpucu",
            pg_blog_1_d: 'Modern düzen tekniklerinden görsel efektlere kadar, bu ipuçları önyüzünüzü geliştirecek. Kapsayıcı sorguları ve daha fazlasını öğrenin.',
            pg_blog_2_t: 'Karanlık Mod Sanatı: Gölgeler İçin Tasarım',
            pg_blog_2_d: 'Karanlık mod sadece renkleri tersine çevirmek değildir. Etkili kontrast oranlarının arkasındaki bilimi öğrenin.',
            pg_blog_3_t: 'JavaScript Performansı: İyiden İnanılmaz Hızlıya',
            pg_blog_3_d: 'JavaScript kodunuzu maksimum performans için optimize edin. Web Workers, tembel yükleme ve DOM manipülasyonlarını ele alıyoruz.',
            pg_blog_4_t: 'Medya Sorgularının Ötesinde Duyarlı Tasarım',
            pg_blog_4_d: 'Modern CSS bize clamp() ve min() gibi güçlü araçlar sunuyor. Ekran boyutuna sorunsuz uyum sağlayan tasarımlar yapın.',
            pg_blog_5_t: 'Saf CSS İle Çarpıcı Animasyonlar Yaratmak',
            pg_blog_5_d: "JavaScript'e gerek yok! Tasarımlarınıza hayat veren CSS animasyon tekniklerini ve özelliklerini keşfedin.",
            pg_blog_6_t: 'Önyüz Geliştiriciler İçin SEO Temelleri',
            pg_blog_6_d: 'Meta etiketler, yapılandırılmış veriler ve web hayati bileşenleri — SEO dostu siteler oluşturmak için bilmeniz gerekenler.'
        }
    };

    function applyLanguage(lang) {
        const t = translations[lang];
        if (!t) return;

        // Update active state
        document.querySelectorAll('.lang-option').forEach(o => {
            o.classList.toggle('active', o.getAttribute('data-lang') === lang);
        });
        langBtn.querySelector('span').textContent = lang.toUpperCase();
        langDropdown.classList.remove('show');

        // Set RTL for Arabic
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = lang;

        // Apply translations — use innerHTML for keys with HTML tags
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (t[key] !== undefined) {
                if (t[key].includes('<')) {
                    el.innerHTML = t[key];
                } else {
                    el.textContent = t[key];
                }
            }
        });

        // Save choice
        localStorage.setItem('noirbytelang', lang);
    }

    // Click handlers
    document.querySelectorAll('.lang-option').forEach(option => {
        option.addEventListener('click', function() {
            applyLanguage(this.getAttribute('data-lang'));
        });
    });

    // Auto-apply saved language on page load
    const savedLang = localStorage.getItem('noirbytelang');
    if (savedLang && savedLang !== 'en') {
        applyLanguage(savedLang);
    }
}
