// PRODUCT DATA
const products = [
    // Women
    { id: 1, name: "Women's Elegant Ankara Dress", category: "women", price: 520, image: "images/women/women1.jpg", rating: 4.5, reviews: 28 },
    { id: 2, name: "Women's Kente Style Outfit", category: "women", price: 480, image: "images/women/women2.jpg", rating: 4.8, reviews: 35 },
    { id: 3, name: "Women's Traditional Wear", category: "women", price: 550, image: "images/women/women3.jpg", rating: 4.6, reviews: 22 },
    { id: 4, name: "Women's Modern African Dress", category: "women", price: 490, image: "images/women/women4.jpg", rating: 4.7, reviews: 31 },
    { id: 5, name: "Women's Premium Design", category: "women", price: 580, image: "images/women/women5.jpg", rating: 4.9, reviews: 42 },
    { id: 6, name: "Women's Classic Style", category: "women", price: 510, image: "images/women/women6.jpg", rating: 4.4, reviews: 19 },
    { id: 7, name: "Women's Elegant Fashion", category: "women", price: 540, image: "images/women/women7.jpg", rating: 4.6, reviews: 25 },
    { id: 8, name: "Women's Luxury Wear", category: "women", price: 600, image: "images/women/women1 (7).jpg", rating: 4.8, reviews: 38 },
    
    // Men
    { id: 9, name: "Men's Classic Ankara Shirt", category: "men", price: 450, image: "images/men/men1.jpg", rating: 4.5, reviews: 24 },
    { id: 10, name: "Men's Traditional Outfit", category: "men", price: 420, image: "images/men/men3.jpg", rating: 4.7, reviews: 30 },
    { id: 11, name: "Men's Premium Wear", category: "men", price: 480, image: "images/men/men4.jpg", rating: 4.6, reviews: 21 },
    { id: 12, name: "Men's Elegant Style", category: "men", price: 460, image: "images/men/men5.jpg", rating: 4.8, reviews: 33 },
    { id: 13, name: "Men's Modern Design", category: "men", price: 490, image: "images/men/men6.jpg", rating: 4.5, reviews: 18 },
    
    // Girls
    { id: 14, name: "Girls' Cute Ankara Dress", category: "girls", price: 280, image: "images/girls/girl2.jpg", rating: 4.7, reviews: 26 },
    { id: 15, name: "Girls' Colorful Outfit", category: "girls", price: 260, image: "images/girls/girl3.jpg", rating: 4.6, reviews: 20 },
    { id: 16, name: "Girls' Pretty Dress", category: "girls", price: 290, image: "images/girls/girl6.jpg", rating: 4.8, reviews: 29 },
    { id: 17, name: "Girls' Traditional Wear", category: "girls", price: 270, image: "images/girls/girl (6).jpg", rating: 4.5, reviews: 17 },
    { id: 18, name: "Girls' Elegant Style", category: "girls", price: 300, image: "images/girls/girl (7).jpg", rating: 4.9, reviews: 34 },
    { id: 19, name: "Girls' Modern Fashion", category: "girls", price: 285, image: "images/girls/lady1.jpg", rating: 4.6, reviews: 23 },
    
    // Boys
    { id: 20, name: "Boys' Stylish Outfit", category: "boys", price: 250, image: "images/boys/boy1.jpg", rating: 4.5, reviews: 19 },
    { id: 21, name: "Boys' Classic Wear", category: "boys", price: 240, image: "images/boys/gentle1.jpg", rating: 4.7, reviews: 25 },
    { id: 22, name: "Boys' Traditional Style", category: "boys", price: 260, image: "images/boys/boy (7).jpg", rating: 4.6, reviews: 21 },
    { id: 23, name: "Boys' Modern Design", category: "boys", price: 270, image: "images/boys/816efb6ddac88f684b6aba99bea997d9.jpg", rating: 4.8, reviews: 28 },
    
    // Couples
    { id: 24, name: "Couple Matching Set - Premium", category: "couple", price: 890, image: "images/couple/couple1.png", rating: 4.9, reviews: 45 },
    { id: 25, name: "Couple Traditional Outfit", category: "couple", price: 850, image: "images/couple/couple2.jpg", rating: 4.8, reviews: 38 },
    { id: 26, name: "Couple Elegant Design", category: "couple", price: 920, image: "images/couple/couple4.jpg", rating: 4.7, reviews: 32 },
    { id: 27, name: "Couple Modern Style", category: "couple", price: 880, image: "images/couple/couple5.jpg", rating: 4.9, reviews: 41 },
    { id: 28, name: "Couple Classic Wear", category: "couple", price: 900, image: "images/couple/couple6.jpg", rating: 4.8, reviews: 36 },
    
    // Groups
    { id: 29, name: "Family Matching Set", category: "group", price: 1200, image: "images/group/group1.jpg", rating: 4.9, reviews: 52 },
    { id: 30, name: "Group Traditional Outfit", category: "group", price: 1150, image: "images/group/group2.jpg", rating: 4.8, reviews: 44 },
    { id: 31, name: "Group Event Wear", category: "group", price: 1250, image: "images/group/group3.jpg", rating: 4.7, reviews: 39 },
    { id: 32, name: "Group Premium Design", category: "group", price: 1300, image: "images/group/group4.jpg", rating: 4.9, reviews: 48 },
];

// CART STATE
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let compareList = JSON.parse(localStorage.getItem('compareList')) || [];
let productReviews = JSON.parse(localStorage.getItem('productReviews')) || {};

// INITIALIZE
document.addEventListener('DOMContentLoaded', () => {
    loadPopularProducts();
    loadAccessoriesProducts();
    loadShopProducts();
    updateCartCount();
    updateWishlistCount();
    updateCompareCount();
    initializeEventListeners();
    initScrollEffects();
    animateOnScroll();
    initNewsletterPopup();
    initChatWidget();
    initStarRating();
});

// EVENT LISTENERS
function initializeEventListeners() {
    // Cart button
    document.getElementById('cartBtn').addEventListener('click', toggleCart);
    
    // User button
    document.getElementById('userBtn').addEventListener('click', openAuthModal);
    
    // Search buttons
    document.getElementById('searchBtn').addEventListener('click', openSearchModal);
    document.getElementById('floatingSearch').addEventListener('click', openSearchModal);
    
    // Filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;
            filterProducts(filter);
        });
    });
    
    // Mobile menu
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu) {
        mobileMenu.addEventListener('click', toggleMobileMenu);
    }
    
    // Overlay
    document.getElementById('overlay').addEventListener('click', closeAllModals);
    
    // Scroll to top
    document.getElementById('scrollToTop').addEventListener('click', scrollToTop);
}

// LOAD PRODUCTS
function loadPopularProducts() {
    const container = document.getElementById('popularProducts');
    const popularProducts = products.slice(0, 10);
    
    container.innerHTML = popularProducts.map(product => createProductCard(product)).join('');
}

function loadAccessoriesProducts() {
    const container = document.getElementById('accessoriesProducts');
    const accessoriesProducts = products.slice(10, 18);
    
    container.innerHTML = accessoriesProducts.map(product => createProductCard(product)).join('');
}

function loadShopProducts() {
    const container = document.getElementById('shopProductsGrid');
    if (container) {
        container.innerHTML = products.map(product => createProductCard(product)).join('');
    }
}

function filterShopProducts(category) {
    const container = document.getElementById('shopProductsGrid');
    if (!container) return;
    
    let filteredProducts = category === 'all' ? products : products.filter(p => p.category === category);
    
    // Add animation
    container.style.opacity = '0';
    container.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        container.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
        container.style.transition = 'all 0.5s ease';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 200);
}

function createProductCard(product) {
    const avgRating = product.rating || 0;
    const reviewCount = product.reviews || 0;
    const stars = generateStars(avgRating);
    
    return `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-overlay">
                    <button class="quick-view" onclick="viewProduct(${product.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="add-wishlist" onclick="toggleWishlist(${product.id})">
                        <i class="fas fa-heart"></i>
                    </button>
                    <button class="add-compare" onclick="toggleCompare(${product.id})" title="Compare">
                        <i class="fas fa-balance-scale"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="product-rating">
                    <div class="rating-stars">${stars}</div>
                    <span class="rating-count">(${reviewCount})</span>
                </div>
                <p class="price">GH₵ ${product.price.toFixed(2)}</p>
                <button class="btn-add-cart" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `;
}

function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i === Math.ceil(rating) && rating % 1 !== 0) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// FILTER PRODUCTS
function filterProducts(category) {
    const container = document.getElementById('popularProducts');
    let filteredProducts = category === 'all' ? products : products.filter(p => p.category === category);
    
    container.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
}

