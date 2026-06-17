// script.js - ALL BUTTONS WORKING

// Data
const menuData = {
  "MAKE-IT-A-MEAL": [{ name: "Chicken Curry Meal", description: "Enjoy a complete meal with tender Chicken Curry, two soft Porotas and a refreshing Pepsi.", price: "EGP 255.00", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80", tags: ["popular"], dietary: [] }],
  "HEALTHY BOWL": [{ name: "CHICKEN SALAD", description: "Grilled chicken, lettuce, cucumbers, tomatoes, onions, lemon juice, and olive oil.", price: "EGP 120.00", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80", tags: [], dietary: [] }, { name: "VEG SALAD", description: "Cucumbers, tomatoes, carrots, bell peppers, onions, lemon juice, and salt.", price: "EGP 70.00", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80", tags: [], dietary: ["vegetarian"] }],
  "DOSA & PUTTU WORLD": [{ name: "MASALA DOSA", description: "Rice crepe, fermented batter, potato filling, onions, mustard seeds, and turmeric.", price: "EGP 175.00", image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80", tags: ["popular"], dietary: ["vegetarian"] }, { name: "THATTU DOSA", description: "Small fermented rice crepes, urad dal, salt, and water cooked on griddle.", price: "EGP 150.00", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80", tags: [], dietary: ["vegetarian"] }, { name: "GHEE ROAST", description: "Crispy rice crepe, fermented batter, and a generous amount of clarified butter.", price: "EGP 170.00", image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80", tags: ["popular"], dietary: [] }, { name: "ONION DOSA", description: "Rice crepe, fermented batter, finely chopped onions, green chilies, and cumin seeds.", price: "EGP 160.00", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80", tags: [], dietary: ["vegetarian"] }, { name: "CHICKEN DOSA", description: "Rice crepe, fermented batter, spiced chicken filling, onions, and ginger.", price: "EGP 200.00", image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=600&q=80", tags: ["spicy"], dietary: [] }, { name: "EGG DOSA", description: "Rice crepe, fermented batter, whisked egg, salt, and black pepper.", price: "EGP 160.00", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80", tags: [], dietary: [] }],
  "RICE UP": [{ name: "CHICKEN BIRYANI", description: "Basmati rice, chicken, onions, tomatoes, ginger, garlic, and aromatic spices.", price: "EGP 225.00", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80", tags: ["popular", "spicy"], dietary: [] }, { name: "BEEF BIRYANI", description: "Basmati rice, beef pieces, onions, garlic, ginger, and traditional biryani spices.", price: "EGP 290.00", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80", tags: ["spicy"], dietary: [] }, { name: "EGG BIRYANI", description: "Basmati rice, hard-boiled eggs, onions, tomatoes, spices, and fresh herbs.", price: "EGP 200.00", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80", tags: [], dietary: [] }],
  "FLATBREAD HUB": [{ name: "POROTA", description: "Layered flatbread made from white flour, oil, water, and salt.", price: "EGP 30.00", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80", tags: [], dietary: ["vegetarian"] }, { name: "CHAPATHI", description: "Thin unleavened flatbread made from whole wheat flour and water.", price: "EGP 30.00", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80", tags: [], dietary: ["vegetarian"] }],
  "EGG CORNER": [{ name: "BULL'S EYE", description: "Single egg fried on one side with runny yolk and salt.", price: "EGP 65.00", image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80", tags: [], dietary: [] }, { name: "DOUBLE OMLETTE", description: "Two whisked eggs, onions, green chilies, salt, and black pepper.", price: "EGP 65.00", image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80", tags: [], dietary: [] }],
  "LOTS OF CHICKEN": [{ name: "CHICKEN CURRY", description: "Chicken pieces, onions, tomatoes, ginger, garlic, and blended curry spices.", price: "EGP 175.00", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80", tags: ["popular"], dietary: [] }, { name: "PEPPER CHICKEN", description: "Chicken pieces, black pepper, onions, garlic, ginger, and curry leaves.", price: "EGP 200.00", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80", tags: ["spicy"], dietary: [] }],
  "THE GREEN ERA": [{ name: "SAMBAR", description: "Lentils, mixed vegetables, tamarind, turmeric, and traditional sambar spice mix.", price: "EGP 115.00", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80", tags: [], dietary: ["vegetarian"] }, { name: "DAAL FRY", description: "Yellow lentils, onions, tomatoes, garlic, cumin seeds, and fresh coriander.", price: "EGP 110.00", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80", tags: [], dietary: ["vegetarian"] }],
  "APPETIZER HUB": [{ name: "CHICKEN SPRING ROLL", description: "Crispy rolls filled with shredded chicken, cabbage, carrots, and soy sauce.", price: "EGP 25.00", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80", tags: [], dietary: [] }],
  "MILK SHAKES": [{ name: "MIXBERRY MILK SHAKE", description: "Mixed berries, cold milk, sugar, and berry ice cream.", price: "EGP 135.00", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80", tags: ["popular"], dietary: ["vegetarian"] }],
  "CARBONATED": [{ name: "REDBULL", description: "Carbonated energy drink with caffeine, taurine, and B-group vitamins.", price: "EGP 95.00", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80", tags: [], dietary: ["vegetarian"] }, { name: "PEPSI", description: "Carbonated soft drink with sugar, caramel color, and caffeine.", price: "EGP 30.00", image: "https://images.unsplash.com/photo-1629203851020-9049df16518a?auto=format&fit=crop&w=600&q=80", tags: [], dietary: ["vegetarian"] }],
  "DESSERT": [{ name: "GULAB JAMUN", description: "Fried milk solids balls soaked in rose-flavored sugar syrup.", price: "EGP 100.00", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80", tags: ["popular"], dietary: ["vegetarian"] }]
};

// WhatsApp number - change this ONE line to update every WhatsApp link/button on the site
const WHATSAPP_NUMBER = '201208622358';

// State
let state = {
    category: "MAKE-IT-A-MEAL",
    cart: JSON.parse(localStorage.getItem('cart')) || [],
    favorites: JSON.parse(localStorage.getItem('favorites')) || [],
    theme: localStorage.getItem('theme') || 'light',
    filter: 'all',
    view: 'grid',
    search: ''
};

// DOM Elements
const $ = id => document.getElementById(id);

// Safely escape a string for use inside an HTML attribute (prevents names
// like "BULL'S EYE" from breaking quoted attributes / inline data)
function escapeAttr(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initWhatsAppLinks();
    setFooterYear();
    renderCategories();
    renderMobileNav();
    renderMenu();
    updateCart();
    setupAllEventListeners();
    setupScrollEffects();
    updateCatScroll();
});

function setFooterYear() {
    const el = $('copyrightYear');
    if (el) el.textContent = new Date().getFullYear();
}

// Point every static WhatsApp link/button at the one number defined above
function initWhatsAppLinks() {
    document.querySelectorAll('.wa-link').forEach(a => {
        a.href = `https://wa.me/${WHATSAPP_NUMBER}`;
    });
}

// Theme
function initTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    updateThemeIcon();
}

function toggleTheme() {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', state.theme);
    document.documentElement.setAttribute('data-theme', state.theme);
    updateThemeIcon();
    showToast(`${state.theme === 'light' ? 'Light' : 'Dark'} mode`, 'info');
}

function updateThemeIcon() {
    const icon = $('themeBtn').querySelector('i');
    icon.className = state.theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
}

// Categories
function renderCategories() {
    const pills = $('catPills');
    pills.innerHTML = Object.keys(menuData).map(cat => `
        <button class="cat-pill ${cat === state.category ? 'active' : ''}" data-cat="${cat}">
            ${cat} <span style="opacity:0.7;font-size:0.8em">(${menuData[cat].length})</span>
        </button>
    `).join('');
    
    pills.querySelectorAll('.cat-pill').forEach(pill => {
        pill.addEventListener('click', () => {
            state.category = pill.getAttribute('data-cat');
            state.search = '';
            $('searchInput').value = '';
            $('searchClear').style.display = 'none';
            renderCategories();
            renderMobileNav();
            renderMenu();
            $('categoryBar').scrollIntoView({ behavior: 'smooth' });
        });
    });

    updateCatScroll();
}

// Show/hide the left & right category-scroll arrows based on whether
// there's actually anything to scroll to in that direction
function updateCatScroll() {
    const pills = $('catPills');
    if (!pills) return;
    const canScroll = pills.scrollWidth > pills.clientWidth + 2;
    $('catScrollLeft').classList.toggle('hidden', !canScroll || pills.scrollLeft <= 2);
    $('catScrollRight').classList.toggle('hidden', !canScroll || pills.scrollLeft >= pills.scrollWidth - pills.clientWidth - 2);
}

function renderMobileNav() {
    $('mobileNav').innerHTML = Object.keys(menuData).map(cat => `
        <button class="mobile-cat ${cat === state.category ? 'active' : ''}" data-cat="${cat}">
            ${cat}
        </button>
    `).join('');
    
    $('mobileNav').querySelectorAll('.mobile-cat').forEach(btn => {
        btn.addEventListener('click', () => {
            state.category = btn.getAttribute('data-cat');
            state.search = '';
            $('searchInput').value = '';
            $('searchClear').style.display = 'none';
            closeMobileMenu();
            renderCategories();
            renderMobileNav();
            renderMenu();
        });
    });
}

// Menu Rendering
function renderMenu() {
    let items;
    let titleOverride = null;

    if (state.filter === 'favorites') {
        items = Object.values(menuData).flat().filter(i => state.favorites.includes(i.name));
        titleOverride = 'My Favorites';
    } else if (state.search) {
        items = Object.values(menuData).flat().filter(i =>
            i.name.toLowerCase().includes(state.search.toLowerCase()) ||
            i.description.toLowerCase().includes(state.search.toLowerCase())
        );
        titleOverride = 'Search Results';
    } else {
        items = menuData[state.category] || [];
    }

    if (state.filter !== 'all' && state.filter !== 'favorites') {
        items = items.filter(i => {
            if (state.filter === 'vegetarian') return i.dietary?.includes('vegetarian');
            if (state.filter === 'spicy') return i.tags?.includes('spicy');
            if (state.filter === 'popular') return i.tags?.includes('popular');
            return true;
        });
    }
    
    $('catTitle').textContent = titleOverride || state.category;
    $('itemCount').textContent = `${items.length} item${items.length !== 1 ? 's' : ''}`;
    
    if (items.length === 0) {
        $('menuGrid').style.display = 'none';
        $('menuGrid').innerHTML = '';
        $('noResults').style.display = 'block';
        return;
    }
    
    // Let CSS (.menu-grid / .menu-grid.list) control the actual display
    // mode entirely - setting an inline display here used to fight with
    // the .list class and break the list-view layout.
    $('menuGrid').style.display = '';
    $('menuGrid').className = `menu-grid ${state.view === 'list' ? 'list' : ''}`;
    $('noResults').style.display = 'none';
    
    $('menuGrid').innerHTML = items.map((item, i) => createCard(item, i)).join('');
    
    // Add to cart buttons
    $('menuGrid').querySelectorAll('.btn-add').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.menu-card');
            const item = JSON.parse(card.dataset.item);
            addToCart(item);
        });
    });
    
    // Favorite buttons
    $('menuGrid').querySelectorAll('.btn-fav').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.menu-card');
            const name = card.dataset.name;
            toggleFavorite(name, btn);
        });
    });
    
    // View image (tapping/clicking anywhere on the image opens the modal,
    // not just the hover-only button - this also makes it discoverable on touch devices)
    $('menuGrid').querySelectorAll('.card-img-wrap').forEach(wrap => {
        wrap.addEventListener('click', (e) => {
            const card = wrap.closest('.menu-card');
            const item = JSON.parse(card.dataset.item);
            openModal(item);
        });
    });
}

function createCard(item, index) {
    const isFav = state.favorites.includes(item.name);
    const badges = [];
    if (item.dietary?.includes('vegetarian')) badges.push('<span class="badge badge-veg">Veg</span>');
    if (item.tags?.includes('spicy')) badges.push('<span class="badge badge-spicy">Spicy</span>');
    if (item.tags?.includes('popular')) badges.push('<span class="badge badge-popular">Popular</span>');
    
    return `
        <article class="menu-card" style="animation-delay: ${index * 0.05}s" data-item="${escapeAttr(JSON.stringify(item))}" data-name="${escapeAttr(item.name)}">
            <div class="card-img-wrap">
                ${badges.length ? `<div class="card-badges">${badges.join('')}</div>` : ''}
                <img src="${item.image}" alt="${escapeAttr(item.name)}" loading="lazy">
                <div class="card-img-overlay">
                    <button class="view-img-btn"><i class="fas fa-expand"></i> View</button>
                </div>
            </div>
            <div class="card-body">
                <div class="card-head">
                    <h3>${item.name}</h3>
                    <span class="card-price">${item.price}</span>
                </div>
                <p class="card-desc">${item.description}</p>
                <div class="card-actions">
                    <button class="btn-add"><i class="fas fa-plus"></i> Add to Order</button>
                    <button class="btn-fav ${isFav ? 'active' : ''}"><i class="${isFav ? 'fas' : 'far'} fa-heart"></i></button>
                </div>
            </div>
        </article>
    `;
}

// Cart Functions
function addToCart(item) {
    const existing = state.cart.find(i => i.name === item.name);
    if (existing) {
        existing.qty++;
    } else {
        state.cart.push({ ...item, qty: 1 });
    }
    saveCart();
    updateCart();
    showToast(`${item.name} added!`, 'success');
    
    // Animate badges
    animateBadge($('cartCount'));
    animateBadge($('fabCount'));
}

function removeFromCart(name) {
    state.cart = state.cart.filter(i => i.name !== name);
    saveCart();
    updateCart();
}

function updateQty(name, delta) {
    const item = state.cart.find(i => i.name === name);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) removeFromCart(name);
    else {
        saveCart();
        updateCart();
    }
}

function clearCart() {
    state.cart = [];
    saveCart();
    updateCart();
    showToast('Cart cleared', 'info');
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(state.cart));
}

