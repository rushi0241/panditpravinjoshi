// Configuration
const WHATSAPP_NUMBER = "9702030187"; // Update this with your WhatsApp number (without spaces, without country code)
const WHATSAPP_NUMBER_FULL = "91" + WHATSAPP_NUMBER; // Full number with country code for WhatsApp link
const WHATSAPP_NUMBER_DISPLAY = WHATSAPP_NUMBER.replace(/(\d{5})(\d{5})/, "$1 $2"); // Display format: "98765 43210"

// Email Configuration (EmailJS)
const EMAIL_CONFIG = {
    enabled: true, // Set to false to disable email sending
    service: "emailjs", // Options: "emailjs", "formspree", "custom"
    emailjs: {
        serviceId: "service_jwaaamb", // EmailJS Service ID
        templateId: "template_p9h2f49", // EmailJS Template ID
        publicKey: "RIZbg87UQGT34FmKB" // EmailJS Public Key
        // Get these from: https://www.emailjs.com/
    },
    recipientEmail: "rushi0241@gmail.com", // Email where you want to receive messages
    companyName: "Pandit Pravin Joshi"
};

// Payment Gateway Configuration (Razorpay)
const PAYMENT_CONFIG = {
    enabled: true, // Set to false to disable payment gateway
    gateway: "razorpay", // Options: "razorpay", "payu", "cashfree"
    razorpay: {
        key: "rzp_test_XXXXXXXXXXXXX", // Replace with your Razorpay Key ID (starts with rzp_test_ or rzp_live_)
        // For production, use rzp_live_ key
        // Get your keys from: https://dashboard.razorpay.com/app/keys
    },
    currency: "INR",
    companyName: "Pandit Pravin Joshi",
    companyLogo: "", // Optional: Add your logo URL
    // Note: For production, payment verification should be done on server-side
    // This is a client-side integration for demo purposes
};

// Language Management
let currentLanguage = localStorage.getItem('language') || 'en';

// Change Language
function changeLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    updateLanguage();
    updateLanguageButton();
    renderCollections();
    renderProducts();
    renderCart();
}

// Update Language Button
function updateLanguageButton() {
    const langBtn = document.getElementById('langBtn');
    if (langBtn) {
        const langNames = { en: 'EN', mr: 'मराठी', hi: 'हिंदी', gu: 'ગુજરાતી' };
        langBtn.textContent = `🌐 ${langNames[currentLanguage]}`;
    }
    const langDropdown = document.getElementById('langDropdown');
    if (langDropdown) {
        langDropdown.classList.remove('active');
    }
}

// Update All Text Content
function updateLanguage() {
    const t = translations[currentLanguage];
    
    // Update all elements with data-translate attribute
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        const keys = key.split('.');
        let value = t;
        for (const k of keys) {
            value = value?.[k];
        }
        if (value) {
            element.textContent = value;
        }
    });
    
    // Update placeholders
    document.querySelectorAll('[data-placeholder]').forEach(element => {
        const key = element.getAttribute('data-placeholder');
        const keys = key.split('.');
        let value = t;
        for (const k of keys) {
            value = value?.[k];
        }
        if (value) {
            element.placeholder = value;
        }
    });
    
    // Update body font based on language
    document.body.style.fontFamily = currentLanguage === 'gu' 
        ? "'Noto Sans Gujarati', 'Inter', sans-serif"
        : currentLanguage === 'mr' || currentLanguage === 'hi'
        ? "'Noto Sans Devanagari', 'Inter', sans-serif"
        : "'Inter', sans-serif";
}

// Get Translated Product
function getTranslatedProduct(product) {
    const trans = productTranslations[currentLanguage]?.[product.id];
    if (trans) {
        return {
            ...product,
            name: trans.name,
            description: trans.desc
        };
    }
    return product;
}

document.querySelectorAll('.currentYear')
    .forEach(el => el.textContent = new Date().getFullYear());

const options = { month: 'long', year: 'numeric' };
  const formattedDate = new Date().toLocaleDateString('en-US', options);

  document.querySelectorAll('.currentUpdate')
    .forEach(el => el.textContent = formattedDate);

