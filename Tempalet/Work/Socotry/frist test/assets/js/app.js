/**
 * Socotry - Main Application JavaScript
 * Handles shopping cart, product management, form validation, and UI interactions
 */

// ===== GLOBAL VARIABLES =====
let products = [];
let filteredProducts = [];
let currentPage = 1;
let itemsPerPage = 10;
let currentFilter = 'all';
let currentSort = 'name-asc';
let currentSearch = '';

// Shopping Cart Class
class ShoppingCart {
    constructor() {
        this.items = this.loadFromStorage();
        this.updateCartUI();
    }

    // Load cart from localStorage
    loadFromStorage() {
        try {
            const stored = localStorage.getItem('techcorp-cart');
            return stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('Error loading cart from storage:', error);
            return [];
        }
    }

    // Save cart to localStorage
    saveToStorage() {
        try {
            localStorage.setItem('techcorp-cart', JSON.stringify(this.items));
        } catch (error) {
            console.error('Error saving cart to storage:', error);
        }
    }

    // Add item to cart
    addItem(product, quantity = 1) {
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.imageUrl,
                category: product.category,
                quantity: quantity
            });
        }
        
        this.saveToStorage();
        this.updateCartUI();
        this.showToast(`${product.name} added to cart`);
    }

    // Remove item from cart
    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveToStorage();
        this.updateCartUI();
    }

    // Update item quantity
    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            if (quantity <= 0) {
                this.removeItem(productId);
            } else {
                item.quantity = quantity;
                this.saveToStorage();
                this.updateCartUI();
            }
        }
    }

    // Clear cart
    clearCart() {
        this.items = [];
        this.saveToStorage();
        this.updateCartUI();
    }

    // Get total items count
    getTotalItems() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }

    // Get total price
    getTotalPrice() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    // Update cart UI
    updateCartUI() {
        const cartCount = document.getElementById('cartCount');
        const cartModalBody = document.getElementById('cartModalBody');
        const cartTotal = document.getElementById('cartTotal');

        // Update cart count badge
        if (cartCount) {
            cartCount.textContent = this.getTotalItems();
            cartCount.style.display = this.getTotalItems() > 0 ? 'flex' : 'none';
        }

        // Update cart modal content
        if (cartModalBody) {
            if (this.items.length === 0) {
                cartModalBody.innerHTML = `
                    <div class="cart-empty">
                        <p>Your cart is empty</p>
                        <a href="products.html" class="btn btn-primary">Browse Products</a>
                    </div>
                `;
            } else {
                cartModalBody.innerHTML = this.items.map(item => `
                    <div class="cart-item">
                        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                        <div class="cart-item-info">
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                        </div>
                        <div class="cart-item-quantity">
                            <button onclick="cart.updateQuantity('${item.id}', ${item.quantity - 1})">-</button>
                            <input type="number" value="${item.quantity}" min="1" max="99" 
                                   onchange="cart.updateQuantity('${item.id}', parseInt(this.value))">
                            <button onclick="cart.updateQuantity('${item.id}', ${item.quantity + 1})">+</button>
                        </div>
                        <button class="cart-item-remove" onclick="cart.removeItem('${item.id}')" title="Remove item">×</button>
                    </div>
                `).join('');
            }
        }

        // Update cart total
        if (cartTotal) {
            const total = this.getTotalPrice();
            const tax = total * 0.05; // 5% tax
            const finalTotal = total + tax;
            cartTotal.innerHTML = `
                <div>Subtotal: $${total.toFixed(2)}</div>
                <div>Tax (5%): $${tax.toFixed(2)}</div>
                <div><strong>Total: $${finalTotal.toFixed(2)}</strong></div>
            `;
        }
    }

    // Show toast notification
    showToast(message) {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');
        
        if (toast && toastMessage) {
            toastMessage.textContent = message;
            toast.classList.add('show');
            
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }
    }
}

// Initialize global cart instance
const cart = new ShoppingCart();

// ===== PRODUCT DATA GENERATION =====
/**
 * Generate 500 products (50 machines, 450 spare parts)
 * Uses template data to create realistic product objects
 */
