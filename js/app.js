// ============================================================
// BlueMart - Main Application JS
// ============================================================

// --- PRODUCT DATA ---
const products = [
  // Electronics
  { id: 1, name: "ProSound X7 Wireless Headphones", category: "Electronics", price: 4999, originalPrice: 7999, discount: 37, rating: 4.5, reviews: 2341, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80", badge: "Best Seller", stock: 15 },
  { id: 2, name: "UltraView 4K Smart TV 55\"", category: "Electronics", price: 42999, originalPrice: 59999, discount: 28, rating: 4.7, reviews: 1892, image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&q=80", badge: "Hot Deal", stock: 8 },
  { id: 3, name: "SwiftBook Pro 15 Laptop", category: "Electronics", price: 74999, originalPrice: 89999, discount: 17, rating: 4.8, reviews: 987, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80", badge: "Top Rated", stock: 5 },
  { id: 4, name: "SnapShot DSLR Camera Z6", category: "Electronics", price: 54999, originalPrice: 69999, discount: 21, rating: 4.6, reviews: 654, image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&q=80", badge: "New", stock: 12 },
  { id: 5, name: "TurboCharge 65W Fast Charger", category: "Electronics", price: 1499, originalPrice: 2499, discount: 40, rating: 4.3, reviews: 5421, image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400&q=80", badge: "Flash Sale", stock: 50 },
  { id: 6, name: "SmartWatch Series 9 Pro", category: "Electronics", price: 22999, originalPrice: 32999, discount: 30, rating: 4.7, reviews: 3201, image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&q=80", badge: "Trending", stock: 20 },

  // Fashion
  { id: 7, name: "Urban Stride Sneakers", category: "Fashion", price: 3499, originalPrice: 5999, discount: 42, rating: 4.4, reviews: 1234, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80", badge: "Trending", stock: 30 },
  { id: 8, name: "Classic Fit Oxford Shirt", category: "Fashion", price: 1299, originalPrice: 2199, discount: 41, rating: 4.2, reviews: 876, image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&q=80", badge: "New Arrival", stock: 45 },
  { id: 9, name: "Premium Leather Wallet", category: "Fashion", price: 899, originalPrice: 1499, discount: 40, rating: 4.5, reviews: 2109, image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&q=80", badge: "Popular", stock: 60 },
  { id: 10, name: "Luxe Silk Evening Gown", category: "Fashion", price: 8999, originalPrice: 14999, discount: 40, rating: 4.6, reviews: 432, image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&q=80", badge: "Exclusive", stock: 15 },

  // Groceries
  { id: 11, name: "Organic Green Tea (100 bags)", category: "Groceries", price: 349, originalPrice: 499, discount: 30, rating: 4.6, reviews: 8921, image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80", badge: "Organic", stock: 200 },
  { id: 12, name: "Cold Press Olive Oil 1L", category: "Groceries", price: 699, originalPrice: 999, discount: 30, rating: 4.7, reviews: 3421, image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&q=80", badge: "Premium", stock: 100 },

  // Accessories
  { id: 13, name: "AeroFit Pro Wireless Earbuds", category: "Accessories", price: 6999, originalPrice: 9999, discount: 30, rating: 4.8, reviews: 4521, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80", badge: "Editor's Choice", stock: 25 },
  { id: 14, name: "Nomad Backpack 40L", category: "Accessories", price: 3999, originalPrice: 5999, discount: 33, rating: 4.5, reviews: 1876, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80", badge: "Best Seller", stock: 40 },
  { id: 15, name: "Polarized Aviator Sunglasses", category: "Accessories", price: 1999, originalPrice: 3499, discount: 43, rating: 4.3, reviews: 987, image: "https://images.unsplash.com/photo-1511499767150-a4d1f9ef20ff?w=400&q=80", badge: "Summer Pick", stock: 35 },
  { id: 16, name: "Minimalist Desk Lamp LED", category: "Accessories", price: 2499, originalPrice: 3999, discount: 37, rating: 4.6, reviews: 765, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80", badge: "New", stock: 28 },
];

const categories = [
  { name: "Electronics", icon: "💻", count: 1240, color: "#00a2f0", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300&q=80" },
  { name: "Fashion", icon: "👗", count: 3820, color: "#e91e8c", image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=300&q=80" },
  { name: "Groceries", icon: "🛒", count: 560, color: "#4caf50", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=300&q=80" },
  { name: "Accessories", icon: "🎒", count: 2100, color: "#ff9800", image: "https://images.unsplash.com/photo-1625591341337-13d4abb3da90?w=300&q=80" },
  { name: "Home & Living", icon: "🏠", count: 980, color: "#9c27b0", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&q=80" },
  { name: "Sports", icon: "⚽", count: 740, color: "#f44336", image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=300&q=80" },
];

// --- CART LOGIC ---
function getCart() {
  return JSON.parse(localStorage.getItem('bluemart_cart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('bluemart_cart', JSON.stringify(cart));
  updateCartCount();
}

function addToCart(productId, qty = 1) {
  const cart = getCart();
  const product = products.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty = Math.min(existing.qty + qty, product.stock);
  } else {
    cart.push({ id: productId, qty });
  }
  saveCart(cart);
  showToast(`"${product.name}" added to cart! 🛒`);
}

function removeFromCart(productId) {
  const cart = getCart().filter(item => item.id !== productId);
  saveCart(cart);
}

function updateQty(productId, qty) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (item) {
    if (qty <= 0) return removeFromCart(productId);
    item.qty = qty;
    saveCart(cart);
  }
}

function getCartTotal() {
  return getCart().reduce((sum, item) => {
    const p = products.find(x => x.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
}

function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

function updateCartCount() {
  const badges = document.querySelectorAll('.cart-badge');
  const count = getCartCount();
  badges.forEach(b => {
    b.textContent = count;
    b.style.display = count > 0 ? 'flex' : 'none';
  });
}

// --- TOAST ---
function showToast(message, type = 'success') {
  const existing = document.querySelector('.bm-toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'bm-toast';
  toast.innerHTML = `
    <div style="display:flex;align-items:center;gap:10px;">
      <span style="font-size:20px">${type === 'success' ? '✅' : '❌'}</span>
      <span>${message}</span>
    </div>`;
  toast.style.cssText = `
    position:fixed;bottom:30px;right:30px;z-index:9999;
    background:white;border-left:4px solid #00a2f0;
    padding:16px 24px;border-radius:12px;
    box-shadow:0 8px 32px rgba(0,162,240,0.2);
    font-family:'Plus Jakarta Sans',sans-serif;font-size:14px;font-weight:500;
    color:#1a2744;animation:slideInToast 0.4s cubic-bezier(.22,1,.36,1);
    max-width:340px;`;
  document.head.insertAdjacentHTML('beforeend', `<style>@keyframes slideInToast{from{transform:translateX(120%);opacity:0}to{transform:translateX(0);opacity:1}}</style>`);
  document.body.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transition = 'opacity .3s'; setTimeout(() => toast.remove(), 300); }, 3000);
}

// --- PRODUCT CARD RENDERER ---
function renderProductCard(product, extraClass = '') {
  const stars = renderStars(product.rating);
  return `
    <div class="product-card ${extraClass}" onclick="window.location='product-detail.html?id=${product.id}'" style="cursor:pointer;">
      <div class="product-img-wrap">
        <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/400x300?text=Product'"/>
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
        <div class="product-overlay">
          <button class="quick-add-btn" onclick="event.stopPropagation();addToCart(${product.id})" title="Add to Cart">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
            Add to Cart
          </button>
        </div>
      </div>
      <div class="product-info">
        <p class="product-category">${product.category}</p>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-rating">${stars}<span class="review-count">(${product.reviews.toLocaleString()})</span></div>
        <div class="product-price-row">
          <span class="product-price">₹${product.price.toLocaleString()}</span>
          <span class="product-original">₹${product.originalPrice.toLocaleString()}</span>
          <span class="product-discount">${product.discount}% off</span>
        </div>
      </div>
    </div>`;
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  let s = '';
  for (let i = 0; i < full; i++) s += '★';
  if (half) s += '½';
  for (let i = full + half; i < 5; i++) s += '☆';
  return `<span class="stars">${s}</span><span class="rating-num">${rating}</span>`;
}

// --- SCROLL ANIMATIONS ---
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-in, .slide-up, .slide-left, .slide-right').forEach(el => observer.observe(el));
}

// --- NAVBAR SCROLL EFFECT ---
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// --- MOBILE MENU ---
function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const menu = document.getElementById('mobileMenu');
  if (!toggle || !menu) return;
  toggle.addEventListener('click', () => {
    menu.classList.toggle('open');
    toggle.innerHTML = menu.classList.contains('open')
      ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
      : '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
  });
}

// --- INIT ---
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  initScrollAnimations();
  initNavbar();
  initMobileMenu();
});