// Products Data with Collections
const products = [
    // Pooja Items Collection
    {
        id: 1,
        name: "Brass Pooja Thali Set",
        description: "Beautiful brass pooja thali with all essential items",
        price: 899,
        emoji: "🪔",
        collection: "pooja-items"
    },
    {
        id: 2,
        name: "Copper Kalash",
        description: "Authentic copper kalash for pooja ceremonies",
        price: 1299,
        emoji: "🏺",
        collection: "pooja-items"
    },
    {
        id: 3,
        name: "Rudraksha Mala",
        description: "Genuine rudraksha beads mala for meditation",
        price: 1599,
        emoji: "📿",
        collection: "pooja-items"
    },
    {
        id: 4,
        name: "Ganesh Idol",
        description: "Handcrafted Ganesh idol for home worship",
        price: 2499,
        emoji: "🕉️",
        collection: "pooja-items"
    },
    {
        id: 5,
        name: "Pooja Samagri Kit",
        description: "Complete pooja samagri kit for daily worship",
        price: 499,
        emoji: "🪷",
        collection: "pooja-items"
    },
    {
        id: 6,
        name: "Brass Diya Set",
        description: "Set of 5 brass diyas for lighting",
        price: 599,
        emoji: "🕯️",
        collection: "pooja-items"
    },
    {
        id: 7,
        name: "Sandalwood Incense",
        description: "Premium sandalwood incense sticks (pack of 12)",
        price: 299,
        emoji: "🪔",
        collection: "pooja-items"
    },
    {
        id: 8,
        name: "Lakshmi Idol",
        description: "Beautiful Lakshmi idol for prosperity",
        price: 1999,
        emoji: "🪙",
        collection: "pooja-items"
    },
    {
        id: 9,
        name: "Pooja Bell",
        description: "Brass pooja bell with intricate designs",
        price: 399,
        emoji: "🔔",
        collection: "pooja-items"
    },
    {
        id: 10,
        name: "Tulsi Plant",
        description: "Sacred tulsi plant in decorative pot",
        price: 199,
        emoji: "🌿",
        collection: "pooja-items"
    },
    {
        id: 11,
        name: "Coconut for Pooja",
        description: "Special coconut for pooja ceremonies",
        price: 49,
        emoji: "🥥",
        collection: "pooja-items"
    },
    {
        id: 12,
        name: "Pooja Book Set",
        description: "Collection of important pooja books and mantras",
        price: 799,
        emoji: "📖",
        collection: "spiritual-books"
    },
    {
        id: 13,
        name: "Bhagavad Gita (Marathi)",
        description: "Complete Bhagavad Gita with Marathi translation",
        price: 599,
        emoji: "📚",
        collection: "spiritual-books"
    },
    {
        id: 14,
        name: "Hanuman Chalisa Book",
        description: "Beautifully illustrated Hanuman Chalisa book",
        price: 199,
        emoji: "📖",
        collection: "spiritual-books"
    },
    // Pooja Services Collection
    {
        id: 15,
        name: "Ganpati Pooja Service",
        description: "Complete Ganpati Pooja with experienced pandit. Includes all samagri. Duration: 2-3 hours",
        price: 2500,
        emoji: "🕉️",
        collection: "pooja-services",
        isService: true
    },
    {
        id: 16,
        name: "Housewarming Pooja (Griha Pravesh)",
        description: "Traditional housewarming ceremony with muhurat selection. Includes all rituals.",
        price: 3500,
        emoji: "🏠",
        collection: "pooja-services",
        isService: true
    },
    {
        id: 17,
        name: "Wedding Pooja Services",
        description: "Complete wedding pooja ceremonies. Pre-wedding, wedding day, and post-wedding rituals.",
        price: 5000,
        emoji: "💒",
        collection: "pooja-services",
        isService: true
    },
    {
        id: 18,
        name: "Satyanarayan Pooja",
        description: "Satyanarayan Katha with complete pooja. Includes prasad and all samagri.",
        price: 2000,
        emoji: "🪔",
        collection: "pooja-services",
        isService: true
    },
    {
        id: 19,
        name: "Muhurat Selection",
        description: "Professional guidance for selecting auspicious dates and times for your events",
        price: 500,
        emoji: "📅",
        collection: "pooja-services",
        isService: true
    },
    {
        id: 20,
        name: "Home Visit Pooja",
        description: "Pandit will visit your home for pooja. Flexible timing. All samagri included.",
        price: 3000,
        emoji: "🏡",
        collection: "pooja-services",
        isService: true
    }
];