function generateProducts() {
    const machineTemplates = [
        { name: 'CNC Milling Machine', basePrice: 45000, category: 'machining' },
        { name: 'Industrial Lathe', basePrice: 38000, category: 'machining' },
        { name: 'Hydraulic Press', basePrice: 25000, category: 'forming' },
        { name: 'Laser Cutting System', basePrice: 85000, category: 'cutting' },
        { name: 'Robotic Welding Station', basePrice: 120000, category: 'welding' },
        { name: 'Precision Grinder', basePrice: 32000, category: 'machining' },
        { name: 'Assembly Line Conveyor', basePrice: 18000, category: 'assembly' },
        { name: 'Quality Control Station', basePrice: 55000, category: 'inspection' },
        { name: 'Packaging Machine', basePrice: 28000, category: 'packaging' },
        { name: 'Industrial Compressor', basePrice: 15000, category: 'power' }
    ];

    const sparePartTemplates = [
        { name: 'Motor Bearing', basePrice: 45, category: 'bearings' },
        { name: 'Hydraulic Seal', basePrice: 12, category: 'seals' },
        { name: 'Cutting Tool Insert', basePrice: 28, category: 'tools' },
        { name: 'Sensor Module', basePrice: 85, category: 'electronics' },
        { name: 'Control Valve', basePrice: 120, category: 'valves' },
        { name: 'Drive Belt', basePrice: 35, category: 'transmission' },
        { name: 'Circuit Board', basePrice: 200, category: 'electronics' },
        { name: 'Pneumatic Cylinder', basePrice: 95, category: 'pneumatics' },
        { name: 'Gear Assembly', basePrice: 150, category: 'transmission' },
        { name: 'Safety Switch', basePrice: 65, category: 'safety' }
    ];

    const products = [];
    let id = 1;

    // Generate 50 machines (5 of each template)
    for (let i = 0; i < 50; i++) {
        const template = machineTemplates[i % machineTemplates.length];
        const variation = Math.floor(i / machineTemplates.length);
        
        products.push({
            id: id++,
            name: `${template.name} ${variation > 0 ? `Model ${variation + 1}` : ''}`.trim(),
            category: 'machine',
            price: template.basePrice + (Math.random() * 10000 - 5000),
            description: `High-performance ${template.name.toLowerCase()} designed for industrial manufacturing applications. Features advanced automation and precision control systems.`,
            imageUrl: `https://picsum.photos/400/300?random=${id}`,
            specs: {
                'Power': `${Math.floor(Math.random() * 50 + 10)}kW`,
                'Weight': `${Math.floor(Math.random() * 2000 + 500)}kg`,
                'Dimensions': `${Math.floor(Math.random() * 3 + 2)}m x ${Math.floor(Math.random() * 2 + 1)}m x ${Math.floor(Math.random() * 2 + 1)}m`,
                'Warranty': '2 years',
                'Certification': 'ISO 9001'
            },
            features: [
                'Advanced automation controls',
                'High precision machining',
                'Energy efficient operation',
                'Easy maintenance access'
            ],
            slug: template.name.toLowerCase().replace(/\s+/g, '-') + '-' + id,
            relatedMachineId: null
        });
    }

    // Generate 450 spare parts (45 of each template)
    for (let i = 0; i < 450; i++) {
        const template = sparePartTemplates[i % sparePartTemplates.length];
        const variation = Math.floor(i / sparePartTemplates.length);
        const relatedMachineId = Math.floor(Math.random() * 50) + 1; // Random machine ID 1-50
        
        products.push({
            id: id++,
            name: `${template.name} ${variation > 0 ? `Type ${String.fromCharCode(65 + variation)}` : ''}`.trim(),
            category: 'spare',
            price: template.basePrice + (Math.random() * template.basePrice * 0.3 - template.basePrice * 0.15),
            description: `Premium quality ${template.name.toLowerCase()} compatible with multiple machine models. Manufactured to exact specifications.`,
            imageUrl: `https://picsum.photos/300/200?random=${id}`,
            specs: {
                'Material': ['Steel', 'Aluminum', 'Bronze', 'Ceramic'][Math.floor(Math.random() * 4)],
                'Size': `${Math.floor(Math.random() * 100 + 10)}mm`,
                'Weight': `${Math.floor(Math.random() * 500 + 50)}g`,
                'Warranty': '1 year',
                'Compatibility': 'Multiple models'
            },
            features: [
                'Premium materials',
                'Precise manufacturing',
                'Easy installation',
                'Long service life'
            ],
            slug: template.name.toLowerCase().replace(/\s+/g, '-') + '-' + id,
            relatedMachineId: relatedMachineId
        });
    }

    return products;
}