// CART FUNCTIONS
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    updateCartUI();
    updateCartCount();
    showNotification('Product added to cart!');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
    updateCartCount();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        updateCartUI();
        updateCartCount();
    }
}

function updateCartUI() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        cartTotal.textContent = 'GH₵ 0.00';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p class="cart-item-price">GH₵ ${item.price.toFixed(2)}</p>
                <div class="cart-item-quantity">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `GH₵ ${total.toFixed(2)}`;
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.querySelector('#cartBtn .badge');
    if (badge) {
        badge.textContent = count;
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('overlay');
    
    cartSidebar.classList.toggle('active');
    overlay.classList.toggle('active');
    
    if (cartSidebar.classList.contains('active')) {
        updateCartUI();
    }
}

function closeCart() {
    document.getElementById('cartSidebar').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
}

function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }
    
    // Hide all sections
    document.querySelectorAll('section').forEach(s => s.style.display = 'none');
    
    // Show checkout section
    document.getElementById('checkout').style.display = 'block';
    
    // Load checkout items
    loadCheckoutItems();
    
    // Close cart sidebar
    closeCart();
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function loadCheckoutItems() {
    const container = document.getElementById('checkoutItems');
    const subtotalEl = document.getElementById('checkoutSubtotal');
    const totalEl = document.getElementById('checkoutTotal');
    const deliveryFee = 20;
    
    container.innerHTML = cart.map(item => `
        <div class="summary-item">
            <div class="summary-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="summary-item-info">
                <h4>${item.name}</h4>
                <p>Qty: ${item.quantity}</p>
            </div>
            <div class="summary-item-price">
                GH₵ ${(item.price * item.quantity).toFixed(2)}
            </div>
        </div>
    `).join('');
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const total = subtotal + deliveryFee;
    
    subtotalEl.textContent = `GH₵ ${subtotal.toFixed(2)}`;
    totalEl.textContent = `GH₵ ${total.toFixed(2)}`;
}

function closeCheckout() {
    document.getElementById('checkout').style.display = 'none';
    document.querySelectorAll('section').forEach(s => s.style.display = 'block');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function processPayment() {
    const shippingForm = document.getElementById('shippingForm');
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    
    // Validate shipping form
    if (!shippingForm.checkValidity()) {
        shippingForm.reportValidity();
        return;
    }
    
    // Get form data
    const formData = new FormData(shippingForm);
    const fullName = formData.get('fullName');
    const phone = formData.get('phone');
    const email = formData.get('email');
    const address = formData.get('address');
    const city = formData.get('city');
    const region = formData.get('region');
    
    // Validate payment specific fields
    if (paymentMethod === 'momo') {
        const momoNetwork = document.querySelector('select[name="momoNetwork"]').value;
        const momoNumber = document.querySelector('input[name="momoNumber"]').value;
        
        if (!momoNetwork || !momoNumber) {
            showNotification('Please fill in Mobile Money details', 'error');
            return;
        }
    }
    
    // Show loading
    const btn = event.target;
    const originalText = btn.innerHTML;
    btn.innerHTML = '<span class="loading"></span> Processing...';
    btn.disabled = true;
    
    // Calculate totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = 20;
    const total = subtotal + deliveryFee;
    
    // Generate order number
    const orderNumber = 'AF' + Date.now().toString().slice(-8);
    
    // Prepare order details
    const orderDetails = {
        orderNumber: orderNumber,
        customerName: fullName,
        phone: phone,
        email: email || 'Not provided',
        address: address,
        city: city,
        region: region,
        items: cart,
        subtotal: subtotal,
        deliveryFee: deliveryFee,
        total: total,
        paymentMethod: getPaymentMethodName(paymentMethod),
        momoNetwork: paymentMethod === 'momo' ? document.querySelector('select[name="momoNetwork"]').value : 'N/A',
        momoNumber: paymentMethod === 'momo' ? document.querySelector('input[name="momoNumber"]').value : 'N/A',
        date: new Date().toLocaleString()
    };
    
    // Send to WhatsApp and Email
    sendOrderNotifications(orderDetails).then(() => {
        // Show confirmation
        showOrderConfirmation(orderNumber, paymentMethod);
        
        // Clear cart
        cart = [];
        saveCart();
        updateCartCount();
        
        btn.innerHTML = originalText;
        btn.disabled = false;
    }).catch(error => {
        console.error('Notification error:', error);
        // Still show confirmation even if notifications fail
        showOrderConfirmation(orderNumber, paymentMethod);
        
        cart = [];
        saveCart();
        updateCartCount();
        
        btn.innerHTML = originalText;
        btn.disabled = false;
    });
}

function showOrderConfirmation(orderNumber, paymentMethod) {
    // Hide checkout
    document.getElementById('checkout').style.display = 'none';
    
    // Show confirmation
    const confirmationSection = document.getElementById('orderConfirmation');
    confirmationSection.style.display = 'block';
    
    // Set order number
    document.getElementById('orderNumber').textContent = orderNumber;
    
    // Calculate totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = 20;
    const total = subtotal + deliveryFee;
    
    // Set confirmation details
    const detailsContainer = document.getElementById('confirmationDetails');
    detailsContainer.innerHTML = `
        <p><strong>Payment Method:</strong> <span>${getPaymentMethodName(paymentMethod)}</span></p>
        <p><strong>Subtotal:</strong> <span>GH₵ ${subtotal.toFixed(2)}</span></p>
        <p><strong>Delivery Fee:</strong> <span>GH₵ ${deliveryFee.toFixed(2)}</span></p>
        <p><strong>Total Paid:</strong> <span>GH₵ ${total.toFixed(2)}</span></p>
    `;
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Send confirmation email (in real app)
    showNotification('Order placed successfully!', 'success');
}

function getPaymentMethodName(method) {
    const methods = {
        'momo': 'Mobile Money',
        'cod': 'Cash on Delivery'
    };
    return methods[method] || method;
}

function closeConfirmation() {
    document.getElementById('orderConfirmation').style.display = 'none';
    document.querySelectorAll('section').forEach(s => s.style.display = 'block');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function viewOrderDetails() {
    showNotification('Order details feature coming soon!', 'info');
}

// Payment method switching
document.addEventListener('DOMContentLoaded', () => {
    const paymentRadios = document.querySelectorAll('input[name="payment"]');
    
    paymentRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            // Hide all payment forms
            document.getElementById('momoForm').style.display = 'none';
            document.getElementById('codInfo').style.display = 'none';
            
            // Show selected payment form
            if (e.target.value === 'momo') {
                document.getElementById('momoForm').style.display = 'block';
            } else if (e.target.value === 'cod') {
                document.getElementById('codInfo').style.display = 'block';
            }
        });
    });
    
    // Initialize custom order form
    initializeCustomOrderForm();
});

// CUSTOM ORDER FORM
let uploadedFiles = [];

function initializeCustomOrderForm() {
    const form = document.getElementById('customOrderForm');
    const uploadZone = document.getElementById('uploadZone');
    const uploadInput = document.getElementById('designUpload');
    const previewGrid = document.getElementById('previewGrid');
    
    if (!form) return;
    
    // Set minimum date for delivery (7 days from now)
    const deliveryDateInput = document.getElementById('deliveryDateInput');
    if (deliveryDateInput) {
        const today = new Date();
        today.setDate(today.getDate() + 7);
        const minDate = today.toISOString().split('T')[0];
        deliveryDateInput.setAttribute('min', minDate);
    }
    
    // Form submission
    form.addEventListener('submit', handleCustomOrderSubmit);
    
    // File upload handling
    uploadInput.addEventListener('change', handleFileSelect);
    
    // Drag and drop
    uploadZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadZone.classList.add('dragover');
    });
    
    uploadZone.addEventListener('dragleave', () => {
        uploadZone.classList.remove('dragover');
    });
    
    uploadZone.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadZone.classList.remove('dragover');
        const files = Array.from(e.dataTransfer.files);
        handleFiles(files);
    });
}

function handleFileSelect(e) {
    const files = Array.from(e.target.files);
    handleFiles(files);
}

function handleFiles(files) {
    const maxFiles = 5;
    const maxSize = 5 * 1024 * 1024; // 5MB
    
    // Check file count
    if (uploadedFiles.length + files.length > maxFiles) {
        showNotification(`You can only upload up to ${maxFiles} images`, 'error');
        return;
    }
    
    files.forEach(file => {
        // Validate file type
        if (!file.type.startsWith('image/')) {
            showNotification(`${file.name} is not an image file`, 'error');
            return;
        }
        
        // Validate file size
        if (file.size > maxSize) {
            showNotification(`${file.name} is too large. Max size is 5MB`, 'error');
            return;
        }
        
        // Add to uploaded files
        uploadedFiles.push(file);
        
        // Create preview
        const reader = new FileReader();
        reader.onload = (e) => {
            addPreview(e.target.result, uploadedFiles.length - 1);
        };
        reader.readAsDataURL(file);
    });
    
    // Hide placeholder if files uploaded
    if (uploadedFiles.length > 0) {
        document.getElementById('uploadPlaceholder').style.display = 'none';
    }
}

