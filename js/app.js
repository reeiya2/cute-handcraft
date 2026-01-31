
// Product Data - Pixel Art Theme
const products = [
    {
        id: 1,
        name: "CROCHET BUNNY",
        category: "crochet",
        price: 85000,
        originalPrice: 100000,
        rating: 4.9,
        reviews: 128,
        badge: "bestseller",
        icon: "🐰"
    },
    {
        id: 2,
        name: "CLAY FLOWER POT",
        category: "clay",
        price: 65000,
        originalPrice: null,
        rating: 4.8,
        reviews: 89,
        badge: "new",
        icon: "🌸"
    },
    {
        id: 3,
        name: "BEAD BRACELET",
        category: "accessories",
        price: 35000,
        originalPrice: 45000,
        rating: 4.7,
        reviews: 234,
        badge: null,
        icon: "📿"
    },
    {
        id: 4,
        name: "STRAWBERRY KEYCHAIN",
        category: "crochet",
        price: 25000,
        originalPrice: null,
        rating: 4.9,
        reviews: 312,
        badge: "bestseller",
        icon: "🍓"
    },
    {
        id: 5,
        name: "CLAY FLOWER VASE",
        category: "home",
        price: 120000,
        originalPrice: 150000,
        rating: 4.8,
        reviews: 67,
        badge: null,
        icon: "🏺"
    },
    {
        id: 6,
        name: "PLUSH CAT MINI",
        category: "plush",
        price: 95000,
        originalPrice: null,
        rating: 4.9,
        reviews: 156,
        badge: "new",
        icon: "🐱"
    },
    {
        id: 7,
        name: "CROCHET BOUQUET",
        category: "crochet",
        price: 180000,
        originalPrice: 220000,
        rating: 5.0,
        reviews: 45,
        badge: null,
        icon: "💐"
    },
    {
        id: 8,
        name: "CLAY EARRINGS",
        category: "accessories",
        price: 45000,
        originalPrice: null,
        rating: 4.6,
        reviews: 178,
        badge: null,
        icon: "💎"
    },
    {
        id: 9,
        name: "DREAM CATCHER",
        category: "home",
        price: 75000,
        originalPrice: 90000,
        rating: 4.8,
        reviews: 92,
        badge: null,
        icon: "🕸️"
    },
    {
        id: 10,
        name: "PLUSH BEAR",
        category: "plush",
        price: 145000,
        originalPrice: null,
        rating: 4.9,
        reviews: 203,
        badge: "bestseller",
        icon: "🧸"
    },
    {
        id: 11,
        name: "CROCHET MUSHROOM",
        category: "crochet",
        price: 55000,
        originalPrice: null,
        rating: 4.7,
        reviews: 78,
        badge: "new",
        icon: "🍄"
    },
    {
        id: 12,
        name: "COLOR BEAD NECKLACE",
        category: "accessories",
        price: 55000,
        originalPrice: 70000,
        rating: 4.8,
        reviews: 145,
        badge: null,
        icon: "📿"
    }
];

// Cart State
let cart = [];

// Format Price
function formatPrice(price) {
    return 'Rp ' + price.toLocaleString('id-ID');
}

// Render Products with Pixel Art Theme
function renderProducts(filter = 'all') {
    const productsGrid = document.getElementById('productsGrid');
    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);
    
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="pixel-product-card" data-category="${product.category}">
            <div class="product-image">
                <span style="font-size: 4rem;">${product.icon}</span>
                ${product.badge ? `<span class="product-badge ${product.badge}">${product.badge === 'bestseller' ? 'BEST' : 'NEW'}</span>` : ''}
            </div>
            <div class="product-info">
                <span class="product-category">[ ${getCategoryName(product.category).toUpperCase()} ]</span>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">
                    <span class="price-current">${formatPrice(product.price)}</span>
                    ${product.originalPrice ? `<span class="price-original">${formatPrice(product.originalPrice)}</span>` : ''}
                </div>
                <div class="product-rating">
                    <span class="stars">★★★★★</span>
                    <span class="rating-count">${product.rating}</span>
                </div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    <span>[ ADD TO CART ]</span>
                </button>
            </div>
        </div>
    `).join('');
}

// Get Category Name
function getCategoryName(category) {
    const names = {
        'crochet': 'Crochet',
        'clay': 'Clay Art',
        'accessories': 'Accessories',
        'home': 'Home Decor',
        'plush': 'Plush Toys'
    };
    return names[category] || category;
}

// Filter Products
function filterProducts(category) {
    // Update filter buttons
    document.querySelectorAll('.pixel-filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === category) {
            btn.classList.add('active');
        }
    });
    
    // Render filtered products
    renderProducts(category);
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartUI();
    showToast(`${product.name} ADDED!`);
    
    // Play pixel sound effect (visual feedback)
    playPixelEffect();
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
}

// Update Cart UI
function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartFooter = document.getElementById('cartFooter');
    const cartTotal = document.getElementById('cartTotal');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartCount.textContent = totalItems;
    cartTotal.textContent = formatPrice(totalPrice);
    
    if (cart.length === 0) {
        cartItems.style.display = 'none';
        cartEmpty.style.display = 'flex';
        cartFooter.style.display = 'none';
    } else {
        cartItems.style.display = 'block';
        cartEmpty.style.display = 'none';
        cartFooter.style.display = 'block';
        
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">${item.icon}</div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${formatPrice(item.price)}</div>
                    <div class="cart-item-quantity">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span style="font-family: 'Press Start 2P', cursive; font-size: 0.6rem;">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">✕</button>
            </div>
        `).join('');
    }
}

