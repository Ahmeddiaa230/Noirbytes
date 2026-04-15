// Verra Covers - JavaScript for interactivity and language switching

// Language switching functionality
let currentLanguage = 'en';

function switchLanguage(lang) {
    currentLanguage = lang;
    
    // Update language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[onclick="switchLanguage('${lang}')"]`).classList.add('active');
    
    // Update all elements with data attributes
    document.querySelectorAll('[data-en], [data-tr]').forEach(element => {
        const text = element.getAttribute(`data-${lang}`);
        if (text) {
            element.textContent = text;
        }
    });
    
    // Update page title
    updatePageTitle();
    
    // Store language preference
    localStorage.setItem('preferredLanguage', lang);
}

function updatePageTitle() {
    const titles = {
        'en': {
            'index': 'Verra Covers - Premium Pool Cover Systems',
            'about': 'About Us - Verra Covers',
            'products': 'Products - Verra Covers',
            'contact': 'Contact Us - Verra Covers'
        },
        'tr': {
            'index': 'Verra Covers - Premium Havuz Kapatma Sistemleri',
            'about': 'Hakkımızda - Verra Covers',
            'products': 'Ürünler - Verra Covers',
            'contact': 'İletişim - Verra Covers'
        }
    };
    
    const currentPage = getCurrentPage();
    if (titles[currentLanguage] && titles[currentLanguage][currentPage]) {
        document.title = titles[currentLanguage][currentPage];
    }
}

function getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('about')) return 'about';
    if (path.includes('products')) return 'products';
    if (path.includes('contact')) return 'contact';
    return 'index';
}

// Mobile menu functionality
function toggleMobileMenu() {
    const navLinks = document.getElementById('navLinks');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    navLinks.classList.toggle('active');
    
    // Add visual feedback for mobile menu
    if (navLinks.classList.contains('active')) {
        mobileMenu.style.transform = 'rotate(90deg)';
    } else {
        mobileMenu.style.transform = 'rotate(0deg)';
    }
}

// Slider functionality
let currentSlide = 0;
let slideInterval;
let isMovingRight = true; // Track direction: true = right to left, false = left to right

function initSlider() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.slider-dot');
    const totalSlides = slides.length;
    
    if (totalSlides === 0) return;
    
    function showSlide(index) {
        const slider = document.querySelector('.slider');
        if (slider) {
            slider.style.transform = `translateX(-${index * 100}%)`;
        }
        
        // Update dots
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        
        currentSlide = index;
    }
    
    function nextSlide() {
        if (isMovingRight) {
            // Moving right to left
            currentSlide = (currentSlide + 1) % totalSlides;
            if (currentSlide === 0) {
                // Reached the end, switch direction
                isMovingRight = false;
            }
        } else {
            // Moving left to right
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            if (currentSlide === totalSlides - 1) {
                // Reached the beginning, switch direction
                isMovingRight = true;
            }
        }
        showSlide(currentSlide);
        
        // Pause for 50ms at each image
        stopAutoSlide();
        setTimeout(() => {
            startAutoSlide();
        }, 50);
    }
    
    function prevSlide() {
        if (isMovingRight) {
            // Currently moving right to left, go back
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        } else {
            // Currently moving left to right, go forward
            currentSlide = (currentSlide + 1) % totalSlides;
        }
        showSlide(currentSlide);
    }
    
    // Auto-slide functionality
    function startAutoSlide() {
        slideInterval = setInterval(nextSlide, 3000); // Faster transition for infinite effect
    }
    
    function stopAutoSlide() {
        clearInterval(slideInterval);
    }
    
    // Event listeners
    document.querySelectorAll('.slider-dot').forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            stopAutoSlide();
            startAutoSlide();
        });
    });
    
    const nextBtn = document.querySelector('.slider-arrow.next');
    const prevBtn = document.querySelector('.slider-arrow.prev');
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            stopAutoSlide();
            startAutoSlide();
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            stopAutoSlide();
            startAutoSlide();
        });
    }
    
    // Start auto-slide
    startAutoSlide();
    
    // Pause on hover and touch
    const sliderContainer = document.querySelector('.slider-container');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', stopAutoSlide);
        sliderContainer.addEventListener('mouseleave', startAutoSlide);
        
        // Pause on touch for mobile
        sliderContainer.addEventListener('touchstart', stopAutoSlide);
        sliderContainer.addEventListener('touchend', () => {
            setTimeout(startAutoSlide, 2000); // Resume after 2 seconds
        });
    }
}