function addPreview(src, index) {
    const previewGrid = document.getElementById('previewGrid');
    
    const previewItem = document.createElement('div');
    previewItem.className = 'preview-item';
    previewItem.innerHTML = `
        <img src="${src}" alt="Design ${index + 1}">
        <button type="button" class="preview-remove" onclick="removeFile(${index})">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    previewGrid.appendChild(previewItem);
}

function removeFile(index) {
    uploadedFiles.splice(index, 1);
    
    // Rebuild preview grid
    const previewGrid = document.getElementById('previewGrid');
    previewGrid.innerHTML = '';
    
    uploadedFiles.forEach((file, i) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            addPreview(e.target.result, i);
        };
        reader.readAsDataURL(file);
    });
    
    // Show placeholder if no files
    if (uploadedFiles.length === 0) {
        document.getElementById('uploadPlaceholder').style.display = 'block';
    }
    
    showNotification('Image removed', 'info');
}

function handleCustomOrderSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    
    // Validate at least one image uploaded
    if (uploadedFiles.length === 0) {
        showNotification('Please upload at least one design image', 'error');
        return;
    }
    
    // Add uploaded files to form data
    uploadedFiles.forEach((file, index) => {
        formData.append(`design_${index}`, file);
    });
    
    // Show loading
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="loading"></span> Submitting Order...';
    submitBtn.disabled = true;
    
    // Simulate submission (in real app, send to server)
    setTimeout(() => {
        // Generate order number
        const orderNumber = 'CO' + Date.now().toString().slice(-8);
        
        // Show success message
        showCustomOrderConfirmation(orderNumber, formData);
        
        // Reset form
        form.reset();
        uploadedFiles = [];
        document.getElementById('previewGrid').innerHTML = '';
        document.getElementById('uploadPlaceholder').style.display = 'block';
        
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2000);
}

function showCustomOrderConfirmation(orderNumber, formData) {
    const name = formData.get('fullName');
    const phone = formData.get('phone');
    const email = formData.get('email');
    
    showNotification('Custom order submitted successfully!', 'success');
    
    // Show confirmation modal
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <button class="close-modal" onclick="this.closest('.modal').remove(); document.getElementById('overlay').classList.remove('active');">
                <i class="fas fa-times"></i>
            </button>
            <div style="text-align: center;">
                <div class="success-icon" style="margin: 0 auto 20px;">
                    <i class="fas fa-check-circle"></i>
                </div>
                <h2>Custom Order Received!</h2>
                <p class="order-number">Order #${orderNumber}</p>
                <p style="color: var(--gray); margin: 20px 0;">Thank you ${name}! We've received your custom order request. Our team will review your design and measurements, then contact you within 24 hours at ${phone}${email ? ' or ' + email : ''} to discuss pricing and confirm details.</p>
                <div style="background: var(--bg-light); padding: 20px; border-radius: 8px; margin: 20px 0; text-align: left;">
                    <p style="margin-bottom: 10px;"><strong>What's Next?</strong></p>
                    <ul style="list-style: none; padding: 0;">
                        <li style="padding: 5px 0; color: var(--text-dark);"><i class="fas fa-check" style="color: var(--accent-gold); margin-right: 10px;"></i>We'll review your design</li>
                        <li style="padding: 5px 0; color: var(--text-dark);"><i class="fas fa-check" style="color: var(--accent-gold); margin-right: 10px;"></i>Confirm measurements</li>
                        <li style="padding: 5px 0; color: var(--text-dark);"><i class="fas fa-check" style="color: var(--accent-gold); margin-right: 10px;"></i>Provide pricing quote</li>
                        <li style="padding: 5px 0; color: var(--text-dark);"><i class="fas fa-check" style="color: var(--accent-gold); margin-right: 10px;"></i>Start production</li>
                    </ul>
                </div>
                <button class="btn-gold" onclick="this.closest('.modal').remove(); document.getElementById('overlay').classList.remove('active');">Got It!</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.getElementById('overlay').classList.add('active');
}

function showMeasurementGuide(e) {
    e.preventDefault();
    document.getElementById('measurementGuideModal').classList.add('active');
    document.getElementById('overlay').classList.add('active');
}

function closeMeasurementGuide() {
    document.getElementById('measurementGuideModal').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
}

// USER ACCOUNT SYSTEM
let userOrders = JSON.parse(localStorage.getItem('userOrders')) || [];
let userAddresses = JSON.parse(localStorage.getItem('userAddresses')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Open user account
function openUserAccount() {
    if (!currentUser) {
        openAuthModal();
        return;
    }
    
    document.querySelectorAll('section').forEach(s => s.style.display = 'none');
    document.getElementById('userAccount').style.display = 'block';
    
    loadAccountData();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeUserAccount() {
    document.getElementById('userAccount').style.display = 'none';
    document.querySelectorAll('section').forEach(s => s.style.display = 'block');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function loadAccountData() {
    // Update user info
    document.getElementById('accountUserName').textContent = currentUser?.name || 'Guest User';
    document.getElementById('accountUserEmail').textContent = currentUser?.email || 'guest@example.com';
    
    // Update stats
    document.getElementById('totalOrders').textContent = userOrders.length;
    document.getElementById('completedOrders').textContent = userOrders.filter(o => o.status === 'completed').length;
    document.getElementById('pendingOrders').textContent = userOrders.filter(o => o.status === 'pending').length;
    document.getElementById('wishlistCount').textContent = wishlist.length;
    
    // Load recent orders
    loadRecentOrders();
    loadAllOrders();
    loadAddresses();
    loadWishlistProducts();
}

function showAccountTab(tabName, event) {
    if (event) event.preventDefault();
    
    // Update nav links
    document.querySelectorAll('.account-nav-link').forEach(link => link.classList.remove('active'));
    if (event) event.target.classList.add('active');
    
    // Hide all tabs
    document.querySelectorAll('.account-tab').forEach(tab => tab.style.display = 'none');
    
    // Show selected tab
    const tabs = {
        'dashboard': 'dashboardTab',
        'orders': 'ordersTab',
        'profile': 'profileTab',
        'addresses': 'addressesTab',
        'wishlist': 'wishlistTab'
    };
    
    document.getElementById(tabs[tabName]).style.display = 'block';
}

function loadRecentOrders() {
    const container = document.getElementById('recentOrdersList');
    const recentOrders = userOrders.slice(0, 3);
    
    if (recentOrders.length === 0) {
        container.innerHTML = '<p style="color: var(--gray); text-align: center; padding: 40px;">No orders yet. Start shopping!</p>';
        return;
    }
    
    container.innerHTML = recentOrders.map(order => createOrderCard(order)).join('');
}

function loadAllOrders() {
    const container = document.getElementById('ordersList');
    
    if (userOrders.length === 0) {
        container.innerHTML = '<p style="color: var(--gray); text-align: center; padding: 40px;">No orders yet. Start shopping!</p>';
        return;
    }
    
    container.innerHTML = userOrders.map(order => createOrderCard(order, true)).join('');
}

function createOrderCard(order, showActions = false) {
    return `
        <div class="order-card">
            <div class="order-header">
                <div>
                    <div class="order-number">Order #${order.id}</div>
                    <small style="color: var(--gray);">${order.date}</small>
                </div>
                <span class="order-status ${order.status}">${order.status.toUpperCase()}</span>
            </div>
            <div class="order-items">
                ${order.items.slice(0, 3).map(item => `
                    <div class="order-item-img">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                `).join('')}
                ${order.items.length > 3 ? `<div style="color: var(--gray); font-size: 0.9rem; display: flex; align-items: center;">+${order.items.length - 3} more</div>` : ''}
            </div>
            <div class="order-footer">
                <div class="order-total">Total: GH₵ ${order.total.toFixed(2)}</div>
                ${showActions ? `
                    <div class="order-actions">
                        <button class="btn-gold btn-small" onclick="trackOrder('${order.id}')">
                            <i class="fas fa-map-marker-alt"></i> Track
                        </button>
                        <button class="btn-outline btn-small" onclick="viewOrderDetails('${order.id}')" style="border-color: var(--accent-gold); color: var(--accent-gold);">
                            View Details
                        </button>
                    </div>
                ` : ''}
            </div>
        </div>
    `;
}

function filterOrders(status) {
    const buttons = document.querySelectorAll('.order-filters .filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    const container = document.getElementById('ordersList');
    const filtered = status === 'all' ? userOrders : userOrders.filter(o => o.status === status);
    
    if (filtered.length === 0) {
        container.innerHTML = `<p style="color: var(--gray); text-align: center; padding: 40px;">No ${status} orders found.</p>`;
        return;
    }
    
    container.innerHTML = filtered.map(order => createOrderCard(order, true)).join('');
}

function trackOrder(orderId) {
    const order = userOrders.find(o => o.id === orderId);
    if (!order) return;
    
    const modal = document.getElementById('orderTrackingModal');
    const content = document.getElementById('trackingContent');
    
    const steps = [
        { title: 'Order Placed', desc: 'Your order has been received', completed: true, date: order.date },
        { title: 'Processing', desc: 'We are preparing your order', completed: order.status !== 'pending', date: order.status !== 'pending' ? order.date : null },
        { title: 'Shipped', desc: 'Your order is on the way', completed: order.status === 'completed', date: order.status === 'completed' ? order.date : null },
        { title: 'Delivered', desc: 'Order delivered successfully', completed: order.status === 'completed', date: order.status === 'completed' ? order.date : null }
    ];
    
    content.innerHTML = `
        <div style="background: var(--bg-light); padding: 20px; border-radius: 8px; margin-bottom: 30px;">
            <h3>Order #${order.id}</h3>
            <p style="color: var(--gray);">Status: <strong style="color: var(--accent-gold);">${order.status.toUpperCase()}</strong></p>
        </div>
        <div class="tracking-timeline">
            ${steps.map(step => `
                <div class="tracking-step ${step.completed ? 'completed' : ''}">
                    <div class="tracking-icon">
                        <i class="fas fa-${step.completed ? 'check' : 'circle'}"></i>
                    </div>
                    <div class="tracking-info">
                        <h4>${step.title}</h4>
                        <p>${step.desc}</p>
                        ${step.date ? `<span class="tracking-date">${step.date}</span>` : ''}
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    
    modal.classList.add('active');
    document.getElementById('overlay').classList.add('active');
}

function closeOrderTracking() {
    document.getElementById('orderTrackingModal').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
}

function loadAddresses() {
    const container = document.getElementById('addressesList');
    
    if (userAddresses.length === 0) {
        container.innerHTML = '<p style="color: var(--gray); text-align: center; padding: 40px; grid-column: 1/-1;">No saved addresses. Add your first address!</p>';
        return;
    }
    
    container.innerHTML = userAddresses.map((addr, index) => `
        <div class="address-card ${addr.isDefault ? 'default' : ''}">
            <div class="address-label">
                ${addr.label}
                ${addr.isDefault ? '<span class="default-badge">DEFAULT</span>' : ''}
            </div>
            <div class="address-details">
                ${addr.address}<br>
                ${addr.city}, ${addr.region}<br>
                Phone: ${addr.phone}
            </div>
            <div class="address-actions">
                <button class="btn-gold btn-small" onclick="editAddress(${index})">Edit</button>
                <button class="btn-outline btn-small" onclick="deleteAddress(${index})" style="border-color: #f44336; color: #f44336;">Delete</button>
            </div>
        </div>
    `).join('');
}

function showAddAddressModal() {
    document.getElementById('addAddressModal').classList.add('active');
    document.getElementById('overlay').classList.add('active');
}

function closeAddAddressModal() {
    document.getElementById('addAddressModal').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
    document.getElementById('addAddressForm').reset();
}

document.getElementById('addAddressForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    const newAddress = {
        label: formData.get('label'),
        address: formData.get('address'),
        city: formData.get('city'),
        region: formData.get('region'),
        phone: formData.get('phone'),
        isDefault: formData.get('isDefault') === 'on'
    };
    
    if (newAddress.isDefault) {
        userAddresses.forEach(addr => addr.isDefault = false);
    }
    
    userAddresses.push(newAddress);
    localStorage.setItem('userAddresses', JSON.stringify(userAddresses));
    
    loadAddresses();
    closeAddAddressModal();
    showNotification('Address added successfully!', 'success');
});

function deleteAddress(index) {
    if (confirm('Are you sure you want to delete this address?')) {
        userAddresses.splice(index, 1);
        localStorage.setItem('userAddresses', JSON.stringify(userAddresses));
        loadAddresses();
        showNotification('Address deleted', 'info');
    }
}

function loadWishlistProducts() {
    const container = document.getElementById('wishlistProducts');
    const wishlistItems = products.filter(p => wishlist.includes(p.id));
    
    if (wishlistItems.length === 0) {
        container.innerHTML = '<p style="color: var(--gray); text-align: center; padding: 40px; grid-column: 1/-1;">Your wishlist is empty. Start adding items!</p>';
        return;
    }
    
    container.innerHTML = wishlistItems.map(product => createProductCard(product)).join('');
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        currentUser = null;
        localStorage.removeItem('currentUser');
        closeUserAccount();
        showNotification('Logged out successfully', 'info');
    }
}

// Update user button click
document.getElementById('userBtn')?.addEventListener('click', openUserAccount);

// Create sample orders for demo
if (userOrders.length === 0) {
    userOrders = [
        {
            id: 'AF12345678',
            date: '2026-03-10',
            status: 'completed',
            items: [
                { name: "Women's Dress", image: 'images/women/women1.jpg' },
                { name: "Men's Shirt", image: 'images/men/men1.jpg' }
            ],
            total: 970
        },
        {
            id: 'AF12345679',
            date: '2026-03-12',
            status: 'processing',
            items: [
                { name: "Couple Set", image: 'images/couple/couple1.png' }
            ],
            total: 890
        },
        {
            id: 'AF12345680',
            date: '2026-03-13',
            status: 'pending',
            items: [
                { name: "Girls Dress", image: 'images/girls/girl2.jpg' },
                { name: "Boys Outfit", image: 'images/boys/boy1.jpg' }
            ],
            total: 530
        }
    ];
    localStorage.setItem('userOrders', JSON.stringify(userOrders));
}

// Set demo user
if (!currentUser) {
    currentUser = {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '0596575569'
    };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
}

// WISHLIST FUNCTIONS
function toggleWishlist(productId) {
    const index = wishlist.indexOf(productId);
    
    if (index > -1) {
        wishlist.splice(index, 1);
        showNotification('Removed from wishlist');
    } else {
        wishlist.push(productId);
        showNotification('Added to wishlist');
    }
    
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
}

function updateWishlistCount() {
    const badge = document.querySelector('#wishlistBtn .badge');
    if (badge) {
        badge.textContent = wishlist.length;
    }
}

// PRODUCT VIEW
function viewProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('productModal');
    const details = document.getElementById('productDetails');
    
    details.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-info-detailed">
            <h2>${product.name}</h2>
            <p class="price" style="font-size: 2rem; color: var(--accent-gold); margin: 20px 0;">GH₵ ${product.price.toFixed(2)}</p>
            <p style="color: var(--gray); line-height: 1.8; margin-bottom: 20px;">
                Premium quality African fashion made with authentic fabrics. 
                Perfect for special occasions and everyday elegance.
            </p>
            <div style="margin-bottom: 20px;">
                <strong>Category:</strong> ${product.category.charAt(0).toUpperCase() + product.category.slice(1)}
            </div>
            <div style="display: flex; gap: 15px;">
                <button class="btn-gold" onclick="addToCart(${product.id}); closeProductModal();" style="flex: 1;">
                    Add to Cart
                </button>
                <button class="btn-outline" onclick="toggleWishlist(${product.id})" style="flex: 1; color: var(--primary-black); border-color: var(--primary-black);">
                    <i class="fas fa-heart"></i> Wishlist
                </button>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
    document.getElementById('overlay').classList.add('active');
}

function closeProductModal() {
    document.getElementById('productModal').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
}

// SEARCH FUNCTIONS
function openSearchModal() {
    const modal = document.getElementById('searchModal');
    modal.classList.add('active');
    document.getElementById('overlay').classList.add('active');
    document.getElementById('searchInput').focus();
}

function closeSearchModal() {
    document.getElementById('searchModal').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
    document.getElementById('searchInput').value = '';
    document.getElementById('searchResults').innerHTML = '';
}

function searchProducts() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const results = document.getElementById('searchResults');
    
    if (query.length < 2) {
        results.innerHTML = '';
        return;
    }
    
    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.category.toLowerCase().includes(query)
    );
    
    if (filtered.length === 0) {
        results.innerHTML = '<p style="text-align: center; color: var(--gray); padding: 20px;">No products found</p>';
        return;
    }
    
    results.innerHTML = filtered.map(product => `
        <div class="search-result-item" style="display: flex; gap: 15px; padding: 15px; border-bottom: 1px solid var(--light-gray); cursor: pointer;" onclick="viewProduct(${product.id}); closeSearchModal();">
            <img src="${product.image}" alt="${product.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 5px;">
            <div>
                <h4 style="margin-bottom: 5px;">${product.name}</h4>
                <p style="color: var(--accent-gold); font-weight: 600;">GH₵ ${product.price.toFixed(2)}</p>
            </div>
        </div>
    `).join('');
}

// AUTH FUNCTIONS
function openAuthModal() {
    document.getElementById('authModal').classList.add('active');
    document.getElementById('overlay').classList.add('active');
}

function closeAuthModal() {
    document.getElementById('authModal').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
}

function showLogin() {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('registerForm').style.display = 'none';
    document.querySelectorAll('.auth-tab')[0].classList.add('active');
    document.querySelectorAll('.auth-tab')[1].classList.remove('active');
}

function showRegister() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'block';
    document.querySelectorAll('.auth-tab')[0].classList.remove('active');
    document.querySelectorAll('.auth-tab')[1].classList.add('active');
}

// MOBILE MENU
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
}

// CLOSE ALL MODALS
function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => modal.classList.remove('active'));
    document.getElementById('cartSidebar').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
}

// NOTIFICATION
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        background: var(--accent-gold);
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
`;
document.head.appendChild(style);

// SCROLL EFFECTS
function initScrollEffects() {
    const scrollToTopBtn = document.getElementById('scrollToTop');
    
    window.addEventListener('scroll', () => {
        // Show/hide scroll to top button
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
        
        // Navbar shadow on scroll
        const header = document.querySelector('.header');
        if (window.pageYOffset > 50) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ANIMATE ON SCROLL
function animateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, {
        threshold: 0.1
    });
    
    // Observe product cards
    document.querySelectorAll('.product-card').forEach(card => {
        observer.observe(card);
    });
}

// LAZY LOAD IMAGES
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ENHANCED NOTIFICATION WITH ICONS
function showNotification(message, type = 'success') {
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        info: 'fa-info-circle'
    };
    
    const colors = {
        success: 'var(--accent-gold)',
        error: '#e74c3c',
        info: '#3498db'
    };
    
    const notification = document.createElement('div');
    notification.innerHTML = `
        <i class="fas ${icons[type]}" style="margin-right: 10px;"></i>
        ${message}
    `;
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        background: ${colors[type]};
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        z-index: 10000;
        display: flex;
        align-items: center;
        animation: slideIn 0.3s ease;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// PRODUCT QUICK ADD WITH ANIMATION
function quickAddToCart(productId, event) {
    const button = event.target;
    const originalText = button.innerHTML;
    
    button.innerHTML = '<span class="loading"></span>';
    button.disabled = true;
    
    setTimeout(() => {
        addToCart(productId);
        button.innerHTML = '<i class="fas fa-check"></i> Added';
        button.style.background = '#27ae60';
        
        setTimeout(() => {
            button.innerHTML = originalText;
            button.style.background = '';
            button.disabled = false;
        }, 1500);
    }, 500);
}

// FILTER WITH ANIMATION
function filterProductsWithAnimation(category) {
    const container = document.getElementById('popularProducts');
    container.style.opacity = '0';
    container.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        filterProducts(category);
        container.style.transition = 'all 0.5s ease';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 200);
}

// PRICE FORMATTER
function formatPrice(price) {
    return `GH₵ ${price.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}`;
}

// KEYBOARD SHORTCUTS
document.addEventListener('keydown', (e) => {
    // ESC to close modals
    if (e.key === 'Escape') {
        closeAllModals();
    }
    
    // Ctrl/Cmd + K for search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        openSearchModal();
    }
});

// SMOOTH SCROLL FOR NAVIGATION
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


// ============================================
// OPTION 4: ADVANCED FEATURES
// ============================================

// NEWSLETTER POPUP
function initNewsletterPopup() {
    const dontShow = localStorage.getItem('hideNewsletter');
    if (dontShow) return;
    
    setTimeout(() => {
        document.getElementById('newsletterPopup').classList.add('active');
    }, 5000); // Show after 5 seconds
}

function closeNewsletterPopup() {
    const dontShow = document.getElementById('dontShowAgain').checked;
    if (dontShow) {
        localStorage.setItem('hideNewsletter', 'true');
    }
    document.getElementById('newsletterPopup').classList.remove('active');
}

function subscribeNewsletter(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    
    // Simulate subscription
    showNotification('Thank you for subscribing! Check your email for your 20% discount code.', 'success');
    closeNewsletterPopup();
    localStorage.setItem('hideNewsletter', 'true');
}

// LIVE CHAT WIDGET
function initChatWidget() {
    const chatBody = document.getElementById('chatBody');
    chatBody.classList.add('collapsed');
}

function toggleChat() {
    const chatBody = document.getElementById('chatBody');
    const icon = document.getElementById('chatToggleIcon');
    
    chatBody.classList.toggle('collapsed');
    icon.classList.toggle('fa-chevron-down');
    icon.classList.toggle('fa-chevron-up');
}

function sendChatMessage(e) {
    e.preventDefault();
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    addChatMessage(message, 'user');
    input.value = '';
    
    // Simulate bot response
    setTimeout(() => {
        const responses = [
            'Thank you for your message! Our team will respond shortly.',
            'I can help you with that. Let me check...',
            'Great question! You can reach us at +233 59 657 5569 for immediate assistance.',
            'For custom orders, please visit our Custom Order page or call us directly.'
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        addChatMessage(randomResponse, 'bot');
    }, 1000);
}

function sendQuickReply(message) {
    addChatMessage(message, 'user');
    
    setTimeout(() => {
        let response = '';
        if (message.includes('Track')) {
            response = 'To track your order, please go to My Account > My Orders and click the Track button on your order.';
        } else if (message.includes('Size')) {
            response = 'You can view our size guide by clicking the Size Guide button on any product page!';
            setTimeout(() => openSizeGuide(), 1000);
        } else if (message.includes('Custom')) {
            response = 'For custom orders, visit our Custom Order page where you can upload your design and provide measurements!';
        }
        addChatMessage(response, 'bot');
    }, 1000);
}

function addChatMessage(text, sender) {
    const messagesContainer = document.getElementById('chatMessages');
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}`;
    messageDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-${sender === 'user' ? 'user' : 'robot'}"></i>
        </div>
        <div class="message-content">
            <p>${text}</p>
            <span class="message-time">${time}</span>
        </div>
    `;
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// SIZE GUIDE
function openSizeGuide() {
    document.getElementById('sizeGuideModal').classList.add('active');
    document.getElementById('overlay').classList.add('active');
}

function closeSizeGuide() {
    document.getElementById('sizeGuideModal').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
}

function showSizeTab(tab) {
    // Update tabs
    document.querySelectorAll('.size-tab').forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');
    
    // Update charts
    document.querySelectorAll('.size-chart').forEach(c => c.classList.remove('active'));
    document.getElementById(`${tab}Chart`).classList.add('active');
}

// PRODUCT COMPARISON
function toggleCompare(productId) {
    const index = compareList.indexOf(productId);
    
    if (index > -1) {
        compareList.splice(index, 1);
        showNotification('Removed from comparison', 'info');
    } else {
        if (compareList.length >= 4) {
            showNotification('You can only compare up to 4 products', 'error');
            return;
        }
        compareList.push(productId);
        showNotification('Added to comparison', 'success');
    }
    
    localStorage.setItem('compareList', JSON.stringify(compareList));
    updateCompareCount();
}

function updateCompareCount() {
    const badge = document.getElementById('compareBadge');
    if (badge) {
        badge.textContent = compareList.length;
        badge.style.display = compareList.length > 0 ? 'block' : 'none';
    }
}

function openCompareModal() {
    if (compareList.length === 0) {
        showNotification('Add products to compare first!', 'info');
        return;
    }
    
    const modal = document.getElementById('compareModal');
    const grid = document.getElementById('compareGrid');
    
    const compareProducts = products.filter(p => compareList.includes(p.id));
    
    grid.innerHTML = compareProducts.map(product => `
        <div class="compare-item">
            <button class="compare-remove" onclick="toggleCompare(${product.id}); openCompareModal();">
                <i class="fas fa-times"></i>
            </button>
            <img src="${product.image}" alt="${product.name}">
            <h4>${product.name}</h4>
            <p class="price">GH₵ ${product.price.toFixed(2)}</p>
            <div class="compare-specs">
                <p><strong>Category:</strong> <span>${product.category}</span></p>
                <p><strong>Rating:</strong> <span>${product.rating} ⭐</span></p>
                <p><strong>Reviews:</strong> <span>${product.reviews}</span></p>
            </div>
            <button class="btn-gold btn-small" onclick="addToCart(${product.id})" style="width: 100%; margin-top: 15px;">
                Add to Cart
            </button>
        </div>
    `).join('');
    
    modal.classList.add('active');
    document.getElementById('overlay').classList.add('active');
}

function closeCompareModal() {
    document.getElementById('compareModal').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
}

// FULL CART PAGE
function openFullCart() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }
    
    const modal = document.getElementById('fullCartModal');
    const itemsContainer = document.getElementById('fullCartItems');
    const subtotalEl = document.getElementById('fullCartSubtotal');
    const totalEl = document.getElementById('fullCartTotal');
    
    itemsContainer.innerHTML = cart.map(item => `
        <div class="cart-table-item">
            <div class="cart-table-img">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-table-info">
                <h4>${item.name}</h4>
                <p>Category: ${item.category}</p>
            </div>
            <div class="cart-table-price">GH₵ ${item.price.toFixed(2)}</div>
            <div class="cart-table-qty">
                <button onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
            <button class="cart-table-remove" onclick="removeFromCart(${item.id}); openFullCart();">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const total = subtotal + 20;
    
    subtotalEl.textContent = `GH₵ ${subtotal.toFixed(2)}`;
    totalEl.textContent = `GH₵ ${total.toFixed(2)}`;
    
    modal.classList.add('active');
    document.getElementById('overlay').classList.add('active');
}

function closeFullCart() {
    document.getElementById('fullCartModal').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
}

// PRODUCT REVIEWS
function initStarRating() {
    const stars = document.querySelectorAll('#starRating i');
    stars.forEach(star => {
        star.addEventListener('click', () => {
            const rating = star.dataset.rating;
            document.getElementById('ratingValue').value = rating;
            
            stars.forEach((s, index) => {
                if (index < rating) {
                    s.classList.remove('far');
                    s.classList.add('fas', 'active');
                } else {
                    s.classList.remove('fas', 'active');
                    s.classList.add('far');
                }
            });
        });
        
        star.addEventListener('mouseenter', () => {
            const rating = star.dataset.rating;
            stars.forEach((s, index) => {
                if (index < rating) {
                    s.classList.add('active');
                }
            });
        });
        
        star.addEventListener('mouseleave', () => {
            const currentRating = document.getElementById('ratingValue').value;
            stars.forEach((s, index) => {
                if (index >= currentRating) {
                    s.classList.remove('active');
                }
            });
        });
    });
}

function openReviewModal(productId) {
    document.getElementById('reviewModal').classList.add('active');
    document.getElementById('overlay').classList.add('active');
    document.getElementById('reviewForm').dataset.productId = productId;
}

function closeReviewModal() {
    document.getElementById('reviewModal').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
    document.getElementById('reviewForm').reset();
    document.querySelectorAll('#starRating i').forEach(s => {
        s.classList.remove('fas', 'active');
        s.classList.add('far');
    });
}

function submitReview(e) {
    e.preventDefault();
    const form = e.target;
    const productId = parseInt(form.dataset.productId);
    const rating = parseInt(document.getElementById('ratingValue').value);
    const name = form.reviewName.value;
    const text = form.reviewText.value;
    
    if (!rating) {
        showNotification('Please select a rating', 'error');
        return;
    }
    
    if (!productReviews[productId]) {
        productReviews[productId] = [];
    }
    
    productReviews[productId].push({
        rating,
        name,
        text,
        date: new Date().toLocaleDateString()
    });
    
    localStorage.setItem('productReviews', JSON.stringify(productReviews));
    
    showNotification('Thank you for your review!', 'success');
    closeReviewModal();
}

function getProductReviews(productId) {
    return productReviews[productId] || [];
}

// SOCIAL SHARING
function shareProduct(productId, platform) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const url = window.location.href;
    const text = `Check out ${product.name} at Afum Fashion!`;
    
    let shareUrl = '';
    
    switch(platform) {
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
            break;
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
            break;
        case 'whatsapp':
            shareUrl = `https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`;
            break;
        case 'pinterest':
            shareUrl = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&description=${encodeURIComponent(text)}`;
            break;
    }
    
    window.open(shareUrl, '_blank', 'width=600,height=400');
}

// INVOICE GENERATION
function generateInvoice(orderId) {
    const order = userOrders.find(o => o.id === orderId);
    if (!order) return;
    
    const invoiceWindow = window.open('', '_blank');
    const invoiceHTML = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Invoice #${order.id}</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 40px; }
                .invoice-header { display: flex; justify-content: space-between; border-bottom: 2px solid #D4AF37; padding-bottom: 20px; margin-bottom: 30px; }
                .invoice-logo { display: flex; align-items: center; gap: 10px; }
                .invoice-details { text-align: right; }
                h1 { color: #D4AF37; margin: 0; }
                table { width: 100%; border-collapse: collapse; margin: 30px 0; }
                th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
                th { background: #f5f5f5; font-weight: 600; }
                .total-row { font-size: 1.2rem; font-weight: 700; color: #D4AF37; }
                .invoice-footer { margin-top: 50px; text-align: center; color: #666; }
            </style>
        </head>
        <body>
            <div class="invoice-header">
                <div class="invoice-logo">
                    <h2>Afum Fashion</h2>
                </div>
                <div class="invoice-details">
                    <h1>INVOICE</h1>
                    <p><strong>Invoice #:</strong> ${order.id}</p>
                    <p><strong>Date:</strong> ${order.date}</p>
                    <p><strong>Status:</strong> ${order.status.toUpperCase()}</p>
                </div>
            </div>
            
            <div style="margin-bottom: 30px;">
                <h3>Bill To:</h3>
                <p><strong>${currentUser?.name || 'Customer'}</strong></p>
                <p>${currentUser?.email || ''}</p>
                <p>${currentUser?.phone || ''}</p>
            </div>
            
            <table>
                <thead>
                    <tr>
                        <th>Item</th>
                        <th>Quantity</th>
                        <th>Price</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    ${order.items.map(item => `
                        <tr>
                            <td>${item.name}</td>
                            <td>1</td>
                            <td>GH₵ ${(order.total / order.items.length).toFixed(2)}</td>
                            <td>GH₵ ${(order.total / order.items.length).toFixed(2)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
            
            <div style="text-align: right;">
                <p><strong>Subtotal:</strong> GH₵ ${(order.total - 20).toFixed(2)}</p>
                <p><strong>Delivery Fee:</strong> GH₵ 20.00</p>
                <p class="total-row"><strong>Total:</strong> GH₵ ${order.total.toFixed(2)}</p>
            </div>
            
            <div class="invoice-footer">
                <p>Thank you for shopping with Afum Fashion!</p>
                <p>Contact: afumfashion@gmail.com | +233 59 657 5569</p>
            </div>
            
            <script>
                window.onload = () => window.print();
            </script>
        </body>
        </html>
    `;
    
    invoiceWindow.document.write(invoiceHTML);
    invoiceWindow.document.close();
}

// ENHANCED PRODUCT VIEW WITH ALL FEATURES
function viewProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const reviews = getProductReviews(productId);
    const avgRating = reviews.length > 0 
        ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
        : product.rating;
    
    const modal = document.getElementById('productModal');
    const details = document.getElementById('productDetails');
    
    details.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-info-detailed">
            <h2>${product.name}</h2>
            <div class="product-rating">
                <div class="rating-stars">${generateStars(avgRating)}</div>
                <span class="rating-count">(${reviews.length || product.reviews} reviews)</span>
            </div>
            <p class="price" style="font-size: 2rem; color: var(--accent-gold); margin: 20px 0;">GH₵ ${product.price.toFixed(2)}</p>
            <p style="color: var(--gray); line-height: 1.8; margin-bottom: 20px;">
                Premium quality African fashion made with authentic fabrics. 
                Perfect for special occasions and everyday elegance.
            </p>
            <div style="margin-bottom: 20px;">
                <strong>Category:</strong> ${product.category.charAt(0).toUpperCase() + product.category.slice(1)}
            </div>
            
            <div style="display: flex; gap: 10px; margin-bottom: 20px;">
                <button class="btn-gold" onclick="addToCart(${product.id}); closeProductModal();" style="flex: 1;">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
                <button class="btn-outline" onclick="toggleWishlist(${product.id})" style="border-color: var(--primary-black); color: var(--primary-black);">
                    <i class="fas fa-heart"></i>
                </button>
                <button class="btn-outline" onclick="toggleCompare(${product.id})" style="border-color: var(--primary-black); color: var(--primary-black);">
                    <i class="fas fa-balance-scale"></i>
                </button>
            </div>
            
            <div style="margin-bottom: 20px;">
                <button class="btn-outline" onclick="openSizeGuide()" style="width: 100%; border-color: var(--accent-gold); color: var(--accent-gold);">
                    <i class="fas fa-ruler"></i> View Size Guide
                </button>
            </div>
            
            <div style="margin-bottom: 20px;">
                <strong>Share:</strong>
                <div class="social-share">
                    <button class="share-btn facebook" onclick="shareProduct(${product.id}, 'facebook')">
                        <i class="fab fa-facebook-f"></i>
                    </button>
                    <button class="share-btn twitter" onclick="shareProduct(${product.id}, 'twitter')">
                        <i class="fab fa-twitter"></i>
                    </button>
                    <button class="share-btn whatsapp" onclick="shareProduct(${product.id}, 'whatsapp')">
                        <i class="fab fa-whatsapp"></i>
                    </button>
                    <button class="share-btn pinterest" onclick="shareProduct(${product.id}, 'pinterest')">
                        <i class="fab fa-pinterest-p"></i>
                    </button>
                </div>
            </div>
            
            <div class="reviews-section">
                <div class="reviews-header">
                    <h3>Customer Reviews</h3>
                    <button class="btn-gold btn-small" onclick="openReviewModal(${product.id})">
                        <i class="fas fa-star"></i> Write Review
                    </button>
                </div>
                <div id="reviewsList">
                    ${reviews.length > 0 ? reviews.map(review => `
                        <div class="review-item">
                            <div class="review-header">
                                <div>
                                    <div class="review-author">${review.name}</div>
                                    <div class="rating-stars">${generateStars(review.rating)}</div>
                                </div>
                                <div class="review-date">${review.date}</div>
                            </div>
                            <p class="review-text">${review.text}</p>
                        </div>
                    `).join('') : '<p style="color: var(--gray); text-align: center; padding: 20px;">No reviews yet. Be the first to review!</p>'}
                </div>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
    document.getElementById('overlay').classList.add('active');
}

// Update cart button to show full cart option
document.getElementById('cartBtn')?.addEventListener('dblclick', openFullCart);

// Add keyboard shortcut for size guide (Ctrl+G)
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'g') {
        e.preventDefault();
        openSizeGuide();
    }
});

console.log('✅ Option 4 Features Loaded: Reviews, Size Guide, Newsletter, Live Chat, Comparison, Full Cart, Invoice, Social Share');


// ============================================
// BACKEND: WHATSAPP & EMAIL NOTIFICATIONS
// ============================================

// Send order notifications via WhatsApp and Email
async function sendOrderNotifications(orderDetails) {
    // Send WhatsApp notification
    sendWhatsAppNotification(orderDetails);
    
    // Send Email notification
    await sendEmailNotification(orderDetails);
}

// WhatsApp Notification
function sendWhatsAppNotification(order) {
    // Format order items
    let itemsList = '';
    order.items.forEach((item, index) => {
        itemsList += `${index + 1}. ${item.name} x${item.quantity} - GH₵${(item.price * item.quantity).toFixed(2)}\n`;
    });
    
    // Create WhatsApp message
    const message = `🛍️ *NEW ORDER - AFUM FASHION*\n\n` +
        `📋 *Order #${order.orderNumber}*\n` +
        `📅 ${order.date}\n\n` +
        `👤 *Customer Details:*\n` +
        `Name: ${order.customerName}\n` +
        `Phone: ${order.phone}\n` +
        `Email: ${order.email}\n\n` +
        `📍 *Delivery Address:*\n` +
        `${order.address}\n` +
        `${order.city}, ${order.region}\n\n` +
        `🛒 *Order Items:*\n${itemsList}\n` +
        `💰 *Payment Details:*\n` +
        `Subtotal: GH₵${order.subtotal.toFixed(2)}\n` +
        `Delivery: GH₵${order.deliveryFee.toFixed(2)}\n` +
        `*TOTAL: GH₵${order.total.toFixed(2)}*\n\n` +
        `💳 *Payment Method:* ${order.paymentMethod}\n` +
        (order.momoNetwork !== 'N/A' ? `Network: ${order.momoNetwork}\nMoMo Number: ${order.momoNumber}\n` : '') +
        `\n✅ Please contact customer to confirm order!`;
    
    // Encode message for WhatsApp URL
    const encodedMessage = encodeURIComponent(message);
    const whatsappNumber = '233596575569'; // Your number without + and spaces
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    // Open WhatsApp in new tab (will work on mobile and desktop)
    window.open(whatsappURL, '_blank');
    
    console.log('WhatsApp notification sent!');
}

// Email Notification using EmailJS
async function sendEmailNotification(order) {
    // Format order items for email
    let itemsHTML = '';
    order.items.forEach((item, index) => {
        itemsHTML += `
            <tr style="border-bottom: 1px solid #eee;">
                <td style="padding: 10px;">${index + 1}</td>
                <td style="padding: 10px;">${item.name}</td>
                <td style="padding: 10px; text-align: center;">${item.quantity}</td>
                <td style="padding: 10px; text-align: right;">GH₵${item.price.toFixed(2)}</td>
                <td style="padding: 10px; text-align: right;">GH₵${(item.price * item.quantity).toFixed(2)}</td>
            </tr>
        `;
    });
    
    // Email template
    const emailParams = {
        to_email: 'afumfashion@gmail.com',
        subject: `New Order #${order.orderNumber} - Afum Fashion`,
        order_number: order.orderNumber,
        order_date: order.date,
        customer_name: order.customerName,
        customer_phone: order.phone,
        customer_email: order.email,
        delivery_address: `${order.address}, ${order.city}, ${order.region}`,
        items_html: itemsHTML,
        subtotal: order.subtotal.toFixed(2),
        delivery_fee: order.deliveryFee.toFixed(2),
        total: order.total.toFixed(2),
        payment_method: order.paymentMethod,
        payment_details: order.momoNetwork !== 'N/A' ? `${order.momoNetwork} - ${order.momoNumber}` : 'Cash on Delivery',
        message: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
                <div style="background: #111; color: #D4AF37; padding: 20px; text-align: center; border-radius: 10px 10px 0 0;">
                    <h1 style="margin: 0;">🛍️ NEW ORDER RECEIVED!</h1>
                </div>
                
                <div style="padding: 20px; background: #f9f9f9;">
                    <h2 style="color: #111; border-bottom: 2px solid #D4AF37; padding-bottom: 10px;">Order #${order.orderNumber}</h2>
                    <p style="color: #666;">Date: ${order.date}</p>
                    
                    <h3 style="color: #111; margin-top: 30px;">👤 Customer Information</h3>
                    <table style="width: 100%; margin: 10px 0;">
                        <tr><td style="padding: 5px; font-weight: bold;">Name:</td><td style="padding: 5px;">${order.customerName}</td></tr>
                        <tr><td style="padding: 5px; font-weight: bold;">Phone:</td><td style="padding: 5px;">${order.phone}</td></tr>
                        <tr><td style="padding: 5px; font-weight: bold;">Email:</td><td style="padding: 5px;">${order.email}</td></tr>
                    </table>
                    
                    <h3 style="color: #111; margin-top: 30px;">📍 Delivery Address</h3>
                    <p style="background: white; padding: 15px; border-left: 4px solid #D4AF37; margin: 10px 0;">
                        ${order.address}<br>
                        ${order.city}, ${order.region}
                    </p>
                    
                    <h3 style="color: #111; margin-top: 30px;">🛒 Order Items</h3>
                    <table style="width: 100%; border-collapse: collapse; background: white; margin: 10px 0;">
                        <thead>
                            <tr style="background: #111; color: white;">
                                <th style="padding: 10px; text-align: left;">#</th>
                                <th style="padding: 10px; text-align: left;">Item</th>
                                <th style="padding: 10px; text-align: center;">Qty</th>
                                <th style="padding: 10px; text-align: right;">Price</th>
                                <th style="padding: 10px; text-align: right;">Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${itemsHTML}
                        </tbody>
                    </table>
                    
                    <div style="background: white; padding: 20px; margin: 20px 0; border-radius: 5px;">
                        <table style="width: 100%;">
                            <tr>
                                <td style="padding: 5px; text-align: right;">Subtotal:</td>
                                <td style="padding: 5px; text-align: right; font-weight: bold;">GH₵${order.subtotal.toFixed(2)}</td>
                            </tr>
                            <tr>
                                <td style="padding: 5px; text-align: right;">Delivery Fee:</td>
                                <td style="padding: 5px; text-align: right; font-weight: bold;">GH₵${order.deliveryFee.toFixed(2)}</td>
                            </tr>
                            <tr style="border-top: 2px solid #D4AF37;">
                                <td style="padding: 10px; text-align: right; font-size: 1.2em; font-weight: bold;">TOTAL:</td>
                                <td style="padding: 10px; text-align: right; font-size: 1.2em; font-weight: bold; color: #D4AF37;">GH₵${order.total.toFixed(2)}</td>
                            </tr>
                        </table>
                    </div>
                    
                    <h3 style="color: #111; margin-top: 30px;">💳 Payment Information</h3>
                    <div style="background: white; padding: 15px; border-left: 4px solid #D4AF37; margin: 10px 0;">
                        <p style="margin: 5px 0;"><strong>Method:</strong> ${order.paymentMethod}</p>
                        ${order.momoNetwork !== 'N/A' ? `
                            <p style="margin: 5px 0;"><strong>Network:</strong> ${order.momoNetwork}</p>
                            <p style="margin: 5px 0;"><strong>MoMo Number:</strong> ${order.momoNumber}</p>
                        ` : ''}
                    </div>
                    
                    <div style="background: #fff3cd; border: 1px solid #ffc107; padding: 15px; margin: 20px 0; border-radius: 5px;">
                        <p style="margin: 0; color: #856404;">
                            <strong>⚠️ ACTION REQUIRED:</strong> Please contact the customer at ${order.phone} to confirm the order and arrange delivery!
                        </p>
                    </div>
                </div>
                
                <div style="background: #111; color: white; padding: 15px; text-align: center; border-radius: 0 0 10px 10px;">
                    <p style="margin: 5px 0;">Afum Fashion</p>
                    <p style="margin: 5px 0; color: #D4AF37;">📞 +233 59 657 5569 | 📧 afumfashion@gmail.com</p>
                </div>
            </div>
        `
    };
    
    try {
        // Using EmailJS service
        // You'll need to set up EmailJS account and get these IDs
        // For now, we'll use a fallback method
        
        // Method 1: EmailJS (Recommended - you'll set this up tomorrow)
        // await emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', emailParams);
        
        // Method 2: Fallback - Open email client with pre-filled content
        const emailSubject = encodeURIComponent(`New Order #${order.orderNumber} - Afum Fashion`);
        const emailBody = encodeURIComponent(
            `NEW ORDER RECEIVED!\n\n` +
            `Order Number: ${order.orderNumber}\n` +
            `Date: ${order.date}\n\n` +
            `CUSTOMER DETAILS:\n` +
            `Name: ${order.customerName}\n` +
            `Phone: ${order.phone}\n` +
            `Email: ${order.email}\n\n` +
            `DELIVERY ADDRESS:\n` +
            `${order.address}\n` +
            `${order.city}, ${order.region}\n\n` +
            `ORDER ITEMS:\n` +
            order.items.map((item, i) => `${i+1}. ${item.name} x${item.quantity} - GH₵${(item.price * item.quantity).toFixed(2)}`).join('\n') +
            `\n\nPAYMENT:\n` +
            `Subtotal: GH₵${order.subtotal.toFixed(2)}\n` +
            `Delivery: GH₵${order.deliveryFee.toFixed(2)}\n` +
            `TOTAL: GH₵${order.total.toFixed(2)}\n\n` +
            `Payment Method: ${order.paymentMethod}\n` +
            (order.momoNetwork !== 'N/A' ? `Network: ${order.momoNetwork}\nMoMo Number: ${order.momoNumber}\n` : '') +
            `\n\nPlease contact customer to confirm!`
        );
        
        // This will open the default email client
        const mailtoLink = `mailto:afumfashion@gmail.com?subject=${emailSubject}&body=${emailBody}`;
        window.open(mailtoLink, '_blank');
        
        console.log('Email notification prepared!');
        return Promise.resolve();
        
    } catch (error) {
        console.error('Email error:', error);
        return Promise.reject(error);
    }
}

// Custom Order Form - Add WhatsApp/Email notifications
function handleCustomOrderSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    
    // Validate at least one image uploaded
    if (uploadedFiles.length === 0) {
        showNotification('Please upload at least one design image', 'error');
        return;
    }
    
    // Show loading
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="loading"></span> Submitting Order...';
    submitBtn.disabled = true;
    
    // Generate order number
    const orderNumber = 'CO' + Date.now().toString().slice(-8);
    
    // Prepare custom order details
    const customOrderDetails = {
        orderNumber: orderNumber,
        type: 'Custom Order',
        customerName: formData.get('fullName'),
        phone: formData.get('phone'),
        email: formData.get('email') || 'Not provided',
        gender: formData.get('gender'),
        measurements: {
            chest: formData.get('chest'),
            waist: formData.get('waist'),
            shoulder: formData.get('shoulder'),
            sleeve: formData.get('sleeve'),
            hip: formData.get('hip') || 'N/A',
            length: formData.get('length') || 'N/A',
            neck: formData.get('neck') || 'N/A',
            inseam: formData.get('inseam') || 'N/A'
        },
        fabric: formData.get('fabric') || 'Not specified',
        deliveryDate: formData.get('deliveryDate') || 'Not specified',
        instructions: formData.get('instructions') || 'None',
        address: formData.get('address'),
        city: formData.get('city'),
        region: formData.get('region'),
        imagesCount: uploadedFiles.length,
        date: new Date().toLocaleString()
    };
    
    // Send custom order notifications
    sendCustomOrderNotifications(customOrderDetails);
    
    // Show success after delay
    setTimeout(() => {
        showCustomOrderConfirmation(orderNumber, formData);
        
        // Reset form
        form.reset();
        uploadedFiles = [];
        document.getElementById('previewGrid').innerHTML = '';
        document.getElementById('uploadPlaceholder').style.display = 'block';
        
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2000);
}

// Send Custom Order Notifications
function sendCustomOrderNotifications(order) {
    // WhatsApp message for custom order
    const message = `🎨 *NEW CUSTOM ORDER - AFUM FASHION*\n\n` +
        `📋 *Order #${order.orderNumber}*\n` +
        `📅 ${order.date}\n\n` +
        `👤 *Customer Details:*\n` +
        `Name: ${order.customerName}\n` +
        `Phone: ${order.phone}\n` +
        `Email: ${order.email}\n` +
        `Gender: ${order.gender}\n\n` +
        `📏 *Measurements (inches):*\n` +
        `Chest/Bust: ${order.measurements.chest}\n` +
        `Waist: ${order.measurements.waist}\n` +
        `Shoulder: ${order.measurements.shoulder}\n` +
        `Sleeve: ${order.measurements.sleeve}\n` +
        `Hip: ${order.measurements.hip}\n` +
        `Length: ${order.measurements.length}\n` +
        `Neck: ${order.measurements.neck}\n` +
        `Inseam: ${order.measurements.inseam}\n\n` +
        `🧵 *Order Details:*\n` +
        `Fabric: ${order.fabric}\n` +
        `Delivery Date: ${order.deliveryDate}\n` +
        `Design Images: ${order.imagesCount} uploaded\n\n` +
        `📝 *Special Instructions:*\n${order.instructions}\n\n` +
        `📍 *Delivery Address:*\n` +
        `${order.address}\n` +
        `${order.city}, ${order.region}\n\n` +
        `✅ Please contact customer to discuss pricing and confirm order!`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/233596575569?text=${encodedMessage}`;
    window.open(whatsappURL, '_blank');
    
    // Email for custom order
    const emailSubject = encodeURIComponent(`New Custom Order #${order.orderNumber} - Afum Fashion`);
    const emailBody = encodeURIComponent(
        `NEW CUSTOM ORDER RECEIVED!\n\n` +
        `Order Number: ${order.orderNumber}\n` +
        `Date: ${order.date}\n\n` +
        `CUSTOMER DETAILS:\n` +
        `Name: ${order.customerName}\n` +
        `Phone: ${order.phone}\n` +
        `Email: ${order.email}\n` +
        `Gender: ${order.gender}\n\n` +
        `MEASUREMENTS (inches):\n` +
        `Chest/Bust: ${order.measurements.chest}\n` +
        `Waist: ${order.measurements.waist}\n` +
        `Shoulder: ${order.measurements.shoulder}\n` +
        `Sleeve: ${order.measurements.sleeve}\n` +
        `Hip: ${order.measurements.hip}\n` +
        `Length: ${order.measurements.length}\n` +
        `Neck: ${order.measurements.neck}\n` +
        `Inseam: ${order.measurements.inseam}\n\n` +
        `ORDER DETAILS:\n` +
        `Fabric Preference: ${order.fabric}\n` +
        `Preferred Delivery: ${order.deliveryDate}\n` +
        `Design Images: ${order.imagesCount} uploaded\n\n` +
        `SPECIAL INSTRUCTIONS:\n${order.instructions}\n\n` +
        `DELIVERY ADDRESS:\n` +
        `${order.address}\n` +
        `${order.city}, ${order.region}\n\n` +
        `Please contact customer to discuss pricing and confirm order!`
    );
    
    const mailtoLink = `mailto:afumfashion@gmail.com?subject=${emailSubject}&body=${emailBody}`;
    window.open(mailtoLink, '_blank');
    
    console.log('Custom order notifications sent!');
}

console.log('✅ Backend Notifications System Loaded: WhatsApp + Email');