function updateCart() {
    const totalQty = state.cart.reduce((a, b) => a + b.qty, 0);
    const subtotal = state.cart.reduce((a, b) => a + (parseFloat(b.price.replace(/[^0-9.]/g, '')) * b.qty), 0);
    const tax = subtotal * 0.14;
    const total = subtotal + tax;
    
    $('cartCount').textContent = totalQty;
    $('fabCount').textContent = totalQty;
    $('subtotal').textContent = `EGP ${subtotal.toFixed(2)}`;
    $('tax').textContent = `EGP ${tax.toFixed(2)}`;
    $('total').textContent = `EGP ${total.toFixed(2)}`;
    
    if (state.cart.length === 0) {
        $('cartBody').innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-utensils"></i>
                <p>Your cart is empty</p>
                <button class="btn btn-primary" id="startOrderBtn">Start Ordering</button>
            </div>
        `;
        $('startOrderBtn').addEventListener('click', () => {
            closeCart();
            $('categoryBar').scrollIntoView({ behavior: 'smooth' });
        });
        $('cartFooter').style.display = 'none';
    } else {
        $('cartBody').innerHTML = state.cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${escapeAttr(item.name)}">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${item.price}</div>
                    <div class="cart-item-qty">
                        <button class="qty-btn" data-action="dec" data-name="${escapeAttr(item.name)}" aria-label="Decrease quantity">-</button>
                        <span class="item-qty">${item.qty}</span>
                        <button class="qty-btn" data-action="inc" data-name="${escapeAttr(item.name)}" aria-label="Increase quantity">+</button>
                        <span class="item-remove" data-action="remove" data-name="${escapeAttr(item.name)}"><i class="fas fa-trash"></i></span>
                    </div>
                </div>
            </div>
        `).join('');
        $('cartFooter').style.display = 'block';
    }
}