// Toggle Cart
function toggleCart() {
    const cartOverlay = document.getElementById('cartOverlay');
    const cartSidebar = document.getElementById('cartSidebar');
    
    cartOverlay.classList.toggle('active');
    cartSidebar.classList.toggle('active');
    document.body.style.overflow = cartSidebar.classList.contains('active') ? 'hidden' : '';
}

// Toggle Mobile Menu
function toggleMobileMenu() {
    const navLinks = document.querySelector('.pixel-nav-links');
    navLinks.classList.toggle('active');
}

// Show Toast
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

// Play Pixel Effect (Visual feedback)
function playPixelEffect() {
    // Create floating pixel particles
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            createPixelParticle();
        }, i * 100);
    }
}

// Create Pixel Particle
function createPixelParticle() {
    const particle = document.createElement('div');
    particle.style.cssText = `
        position: fixed;
        width: 8px;
        height: 8px;
        background: #FF6B9D;
        pointer-events: none;
        z-index: 9999;
        left: 50%;
        top: 50%;
    `;
    document.body.appendChild(particle);
    
    const angle = Math.random() * Math.PI * 2;
    const velocity = 5 + Math.random() * 5;
    let x = 0;
    let y = 0;
    let opacity = 1;
    
    const animate = () => {
        x += Math.cos(angle) * velocity;
        y += Math.sin(angle) * velocity - 2;
        opacity -= 0.02;
        
        particle.style.transform = `translate(${x}px, ${y}px)`;
        particle.style.opacity = opacity;
        
        if (opacity > 0) {
            requestAnimationFrame(animate);
        } else {
            particle.remove();
        }
    };
    
    requestAnimationFrame(animate);
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        showToast('INVENTORY EMPTY!');
        return;
    }
    
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    showToast(`CHECKOUT SUCCESS! ${formatPrice(totalPrice)}`);
    
    // Clear cart after checkout
    cart = [];
    updateCartUI();
    toggleCart();
    
    // Play success effect
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            createPixelParticle();
        }, i * 50);
    }
}

// Animate Stats Counter
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number[data-count]');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.dataset.count);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCount = () => {
            current += step;
            if (current < target) {
                stat.textContent = Math.floor(current).toString().padStart(3, '0');
                requestAnimationFrame(updateCount);
            } else {
                stat.textContent = target.toString().padStart(3, '0');
            }
        };
        
        updateCount();
    });
}

// Glitch Text Effect
function addGlitchEffect() {
    const glitchElements = document.querySelectorAll('.pixel-section-title');
    
    glitchElements.forEach(el => {
        el.addEventListener('mouseenter', function() {
            this.style.animation = 'glitch 0.3s';
            setTimeout(() => {
                this.style.animation = '';
            }, 300);
        });
    });
}

// Initialize
function init() {
    renderProducts();
    updateCartUI();
    animateStats();
    addGlitchEffect();
    
    // Filter button click handlers
    document.querySelectorAll('.pixel-filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.pixel-filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            renderProducts(this.dataset.filter);
        });
    });
    
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close mobile menu if open
                document.querySelector('.pixel-nav-links').classList.remove('active');
            }
        });
    });
    
    // Active nav link on scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.pixel-nav-links a');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
    
    // Add glitch keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes glitch {
            0% { transform: translate(0); }
            20% { transform: translate(-2px, 2px); }
            40% { transform: translate(-2px, -2px); }
            60% { transform: translate(2px, 2px); }
            80% { transform: translate(2px, -2px); }
            100% { transform: translate(0); }
        }
    `;
    document.head.appendChild(style);
}

// Run initialization when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