// Photo Gallery Data
const galleryImages = [
    {
        id: 1,
        title: "Ganpati Pooja Ceremony",
        image: "https://picsum.photos/seed/ganpati/800/600",
        category: "pooja"
    },
    {
        id: 2,
        title: "Housewarming Pooja",
        image: "https://picsum.photos/seed/griha/800/600",
        category: "pooja"
    },
    {
        id: 3,
        title: "Wedding Pooja",
        image: "https://picsum.photos/seed/wedding/800/600",
        category: "pooja"
    },
    {
        id: 4,
        title: "Satyanarayan Pooja",
        image: "https://picsum.photos/seed/satya/800/600",
        category: "pooja"
    },
    {
        id: 5,
        title: "Pooja Items Collection",
        image: "https://picsum.photos/seed/items/800/600",
        category: "items"
    },
    {
        id: 6,
        title: "Spiritual Services",
        image: "https://picsum.photos/seed/spiritual/800/600",
        category: "services"
    },
    {
        id: 7,
        title: "Diwali Pooja Setup",
        image: "https://picsum.photos/seed/diwali/800/600",
        category: "pooja"
    },
    {
        id: 8,
        title: "Temple Decoration",
        image: "https://picsum.photos/seed/temple/800/600",
        category: "items"
    },
    {
        id: 9,
        title: "Traditional Pooja Thali",
        image: "https://picsum.photos/seed/thali/800/600",
        category: "items"
    },
    {
        id: 10,
        title: "Lakshmi Pooja",
        image: "https://picsum.photos/seed/lakshmi/800/600",
        category: "pooja"
    },
    {
        id: 11,
        title: "Navratri Celebration",
        image: "https://picsum.photos/seed/navratri/800/600",
        category: "pooja"
    },
    {
        id: 12,
        title: "Brass Pooja Items",
        image: "https://picsum.photos/seed/brass/800/600",
        category: "items"
    }
    // Add more gallery images here - replace image URLs with your actual photos
];

// Collections (will be translated dynamically)
const collections = {
    "all": "all",
    "pooja-items": "poojaItems",
    "pooja-services": "poojaServices",
    "spiritual-books": "spiritualBooks"
};

// Cart Management
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentCollection = "all";

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateLanguage();
    updateLanguageButton();
    renderCollections();
    renderProducts();
    renderGallery();
    updateCartCount();
    setupEventListeners();
    setupMobileMenu();
    setupLanguageSwitcher();
});

// Render Collections Filter
function renderCollections() {
    const collectionsContainer = document.getElementById('collectionsFilter');
    if (!collectionsContainer) return;
    
    const t = translations[currentLanguage];
    collectionsContainer.innerHTML = Object.entries(collections).map(([key, transKey]) => {
        const name = t.collections[transKey];
        return `
        <button class="collection-btn ${currentCollection === key ? 'active' : ''}" 
                onclick="filterByCollection('${key}')">
            ${name}
        </button>
    `;
    }).join('');
}

// Filter Products by Collection
function filterByCollection(collection) {
    currentCollection = collection;
    renderCollections();
    renderProducts();
    // Scroll to products section
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
}

// Render Photo Gallery
function renderGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    if (!galleryGrid) return;
    
    galleryGrid.innerHTML = galleryImages.map(item => `
        <div class="gallery-item" onclick="zoomImage('${item.image}', '${item.title}')">
            <img src="${item.image}" alt="${item.title}" loading="lazy">
            <div class="gallery-overlay">
                <div class="gallery-title">${item.title}</div>
                <div class="gallery-zoom-hint">🔍 Click to zoom</div>
            </div>
        </div>
    `).join('');
}