// Favorites
function toggleFavorite(name, btn) {
    const idx = state.favorites.indexOf(name);
    if (idx > -1) {
        state.favorites.splice(idx, 1);
        btn.classList.remove('active');
        btn.innerHTML = '<i class="far fa-heart"></i>';
        showToast('Removed from favorites', 'info');
    } else {
        state.favorites.push(name);
        btn.classList.add('active');
        btn.innerHTML = '<i class="fas fa-heart"></i>';
        showToast('Added to favorites!', 'success');
    }
    localStorage.setItem('favorites', JSON.stringify(state.favorites));

    // If we're looking at the Favorites filter, the list itself needs to update
    if (state.filter === 'favorites') renderMenu();
}

// Modal - remembers which item is showing so "Order This" can actually add it
let modalItem = null;

function openModal(item) {
    modalItem = item;
    $('modalImage').src = item.image;
    $('modalImage').alt = item.name;
    $('imageModal').classList.add('active');
}

function closeModal() {
    $('imageModal').classList.remove('active');
}

// WhatsApp Order
function sendWhatsAppOrder() {
    if (state.cart.length === 0) {
        showToast('Cart is empty!', 'error');
        return;
    }
    const message = state.cart.map(i => `${i.qty}x ${i.name} - ${i.price}`).join('\n');
    const total = $('total').textContent;
    const text = encodeURIComponent(`Hello ERA!\n\nI'd like to order:\n${message}\n\nTotal: ${total}`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
}

// UI Helpers
function showToast(msg, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle';
    toast.innerHTML = `<i class="fas fa-${icon}"></i><span>${msg}</span>`;
    $('toastContainer').appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

function animateBadge(el) {
    el.style.transform = 'scale(1.4)';
    setTimeout(() => el.style.transform = 'scale(1)', 200);
}

// Drawer Controls
function openCart() {
    $('cartDrawer').classList.add('active');
    $('cartOverlay').classList.add('active');
}

function closeCart() {
    $('cartDrawer').classList.remove('active');
    $('cartOverlay').classList.remove('active');
}

function openMobileMenu() {
    $('mobileMenu').classList.add('active');
    $('mobileOverlay').classList.add('active');
}

function closeMobileMenu() {
    $('mobileMenu').classList.remove('active');
    $('mobileOverlay').classList.remove('active');
}

function openSearch() {
    $('searchOverlay').classList.add('active');
    $('searchClear').style.display = $('searchInput').value ? 'block' : 'none';
    $('searchInput').focus();
}

function closeSearch() {
    $('searchOverlay').classList.remove('active');
}

// ALL Event Listeners
function setupAllEventListeners() {
    // Theme
    $('themeBtn').addEventListener('click', toggleTheme);
    
    // Cart
    $('cartBtn').addEventListener('click', openCart);
    $('cartClose').addEventListener('click', closeCart);
    $('cartOverlay').addEventListener('click', closeCart);
    $('fabCart').addEventListener('click', openCart);
    $('checkoutBtn').addEventListener('click', sendWhatsAppOrder);
    $('clearCartBtn').addEventListener('click', clearCart);
    $('cartBody').addEventListener('click', (e) => {
        const target = e.target.closest('[data-action]');
        if (!target) return;
        const name = target.dataset.name;
        if (target.dataset.action === 'inc') updateQty(name, 1);
        else if (target.dataset.action === 'dec') updateQty(name, -1);
        else if (target.dataset.action === 'remove') removeFromCart(name);
    });
    
    // Mobile Menu
    $('menuBtn').addEventListener('click', openMobileMenu);
    $('mobileClose').addEventListener('click', closeMobileMenu);
    $('mobileOverlay').addEventListener('click', closeMobileMenu);
    
    // Search
    $('searchBtn').addEventListener('click', openSearch);
    $('searchClose').addEventListener('click', closeSearch);
    $('searchClear').addEventListener('click', () => {
        $('searchInput').value = '';
        $('searchClear').style.display = 'none';
        state.search = '';
        renderMenu();
    });
    $('searchInput').addEventListener('input', (e) => {
        state.search = e.target.value;
        $('searchClear').style.display = e.target.value ? 'block' : 'none';
        renderMenu();
    });
    
    // Category Scroll
    $('catScrollLeft').addEventListener('click', () => {
        $('catPills').scrollBy({ left: -300, behavior: 'smooth' });
    });
    $('catScrollRight').addEventListener('click', () => {
        $('catPills').scrollBy({ left: 300, behavior: 'smooth' });
    });
    $('catPills').addEventListener('scroll', updateCatScroll, { passive: true });
    window.addEventListener('resize', updateCatScroll);
    
    // Filters
    $('filters').addEventListener('click', (e) => {
        const btn = e.target.closest('.filter');
        if (!btn) return;
        $('filters').querySelectorAll('.filter').forEach(f => {
            f.classList.remove('active');
            f.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        state.filter = btn.dataset.filter;
        renderMenu();
    });
    
    // View Toggle
    $('viewToggle').addEventListener('click', (e) => {
        const btn = e.target.closest('.view-btn');
        if (!btn) return;
        $('viewToggle').querySelectorAll('.view-btn').forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        state.view = btn.dataset.view;
        renderMenu();
    });
    
    // Modal
    $('modalClose').addEventListener('click', closeModal);
    $('imageModal').addEventListener('click', (e) => {
        if (e.target === $('imageModal')) closeModal();
    });
    $('modalOrder').addEventListener('click', () => {
        if (modalItem) addToCart(modalItem);
        closeModal();
        openCart();
    });
    
    // Reset Filters
    $('resetFilters').addEventListener('click', () => {
        state.filter = 'all';
        state.search = '';
        $('searchInput').value = '';
        $('searchClear').style.display = 'none';
        $('filters').querySelectorAll('.filter').forEach(f => {
            f.classList.remove('active');
            f.setAttribute('aria-pressed', 'false');
        });
        const allBtn = $('filters').querySelector('[data-filter="all"]');
        allBtn.classList.add('active');
        allBtn.setAttribute('aria-pressed', 'true');
        renderMenu();
    });
    
    // Explore Button
    $('exploreBtn').addEventListener('click', () => {
        $('categoryBar').scrollIntoView({ behavior: 'smooth' });
    });
    
    // Back to Top
    $('backToTop').addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    // Keyboard
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeCart();
            closeMobileMenu();
            closeSearch();
            closeModal();
        }
    });
}

// Scroll Effects
function setupScrollEffects() {
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        
        // Compact category bar
        if (currentScroll > 300) {
            $('categoryBar').classList.add('compact');
        } else {
            $('categoryBar').classList.remove('compact');
        }
        
        // Back to top visibility
        if (currentScroll > 500) {
            $('backToTop').classList.add('visible');
        } else {
            $('backToTop').classList.remove('visible');
        }
        
        // Hide/show nav on scroll - and keep the sticky category bar synced
        // so it doesn't leave an empty gap where the nav used to be
        if (currentScroll > lastScroll && currentScroll > 100) {
            $('mainNav').classList.add('nav-hidden');
            $('categoryBar').classList.add('lifted');
        } else {
            $('mainNav').classList.remove('nav-hidden');
            $('categoryBar').classList.remove('lifted');
        }
        lastScroll = currentScroll;
    }, { passive: true });
}