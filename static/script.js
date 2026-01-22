// Cart Management
class Cart {
    constructor() {
        this.items = this.loadCart();
        this.updateCartCount();
    }

    loadCart() {
        const cartData = localStorage.getItem('electroshop_cart');
        return cartData ? JSON.parse(cartData) : [];
    }

    saveCart() {
        localStorage.setItem('electroshop_cart', JSON.stringify(this.items));
        this.updateCartCount();
    }

    addItem(product, quantity = 1) {
        const existingItem = this.items.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({
                ...product,
                quantity: quantity
            });
        }

        this.saveCart();
        this.showNotification(`${product.name} added to cart!`);
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCart();
    }

    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity = Math.max(1, quantity);
            this.saveCart();
        }
    }

    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getItemCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }

    updateCartCount() {
        const cartCountElements = document.querySelectorAll('.cart-count');
        const count = this.getItemCount();
        cartCountElements.forEach(el => {
            el.textContent = count;
            el.style.display = count > 0 ? 'block' : 'none';
        });
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background-color: #10b981;
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
            z-index: 10000;
            animation: slideIn 0.3s ease-out;
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Initialize cart
const cart = new Cart();

// Product Display Functions
function createProductCard(product) {
    return `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image" 
                 onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22280%22 height=%22250%22%3E%3Crect fill=%22%23f3f4f6%22 width=%22280%22 height=%22250%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-family=%22sans-serif%22 font-size=%2218%22 fill=%22%239ca3af%22%3E${product.name}%3C/text%3E%3C/svg%3E'">
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
                    <button class="btn btn-secondary" onclick="viewProduct(${product.id})">Details</button>
                </div>
            </div>
        </div>
    `;
}

function addToCart(productId) {
    const product = productsData.find(p => p.id === productId);
    if (product) {
        cart.addItem(product);
    }
}

function viewProduct(productId) {
    window.location.href = `product-details.html?id=${productId}`;
}

// Search Functionality
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');

    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
    }

    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
}

function performSearch() {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value.trim();

    if (query) {
        window.location.href = `products.html?search=${encodeURIComponent(query)}`;
    }
}

// Homepage Functions
function loadBestSellers() {
    const grid = document.getElementById('bestSellersGrid');
    if (!grid) return;

    const bestSellers = productsData.filter(p => p.bestseller);
    grid.innerHTML = bestSellers.map(product => createProductCard(product)).join('');
}