// Render Products
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    let filteredProducts = products;
    if (currentCollection !== "all") {
        filteredProducts = products.filter(p => p.collection === currentCollection);
    }
    
    if (filteredProducts.length === 0) {
        const t = translations[currentLanguage];
        productsGrid.innerHTML = `<div class="no-products">${t.products.noProducts}</div>`;
        return;
    }
    
    const t = translations[currentLanguage];
    productsGrid.innerHTML = filteredProducts.map(product => {
        const translatedProduct = getTranslatedProduct(product);
        const isService = product.isService || false;
        const buttonText = isService ? t.products.bookService : t.products.addToCart;
        const buttonAction = isService ? `bookService(${product.id})` : `addToCart(${product.id})`;
        
        return `
        <div class="product-card ${isService ? 'service-card' : ''}">
            <div class="product-image">
                <div class="product-emoji">${product.emoji}</div>
            </div>
            <div class="product-info">
                <h3 class="product-name">${translatedProduct.name}</h3>
                <p class="product-description">${translatedProduct.description}</p>
                ${isService ? `<div class="service-badge">${t.products.service}</div>` : ''}
                <div class="product-footer">
                    <span class="product-price">₹${product.price.toLocaleString('en-IN')}</span>
                    <button class="add-to-cart ${isService ? 'book-service' : ''}" onclick="${buttonAction}">
                        ${buttonText}
                    </button>
                </div>
            </div>
        </div>
    `;
    }).join('');
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartCount();
    const t = translations[currentLanguage];
    const translatedProduct = getTranslatedProduct(product);
    showNotification(`${translatedProduct.name} ${t.cart.addedToCart}`);
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    renderCart();
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
            return;
        }
        saveCart();
        renderCart();
        updateCartCount();
    }
}

// Save Cart to LocalStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Update Cart Count
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

// Render Cart
function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    const t = translations[currentLanguage];

    if (cart.length === 0) {
        cartItems.innerHTML = `<div class="empty-cart">${t.cart.empty}</div>`;
        cartTotal.textContent = '0';
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toLocaleString('en-IN');

    cartItems.innerHTML = cart.map(item => {
        const translatedItem = getTranslatedProduct(item);
        return `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.emoji} ${translatedItem.name}</div>
                <div class="cart-item-price">₹${item.price} ${t.cart.each}</div>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-control">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">${t.cart.remove}</button>
            </div>
        </div>
    `;
    }).join('');
}

// Setup Event Listeners
function setupEventListeners() {
    // Cart Modal
    const cartBtn = document.getElementById('cartBtn');
    const cartModal = document.getElementById('cartModal');
    const closeCart = document.getElementById('closeCart');
    const clearCart = document.getElementById('clearCart');
    const checkoutBtn = document.getElementById('checkoutBtn');

    cartBtn.addEventListener('click', () => {
        renderCart();
        cartModal.classList.add('active');
    });

    closeCart.addEventListener('click', () => {
        cartModal.classList.remove('active');
    });

    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.classList.remove('active');
        }
    });

    clearCart.addEventListener('click', () => {
        const t = translations[currentLanguage];
        if (confirm(t.cart.clearConfirm)) {
            cart = [];
            saveCart();
            updateCartCount();
            renderCart();
        }
    });

    checkoutBtn.addEventListener('click', () => {
        const t = translations[currentLanguage];
        if (cart.length === 0) {
            alert(t.cart.emptyCart);
            return;
        }
        
        // Check if payment gateway is enabled
        if (PAYMENT_CONFIG.enabled && PAYMENT_CONFIG.gateway === "razorpay") {
            initiateRazorpayPayment();
        } else {
            // Fallback: Direct order confirmation
            alert(t.cart.thankYou);
        cart = [];
        saveCart();
        updateCartCount();
        renderCart();
        cartModal.classList.remove('active');
        }
    });

    // Smooth Scrolling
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

    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactFormSubmit);
    }
    
    // Initialize EmailJS (wait for script to load)
    if (EMAIL_CONFIG.enabled) {
        if (typeof emailjs !== 'undefined') {
            emailjs.init(EMAIL_CONFIG.emailjs.publicKey);
        } else {
            // Wait for EmailJS to load
            window.addEventListener('load', () => {
                if (typeof emailjs !== 'undefined') {
                    emailjs.init(EMAIL_CONFIG.emailjs.publicKey);
                }
            });
        }
    }
}

// Book Service
function bookService(serviceId) {
    const service = products.find(p => p.id === serviceId);
    if (!service) return;
    
    const t = translations[currentLanguage];
    const translatedService = getTranslatedProduct(service);
    
    // Open WhatsApp for service booking
    const messageText = t.whatsapp.bookingMessage
        .replace('{name}', translatedService.name)
        .replace('{price}', service.price);
    const message = encodeURIComponent(messageText);
    window.open(`https://wa.me/${WHATSAPP_NUMBER_FULL}?text=${message}`, '_blank');
    
    showNotification(`${translatedService.name} ${t.cart.bookingInitiated}`);
}