// ===== PRODUCT MANAGEMENT =====
function loadProducts() {
    // Generate products if not already loaded
    if (products.length === 0) {
        products = generateProducts();
        console.log(`Generated ${products.length} products: ${products.filter(p => p.category === 'machine').length} machines, ${products.filter(p => p.category === 'spare').length} spare parts`);
    }
    
    // Apply current filters and search
    applyFilters();
    renderProducts();
}

function applyFilters() {
    let filtered = [...products];

    // Apply category filter
    if (currentFilter !== 'all') {
        filtered = filtered.filter(product => product.category === currentFilter);
    }

    // Apply search filter
    if (currentSearch.trim()) {
        const searchTerm = currentSearch.toLowerCase();
        filtered = filtered.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm)
        );
    }

    // Apply sorting
    filtered.sort((a, b) => {
        switch (currentSort) {
            case 'name-asc':
                return a.name.localeCompare(b.name);
            case 'name-desc':
                return b.name.localeCompare(a.name);
            case 'price-asc':
                return a.price - b.price;
            case 'price-desc':
                return b.price - a.price;
            default:
                return 0;
        }
    });

    filteredProducts = filtered;
    currentPage = 1; // Reset to first page when filters change
}

function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    const loading = document.getElementById('productsLoading');
    const noProducts = document.getElementById('noProducts');
    
    if (!productsGrid) return;

    // Show loading state
    if (loading) loading.style.display = 'block';
    
    // Simulate loading delay for better UX
    setTimeout(() => {
        if (loading) loading.style.display = 'none';

        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const pageProducts = filteredProducts.slice(startIndex, endIndex);

        if (pageProducts.length === 0) {
            productsGrid.innerHTML = '';
            if (noProducts) noProducts.style.display = 'block';
        } else {
            if (noProducts) noProducts.style.display = 'none';
            
            productsGrid.innerHTML = pageProducts.map(product => `
                <div class="product-card" data-product-id="${product.id}">
                    <img src="${product.imageUrl}" alt="${product.name}" class="product-image" loading="lazy">
                    <div class="product-info">
                        <span class="product-category">${product.category === 'machine' ? 'Machine' : 'Spare Part'}</span>
                        <h3 class="product-title">${product.name}</h3>
                        <p class="product-description">${product.description}</p>
                        <div class="product-price">$${product.price.toFixed(2)}</div>
                        <div class="product-actions">
                            <button class="btn btn-primary btn-small" onclick="cart.addItem(${JSON.stringify(product).replace(/"/g, '&quot;')})">
                                Add to Cart
                            </button>
                            <a href="product-detail.html?id=${product.id}" class="btn btn-secondary btn-small">
                                View Details
                            </a>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        updatePagination();
    }, 300);
}

function updatePagination() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const paginationInfo = document.getElementById('paginationInfo');
    
    if (!prevBtn || !nextBtn || !paginationInfo) return;

    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages || totalPages === 0;
    
    paginationInfo.textContent = `Page ${currentPage} of ${totalPages} (${filteredProducts.length} products)`;
}

// ===== EVENT HANDLERS =====
function setupEventListeners() {
    // Mobile menu toggle
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const nav = document.querySelector('.nav');
    
    if (mobileMenuToggle && nav) {
        mobileMenuToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
        });

        // Close mobile menu when clicking on nav links
        const navLinks = nav.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            });
        });
    }

    // Header scroll effect
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // Cart modal
    const cartToggle = document.getElementById('cartToggle');
    const cartModal = document.getElementById('cartModal');
    const cartClose = document.querySelector('.cart-close');
    
    if (cartToggle && cartModal) {
        cartToggle.addEventListener('click', () => {
            cartModal.classList.add('active');
            cartModal.setAttribute('aria-hidden', 'false');
        });
    }
    
    if (cartClose && cartModal) {
        cartClose.addEventListener('click', () => {
            cartModal.classList.remove('active');
            cartModal.setAttribute('aria-hidden', 'true');
        });
    }

    // Close modal when clicking outside
    if (cartModal) {
        cartModal.addEventListener('click', (e) => {
            if (e.target === cartModal) {
                cartModal.classList.remove('active');
                cartModal.setAttribute('aria-hidden', 'true');
            }
        });
    }

    // Product filters and controls
    const categoryFilter = document.getElementById('categoryFilter');
    const searchInput = document.getElementById('searchInput');
    const sortSelect = document.getElementById('sortSelect');
    const itemsPerPageSelect = document.getElementById('itemsPerPage');
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', (e) => {
            currentFilter = e.target.value;
            loadProducts();
        });
    }
    
    if (searchInput) {
        let searchTimeout;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                currentSearch = e.target.value;
                loadProducts();
            }, 300); // Debounce search
        });
    }
    
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            loadProducts();
        });
    }
    
    if (itemsPerPageSelect) {
        itemsPerPageSelect.addEventListener('change', (e) => {
            itemsPerPage = parseInt(e.target.value);
            loadProducts();
        });
    }

    // Pagination buttons
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                renderProducts();
            }
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
            if (currentPage < totalPages) {
                currentPage++;
                renderProducts();
            }
        });
    }

    // Checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.getTotalItems() > 0) {
                alert('Thank you for your order! This is a demo - no actual payment will be processed.');
                cart.clearCart();
            }
        });
    }

    // View mode toggle (Grid/List)
    const viewModeBtns = document.querySelectorAll('.view-mode-btn');
    const productsGrid = document.getElementById('productsGrid');
    
    viewModeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const viewMode = btn.dataset.view;
            
            // Update button states
            viewModeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Update grid layout
            if (productsGrid) {
                if (viewMode === 'list') {
                    productsGrid.classList.add('products-list-view');
                    productsGrid.classList.remove('products-grid-view');
                } else {
                    productsGrid.classList.add('products-grid-view');
                    productsGrid.classList.remove('products-list-view');
                }
            }
        });
    });
}

// ===== FORM VALIDATION =====
function setupFormValidation() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (validateContactForm()) {
                submitContactForm();
            }
        });
    }
}

function validateContactForm() {
    const form = document.getElementById('contactForm');
    const formData = new FormData(form);
    let isValid = true;

    // Clear previous errors
    document.querySelectorAll('.form-error').forEach(error => {
        error.classList.remove('show');
        error.textContent = '';
    });

    // Validate required fields
    const requiredFields = ['name', 'email', 'phone', 'message'];
    
    requiredFields.forEach(fieldName => {
        const field = form.querySelector(`[name="${fieldName}"]`);
        const errorElement = document.getElementById(`${fieldName}-error`);
        
        if (!field.value.trim()) {
            showFieldError(fieldName, 'This field is required');
            isValid = false;
        }
    });

    // Validate email format
    const email = form.querySelector('[name="email"]');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (email && email.value.trim() && !emailRegex.test(email.value)) {
        showFieldError('email', 'Please enter a valid email address');
        isValid = false;
    }

    // Validate phone format (basic)
    const phone = form.querySelector('[name="phone"]');
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    
    if (phone && phone.value.trim() && !phoneRegex.test(phone.value)) {
        showFieldError('phone', 'Please enter a valid phone number');
        isValid = false;
    }

    return isValid;
}

function showFieldError(fieldName, message) {
    const errorElement = document.getElementById(`${fieldName}-error`);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

function submitContactForm() {
    const form = document.getElementById('contactForm');
    const submitBtn = form.querySelector('button[type="submit"]');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    const formSuccess = document.getElementById('formSuccess');

    // Show loading state
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline';
    submitBtn.disabled = true;

    // Simulate form submission
    setTimeout(() => {
        // Hide form and show success message
        form.style.display = 'none';
        if (formSuccess) {
            formSuccess.style.display = 'block';
        }

        // Reset button state (in case user wants to submit again)
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
        submitBtn.disabled = false;
    }, 2000);
}

// ===== PRODUCT DETAIL PAGE =====
function loadProductDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (!productId) {
        // Redirect to products page if no ID provided
        window.location.href = 'products.html';
        return;
    }

    // Load products if not already loaded
    if (products.length === 0) {
        products = generateProducts();
    }

    const product = products.find(p => p.id == productId);
    
    if (!product) {
        // Redirect to products page if product not found
        window.location.href = 'products.html';
        return;
    }

    // Populate product details
    populateProductDetail(product);
    loadRelatedProducts(product);
}

function populateProductDetail(product) {
    // Update page title
    document.title = `${product.name} - TechCorp Industries`;

    // Update breadcrumb
    const breadcrumbCategory = document.getElementById('breadcrumbCategory');
    const breadcrumbProduct = document.getElementById('breadcrumbProduct');
    
    if (breadcrumbCategory) {
        breadcrumbCategory.innerHTML = `<a href="products.html?category=${product.category}">${product.category === 'machine' ? 'Machines' : 'Spare Parts'}</a>`;
    }
    if (breadcrumbProduct) {
        breadcrumbProduct.textContent = product.name;
    }

    // Update product info
    const productImage = document.getElementById('productImage');
    const productCategory = document.getElementById('productCategory');
    const productName = document.getElementById('productName');
    const productPrice = document.getElementById('productPrice');
    const productDescription = document.getElementById('productDescription');
    const productFeatures = document.getElementById('productFeatures');
    const specsTable = document.getElementById('specsTable');

    if (productImage) {
        productImage.src = product.imageUrl;
        productImage.alt = product.name;
    }
    
    if (productCategory) {
        productCategory.textContent = product.category === 'machine' ? 'Machine' : 'Spare Part';
    }
    
    if (productName) {
        productName.textContent = product.name;
    }
    
    if (productPrice) {
        productPrice.textContent = `$${product.price.toFixed(2)}`;
    }
    
    if (productDescription) {
        productDescription.textContent = product.description;
    }
    
    if (productFeatures) {
        productFeatures.innerHTML = product.features.map(feature => `<li>${feature}</li>`).join('');
    }
    
    if (specsTable) {
        const tbody = specsTable.querySelector('tbody');
        tbody.innerHTML = Object.entries(product.specs).map(([key, value]) => `
            <tr>
                <td><strong>${key}</strong></td>
                <td>${value}</td>
            </tr>
        `).join('');
    }

    // Setup quantity controls
    setupQuantityControls();
    
    // Setup action buttons
    setupProductActions(product);
}

function setupQuantityControls() {
    const quantityInput = document.getElementById('quantity');
    const decreaseBtn = document.getElementById('quantityDecrease');
    const increaseBtn = document.getElementById('quantityIncrease');

    if (decreaseBtn && quantityInput) {
        decreaseBtn.addEventListener('click', () => {
            const currentValue = parseInt(quantityInput.value);
            if (currentValue > 1) {
                quantityInput.value = currentValue - 1;
            }
        });
    }

    if (increaseBtn && quantityInput) {
        increaseBtn.addEventListener('click', () => {
            const currentValue = parseInt(quantityInput.value);
            if (currentValue < 99) {
                quantityInput.value = currentValue + 1;
            }
        });
    }
}

function setupProductActions(product) {
    const addToCartBtn = document.getElementById('addToCartBtn');
    const buyNowBtn = document.getElementById('buyNowBtn');

    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', () => {
            const quantity = parseInt(document.getElementById('quantity').value) || 1;
            cart.addItem(product, quantity);
        });
    }

    if (buyNowBtn) {
        buyNowBtn.addEventListener('click', () => {
            const quantity = parseInt(document.getElementById('quantity').value) || 1;
            cart.clearCart();
            cart.addItem(product, quantity);
            
            // Open cart modal
            const cartModal = document.getElementById('cartModal');
            if (cartModal) {
                cartModal.classList.add('active');
                cartModal.setAttribute('aria-hidden', 'false');
            }
        });
    }
}

function loadRelatedProducts(product) {
    const relatedProductsSection = document.getElementById('relatedProducts');
    const relatedProductsGrid = document.getElementById('relatedProductsGrid');
    
    if (!relatedProductsSection || !relatedProductsGrid) return;

    // Only show related products for machines
    if (product.category === 'machine') {
        const relatedParts = products.filter(p => 
            p.category === 'spare' && 
            p.relatedMachineId === product.id
        ).slice(0, 10);

        if (relatedParts.length > 0) {
            relatedProductsSection.style.display = 'block';
            relatedProductsGrid.innerHTML = relatedParts.map(part => `
                <div class="product-card">
                    <img src="${part.imageUrl}" alt="${part.name}" class="product-image" loading="lazy">
                    <div class="product-info">
                        <span class="product-category">Spare Part</span>
                        <h3 class="product-title">${part.name}</h3>
                        <div class="product-price">$${part.price.toFixed(2)}</div>
                        <div class="product-actions">
                            <button class="btn btn-primary btn-small" onclick="cart.addItem(${JSON.stringify(part).replace(/"/g, '&quot;')})">
                                Add to Cart
                            </button>
                            <a href="product-detail.html?id=${part.id}" class="btn btn-secondary btn-small">
                                View Details
                            </a>
                        </div>
                    </div>
                </div>
            `).join('');
        }
    }
}

// ===== UTILITY FUNCTIONS =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===== FEATURED PRODUCTS FUNCTIONALITY =====
function loadFeaturedProducts() {
    // Load products if not already loaded
    if (products.length === 0) {
        products = generateProducts();
    }

    // Get featured machines (first 4 machines)
    const featuredMachines = products.filter(p => p.category === 'machine').slice(0, 4);
    
    // Get popular spare parts (random selection of 4 parts)
    const spareParts = products.filter(p => p.category === 'spare');
    const popularParts = spareParts.sort(() => 0.5 - Math.random()).slice(0, 4);

    // Populate featured machines
    const featuredMachinesContainer = document.getElementById('featuredMachines');
    if (featuredMachinesContainer) {
        featuredMachinesContainer.innerHTML = featuredMachines.map(machine => `
            <div class="featured-card" data-category="machine">
                <img src="${machine.imageUrl}" alt="${machine.name}" class="featured-card-image" loading="lazy">
                <div class="featured-card-info">
                    <span class="featured-card-category">Machine</span>
                    <h4 class="featured-card-title">${machine.name}</h4>
                    <p class="featured-card-description">${machine.description}</p>
                    <div class="featured-card-price">$${machine.price.toFixed(2)}</div>
                    <div class="featured-card-actions">
                        <button class="btn btn-primary btn-small" onclick="cart.addItem(${JSON.stringify(machine).replace(/"/g, '&quot;')})">
                            Add to Cart
                        </button>
                        <a href="product-detail.html?id=${machine.id}" class="btn btn-secondary btn-small">
                            View Details
                        </a>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Populate popular parts
    const popularPartsContainer = document.getElementById('popularParts');
    if (popularPartsContainer) {
        popularPartsContainer.innerHTML = popularParts.map(part => `
            <div class="featured-card" data-category="spare">
                <img src="${part.imageUrl}" alt="${part.name}" class="featured-card-image" loading="lazy">
                <div class="featured-card-info">
                    <span class="featured-card-category">Spare Part</span>
                    <h4 class="featured-card-title">${part.name}</h4>
                    <p class="featured-card-description">${part.description}</p>
                    <div class="featured-card-price">$${part.price.toFixed(2)}</div>
                    <div class="featured-card-actions">
                        <button class="btn btn-primary btn-small" onclick="cart.addItem(${JSON.stringify(part).replace(/"/g, '&quot;')})">
                            Add to Cart
                        </button>
                        <a href="product-detail.html?id=${part.id}" class="btn btn-secondary btn-small">
                            View Details
                        </a>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('Socotry - Application Initialized');
    
    // Setup event listeners
    setupEventListeners();
    setupFormValidation();
    
    // Initialize page-specific functionality
    const currentPage = window.location.pathname.split('/').pop().split('.')[0];
    
    switch (currentPage) {
        case 'products':
            loadProducts();
            // Initialize grid view as default
            const productsGrid = document.getElementById('productsGrid');
            if (productsGrid) {
                productsGrid.classList.add('products-grid-view');
            }
            break;
        case 'product-detail':
            loadProductDetail();
            break;
        case 'index':
            loadFeaturedProducts();
            break;
        case 'contact':
        case 'about':
        default:
            // Basic initialization for other pages
            break;
    }
    
    // Update cart UI on all pages
    cart.updateCartUI();
});

// ===== PROGRESSIVE ENHANCEMENT =====
// Ensure basic functionality works without JavaScript
document.addEventListener('DOMContentLoaded', () => {
    // Add 'js-enabled' class to body for CSS targeting
    document.body.classList.add('js-enabled');
    
    // Hide elements that require JavaScript
    const cartToggle = document.getElementById('cartToggle');
    if (cartToggle) {
        cartToggle.style.display = 'block';
    }
});

// ===== ACCESSIBILITY ENHANCEMENTS =====
// Handle keyboard navigation for cart modal
document.addEventListener('keydown', (e) => {
    const cartModal = document.getElementById('cartModal');
    
    if (cartModal && cartModal.classList.contains('active')) {
        if (e.key === 'Escape') {
            cartModal.classList.remove('active');
            cartModal.setAttribute('aria-hidden', 'true');
        }
    }
});

// Focus management for modal
function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    element.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstElement) {
                    lastElement.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastElement) {
                    firstElement.focus();
                    e.preventDefault();
                }
            }
        }
    });
}

// Apply focus trap to cart modal when it opens
const cartModal = document.getElementById('cartModal');
if (cartModal) {
    cartModal.addEventListener('transitionend', () => {
        if (cartModal.classList.contains('active')) {
            trapFocus(cartModal);
        }
    });
}