function setupSlider() {
    const slides = document.querySelectorAll('.slide');
    const dotsContainer = document.getElementById('sliderDots');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');

    if (!slides.length) return;

    let currentSlide = 0;

    // Create dots
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = `dot ${index === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    function goToSlide(index) {
        slides[currentSlide].classList.remove('active');
        document.querySelectorAll('.dot')[currentSlide].classList.remove('active');

        currentSlide = index;

        slides[currentSlide].classList.add('active');
        document.querySelectorAll('.dot')[currentSlide].classList.add('active');
    }

    function nextSlide() {
        goToSlide((currentSlide + 1) % slides.length);
    }

    function prevSlide() {
        goToSlide((currentSlide - 1 + slides.length) % slides.length);
    }

    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);

    // Auto-advance slides
    setInterval(nextSlide, 5000);
}

// Products Page Functions
function loadProducts() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    const urlParams = new URLSearchParams(window.location.search);
    const categoryFilter = urlParams.get('category');
    const searchQuery = urlParams.get('search');

    let filteredProducts = [...productsData];

    // Apply URL filters
    if (categoryFilter) {
        filteredProducts = filteredProducts.filter(p => p.category === categoryFilter);
        const categoryRadio = document.querySelector(`input[name="category"][value="${categoryFilter}"]`);
        if (categoryRadio) categoryRadio.checked = true;
    }

    if (searchQuery) {
        const query = searchQuery.toLowerCase();
        filteredProducts = filteredProducts.filter(p =>
            p.name.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query) ||
            p.brand.toLowerCase().includes(query)
        );
    }

    displayProducts(filteredProducts);
    setupFilters();
}

function displayProducts(products) {
    const grid = document.getElementById('productsGrid');
    const countElement = document.getElementById('productsCount');

    if (products.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">No products found.</p>';
        if (countElement) countElement.textContent = 'No products found';
        return;
    }

    grid.innerHTML = products.map(product => createProductCard(product)).join('');
    if (countElement) countElement.textContent = `Showing ${products.length} product${products.length !== 1 ? 's' : ''}`;
}

function setupFilters() {
    const categoryInputs = document.querySelectorAll('input[name="category"]');
    const brandInputs = document.querySelectorAll('input[name="brand"]');
    const priceInputs = document.querySelectorAll('input[name="price"]');
    const sortSelect = document.getElementById('sortSelect');
    const clearBtn = document.getElementById('clearFilters');

    function applyFilters() {
        let filtered = [...productsData];

        // Category filter
        const selectedCategory = document.querySelector('input[name="category"]:checked')?.value;
        if (selectedCategory && selectedCategory !== 'all') {
            filtered = filtered.filter(p => p.category === selectedCategory);
        }

        // Brand filter
        const selectedBrands = Array.from(document.querySelectorAll('input[name="brand"]:checked'))
            .map(input => input.value);
        if (selectedBrands.length > 0) {
            filtered = filtered.filter(p => selectedBrands.includes(p.brand));
        }

        // Price filter
        const selectedPrice = document.querySelector('input[name="price"]:checked')?.value;
        if (selectedPrice && selectedPrice !== 'all') {
            const [min, max] = selectedPrice.split('-').map(Number);
            filtered = filtered.filter(p => {
                if (max) {
                    return p.price >= min && p.price <= max;
                } else {
                    return p.price >= min;
                }
            });
        }

        // Sort
        if (sortSelect) {
            const sortValue = sortSelect.value;
            switch (sortValue) {
                case 'price-low':
                    filtered.sort((a, b) => a.price - b.price);
                    break;
                case 'price-high':
                    filtered.sort((a, b) => b.price - a.price);
                    break;
                case 'name':
                    filtered.sort((a, b) => a.name.localeCompare(b.name));
                    break;
            }
        }

        displayProducts(filtered);
    }

    categoryInputs.forEach(input => input.addEventListener('change', applyFilters));
    brandInputs.forEach(input => input.addEventListener('change', applyFilters));
    priceInputs.forEach(input => input.addEventListener('change', applyFilters));
    if (sortSelect) sortSelect.addEventListener('change', applyFilters);

    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            document.querySelectorAll('input[name="category"]')[0].checked = true;
            document.querySelectorAll('input[name="price"]')[0].checked = true;
            brandInputs.forEach(input => input.checked = false);
            if (sortSelect) sortSelect.value = 'default';
            applyFilters();
        });
    }
}

// Product Details Page
function loadProductDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const product = productsData.find(p => p.id === productId);

    if (!product) {
        window.location.href = 'products.html';
        return;
    }

    const breadcrumb = document.getElementById('breadcrumbProduct');
    if (breadcrumb) breadcrumb.textContent = product.name;

    const container = document.getElementById('productDetailsContent');
    if (!container) return;

    const specsHtml = Object.entries(product.specs || {})
        .map(([key, value]) => `
            <div class="spec-item">
                <span class="spec-label">${key.charAt(0).toUpperCase() + key.slice(1)}:</span>
                <span class="spec-value">${value}</span>
            </div>
        `).join('');

    container.innerHTML = `
        <div>
            <img src="${STATIC_URL + product.image}" alt="${product.name}" class="product-image-large"
                 onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22500%22 height=%22500%22%3E%3Crect fill=%22%23f3f4f6%22 width=%22500%22 height=%22500%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-family=%22sans-serif%22 font-size=%2224%22 fill=%22%239ca3af%22%3E${product.name}%3C/text%3E%3C/svg%3E'">
        </div>
        <div class="product-details-info">
            <div class="product-category">${product.category} / ${product.brand}</div>
            <h1>${product.name}</h1>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            <p class="product-description">${product.description}</p>
            
            <div class="product-specs">
                <h3>Specifications</h3>
                <div class="specs-list">
                    ${specsHtml}
                </div>
            </div>
            
            <div class="quantity-selector">
                <label>Quantity:</label>
                <div class="quantity-controls">
                    <button onclick="changeQuantity(-1)">-</button>
                    <input type="number" id="quantityInput" value="1" min="1" readonly>
                    <button onclick="changeQuantity(1)">+</button>
                </div>
            </div>
            
            <button class="btn btn-primary" onclick="addToCartWithQuantity(${product.id})" style="width: 100%; padding: 1rem; font-size: 1.125rem;">
                Add to Cart
            </button>
        </div>
    `;

    loadSimilarProducts(product);
}

function changeQuantity(delta) {
    const input = document.getElementById('quantityInput');
    const currentValue = parseInt(input.value);
    const newValue = Math.max(1, currentValue + delta);
    input.value = newValue;
}

function addToCartWithQuantity(productId) {
    const product = productsData.find(p => p.id === productId);
    const quantity = parseInt(document.getElementById('quantityInput').value);

    if (product) {
        cart.addItem(product, quantity);
    }
}

function loadSimilarProducts(currentProduct) {
    const grid = document.getElementById('similarProductsGrid');
    if (!grid) return;

    const similar = productsData
        .filter(p => p.category === currentProduct.category && p.id !== currentProduct.id)
        .slice(0, 4);

    if (similar.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">No similar products found.</p>';
        return;
    }

    grid.innerHTML = similar.map(product => createProductCard(product)).join('');
}

// Cart Page
function loadCartPage() {
    const cartContent = document.getElementById('cartContent');
    const emptyCart = document.getElementById('emptyCart');

    if (!cartContent) return;

    if (cart.items.length === 0) {
        cartContent.style.display = 'none';
        emptyCart.style.display = 'block';
        return;
    }

    cartContent.style.display = 'grid';
    emptyCart.style.display = 'none';

    const cartItemsHtml = cart.items.map(item => `
        <div class="cart-item">
            <img src="${STATIC_URL + item.image}" alt="${item.name}" class="cart-item-image"
                 onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%22120%22%3E%3Crect fill=%22%23f3f4f6%22 width=%22120%22 height=%22120%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-family=%22sans-serif%22 font-size=%2212%22 fill=%22%239ca3af%22%3EProduct%3C/text%3E%3C/svg%3E'">
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <div class="product-category">${item.category} / ${item.brand}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="cart-item-actions">
                    <div class="quantity-controls">
                        <button onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                        <input type="number" value="${item.quantity}" min="1" readonly>
                        <button onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    </div>
                    <button class="btn btn-danger" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
            <div class="cart-item-controls">
                <div style="font-size: 1.25rem; font-weight: 700; color: var(--primary-color);">
                    $${(item.price * item.quantity).toFixed(2)}
                </div>
            </div>
        </div>
    `).join('');

    const subtotal = cart.getTotal();
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    cartContent.innerHTML = `
        <div class="cart-items">
            <h2>Cart Items (${cart.getItemCount()})</h2>
            ${cartItemsHtml}
        </div>
        <div class="cart-summary">
            <h2>Order Summary</h2>
            <div class="summary-row">
                <span>Subtotal:</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div class="summary-row">
                <span>Tax (10%):</span>
                <span>$${tax.toFixed(2)}</span>
            </div>
            <div class="summary-row total">
                <span>Total:</span>
                <span>$${total.toFixed(2)}</span>
            </div>
            <button class="btn btn-primary" onclick="checkout()">Proceed to Checkout</button>
            <a href="products.html" class="btn btn-secondary">Continue Shopping</a>
        </div>
    `;
}

function updateCartQuantity(productId, newQuantity) {
    if (newQuantity < 1) return;
    cart.updateQuantity(productId, newQuantity);
    loadCartPage();
}

function removeFromCart(productId) {
    if (confirm('Remove this item from cart?')) {
        cart.removeItem(productId);
        loadCartPage();
    }
}

function checkout() {
    alert('Checkout functionality would be implemented here. Total: $' + (cart.getTotal() * 1.1).toFixed(2));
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

// Initialize page based on current URL
document.addEventListener('DOMContentLoaded', () => {
    setupSearch();

    const path = window.location.pathname;

    if (path.includes('index.html') || path.endsWith('/')) {
        loadBestSellers();
        setupSlider();
    } else if (path.includes('products.html')) {
        loadProducts();
    } else if (path.includes('product-details.html')) {
        loadProductDetails();
    } else if (path.includes('cart.html')) {
        loadCartPage();
    }
});