// Open WhatsApp Chat
function openWhatsApp() {
    const t = translations[currentLanguage];
    const message = encodeURIComponent(t.whatsapp.defaultMessage);
    window.open(`https://wa.me/${WHATSAPP_NUMBER_FULL}?text=${message}`, '_blank');
}

// Setup Language Switcher
function setupLanguageSwitcher() {
    const langBtn = document.getElementById('langBtn');
    const langDropdown = document.getElementById('langDropdown');
    
    if (langBtn && langDropdown) {
        langBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            langDropdown.classList.toggle('active');
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!langBtn.contains(e.target) && !langDropdown.contains(e.target)) {
                langDropdown.classList.remove('active');
            }
        });
    }
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.add('hide');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Payment Gateway Functions
function calculateCartTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

function getOrderDetails() {
    const total = calculateCartTotal();
    const items = cart.map(item => {
        const translatedItem = getTranslatedProduct(item);
        return `${translatedItem.name} (Qty: ${item.quantity})`;
    }).join(', ');
    
    return {
        amount: total * 100, // Amount in paise (Razorpay requires amount in smallest currency unit)
        items: items,
        total: total
    };
}

// Razorpay Payment Integration
function initiateRazorpayPayment() {
    if (typeof Razorpay === 'undefined') {
        alert('Payment gateway is loading. Please wait a moment and try again.');
        return;
    }
    
    const orderDetails = getOrderDetails();
    const t = translations[currentLanguage];
    
    // Check if Razorpay key is configured
    if (!PAYMENT_CONFIG.razorpay.key || PAYMENT_CONFIG.razorpay.key.includes('XXXXXXXX')) {
        alert('Payment gateway is not configured. Please contact the administrator.\n\nFor now, you can place order via WhatsApp.');
        // Fallback to WhatsApp
        const message = encodeURIComponent(
            `Order Details:\n${orderDetails.items}\n\nTotal: ₹${orderDetails.total}\n\nPlease confirm this order.`
        );
        window.open(`https://wa.me/${WHATSAPP_NUMBER_FULL}?text=${message}`, '_blank');
        return;
    }
    
    const options = {
        key: PAYMENT_CONFIG.razorpay.key,
        amount: orderDetails.amount,
        currency: PAYMENT_CONFIG.currency,
        name: PAYMENT_CONFIG.companyName,
        description: `Order for ${orderDetails.items}`,
        image: PAYMENT_CONFIG.companyLogo || '',
        handler: function (response) {
            // Payment successful
            handlePaymentSuccess(response, orderDetails);
        },
        prefill: {
            name: '',
            email: '',
            contact: ''
        },
        notes: {
            order_items: orderDetails.items,
            cart_data: JSON.stringify(cart)
        },
        theme: {
            color: '#d97706' // Saffron color matching website theme
        },
        modal: {
            ondismiss: function() {
                // User closed the payment modal
                console.log('Payment modal closed');
            }
        }
    };
    
    const razorpay = new Razorpay(options);
    razorpay.on('payment.failed', function (response) {
        handlePaymentFailure(response);
    });
    
    razorpay.open();
}

// Handle Payment Success
function handlePaymentSuccess(response, orderDetails) {
    const t = translations[currentLanguage];
    
    // Log payment details (In production, send this to your server for verification)
    console.log('Payment Success:', response);
    console.log('Order Details:', orderDetails);
    
    // Show success message
    showNotification(t.payment.success || 'Payment successful! Order confirmed.');
    
    // Clear cart
    cart = [];
    saveCart();
    updateCartCount();
    renderCart();
    cartModal.classList.remove('active');
    
    // Optional: Send order details via WhatsApp or to server
    const message = encodeURIComponent(
        `✅ Payment Successful!\n\nPayment ID: ${response.razorpay_payment_id}\nOrder ID: ${response.razorpay_order_id}\n\nOrder Details:\n${orderDetails.items}\nTotal: ₹${orderDetails.total}`
    );
    
    // Uncomment to auto-open WhatsApp after payment
    // window.open(`https://wa.me/${WHATSAPP_NUMBER_FULL}?text=${message}`, '_blank');
    
    // In production, send payment details to your server for order processing
    // fetch('/api/orders', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({
    //         payment_id: response.razorpay_payment_id,
    //         order_id: response.razorpay_order_id,
    //         amount: orderDetails.total,
    //         items: cart
    //     })
    // });
}