// Smooth scrolling for anchor links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Header scroll effect
function initHeaderScroll() {
    const header = document.querySelector('.header');
    let lastScrollY = window.scrollY;
    let isScrolled = false;
    
    // Mobile-optimized scroll detection
    const scrollThreshold = window.innerWidth <= 768 ? 50 : 100;
    
    function handleScroll() {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > scrollThreshold && !isScrolled) {
            header.classList.add('scrolled');
            isScrolled = true;
        } else if (currentScrollY <= scrollThreshold && isScrolled) {
            header.classList.remove('scrolled');
            isScrolled = false;
        }
        
        lastScrollY = currentScrollY;
    }
    
    // Throttled scroll event for better mobile performance
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                handleScroll();
                ticking = false;
            });
            ticking = true;
        }
    });
    
    // Recalculate threshold on resize
    window.addEventListener('resize', () => {
        const newThreshold = window.innerWidth <= 768 ? 50 : 100;
        if (window.scrollY <= newThreshold && isScrolled) {
            header.classList.remove('scrolled');
            isScrolled = false;
        }
    });
}

// Animation on scroll
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.feature-card, .product-card, .contact-card').forEach(card => {
        observer.observe(card);
    });
}

// WhatsApp button functionality
function initWhatsAppButton() {
    const whatsappButton = document.querySelector('.whatsapp-button');
    if (whatsappButton) {
        const phoneNumber = '905558887731';
        const message = currentLanguage === 'tr' 
            ? 'Merhaba, Verra Covers ürünleri hakkında bilgi almak istiyorum.'
            : 'Hello, I would like to get information about Verra Covers products.';
        
        whatsappButton.href = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    }
}

// Form handling (if contact form exists)
function initContactForm() {
    const contactForm = document.querySelector('#contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const phone = formData.get('phone');
            const message = formData.get('message');
            
            // Create WhatsApp message
            const whatsappMessage = currentLanguage === 'tr'
                ? `Merhaba, Verra Covers ile iletişime geçmek istiyorum.\n\nAd: ${name}\nE-posta: ${email}\nTelefon: ${phone}\nMesaj: ${message}`
                : `Hello, I would like to contact Verra Covers.\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`;
            
            // Open WhatsApp
            window.open(`https://wa.me/905558887731?text=${encodeURIComponent(whatsappMessage)}`, '_blank');
        });
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Load saved language preference
    const savedLanguage = localStorage.getItem('preferredLanguage') || 'en';
    switchLanguage(savedLanguage);
    
    // Initialize all functionality
    const hasSlider = document.querySelector('.slider');
    if (hasSlider) {
        initSlider();
    }
    initSmoothScrolling();
    initHeaderScroll();
    initScrollAnimations();
    initWhatsAppButton();
    initContactForm();
    
    // Close mobile menu when clicking on links
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            const navLinks = document.getElementById('navLinks');
            navLinks.classList.remove('active');
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        const navLinks = document.getElementById('navLinks');
        const mobileMenu = document.querySelector('.mobile-menu');
        
        if (!navLinks.contains(e.target) && !mobileMenu.contains(e.target)) {
            navLinks.classList.remove('active');
        }
    });
});

// Handle window resize
window.addEventListener('resize', function() {
    // Close mobile menu on resize
    const navLinks = document.getElementById('navLinks');
    if (window.innerWidth > 768) {
        navLinks.classList.remove('active');
    }
});

// Export functions for global access
window.switchLanguage = switchLanguage;
window.toggleMobileMenu = toggleMobileMenu;
