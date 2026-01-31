
// Product Data
const products = [
    {
        id: 1,
        name: "Crochet Bunny Lucu",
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
        name: "Clay Flower Pot Mini",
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
        name: "Gelang Manik-Manik",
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
        name: "Crochet Strawberry Keychain",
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
        name: "Vas Bunga Clay",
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
        name: "Plush Cat Mini",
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
        name: "Crochet Flower Bouquet",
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
        name: "Anting Clay Lucu",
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
        name: "Dream Catcher Mini",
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
        name: "Plush Bear Brown",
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
        name: "Crochet Mushroom",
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
        name: "Kalung Manik Warna",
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

// Render Products
function renderProducts(filter = 'all') {
    const productsGrid = document.getElementById('productsGrid');
    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);
    
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" data-category="${product.category}">
            <div class="product-image">
                <div class="image-placeholder">
                    <span class="placeholder-icon">${product.icon}</span>
                </div>
                ${product.badge ? `<span class="product-badge ${product.badge}">${product.badge === 'bestseller' ? 'BEST SELLER' : 'NEW'}</span>` : ''}
            </div>
            <div class="product-info">
                <span class="product-category">${getCategoryName(product.category)}</span>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">
                    <span class="price-current">${formatPrice(product.price)}</span>
                    ${product.originalPrice ? `<span class="price-original">${formatPrice(product.originalPrice)}</span>` : ''}
                </div>
                <div class="product-rating">
                    <span class="stars">⭐</span>
                    <span>${product.rating}</span>
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    <span>🛒</span>
                    <span>Tambah ke Keranjang</span>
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
        'accessories': 'Aksesoris',
        'home': 'Home Decor',
        'plush': 'Plush Toys'
    };
    return names[category] || category;
}

// Filter Products
function filterProducts(category) {
    // Update filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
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
    showToast(`${product.name} ditambahkan ke keranjang!`);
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
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">🗑️</button>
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
    const navLinks = document.querySelector('.nav-links');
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
    }, 3000);
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        showToast('Keranjang masih kosong!');
        return;
    }
    
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    showToast(`Checkout berhasil! Total: ${formatPrice(totalPrice)}`);
    
    // Clear cart after checkout
    cart = [];
    updateCartUI();
    toggleCart();
}

// Initialize
function init() {
    renderProducts();
    updateCartUI();
    
    // Filter button click handlers
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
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
                document.querySelector('.nav-links').classList.remove('active');
            }
        });
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(255, 143, 163, 0.15)';
        } else {
            navbar.style.boxShadow = '0 2px 8px rgba(255, 143, 163, 0.1)';
        }
    });
    
    // Active nav link on scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-links a');
        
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
}

// Run initialization when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