// Handle Payment Failure
function handlePaymentFailure(response) {
    const t = translations[currentLanguage];
    console.error('Payment Failed:', response);
    
    let errorMessage = t.payment.failed || 'Payment failed. Please try again.';
    
    if (response.error) {
        errorMessage += `\nError: ${response.error.description || response.error.reason}`;
    }
    
    alert(errorMessage);
    showNotification(errorMessage);
}

// Mobile Menu Toggle
function setupMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const closeMobileMenu = document.getElementById('closeMobileMenu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.add('active');
        });
    }
    
    if (closeMobileMenu && mobileMenu) {
        closeMobileMenu.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    }
    
    // Close menu when clicking outside
    if (mobileMenu) {
        mobileMenu.addEventListener('click', (e) => {
            if (e.target === mobileMenu) {
                mobileMenu.classList.remove('active');
            }
        });
    }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Contact Form Handler
async function handleContactFormSubmit(e) {
    e.preventDefault();
    const t = translations[currentLanguage];
    const submitBtn = document.getElementById('submitBtn');
    const formStatus = document.getElementById('formStatus');
    
    // Get form values
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const phone = document.getElementById('contactPhone').value.trim();
    const message = document.getElementById('contactMessage').value.trim();
    
    // Validation
    if (!name || !email || !message) {
        showFormStatus(formStatus, t.contact.validationError || 'Please fill all required fields.', 'error');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showFormStatus(formStatus, t.contact.invalidEmail || 'Please enter a valid email address.', 'error');
        return;
    }
    
    // Disable submit button
    submitBtn.disabled = true;
    submitBtn.textContent = t.contact.sending || 'Sending...';
    formStatus.innerHTML = '';
    
    try {
        if (EMAIL_CONFIG.enabled && EMAIL_CONFIG.service === 'emailjs') {
            // Check if EmailJS is configured
            if (!EMAIL_CONFIG.emailjs.serviceId || EMAIL_CONFIG.emailjs.serviceId.includes('YOUR_')) {
                // Fallback: Show form data (for testing)
                console.log('Contact Form Data:', { name, email, phone, message });
                showFormStatus(formStatus, t.contact.configError || 'Email service not configured. Please contact us directly via WhatsApp.', 'warning');
                
                // Optionally open WhatsApp with form data
                const whatsappMessage = encodeURIComponent(
                    `Hello! I want to contact you.\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\n\nMessage: ${message}`
                );
                setTimeout(() => {
                    if (confirm(t.contact.openWhatsApp || 'Email service not configured. Would you like to contact us via WhatsApp?')) {
                        window.open(`https://wa.me/${WHATSAPP_NUMBER_FULL}?text=${whatsappMessage}`, '_blank');
                    }
                }, 1000);
                
                submitBtn.disabled = false;
                submitBtn.textContent = t.contact.sendMessage || 'Send Message';
                return;
            }
            
            // Check if EmailJS is loaded
            if (typeof emailjs === 'undefined') {
                throw new Error('EmailJS library not loaded. Please refresh the page.');
            }
            
            // Initialize EmailJS if not already initialized
            try {
                emailjs.init(EMAIL_CONFIG.emailjs.publicKey);
            } catch (initError) {
                console.log('EmailJS already initialized or init error:', initError);
            }
            
            // Send email via EmailJS
            const templateParams = {
                from_name: name,
                from_email: email,
                phone: phone || 'Not provided',
                message: message,
                to_email: EMAIL_CONFIG.recipientEmail,
                company_name: EMAIL_CONFIG.companyName
            };
            
            console.log('Sending email with params:', {
                serviceId: EMAIL_CONFIG.emailjs.serviceId,
                templateId: EMAIL_CONFIG.emailjs.templateId,
                templateParams: templateParams
            });
            
            const response = await emailjs.send(
                EMAIL_CONFIG.emailjs.serviceId,
                EMAIL_CONFIG.emailjs.templateId,
                templateParams
            );
            
            console.log('Email sent successfully:', response);
            
            // Success
            showFormStatus(formStatus, t.contact.success || 'Message sent successfully! We will get back to you soon.', 'success');
            contactForm.reset();
            
        } else {
            // Fallback: Direct WhatsApp
            const whatsappMessage = encodeURIComponent(
                `Hello! I want to contact you.\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\n\nMessage: ${message}`
            );
            window.open(`https://wa.me/${WHATSAPP_NUMBER_FULL}?text=${whatsappMessage}`, '_blank');
            showFormStatus(formStatus, t.contact.whatsappRedirect || 'Opening WhatsApp...', 'info');
            contactForm.reset();
        }
        
    } catch (error) {
        console.error('Email sending error:', error);
        
        // Better error message with specific handling for Gmail API scope error
        let errorMessage = t.contact.error || 'Failed to send message. Please try again.';
        let isGmailScopeError = false;
        
        if (error.text) {
            if (error.text.includes('insufficient authentication scopes') || error.text.includes('Gmail_API')) {
                isGmailScopeError = true;
                errorMessage = t.contact.gmailScopeError || 'Gmail service needs to be reconnected. Please contact administrator or use WhatsApp.';
            } else {
                errorMessage += `\nError: ${error.text}`;
            }
        } else if (error.message) {
            if (error.message.includes('insufficient authentication scopes') || error.message.includes('Gmail_API')) {
                isGmailScopeError = true;
                errorMessage = t.contact.gmailScopeError || 'Gmail service needs to be reconnected. Please contact administrator or use WhatsApp.';
            } else {
                errorMessage += `\nError: ${error.message}`;
            }
        } else if (error.status) {
            errorMessage += `\nStatus: ${error.status}`;
        }
        
        showFormStatus(formStatus, errorMessage, 'error');
        
        // Auto-fallback to WhatsApp for Gmail scope errors
        if (isGmailScopeError) {
            setTimeout(() => {
                const whatsappMessage = encodeURIComponent(
                    `Hello! I want to contact you.\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\n\nMessage: ${message}`
                );
                window.open(`https://wa.me/${WHATSAPP_NUMBER_FULL}?text=${whatsappMessage}`, '_blank');
                showFormStatus(formStatus, t.contact.whatsappRedirect || 'Opening WhatsApp...', 'info');
            }, 2000);
        } else {
            // Fallback to WhatsApp after showing error
            setTimeout(() => {
                if (confirm(t.contact.fallbackWhatsApp || 'Failed to send email. Would you like to contact us via WhatsApp?')) {
                    const whatsappMessage = encodeURIComponent(
                        `Hello! I want to contact you.\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\n\nMessage: ${message}`
                    );
                    window.open(`https://wa.me/${WHATSAPP_NUMBER_FULL}?text=${whatsappMessage}`, '_blank');
                }
            }, 3000);
        }
    } finally {
        submitBtn.disabled = false;
        const t = translations[currentLanguage];
        submitBtn.textContent = t.contact.sendMessage || 'Send Message';
    }
}

// Image Zoom/Lightbox Functions
function zoomImage(imageUrl, imageTitle) {
    const imageModal = document.getElementById('imageModal');
    const zoomedImage = document.getElementById('zoomedImage');
    const zoomedImageTitle = document.getElementById('zoomedImageTitle');
    
    if (imageModal && zoomedImage) {
        zoomedImage.src = imageUrl;
        zoomedImage.alt = imageTitle || 'Product Image';
        if (zoomedImageTitle) {
            zoomedImageTitle.textContent = imageTitle || '';
        }
        imageModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
}

function closeImageModal() {
    const imageModal = document.getElementById('imageModal');
    if (imageModal) {
        imageModal.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    }
}

// Close image modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeImageModal();
    }
});

// Show Form Status
function showFormStatus(element, message, type) {
    if (!element) return;
    
    element.textContent = message;
    element.className = `form-status ${type}`;
    element.style.display = 'block';
    
    // Auto hide after 5 seconds (except for success)
    if (type !== 'success') {
        setTimeout(() => {
            element.style.display = 'none';
        }, 5000);
    }
}


