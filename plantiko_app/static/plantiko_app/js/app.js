/* ==========================================================================
   PLANTIKO — Plantiko E-Commerce Core Application Logic
   ========================================================================== */

// --- 1. Product Catalog Data ---
const PRODUCTS = [
  {
    id: 'pk-monstera-01',
    name: 'Floating Monstera Deliciosa',
    category: 'indoor',
    price: 189.00,
    rating: 4.98,
    reviewsCount: 142,
    image: 'https://m.media-amazon.com/images/I/61RSHZPZ30L._AC_UF1000,1000_QL80_.jpg',
    badge: 'Zero-G MagLev',
    light: 'bright',
    water: 'auto',
    pet: 'any',
    dimensions: '35cm x 35cm x 45cm',
    levitationStability: '99.9% Quantum Lock',
    description: 'The iconic Swiss Cheese plant engineered with micro-repulsion magnets for continuous mid-air levitation.',
    isActive: true,
    status: 'active'
  },
  {
    id: 'pk-succulent-02',
    name: 'Zero-Gravity Echeveria Duo',
    category: 'succulents',
    price: 89.00,
    rating: 4.92,
    reviewsCount: 88,
    image: 'https://i.etsystatic.com/30799278/r/il/69ff4e/5871733852/il_570xN.5871733852_ctko.jpg',
    badge: 'Pet Safe',
    light: 'direct',
    water: 'monthly',
    pet: 'safe',
    dimensions: '18cm x 18cm x 15cm',
    levitationStability: '99.8% Quantum Lock',
    description: 'Symmetrical geometric rosettes floating over an obsidian matte base. Drought-tolerant and pet-friendly.',
    isActive: true,
    status: 'active'
  },
  {
    id: 'pk-orchid-03',
    name: 'Orbital Phalaenopsis Orchid',
    category: 'flowering',
    price: 149.00,
    rating: 4.95,
    reviewsCount: 110,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqrBy6FpHjVdDHNe8jieNvip6lpJ3Pex52kiJ6IqgNIH7-fImJ-WmbYNk&s=10',
    badge: 'Zero-G MagLev',
    light: 'bright',
    water: 'weekly',
    pet: 'safe',
    dimensions: '25cm x 25cm x 40cm',
    levitationStability: '99.9% Quantum Lock',
    description: 'Delicate cascading violet orchids suspended in perpetual balance. Includes automated misting base.',
    isActive: true,
    status: 'active'
  },
  {
    id: 'pk-bonsai-04',
    name: 'Kyoto Juniper Anti-Grav Bonsai',
    category: 'bonsai',
    price: 229.00,
    rating: 4.99,
    reviewsCount: 204,
    image: 'https://i.etsystatic.com/36859502/r/il/bd4ec9/4351712661/il_fullxfull.4351712661_h1tq.jpg',
    badge: 'Masterpiece',
    light: 'bright',
    water: 'weekly',
    pet: 'any',
    dimensions: '30cm x 30cm x 35cm',
    levitationStability: '99.99% Quantum Lock',
    description: '25-year cultured Japanese juniper trained over natural lava rock, floating effortlessly in peaceful 360-degree rotation.',
    isActive: true,
    status: 'active'
  },
  {
    id: 'pk-smartpot-05',
    name: 'Money Plant',
    category: 'indoor',
    price: 119.00,
    rating: 4.88,
    reviewsCount: 76,
    image: 'https://i.pinimg.com/736x/4a/0b/9c/4a0b9c53067b00ff072e6d4abc0a27d3.jpg',
    badge: 'Smart Hydration',
    light: 'low',
    water: 'auto',
    pet: 'safe',
    dimensions: '22cm x 22cm x 8cm',
    levitationStability: 'Universal Base',
    description: 'Proprietary levitation platform with wireless inductive soil charging and real-time biometric nutrient tracking.',
    isActive: true,
    status: 'active'
  },
  {
    id: 'pk-mist-06',
    name: 'Bio-Nutrient Levitating Mist',
    category: 'care',
    price: 34.00,
    rating: 4.85,
    reviewsCount: 52,
    image: 'assets/mist_spray.png',
    badge: 'FloraCare',
    light: 'low',
    water: 'auto',
    pet: 'safe',
    dimensions: '8cm x 8cm x 20cm',
    levitationStability: 'N/A',
    description: 'Enriched mist infused with trace ocean minerals, nitrogen, and foliage shine boosters for levitating plant health.',
    isActive: true,
    status: 'active'
  },
  {
    id: 'pk-gardener-bonsai-99',
    name: 'Chinise Bot Plant',
    category: 'indoor',
    price: 299.00,
    rating: 5.0,
    reviewsCount: 0,
    image: 'https://plantorbit.com/cdn/shop/files/Chinese_Bot_Plant.webp?v=1786351365',
    badge: 'Gardener Selection',
    light: 'bright',
    water: 'auto',
    pet: 'any',
    dimensions: '30cm x 30cm',
    levitationStability: '99.9% Lock',
    description: 'Hand-sculpted zero-gravity Chinese Bot Plant (Chinise Bot Plant) with bio-magnetic levitation pedestal.',
    isActive: true,
    status: 'active'
  },
  {
    id: 'pk-rubber-07',
    name: 'Rubber Plant',
    category: 'indoor',
    price: 279.50,
    rating: 5.0,
    reviewsCount: 0,
    image: 'https://cdn.commmerce.com/uploads/pasumai-thottakalai-1/productImages/full/17113815426908rubber-plant-tall-inntinn-in-1-26730300965021.jpg',
    badge: 'MagLev Deluxe',
    light: 'bright',
    water: 'auto',
    pet: 'any',
    dimensions: '30cm x 30cm',
    levitationStability: '99.9% Lock',
    description: 'Premium zero-gravity Rubber Plant floating smoothly above a Zen pedestal.',
    isActive: true,
    status: 'active'
  }
];

// --- 2. Application State ---
let state = {
  cart: JSON.parse(localStorage.getItem('plantiko_cart') || localStorage.getItem('plantkart_cart') || '[]'),
  wishlist: new Set(JSON.parse(localStorage.getItem('plantiko_wishlist') || localStorage.getItem('plantkart_wishlist') || '[]')),
  orders: JSON.parse(localStorage.getItem('plantiko_orders') || localStorage.getItem('plantkart_orders') || '[]'),
  user: JSON.parse(localStorage.getItem('plantiko_user') || localStorage.getItem('plantkart_user') || 'null'),
  gardens: JSON.parse(localStorage.getItem('plantiko_gardens') || localStorage.getItem('plantkart_gardens') || JSON.stringify([
    { id: 'g-plantiko-01', name: 'Plantiko Bio-Garden', owner: 'Master Kenji (Admin & Gardener)', location: 'Kyoto Bio-Dome, Central Grid', specialty: 'Zero-G Botanicals, Bonsai & Levitating Foliage', totalSales: 1450.00, plantsCount: 5 }
  ])),
  usersList: JSON.parse(localStorage.getItem('plantiko_users_list') || localStorage.getItem('plantkart_users_list') || JSON.stringify([
    { username: 'alex', password: 'user', name: 'Alex Rivera', email: 'alex@plantiko.com', role: 'customer', gardenId: '', points: 1450, status: 'Active Customer' },
    { username: 'admin@plantiko.in', password: 'admin', name: 'Master Kenji (Admin & Gardener)', email: 'admin@plantiko.in', role: 'admin', gardenId: 'g-plantiko-01', points: 9999, status: 'Admin & Gardener Active' },
    { username: 'garden@plantiko.in', password: 'garden', name: 'Master Kenji (Admin & Gardener)', email: 'garden@plantiko.in', role: 'admin', gardenId: 'g-plantiko-01', points: 9999, status: 'Admin & Gardener Active' },
    { username: 'edwin', password: 'Edwin@1234', name: 'Edwin', email: 'edwin@plantiko.com', role: 'customer', gardenId: '', points: 100, status: 'active' },
    { username: 'jane@example.com', password: 'mypassword123', name: 'Jane Doe', email: 'jane@example.com', role: 'customer', gardenId: '', points: 100, status: 'active' },
    { username: 'botanist_user', password: 'securepass123', name: 'Dr. Flora Botanist', email: '', role: 'customer', gardenId: '', points: 100, status: 'active' },
    { username: 'Test User', password: 'mypassword', name: 'Test User', email: 'testuser@example.com', role: 'customer', gardenId: '', points: 100, status: 'active' }
  ])),
  category: 'all',
  sortBy: 'featured',
  searchQuery: '',
  appliedPromo: null,
  paymentMethod: 'upi',
  gardenerPlantFilter: 'all',
  adminPlantFilter: 'all',
  pendingDeactivateId: null
};

function getStatusTagClass(status) {
  if (!status) return 'pending';
  const s = status.toLowerCase();
  if (s.includes('delivered')) return 'delivered';
  if (s.includes('shipped') || s.includes('transit')) return 'shipped';
  if (s.includes('packed')) return 'packed';
  return 'pending';
}

function getOrderStageIndex(status) {
  if (!status) return 1;
  const s = status.toLowerCase();
  if (s.includes('delivered')) return 4;
  if (s.includes('shipped') || s.includes('transit') || s.includes('accepted')) return 3;
  if (s.includes('packed')) return 2;
  return 1; // Placed / Pending
}

// Default sample orders if none exist
state.orders = state.orders || [];
localStorage.setItem('plantiko_orders', JSON.stringify(state.orders));


// --- 3. DOM Elements ---
const productGrid = document.getElementById('product-grid');
const resultsCount = document.getElementById('results-count');
const searchInput = document.getElementById('search-input');
const searchClear = document.getElementById('search-clear');
const searchSuggestions = document.getElementById('search-suggestions');
const sortSelect = document.getElementById('sort-select');
const categoryPills = document.getElementById('category-pills');

const cartBtn = document.getElementById('cart-btn');
const cartCountBadge = document.getElementById('cart-count');
const cartDrawer = document.getElementById('cart-drawer');
const cartClose = document.getElementById('cart-close');
const cartItemsContainer = document.getElementById('cart-items');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartShipping = document.getElementById('cart-shipping');
const cartDiscount = document.getElementById('cart-discount');
const cartTotal = document.getElementById('cart-total');
const discountRow = document.getElementById('discount-row');
const meterProgress = document.getElementById('meter-progress');
const meterText = document.getElementById('meter-text');
const drawerCartCount = document.getElementById('drawer-cart-count');

const wishlistBtn = document.getElementById('wishlist-btn');
const wishlistCountBadge = document.getElementById('wishlist-count');
const wishlistModal = document.getElementById('wishlist-modal');
const wishlistClose = document.getElementById('wishlist-close');
const wishlistItemsContainer = document.getElementById('wishlist-items');

const profileBtn = document.getElementById('profile-btn');
const profileModal = document.getElementById('profile-modal');
const profileClose = document.getElementById('profile-close');

const loginNavBtn = document.getElementById('login-nav-btn');
const logoutNavBtn = document.getElementById('logout-nav-btn');
const navLogoutBtn = document.getElementById('nav-logout-btn');
const authActiveUserCard = document.getElementById('auth-active-user-card');
const userNavLabel = document.getElementById('user-nav-label');
const navGardenerLink = document.getElementById('nav-gardener-link');
const navAdminLink = document.getElementById('nav-admin-link');

const entryGateModal = document.getElementById('entry-gate-modal');
const loginModal = document.getElementById('login-modal');
const loginClose = document.getElementById('login-close');

const gardenerModal = document.getElementById('gardener-modal');
const gardenerClose = document.getElementById('gardener-close');

const adminModal = document.getElementById('admin-modal');
const adminClose = document.getElementById('admin-close');

const quickviewModal = document.getElementById('quickview-modal');
const quickviewClose = document.getElementById('quickview-close');
const quickviewContent = document.getElementById('quickview-content');

const checkoutBtn = document.getElementById('checkout-btn');
const checkoutModal = document.getElementById('checkout-modal');
const checkoutClose = document.getElementById('checkout-close');
const checkoutFinishBtn = document.getElementById('checkout-finish-btn');

const navOrdersLink = document.getElementById('nav-orders-link');
const navOrdersCount = document.getElementById('nav-orders-count');
const customerOrdersModal = document.getElementById('customer-orders-modal');
const customerOrdersClose = document.getElementById('customer-orders-close');
const checkoutTrackBtn = document.getElementById('checkout-track-btn');
let selectedCustomerOrderId = null;
let customerOrderPollTimer = null;

const demoVideoBtn = document.getElementById('demo-video-btn');
const videoModal = document.getElementById('video-modal');
const videoClose = document.getElementById('video-close');

const toastContainer = document.getElementById('toast-container');
const quizRecommendedCard = document.getElementById('quiz-recommended-card');
const API_BASE = window.location.origin + '/api';

function resolveImage(img) {
  if (!img) return '/static/plantiko_app/assets/monstera.png';
  if (img.startsWith('http://') || img.startsWith('https://')) return img;
  if (img.startsWith('/')) return img;
  if (img.startsWith('static/')) return '/' + img;
  return '/static/plantiko_app/' + img;
}


// --- 4. Initialization & API Synchronization ---
document.addEventListener('DOMContentLoaded', async () => {
  initParticlesCanvas();
  await checkActiveSession();
  await syncDatabaseWithAPI();
  renderProducts();
  updateCartUI();
  updateWishlistUI();
  updateUserNavUI();
  initParallaxEffect();
  initQuizLogic();
  setupEventListeners();
  handleInitialUrlNavigation();

  if (window.lucide) {
    window.lucide.createIcons();
  }
});

async function checkActiveSession() {
  try {
    const res = await fetch(`${API_BASE}/auth/me`);
    if (res.ok) {
      const data = await res.json();
      if (data.authenticated && data.user) {
        state.user = data.user;
        localStorage.setItem('plantiko_user', JSON.stringify(state.user));
        return;
      }
    }
  } catch (e) {}

  state.user = null;
  localStorage.removeItem('plantiko_user');
  localStorage.removeItem('plantkart_user');
}

async function syncDatabaseWithAPI() {
  try {
    const res = await fetch(`${API_BASE}/products`);
    if (res.ok) {
      const data = await res.json();
      if (data && data.length > 0) {
        PRODUCTS.length = 0;
        PRODUCTS.push(...data);
        renderProducts();
      }
    }
  } catch (e) {
    console.log('Backend API offline. Operating in local DB mode.');
  }

  try {
    const resOrd = await fetch(`${API_BASE}/orders`);
    if (resOrd.ok) {
      const ordersData = await resOrd.json();
      if (ordersData && ordersData.length > 0) {
        state.orders = ordersData;
      }
    }
  } catch (e) {}

  try {
    const resUsers = await fetch(`${API_BASE}/users`);
    if (resUsers.ok) {
      const usersData = await resUsers.json();
      if (usersData && usersData.length > 0) {
        state.usersList = usersData;
      }
    }
  } catch (e) {}

  if (state.user) {
    try {
      const resWish = await fetch(`${API_BASE}/wishlist`);
      if (resWish.ok) {
        const wishData = await resWish.json();
        if (Array.isArray(wishData)) {
          const ids = wishData.map(item => typeof item === 'object' ? item.id : item).filter(Boolean);
          state.wishlist = new Set(ids);
          localStorage.setItem('plantiko_wishlist', JSON.stringify(Array.from(state.wishlist)));
          updateWishlistUI();
        }
      }
    } catch (e) {}
  }

  updateNavOrdersCount();
}

// --- 5. Background Canvas Particle & Floating Leaf System ---
function initParticlesCanvas() {
  const canvas = document.getElementById('bg-particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const numParticles = 40;
  const leaves = [];
  const numLeaves = 15;

  for (let i = 0; i < numParticles; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 3 + 1,
      speedY: Math.random() * 0.6 + 0.2,
      opacity: Math.random() * 0.6 + 0.2
    });
  }

  for (let j = 0; j < numLeaves; j++) {
    leaves.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 10 + 8,
      speedY: Math.random() * 0.8 + 0.3,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.02,
      opacity: Math.random() * 0.35 + 0.15
    });
  }

  function drawLeaf(x, y, size, rotation, opacity) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.bezierCurveTo(size * 0.8, -size * 0.5, size * 0.8, size * 0.5, 0, size);
    ctx.bezierCurveTo(-size * 0.8, size * 0.5, -size * 0.8, -size * 0.5, 0, -size);
    ctx.fillStyle = `rgba(0, 245, 155, ${opacity})`;
    ctx.fill();
    ctx.restore();
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach(p => {
      p.y -= p.speedY;
      p.x += Math.sin(p.y * 0.01) * 0.3;
      if (p.y < 0) {
        p.y = height + 10;
        p.x = Math.random() * width;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 245, 155, ${p.opacity})`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = '#00f59b';
      ctx.fill();
    });

    leaves.forEach(l => {
      l.y -= l.speedY;
      l.x += Math.sin(l.y * 0.008) * 0.6;
      l.rotation += l.rotSpeed;

      if (l.y < -20) {
        l.y = height + 20;
        l.x = Math.random() * width;
      }

      drawLeaf(l.x, l.y, l.size, l.rotation, l.opacity);
    });

    requestAnimationFrame(animate);
  }

  animate();
}

// --- Category & Sort Helpers ---
function matchesCategory(productCategory, selectedCategory) {
  if (!selectedCategory || selectedCategory === 'all') return true;
  const prodCat = (productCategory || '').toLowerCase().trim();
  const selCat = selectedCategory.toLowerCase().trim();

  if (prodCat === selCat) return true;

  // Outdoor & Bonsai synonyms
  if ((selCat === 'outdoor' || selCat === 'bonsai') && (prodCat === 'outdoor' || prodCat === 'bonsai')) {
    return true;
  }

  // Care & Accessories synonyms
  if ((selCat === 'accessories' || selCat === 'care') && (prodCat === 'accessories' || prodCat === 'care' || prodCat === 'mist')) {
    return true;
  }

  // Smart Pots & Bases synonyms
  if ((selCat === 'pots' || selCat === 'bases') && (prodCat === 'pots' || prodCat === 'bases' || prodCat === 'smartpot')) {
    return true;
  }

  return false;
}
window.matchesCategory = matchesCategory;

function selectCategory(category) {
  state.category = category || 'all';
  const pills = document.querySelectorAll('.cat-pill');
  if (pills && pills.length > 0) {
    pills.forEach(p => {
      if (p.dataset.category === state.category) {
        p.classList.add('active');
      } else {
        p.classList.remove('active');
      }
    });
  }
  renderProducts();
}
window.selectCategory = selectCategory;

function handleSortChange(sortVal) {
  state.sortBy = sortVal || 'featured';
  const sortEl = document.getElementById('sort-select');
  if (sortEl && sortEl.value !== state.sortBy) {
    sortEl.value = state.sortBy;
  }
  renderProducts();
}
window.handleSortChange = handleSortChange;

// --- 6. Render Product Grid ---
function renderProducts() {
  if (!productGrid) return;

  let filtered = PRODUCTS.filter(p => {
    // Hide deactivated plants from the customer-facing catalog
    if (p.isActive === false || p.status === 'deactivated' || p.is_active === false) return false;

    const matchCat = matchesCategory(p.category, state.category);

    const nameStr = (p.name || '').toLowerCase();
    const descStr = (p.description || '').toLowerCase();
    const catStr = (p.category || '').toLowerCase();
    const qStr = (state.searchQuery || '').toLowerCase().trim();
    const matchSearch = !qStr || nameStr.includes(qStr) || descStr.includes(qStr) || catStr.includes(qStr);

    return matchCat && matchSearch;
  });

  if (state.sortBy === 'price-low') {
    filtered.sort((a, b) => Number(a.price || 0) - Number(b.price || 0));
  } else if (state.sortBy === 'price-high') {
    filtered.sort((a, b) => Number(b.price || 0) - Number(a.price || 0));
  } else if (state.sortBy === 'rating') {
    filtered.sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0));
  } else if (state.sortBy === 'featured') {
    filtered.sort((a, b) => Number(b.reviewsCount || 0) - Number(a.reviewsCount || 0));
  }

  if (resultsCount) {
    resultsCount.textContent = `Showing ${filtered.length} zero-gravity products`;
  }

  if (filtered.length === 0) {
    productGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 60px 0;">
        <i data-lucide="search-x" style="width: 48px; height: 48px; color: var(--primary-emerald); margin-bottom: 16px;"></i>
        <h3>No Levitating Botanicals Found</h3>
        <p style="color: var(--text-muted);">Try adjusting your search filters or browse other categories.</p>
      </div>
    `;
    if (window.lucide) window.lucide.createIcons();
    return;
  }

  productGrid.innerHTML = filtered.map(p => {
    const isWish = state.wishlist.has(p.id);
    const priceNum = Number(p.price || 0);
    const isOutOfStock = p.stock !== undefined && Number(p.stock) <= 0;
    return `
      <div class="product-card ${isOutOfStock ? 'is-out-of-stock' : ''}" data-id="${p.id}">
        <div class="card-badge-group">
          ${isOutOfStock ? '<span class="tag-badge out-of-stock">Out of Stock</span>' : ''}
          <span class="tag-badge maglev">${p.badge || 'Zero-G MagLev'}</span>
          ${p.pet === 'safe' ? '<span class="tag-badge petsafe">Pet Safe</span>' : ''}
        </div>

        <button class="wishlist-toggle ${isWish ? 'active' : ''}" data-id="${p.id}" onclick="event.stopPropagation(); toggleWishlist('${p.id}', true);" title="Save to wishlist">
          <i data-lucide="heart" ${isWish ? 'fill="currentColor"' : ''}></i>
        </button>

        <div class="product-img-box" onclick="openQuickView('${p.id}')">
          <img src="${resolveImage(p.image)}" alt="${p.name}" loading="lazy" />
          <div class="card-shadow-ellipse"></div>
        </div>

        <div class="product-info">
          <span class="product-category">${p.category}</span>
          <h3 class="product-title" onclick="openQuickView('${p.id}')" style="cursor:pointer;">${p.name}</h3>
          
          <div class="product-rating">
            <span class="stars-text">★★★★★</span>
            <span>${p.rating || 5.0} (${p.reviewsCount || 0})</span>
          </div>

          <div class="product-footer">
            <span class="price-tag">$${priceNum.toFixed(2)}</span>
            ${isOutOfStock ? `
              <button class="add-cart-btn disabled out-of-stock" disabled title="This plant is currently out of stock">
                <i data-lucide="slash"></i>
                <span>Out of Stock</span>
              </button>
            ` : `
              <button class="add-cart-btn" onclick="addToCart('${p.id}')">
                <i data-lucide="plus"></i>
                <span>Add to Cart</span>
              </button>
            `}
          </div>
        </div>
      </div>
    `;
  }).join('');

  if (window.lucide) window.lucide.createIcons();
}

// --- 7. Cart Operations ---
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return false;

  if (product.isActive === false || product.status === 'deactivated') {
    showToast(`<strong>${product.name}</strong> is currently deactivated and unavailable for ordering.`);
    return false;
  }

  const currentStock = product.stock !== undefined ? Number(product.stock) : 10;
  if (currentStock <= 0) {
    showToast(`Sorry, <strong>${product.name}</strong> is currently out of stock.`);
    return false;
  }

  const existingItem = state.cart.find(item => item.product.id === productId);
  if (existingItem) {
    if (existingItem.quantity >= currentStock) {
      showToast(`Cannot add more. Only <strong>${currentStock}</strong> units of <strong>${product.name}</strong> available in stock.`);
      return false;
    }
    existingItem.quantity += 1;
  } else {
    state.cart.push({ product, quantity: 1 });
  }

  saveCart();
  updateCartUI();
  showToast(`Added <strong>${product.name}</strong> to your Indoor Cart`);

  cartBtn.style.transform = 'scale(1.25)';
  setTimeout(() => { cartBtn.style.transform = 'none'; }, 200);
  return true;
}

function updateCartQuantity(productId, delta) {
  const item = state.cart.find(i => i.product.id === productId);
  if (!item) return;

  const product = PRODUCTS.find(p => p.id === productId) || item.product;
  const currentStock = product.stock !== undefined ? Number(product.stock) : 10;

  if (delta > 0 && item.quantity >= currentStock) {
    showToast(`Cannot add more. Only <strong>${currentStock}</strong> units of <strong>${product.name}</strong> available in stock.`);
    return;
  }

  item.quantity += delta;
  if (item.quantity <= 0) {
    state.cart = state.cart.filter(i => i.product.id !== productId);
  }

  saveCart();
  updateCartUI();
}

function saveCart() {
  const key = state.user ? `plantiko_cart_${state.user.username}` : 'plantiko_cart';
  localStorage.setItem(key, JSON.stringify(state.cart));
}

function updateCartUI() {
  const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCountBadge.textContent = totalItems;
  drawerCartCount.textContent = `${totalItems} items`;

  if (state.cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div style="text-align: center; padding: 40px 0; color: var(--text-muted);">
        <i data-lucide="shopping-bag" style="width: 48px; height: 48px; opacity: 0.5; margin-bottom: 12px;"></i>
        <p>Your Indoor cart is currently empty.</p>
      </div>
    `;
  } else {
    cartItemsContainer.innerHTML = state.cart.map(item => `
      <div class="cart-item">
        <img src="${resolveImage(item.product.image)}" alt="${item.product.name}" />
        <div class="cart-item-details">
          <div class="cart-item-title">${item.product.name}</div>
          <div class="cart-item-price">$${item.product.price.toFixed(2)}</div>
          <div class="qty-controls">
            <button class="qty-btn" onclick="updateCartQuantity('${item.product.id}', -1)">-</button>
            <span>${item.quantity}</span>
            <button class="qty-btn" onclick="updateCartQuantity('${item.product.id}', 1)">+</button>
          </div>
        </div>
        <button class="cart-remove-btn" onclick="updateCartQuantity('${item.product.id}', -${item.quantity})" title="Remove item">
          <i data-lucide="trash-2"></i>
        </button>
      </div>
    `).join('');
  }

  const subtotal = state.cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const isFreeShipping = subtotal >= 99 || subtotal === 0;
  const shippingFee = isFreeShipping ? 0 : 15.00;
  let discount = 0;

  if (state.appliedPromo === 'ANTIGRAVITY10' || state.appliedPromo === 'PLANTIKO10') {
    discount = subtotal * 0.10;
    discountRow.classList.remove('hidden');
  } else {
    discountRow.classList.add('hidden');
  }

  const total = Math.max(0, subtotal - discount + shippingFee);

  cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
  cartShipping.textContent = isFreeShipping ? 'FREE' : `$${shippingFee.toFixed(2)}`;
  cartDiscount.textContent = `-$${discount.toFixed(2)}`;
  cartTotal.textContent = `$${total.toFixed(2)}`;

  const neededForFree = Math.max(0, 99 - subtotal);
  if (isFreeShipping || subtotal === 0) {
    meterText.textContent = subtotal === 0 ? 'Add $99 for Free Indoor Delivery' : '🎉 You qualify for FREE Indoor Delivery!';
    meterProgress.style.width = subtotal === 0 ? '0%' : '100%';
  } else {
    meterText.textContent = `Add $${neededForFree.toFixed(2)} more for Free Indoor Shipping`;
    meterProgress.style.width = `${Math.min(100, (subtotal / 99) * 100)}%`;
  }

  if (window.lucide) window.lucide.createIcons();
}

// --- 8. Wishlist Operations ---
function openWishlistModal() {
  updateWishlistUI();
  if (wishlistModal) {
    wishlistModal.classList.remove('hidden');
  }
}

async function toggleWishlist(productId, openDrawer = true) {
  if (!state.wishlist.has(productId)) {
    state.wishlist.add(productId);
    showToast('Saved to your Wishlist ❤️');
    if (state.user) {
      try {
        await fetch(`${API_BASE}/wishlist`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ productId: productId })
        });
      } catch (e) {}
    }
  } else {
    showToast('Item is in your Wishlist ❤️');
  }

  localStorage.setItem('plantiko_wishlist', JSON.stringify(Array.from(state.wishlist)));
  updateWishlistUI();
  renderProducts();

  if (openDrawer) {
    if (quickviewModal && !quickviewModal.classList.contains('hidden')) {
      quickviewModal.classList.add('hidden');
    }
    openWishlistModal();
  }
}

async function removeFromWishlist(productId) {
  if (state.wishlist.has(productId)) {
    state.wishlist.delete(productId);
    showToast('Removed from wishlist');
    if (state.user) {
      try {
        await fetch(`${API_BASE}/wishlist/${productId}`, { method: 'DELETE' });
      } catch (e) {}
    }
    localStorage.setItem('plantiko_wishlist', JSON.stringify(Array.from(state.wishlist)));
    updateWishlistUI();
    renderProducts();
  }
}

function moveToCartFromWishlist(productId) {
  const added = addToCart(productId);
  if (added !== false && state.wishlist.has(productId)) {
    state.wishlist.delete(productId);
    try {
      fetch(`${API_BASE}/wishlist/${productId}`, { method: 'DELETE' });
    } catch (e) {}
    localStorage.setItem('plantiko_wishlist', JSON.stringify(Array.from(state.wishlist)));
    updateWishlistUI();
    renderProducts();
  }
}

function updateWishlistUI() {
  if (wishlistCountBadge) wishlistCountBadge.textContent = state.wishlist.size;
  const drawerWishCount = document.getElementById('drawer-wish-count');
  if (drawerWishCount) drawerWishCount.textContent = `${state.wishlist.size} saved`;

  const wishListArray = Array.from(state.wishlist).map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);

  if (wishListArray.length === 0) {
    wishlistItemsContainer.innerHTML = `
      <div style="text-align: center; padding: 40px 0; color: var(--text-muted);">
        <i data-lucide="heart" style="width: 48px; height: 48px; opacity: 0.5; margin-bottom: 12px;"></i>
        <p>No saved plants in your wishlist yet.</p>
      </div>
    `;
  } else {
    wishlistItemsContainer.innerHTML = wishListArray.map(item => {
      const isOutOfStock = item.stock !== undefined && Number(item.stock) <= 0;
      return `
      <div class="cart-item">
        <img src="${resolveImage(item.image)}" alt="${item.name}" />
        <div class="cart-item-details">
          <div class="cart-item-title">
            ${item.name}
            ${isOutOfStock ? '<span class="tag-badge out-of-stock" style="font-size:0.7rem; padding: 2px 6px; margin-left:6px;">Out of Stock</span>' : ''}
          </div>
          <div class="cart-item-price">$${item.price.toFixed(2)}</div>
        </div>
        <div style="display: flex; gap: 8px; align-items: center;">
          ${isOutOfStock ? `
            <button class="add-cart-btn disabled out-of-stock" disabled title="This plant is currently out of stock" style="font-size:0.8rem; padding: 6px 10px;">
              Out of Stock
            </button>
          ` : `
            <button class="add-cart-btn" onclick="moveToCartFromWishlist('${item.id}')" title="Move to Cart">
              <i data-lucide="shopping-bag"></i> Move to Cart
            </button>
          `}
          <button class="icon-btn" onclick="removeFromWishlist('${item.id}')" title="Remove from wishlist" style="color: #ef4444;">
            <i data-lucide="trash-2"></i>
          </button>
        </div>
      </div>
    `;
    }).join('');
  }

  if (window.lucide) window.lucide.createIcons();
}

// --- 9. Checkout & Multi-Payment Module ---
function openCheckoutModal() {
  if (!state.user) {
    showToast('Please log in as a Customer to proceed to checkout.');
    selectGateRole('customer', 'login');
    return;
  }

  if (state.user.role === 'gardener' || state.user.role === 'admin') {
    showToast('Gardeners cannot place customer orders. Please log in with a Customer account.');
    return;
  }

  if (state.cart.length === 0) {
    showToast('Your cart is empty! Add plants to proceed.');
    return;
  }

  cartDrawer.classList.add('hidden');
  document.getElementById('checkout-form-view').classList.remove('hidden');
  document.getElementById('checkout-success-view').classList.add('hidden');
  checkoutModal.classList.remove('hidden');

  if (state.user) {
    document.getElementById('co-name').value = state.user.name || '';
    document.getElementById('co-phone').value = state.user.phone || '';
    document.getElementById('co-address').value = state.user.address || '';
  }

  const itemsContainer = document.getElementById('checkout-items-list');
  itemsContainer.innerHTML = state.cart.map(item => `
    <div class="co-mini-item">
      <img src="${resolveImage(item.product.image)}" alt="${item.product.name}" />
      <div class="co-mini-info">
        <strong>${item.product.name}</strong>
        <div>Qty: ${item.quantity}</div>
      </div>
      <div class="co-mini-price">$${(item.product.price * item.quantity).toFixed(2)}</div>
    </div>
  `).join('');

  const subtotal = state.cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const isFreeShipping = subtotal >= 99;
  const shippingFee = isFreeShipping ? 0 : 15.00;
  let discount = 0;

  if (state.appliedPromo === 'ANTIGRAVITY10' || state.appliedPromo === 'PLANTIKO10') {
    discount = subtotal * 0.10;
    document.getElementById('co-discount-row').classList.remove('hidden');
  } else {
    document.getElementById('co-discount-row').classList.add('hidden');
  }

  const total = Math.max(0, subtotal - discount + shippingFee);

  document.getElementById('co-subtotal').textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById('co-shipping').textContent = isFreeShipping ? 'FREE' : `$${shippingFee.toFixed(2)}`;
  document.getElementById('co-discount').textContent = `-$${discount.toFixed(2)}`;
  document.getElementById('co-total').textContent = `$${total.toFixed(2)}`;

  if (window.lucide) window.lucide.createIcons();
}

async function submitOrder() {
  if (state.cart.length === 0) {
    showToast('Cart is empty. Add plants to submit order.');
    return;
  }

  const name = document.getElementById('co-name').value.trim();
  const phone = document.getElementById('co-phone').value.trim();
  const address = document.getElementById('co-address').value.trim();
  const city = document.getElementById('co-city').value.trim();
  const zip = document.getElementById('co-zip').value.trim();

  if (!name || !phone || !address || !city || !zip) {
    showToast('Please fill in all required delivery address fields');
    return;
  }

  const upiId = document.getElementById('co-upi-id')?.value.trim() || 'alex@okaxis';
  const cardNum = document.getElementById('co-card-num')?.value.trim() || '4532 •••• •••• 8912';

  const subtotal = state.cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const isFreeShipping = subtotal >= 99;
  const shippingFee = isFreeShipping ? 0 : 15.00;
  let discount = (state.appliedPromo === 'ANTIGRAVITY10' || state.appliedPromo === 'PLANTIKO10') ? subtotal * 0.10 : 0;
  const total = Math.max(0, subtotal - discount + shippingFee);

  const orderRef = '#PK-MAGLEV-' + Math.floor(1000 + Math.random() * 9000);
  const txnRef = 'TXN-' + state.paymentMethod.toUpperCase() + '-' + Math.floor(10000000 + Math.random() * 90000000);

  let payDetails = 'Instant Indoor Payment';
  if (state.paymentMethod === 'upi') {
    payDetails = `VPA: ${upiId} | Instant UPI Verification`;
  } else if (state.paymentMethod === 'card') {
    payDetails = `Card: ${cardNum.slice(-4) ? '•••• ' + cardNum.slice(-4) : '•••• 8912'} | Visa/Mastercard`;
  } else if (state.paymentMethod === 'cod') {
    payDetails = 'Cash / UPI Scan on Delivery';
  }

  const payStatus = state.paymentMethod === 'cod' ? 'PENDING COD COLLECTION' : 'PAID & VERIFIED';

  const firstCartItem = state.cart[0]?.product;

  const orderPayload = {
    id: orderRef,
    date: new Date().toISOString().split('T')[0],
    customerUsername: state.user ? state.user.username : '',
    customer: name,
    customerPhone: phone,
    gardenId: firstCartItem?.gardenId || 'g-plantiko-01',
    gardenName: firstCartItem?.gardenName || 'Plantiko Bio-Garden',
    gardenerName: firstCartItem?.gardenerName || 'Master Kenji',
    productName: state.cart.map(i => `${i.product.name} (x${i.quantity})`).join(', '),
    address: `${address}, ${city} (${zip})`,
    subtotal: subtotal,
    shippingFee: shippingFee,
    discount: discount,
    total: total,
    itemsCount: state.cart.reduce((s, i) => s + i.quantity, 0),
    paymentMethod: state.paymentMethod.toUpperCase(),
    paymentDetails: payDetails,
    paymentStatus: payStatus,
    transactionRef: txnRef,
    status: 'Order Placed',
    items: state.cart.map(i => ({
      productId: i.product.id,
      productName: i.product.name,
      price: i.product.price,
      quantity: i.quantity
    }))
  };

  try {
    const res = await fetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderPayload)
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      showToast(`Order Submission Failed: ${errData.error || 'Failed to save order in database'}`);
      return;
    }

    const savedOrder = await res.json();
    state.orders.unshift(savedOrder);
    localStorage.setItem('plantiko_orders', JSON.stringify(state.orders));

    // Deduct stock in client-side PRODUCTS list
    if (orderPayload.items && orderPayload.items.length > 0) {
      orderPayload.items.forEach(item => {
        const prod = PRODUCTS.find(p => p.id === item.productId || (p.name && p.name.toLowerCase() === (item.productName || '').toLowerCase()));
        if (prod) {
          const cur = prod.stock !== undefined ? Number(prod.stock) : 10;
          prod.stock = Math.max(0, cur - Number(item.quantity || 1));
        }
      });
      renderProducts();
      if (typeof renderGardenerPortal === 'function') renderGardenerPortal();
      if (typeof renderAdminDashboard === 'function') renderAdminDashboard();
    }

    // Render Confirmation View ONLY AFTER successful database save
    document.getElementById('succ-order-ref').textContent = savedOrder.id || orderRef;
    document.getElementById('succ-order-details').innerHTML = `
      <div style="font-size: 0.9rem; line-height: 1.6;">
        <p><strong>Customer:</strong> ${name} (${phone})</p>
        <p><strong>Delivery Address:</strong> ${address}, ${city} - ${zip}</p>
        <p><strong>Payment Gateway:</strong> ${state.paymentMethod.toUpperCase()} (<span style="color: var(--primary-emerald);">${payStatus}</span>)</p>
        <p><strong>Payment Info:</strong> ${payDetails}</p>
        <p><strong>Transaction Ref:</strong> <code>${txnRef}</code></p>
        <p style="margin-top: 8px; font-size: 1.05rem; color: var(--primary-emerald);"><strong>Total Paid:</strong> $${total.toFixed(2)}</p>
      </div>
    `;

    // Reset cart ONLY upon success
    state.cart = [];
    saveCart();
    updateCartUI();

    // Switch to success view
    document.getElementById('checkout-form-view').classList.add('hidden');
    document.getElementById('checkout-success-view').classList.remove('hidden');
    showToast('Order placed successfully! Saved to database.');
  } catch (e) {
    showToast(`Order Submission Error: ${e.message || 'Network error'}`);
  }
}

// --- CSRF & Error Helpers ---
function getCsrfToken() {
  const cookieValue = document.cookie
    .split('; ')
    .find(row => row.startsWith('csrftoken='))
    ?.split('=')[1];
  if (cookieValue) return cookieValue;
  const inputEl = document.querySelector('input[name="csrfmiddlewaretoken"]');
  return inputEl ? inputEl.value : '';
}

function clearAuthErrors() {
  document.querySelectorAll('.field-error-msg').forEach(el => el.textContent = '');
  document.querySelectorAll('.form-error-banner').forEach(el => {
    el.textContent = '';
    el.classList.add('hidden');
  });
}

function displayFieldErrors(prefix, errors, generalMsg) {
  clearAuthErrors();
  const banner = document.getElementById(`err-${prefix}-general`);
  if (generalMsg && banner) {
    banner.textContent = generalMsg;
    banner.classList.remove('hidden');
  }

  if (errors) {
    for (const [field, messages] of Object.entries(errors)) {
      let targetId = `err-${prefix}-${field}`;
      if (prefix === 'reg' && field === 'confirm_password') targetId = 'err-reg-confirm-password';
      if (prefix === 'reg' && (field === 'date_of_birth' || field === 'dob')) targetId = 'err-reg-date_of_birth';
      if (prefix === 'login' && field === 'username') targetId = 'err-login-email';

      let fieldErrEl = document.getElementById(targetId);
      if (!fieldErrEl && prefix === 'reg' && (field === 'date_of_birth' || field === 'dob')) {
        fieldErrEl = document.getElementById('err-reg-dob');
      }
      if (fieldErrEl) {
        const msgText = Array.isArray(messages) ? messages.join(' ') : messages;
        fieldErrEl.textContent = msgText;
      }
    }
  }
}

// --- 10. Auth System (Login & Entry Gate) ---
function updateUserNavUI() {
  const customerView = document.getElementById('customer-view');
  const adminView = document.getElementById('admin-standalone-view');
  const customerNavItems = document.querySelectorAll('.customer-nav-item');
  const loginNavIcon = document.getElementById('login-nav-icon');

  if (!state.user) {
    if (customerView) customerView.classList.remove('hidden');
    if (adminView) adminView.classList.add('hidden');

    if (userNavLabel) userNavLabel.textContent = 'Login';
    if (loginNavIcon) loginNavIcon.setAttribute('data-lucide', 'log-in');
    if (navAdminLink) navAdminLink.classList.add('hidden');
    logoutNavBtn?.classList.add('hidden');

    if (entryGateModal && loginModal?.classList.contains('hidden')) {
      entryGateModal.classList.remove('hidden');
    }
    if (window.lucide) window.lucide.createIcons();
    return;
  }

  if (entryGateModal) entryGateModal.classList.add('hidden');

  if (state.user.role === 'admin' || state.user.role === 'gardener') {
    if (customerView) customerView.classList.add('hidden');
    if (adminView) adminView.classList.remove('hidden');

    customerNavItems.forEach(el => el.classList.add('hidden'));

    if (userNavLabel) userNavLabel.textContent = `${state.user.name.split(' ')[0]} (GARDENER)`;
    if (loginNavIcon) loginNavIcon.setAttribute('data-lucide', 'user');
    logoutNavBtn?.classList.remove('hidden');
    if (navAdminLink) navAdminLink.classList.remove('hidden');

    renderAdminDashboard();
  } else {
    if (customerView) customerView.classList.remove('hidden');
    if (adminView) adminView.classList.add('hidden');

    customerNavItems.forEach(el => el.classList.remove('hidden'));

    if (userNavLabel) userNavLabel.textContent = `${state.user.name.split(' ')[0]} (CUSTOMER)`;
    if (loginNavIcon) loginNavIcon.setAttribute('data-lucide', 'user');
    logoutNavBtn?.classList.remove('hidden');
    if (navAdminLink) navAdminLink.classList.add('hidden');
  }

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function openAuthTab(tab) {
  clearAuthErrors();
  const loginTab = document.getElementById('auth-tab-login');
  const regTab = document.getElementById('auth-tab-register');
  const loginPanel = document.getElementById('auth-panel-login');
  const regPanel = document.getElementById('auth-panel-register');

  if (tab === 'register') {
    if (loginTab) loginTab.classList.remove('active');
    if (regTab) regTab.classList.add('active');
    if (loginPanel) loginPanel.classList.add('hidden');
    if (regPanel) regPanel.classList.remove('hidden');
    try { window.history.pushState(null, '', '/register/'); } catch (e) {}
  } else {
    if (regTab) regTab.classList.remove('active');
    if (loginTab) loginTab.classList.add('active');
    if (regPanel) regPanel.classList.add('hidden');
    if (loginPanel) loginPanel.classList.remove('hidden');
    try { window.history.pushState(null, '', '/login/'); } catch (e) {}
  }
}
window.openAuthTab = openAuthTab;

function selectGateRole(role, mode = 'login') {
  clearAuthErrors();
  if (entryGateModal) entryGateModal.classList.add('hidden');
  if (loginModal) loginModal.classList.remove('hidden');
  
  const loginRoleSelect = document.getElementById('login-role');
  if (loginRoleSelect) loginRoleSelect.value = (role === 'gardener' || role === 'admin') ? 'gardener' : 'customer';

  const regRoleSelect = document.getElementById('reg-role');
  if (regRoleSelect) regRoleSelect.value = 'customer';

  openAuthTab(mode);
}

function quickGateLogin(role) {
  selectGateRole(role, 'login');
}

async function logoutUser() {
  clearAuthErrors();
  try {
    await fetch(`${API_BASE}/auth/logout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': getCsrfToken()
      }
    });
  } catch (e) {}
  state.user = null;
  localStorage.removeItem('plantiko_user');
  localStorage.removeItem('plantkart_user');
  updateUserNavUI();
  showToast('Logged out successfully');
  selectGateRole('customer', 'login');
}

async function handleLoginSubmit() {
  clearAuthErrors();
  const emailInput = document.getElementById('login-email').value.trim();
  const passInput = document.getElementById('login-password').value.trim();
  const roleSelect = document.getElementById('login-role') ? document.getElementById('login-role').value : 'customer';

  let hasClientError = false;
  const clientErrors = {};

  if (!emailInput) {
    clientErrors.email = ['Email address or username is required.'];
    hasClientError = true;
  }
  if (!passInput) {
    clientErrors.password = ['Password is required.'];
    hasClientError = true;
  }

  if (hasClientError) {
    displayFieldErrors('login', clientErrors, 'Please fill in all required login fields.');
    return;
  }

  let authenticatedUser = null;
  let serverFieldErrors = null;
  let errorMessage = 'Invalid email/username or password.';

  try {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': getCsrfToken()
      },
      body: JSON.stringify({ email: emailInput, username: emailInput, password: passInput, role: roleSelect })
    });

    const data = await res.json();
    if (res.ok && data.success && data.user) {
      authenticatedUser = data.user;
    } else {
      errorMessage = data.error || errorMessage;
      serverFieldErrors = data.field_errors;
    }
  } catch (e) {
    errorMessage = 'Backend connection error. Please try again.';
  }

  if (!authenticatedUser) {
    displayFieldErrors('login', serverFieldErrors, errorMessage);
    showToast(errorMessage);
    return;
  }

  state.user = authenticatedUser;
  localStorage.setItem('plantiko_user', JSON.stringify(state.user));

  showToast(`Welcome back, <strong>${state.user.name}</strong>`);
  if (loginModal) loginModal.classList.add('hidden');
  if (entryGateModal) entryGateModal.classList.add('hidden');
  updateUserNavUI();

  if (state.user.role === 'admin' || state.user.role === 'gardener') {
    openAdminDashboard();
  }
}

function calculateAgeFromDate(dateStr) {
  if (!dateStr) return null;
  const birthDate = new Date(dateStr);
  if (isNaN(birthDate.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}

async function handleRegisterSubmit() {
  clearAuthErrors();
  const name = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const phone = document.getElementById('reg-phone') ? document.getElementById('reg-phone').value.trim() : '';
  const dobInput = document.getElementById('reg-dob') ? document.getElementById('reg-dob').value.trim() : '';
  const roleSelect = document.getElementById('reg-role');
  const role = roleSelect ? roleSelect.value : 'customer';
  const password = document.getElementById('reg-password').value.trim();
  const confirmPassword = document.getElementById('reg-confirm-password') ? document.getElementById('reg-confirm-password').value.trim() : '';

  let hasClientError = false;
  const clientErrors = {};

  if (!name) {
    clientErrors.name = ['Full name is required.'];
    hasClientError = true;
  }
  if (!email) {
    clientErrors.email = ['Email address is required.'];
    hasClientError = true;
  } else if (!/\S+@\S+\.\S+/.test(email)) {
    clientErrors.email = ['Enter a valid email address format (e.g. user@example.com).'];
    hasClientError = true;
  }
  if (!phone) {
    clientErrors.phone = ['Phone number is required.'];
    hasClientError = true;
  }
  if (!dobInput) {
    clientErrors.date_of_birth = ['Date of birth is required.'];
    hasClientError = true;
  } else {
    const age = calculateAgeFromDate(dobInput);
    if (age === null || isNaN(age)) {
      clientErrors.date_of_birth = ['Please enter a valid date of birth.'];
      hasClientError = true;
    }
  }
  if (!password) {
    clientErrors.password = ['Password is required.'];
    hasClientError = true;
  } else if (password.length < 6) {
    clientErrors.password = ['Password must be at least 6 characters long.'];
    hasClientError = true;
  }
  if (!confirmPassword) {
    clientErrors.confirm_password = ['Please confirm your password.'];
    hasClientError = true;
  } else if (password !== confirmPassword) {
    clientErrors.confirm_password = ['Password and confirm password do not match.'];
    hasClientError = true;
  }

  if (hasClientError) {
    displayFieldErrors('reg', clientErrors, 'Please fix the errors in the registration form.');
    return;
  }

  let newUser = null;
  let serverFieldErrors = null;
  let errorMessage = 'Failed to create account.';

  try {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': getCsrfToken()
      },
      body: JSON.stringify({ name, email, phone, date_of_birth: dobInput, role, password, confirm_password: confirmPassword })
    });

    const data = await res.json();
    if (res.ok && data.success) {
      if (data.can_login === false) {
        showToast(data.message || 'Account created successfully! Note: Only users aged between 25 and 40 can log in.');
        const regForm = document.getElementById('register-form');
        if (regForm) regForm.reset();
        openAuthTab('login');
        return;
      }
      newUser = data.user;
    } else {
      errorMessage = data.error || errorMessage;
      serverFieldErrors = data.field_errors;
    }
  } catch (e) {
    errorMessage = 'Registration failed: Network connection error.';
  }

  if (!newUser) {
    displayFieldErrors('reg', serverFieldErrors, errorMessage);
    showToast(`Registration Error: ${errorMessage}`);
    return;
  }

  state.user = newUser;
  localStorage.setItem('plantiko_user', JSON.stringify(state.user));

  showToast(`Account created! Welcome, <strong>${name}</strong>`);
  if (loginModal) loginModal.classList.add('hidden');
  if (entryGateModal) entryGateModal.classList.add('hidden');
  updateUserNavUI();

  if (role === 'gardener' || role === 'admin') {
    openAdminDashboard();
  }
}

// --- 11. Gardener Portal Engine ---
function openGardenerPortal() {
  if (!state.user || (state.user.role !== 'gardener' && state.user.role !== 'admin')) {
    showToast('Access Denied: Gardener credentials required to open Gardener Portal.');
    selectGateRole('gardener', 'login');
    return;
  }
  renderGardenerPortal();
  gardenerModal.classList.remove('hidden');
}


function renderGardenerPortal() {
  const user = state.user || { name: 'Master Kenji', gardenId: 'g-zen-01' };
  const userGarden = state.gardens.find(g => g.id === user.gardenId || g.owner === user.name) || state.gardens[0] || { id: 'g-zen-01', name: 'Plantiko Zen Garden', owner: 'Master Kenji' };

  const gardenStatElement = document.getElementById('gard-stat-garden');
  if (gardenStatElement) gardenStatElement.textContent = userGarden.name;

  const gardenerPlants = PRODUCTS.filter(p => p.gardenId === userGarden.id || p.gardenerName === user.name || !p.gardenId);
  const activeGardenerPlants = gardenerPlants.filter(p => p.isActive !== false && p.status !== 'deactivated');
  const deactivatedGardenerPlants = gardenerPlants.filter(p => p.isActive === false || p.status === 'deactivated');

  const plantStatElement = document.getElementById('gard-stat-plants');
  if (plantStatElement) plantStatElement.textContent = `${activeGardenerPlants.length} (${gardenerPlants.length} total)`;

  const countAll = document.getElementById('g-count-all');
  if (countAll) countAll.textContent = gardenerPlants.length;
  const countActive = document.getElementById('g-count-active');
  if (countActive) countActive.textContent = activeGardenerPlants.length;
  const countDeact = document.getElementById('g-count-deactivated');
  if (countDeact) countDeact.textContent = deactivatedGardenerPlants.length;

  const gardActiveTabCount = document.getElementById('gardener-active-plants-tab-count');
  if (gardActiveTabCount) gardActiveTabCount.textContent = activeGardenerPlants.length;
  const gardDeactTabCount = document.getElementById('gardener-deactivated-plants-tab-count');
  if (gardDeactTabCount) gardDeactTabCount.textContent = deactivatedGardenerPlants.length;

  const allGardenerOrders = state.orders.filter(o => !user.gardenId || o.gardenId === userGarden.id || o.gardenerName === user.name || !o.gardenId);
  
  const activeOrders = allGardenerOrders.filter(o => !o.status.toLowerCase().includes('delivered'));
  const deliveredOrders = allGardenerOrders.filter(o => o.status.toLowerCase().includes('delivered'));

  const pendingStatElement = document.getElementById('gard-stat-pending');
  if (pendingStatElement) pendingStatElement.textContent = activeOrders.length;

  const activeCountBadge = document.getElementById('gardener-active-count');
  if (activeCountBadge) activeCountBadge.textContent = activeOrders.length;

  const deliveredCountBadge = document.getElementById('gardener-delivered-count');
  if (deliveredCountBadge) deliveredCountBadge.textContent = deliveredOrders.length;

  const totalEarnings = gardenerPlants.reduce((sum, p) => sum + (p.price * 4), 0);
  const earningsStatElement = document.getElementById('gard-stat-earnings');
  if (earningsStatElement) earningsStatElement.textContent = `$${totalEarnings.toFixed(2)}`;

  // Populate Add Plant garden select dropdown
  const gardenSelect = document.getElementById('g-p-garden');
  if (gardenSelect && state.gardens.length > 0) {
    gardenSelect.innerHTML = state.gardens.map(g => `
      <option value="${g.id}">${g.name} (${g.owner})</option>
    `).join('');
  }

  // 1. Render Active Customer Orders List in Gardener Portal
  const activeListContainer = document.getElementById('gardener-orders-list');
  if (activeListContainer) {
    if (activeOrders.length === 0) {
      activeListContainer.innerHTML = `
        <div style="text-align: center; color: var(--text-muted); padding: 40px 20px; background: rgba(255,255,255,0.02); border-radius: var(--radius-md); border: 1px dashed var(--glass-border);">
          <i data-lucide="check-check" style="width: 42px; height: 42px; color: #34d399; margin-bottom: 10px; opacity: 0.8;"></i>
          <h4 style="color: #fff; font-size: 1.1rem; margin-bottom: 6px;">All Active Customer Orders Delivered!</h4>
          <p style="font-size: 0.86rem; color: var(--text-muted); max-width: 440px; margin: 0 auto 16px;">
            There are currently no active pending customer orders. All orders marked as delivered have been moved to the <strong>Delivered Page</strong>.
          </p>
          ${deliveredOrders.length > 0 ? `
            <button class="btn btn-primary btn-sm btn-glow" onclick="switchGardenerTab('delivered-orders')">
              <i data-lucide="check-circle-2"></i> View Delivered Page (${deliveredOrders.length})
            </button>
          ` : ''}
        </div>
      `;
    } else {
      activeListContainer.innerHTML = activeOrders.map(o => {
        const tagClass = getStatusTagClass(o.status);
        const currentNote = o.gardenerNote || '';
        const safeId = o.id.replace(/[^a-zA-Z0-9]/g, '');

        return `
          <div style="background: rgba(255,255,255,0.03); border: 1px solid var(--glass-border); padding: 18px; border-radius: var(--radius-md); margin-bottom: 16px; border-left: 4px solid #fbbf24;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 10px; flex-wrap: wrap; gap: 8px;">
              <div>
                <strong style="color: var(--primary-emerald); font-size: 1.05rem;">${o.id}</strong> — <span style="color: #fff; font-weight: 600;">Customer: ${o.customer}</span>
                <div style="font-size: 0.85rem; color: var(--text-muted); margin-top: 4px;">Item: <strong>${o.productName || 'Levitating Plant Parcel'}</strong> | Total: <span style="color: var(--primary-emerald); font-weight: 700;">$${Number(o.total).toFixed(2)}</span> | Date: ${o.date}</div>
                <div style="font-size: 0.8rem; color: var(--text-dim); margin-top: 2px;">Shipping Address: ${o.address || 'Central Bio-Dome, Unit 4B'}</div>
              </div>
              <div style="text-align: right;">
                <span class="status-tag ${tagClass}">${o.status}</span>
                <div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 6px;">Payment: ${o.paymentMethod || 'Card'} (${o.paymentStatus || 'Paid'})</div>
              </div>
            </div>

            <!-- Gardener Care Advice & Order Progress Controls -->
            <div style="background: rgba(0,0,0,0.25); padding: 12px 14px; border-radius: var(--radius-sm); border: 1px solid rgba(255,255,255,0.06); margin-top: 10px;">
              <div style="font-size: 0.78rem; color: var(--text-muted); font-weight: 600; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px;">Update Customer Order Status:</div>
              <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center;">
                <button class="btn btn-xs" style="background: rgba(245,158,11,0.2); color: #fbbf24; border: 1px solid rgba(245,158,11,0.4);" onclick="submitGardenerStatus('${o.id}', 'Order Packed')">
                  📦 Mark as Packed
                </button>
                <button class="btn btn-xs" style="background: rgba(59,130,246,0.2); color: #60a5fa; border: 1px solid rgba(59,130,246,0.4);" onclick="submitGardenerStatus('${o.id}', 'Shipped & In Transit')">
                  🚀 Mark as Shipped
                </button>
                <button class="btn btn-xs btn-glow" style="background: rgba(16,185,129,0.25); color: #34d399; border: 1px solid rgba(16,185,129,0.5); font-weight: 700;" onclick="submitGardenerStatus('${o.id}', 'Order Delivered')">
                  ✅ Mark as Delivered (Move to Delivered Page)
                </button>
              </div>
              
              <div style="display: flex; gap: 8px; margin-top: 12px;">
                <input type="text" id="note-input-${safeId}" placeholder="Add or update care tips for customer..." value="${currentNote}" style="flex: 1; padding: 7px 12px; font-size: 0.82rem; background: rgba(0,0,0,0.4); border: 1px solid var(--glass-border); border-radius: 4px; color: #fff;" />
                <button class="btn btn-primary btn-xs" style="padding: 7px 14px; font-size: 0.8rem; font-weight: 600;" onclick="submitGardenerNote('${o.id}')">
                  Update Note
                </button>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  // 2. Render Delivered Orders History
  const deliveredListContainer = document.getElementById('gardener-delivered-orders-list');
  if (deliveredListContainer) {
    if (deliveredOrders.length === 0) {
      deliveredListContainer.innerHTML = `
        <div style="text-align: center; color: var(--text-muted); padding: 40px 20px; background: rgba(255,255,255,0.02); border-radius: var(--radius-md); border: 1px dashed var(--glass-border);">
          <i data-lucide="package-search" style="width: 42px; height: 42px; color: var(--text-muted); margin-bottom: 10px; opacity: 0.6;"></i>
          <h4 style="color: #fff; font-size: 1.1rem; margin-bottom: 6px;">No Delivered Orders Yet</h4>
          <p style="font-size: 0.86rem; color: var(--text-muted); max-width: 440px; margin: 0 auto 16px;">
            When an order is marked as <strong>Delivered</strong>, it automatically moves to this Delivered Page & updates to <strong>Previously Booked</strong> on the customer's portal.
          </p>
        </div>
      `;
    } else {
      deliveredListContainer.innerHTML = deliveredOrders.map(o => {
        const currentNote = o.gardenerNote || '';
        const safeId = o.id.replace(/[^a-zA-Z0-9]/g, '');

        return `
          <div style="background: linear-gradient(135deg, rgba(15, 23, 42, 0.75), rgba(6, 78, 59, 0.25)); border: 1px solid rgba(52, 211, 153, 0.3); border-left: 4px solid #34d399; padding: 18px; border-radius: var(--radius-md); margin-bottom: 16px;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 10px; flex-wrap: wrap; gap: 8px;">
              <div>
                <div style="display: flex; align-items: center; gap: 8px;">
                  <strong style="color: var(--primary-emerald); font-size: 1.08rem;">${o.id}</strong>
                  <span class="status-tag delivered">✅ Order Delivered</span>
                </div>
                <div style="font-size: 0.95rem; color: #fff; font-weight: 700; margin-top: 4px;">Customer: ${o.customer}</div>
                <div style="font-size: 0.85rem; color: var(--text-muted); margin-top: 4px;">
                  Item: <strong>${o.productName || 'Levitating Plant Parcel'}</strong> | Total: <span style="color: var(--primary-emerald); font-weight: 700;">$${Number(o.total).toFixed(2)}</span> | Booked: ${o.date}
                </div>
                <div style="font-size: 0.8rem; color: var(--text-dim); margin-top: 2px;">Delivery Destination: ${o.address || 'Standard Zero-G Address'}</div>
              </div>
              <div style="text-align: right;">
                <span style="font-size: 0.76rem; background: rgba(52,211,153,0.15); color: #34d399; padding: 4px 10px; border-radius: 12px; font-weight: 600; border: 1px solid rgba(52,211,153,0.3);">
                  Moved to Delivered Page
                </span>
                <div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 6px;">Payment: ${o.paymentMethod || 'Card/UPI'} (${o.paymentStatus || 'Paid'})</div>
              </div>
            </div>

            <div style="font-size: 0.82rem; background: rgba(52,211,153,0.08); border-left: 3px solid var(--primary-emerald); padding: 8px 12px; border-radius: 4px; margin-top: 10px; margin-bottom: 10px; color: #a7f3d0;">
              <strong>Updated Customer Page:</strong> Moved to Previously Booked & Marked as Delivered ✅
            </div>

            <!-- Gardener Note Editor for Delivered Order -->
            <div style="background: rgba(0,0,0,0.25); padding: 12px 14px; border-radius: var(--radius-sm); border: 1px solid rgba(255,255,255,0.06); margin-top: 8px;">
              <div style="font-size: 0.78rem; color: var(--text-muted); font-weight: 600; margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.5px;">Gardener Note to Customer (Delivered):</div>
              <div style="display: flex; gap: 8px;">
                <input type="text" id="note-input-${safeId}" placeholder="Add or update care tips for delivered plant..." value="${currentNote}" style="flex: 1; padding: 7px 12px; font-size: 0.82rem; background: rgba(0,0,0,0.4); border: 1px solid var(--glass-border); border-radius: 4px; color: #fff;" />
                <button class="btn btn-primary btn-xs" style="padding: 7px 14px; font-size: 0.8rem; font-weight: 600;" onclick="submitGardenerNote('${o.id}')">
                  Update Note
                </button>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  // 3. Render Gardener Inventory Table
  const inventoryBody = document.getElementById('gardener-inventory-table-body');
  if (inventoryBody) {
    let displayedPlants = gardenerPlants;
    if (state.gardenerPlantFilter === 'active') {
      displayedPlants = activeGardenerPlants;
    } else if (state.gardenerPlantFilter === 'deactivated') {
      displayedPlants = deactivatedGardenerPlants;
    }

    if (displayedPlants.length === 0) {
      inventoryBody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align: center; padding: 30px; color: var(--text-muted);">
            No plants found in this filter view.
          </td>
        </tr>
      `;
    } else {
      inventoryBody.innerHTML = displayedPlants.map(p => {
        const isDeact = (p.isActive === false || p.status === 'deactivated');
        return `
          <tr class="${isDeact ? 'plant-deactivated-row' : ''}">
            <td>
              <img src="${resolveImage(p.image)}" class="adm-thumb" alt="${p.name}" />
              <strong>${p.name}</strong>
            </td>
            <td>${p.gardenName || userGarden.name}</td>
            <td>
              <div style="display: flex; align-items: center; gap: 4px;">
                <span style="color: var(--primary-emerald); font-weight: 700;">$</span>
                <input type="number" step="0.01" id="g-rate-input-${p.id}" value="${Number(p.price).toFixed(2)}" style="width: 75px; padding: 4px 6px; font-size: 0.85rem; background: rgba(0,0,0,0.4); border: 1px solid var(--glass-border); border-radius: 4px; color: #fff;" />
              </div>
            </td>
            <td>
              <div style="display: flex; align-items: center; gap: 4px;">
                <input type="number" id="g-stock-input-${p.id}" value="${p.stock !== undefined ? p.stock : 10}" min="0" style="width: 65px; padding: 4px 6px; font-size: 0.85rem; background: rgba(0,0,0,0.4); border: 1px solid var(--glass-border); border-radius: 4px; color: #fff;" />
                <button class="btn btn-xs btn-glow" onclick="handleUpdatePlantStockAndRate('${p.id}', 'g')">Save</button>
              </div>
            </td>
            <td>
              ${isDeact 
                ? `<span class="status-badge-deactivated" title="Plant deactivated and hidden from customer catalog"><span style="width:7px;height:7px;border-radius:50%;background:#fbbf24;display:inline-block;"></span> Deactivated</span>`
                : `<span class="status-badge-active" title="Plant live in customer catalog"><span style="width:7px;height:7px;border-radius:50%;background:#34d399;display:inline-block;"></span> Active</span>`
              }
            </td>
            <td>
              <div style="display: flex; align-items: center; gap: 6px;">
                ${isDeact 
                  ? `<button type="button" class="btn-sm btn-glow" style="background: rgba(16,185,129,0.25); color: #34d399; border: 1px solid rgba(16,185,129,0.5); font-weight: 700; padding: 4px 10px; font-size: 0.78rem; border-radius: 4px; display: inline-flex; align-items: center; gap: 4px; cursor: pointer;" onclick="handleReactivatePlant('${p.id}')" title="Reactivate plant for customer store"><i data-lucide="refresh-cw"></i> Reactivate</button>`
                  : `<button type="button" class="btn-warning-xs" onclick="openDeactivateConfirmModal('${p.id}')" title="Deactivate plant and hide from customers"><i data-lucide="power"></i> Deactivate</button>`
                }
                <button type="button" class="btn-info-xs" onclick="openPlantHistoryModal('${p.id}')" title="View plant specifications and past order history"><i data-lucide="history"></i> History</button>
              </div>
            </td>
          </tr>
        `;
      }).join('');
    }
  }

  // 3B. Render Gardener Deactivated Table
  const gardDeactBody = document.getElementById('gardener-deactivated-table-body');
  if (gardDeactBody) {
    if (deactivatedGardenerPlants.length === 0) {
      gardDeactBody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align: center; padding: 35px 20px; color: var(--text-muted);">
            <i data-lucide="check-circle" style="width: 32px; height: 32px; color: #34d399; margin-bottom: 6px; opacity: 0.8;"></i>
            <h4 style="color: #fff; margin-bottom: 4px; font-size: 1.05rem;">No Deactivated Plants</h4>
            <p style="font-size: 0.85rem; margin: 0;">All your botanical inventory items are currently active and live in the customer shop.</p>
          </td>
        </tr>
      `;
    } else {
      gardDeactBody.innerHTML = deactivatedGardenerPlants.map(p => `
        <tr class="plant-deactivated-row">
          <td>
            <img src="${resolveImage(p.image)}" class="adm-thumb" alt="${p.name}" />
            <strong>${p.name}</strong>
          </td>
          <td>${p.gardenName || userGarden.name}</td>
          <td>
            <div style="display: flex; align-items: center; gap: 4px;">
              <span style="color: var(--primary-emerald); font-weight: 700;">$</span>
              <input type="number" step="0.01" id="g-deact-rate-input-${p.id}" value="${Number(p.price).toFixed(2)}" style="width: 75px; padding: 4px 6px; font-size: 0.85rem; background: rgba(0,0,0,0.4); border: 1px solid var(--glass-border); border-radius: 4px; color: #fff;" />
            </div>
          </td>
          <td>
            <div style="display: flex; align-items: center; gap: 4px;">
              <input type="number" id="g-deact-stock-input-${p.id}" value="${p.stock !== undefined ? p.stock : 10}" min="0" style="width: 65px; padding: 4px 6px; font-size: 0.85rem; background: rgba(0,0,0,0.4); border: 1px solid var(--glass-border); border-radius: 4px; color: #fff;" />
              <button class="btn btn-xs btn-glow" onclick="handleUpdatePlantStockAndRate('${p.id}', 'g-deact')">Save</button>
            </div>
          </td>
          <td>
            <span class="status-badge-deactivated" title="Plant is hidden from customers in shop"><span style="width:7px;height:7px;border-radius:50%;background:#fbbf24;display:inline-block;"></span> Deactivated</span>
          </td>
          <td>
            <div style="display: flex; align-items: center; gap: 6px;">
              <button type="button" class="btn-sm btn-glow" style="background: rgba(16,185,129,0.25); color: #34d399; border: 1px solid rgba(16,185,129,0.5); font-weight: 700; padding: 4px 10px; font-size: 0.78rem; border-radius: 4px; display: inline-flex; align-items: center; gap: 4px; cursor: pointer;" onclick="handleReactivatePlant('${p.id}')" title="Reactivate plant for customer store">
                <i data-lucide="refresh-cw"></i> Reactivate
              </button>
              <button type="button" class="btn-info-xs" onclick="openPlantHistoryModal('${p.id}')" title="View plant specifications and past order history">
                <i data-lucide="history"></i> History
              </button>
            </div>
          </td>
        </tr>
      `).join('');
    }
  }

  if (window.lucide) window.lucide.createIcons();
}

function switchGardenerTab(targetTab) {
  document.querySelectorAll('.gardener-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.tab === targetTab);
  });
  document.querySelectorAll('.gardener-panel').forEach(p => p.classList.add('hidden'));
  document.getElementById(`gardener-panel-${targetTab}`)?.classList.remove('hidden');
}
window.switchGardenerTab = switchGardenerTab;

async function submitGardenerStatus(orderId, newStatus) {
  const o = state.orders.find(ord => ord.id === orderId);
  if (!o) return;
  const safeId = orderId.replace(/[^a-zA-Z0-9]/g, '');
  const noteInput = document.getElementById(`note-input-${safeId}`);
  const note = noteInput ? noteInput.value.trim() : (o.gardenerNote || '');

  const isDelivered = newStatus.toLowerCase().includes('delivered');
  o.status = newStatus;
  o.gardenerNote = note;
  localStorage.setItem('plantiko_orders', JSON.stringify(state.orders));

  try {
    const encodedId = encodeURIComponent(orderId);
    const res = await fetch(`${API_BASE}/orders/${encodedId}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': getCsrfToken()
      },
      body: JSON.stringify({ id: orderId, status: newStatus, gardenerNote: note })
    });
    if (!res.ok) {
      await fetch(`${API_BASE}/orders`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRFToken': getCsrfToken()
        },
        body: JSON.stringify({ id: orderId, status: newStatus, gardenerNote: note })
      });
    }
  } catch (e) {
    try {
      await fetch(`${API_BASE}/orders`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRFToken': getCsrfToken()
        },
        body: JSON.stringify({ id: orderId, status: newStatus, gardenerNote: note })
      });
    } catch (err) {}
  }

  if (isDelivered && state.customerOrdersTab === 'active') {
    state.customerOrdersTab = 'completed';
  }

  if (typeof renderGardenerPortal === 'function') {
    try { renderGardenerPortal(); } catch (e) {}
  }
  renderAdminDashboard();
  renderCustomerOrders();
  updateNavOrdersCount();

  if (isDelivered) {
    showToast(`✅ Order <strong>${orderId}</strong> marked as Delivered! Moved to Delivered Orders page & Customer Page updated.`);
  } else {
    showToast(`Updated status for <strong>${orderId}</strong> to <strong>${newStatus}</strong>!`);
  }
}

async function submitGardenerNote(orderId) {
  const o = state.orders.find(ord => ord.id === orderId);
  if (!o) return;
  const safeId = orderId.replace(/[^a-zA-Z0-9]/g, '');
  const noteInput = document.getElementById(`note-input-${safeId}`);
  const note = noteInput ? noteInput.value.trim() : '';

  o.gardenerNote = note;
  localStorage.setItem('plantiko_orders', JSON.stringify(state.orders));

  try {
    const encodedId = encodeURIComponent(orderId);
    const res = await fetch(`${API_BASE}/orders/${encodedId}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': getCsrfToken()
      },
      body: JSON.stringify({ id: orderId, status: o.status, gardenerNote: note })
    });
    if (!res.ok) {
      await fetch(`${API_BASE}/orders`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRFToken': getCsrfToken()
        },
        body: JSON.stringify({ id: orderId, status: o.status, gardenerNote: note })
      });
    }
  } catch (e) {
    try {
      await fetch(`${API_BASE}/orders`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRFToken': getCsrfToken()
        },
        body: JSON.stringify({ id: orderId, status: o.status, gardenerNote: note })
      });
    } catch (err) {}
  }

  if (typeof renderGardenerPortal === 'function') {
    try { renderGardenerPortal(); } catch (e) {}
  }
  renderAdminDashboard();
  renderCustomerOrders();
  showToast(`Saved customer note for <strong>${orderId}</strong>!`);
}

async function handleGardenerAddPlant(formEl) {
  let name = '';
  let price = NaN;
  let category = 'indoor';
  let stock = 10;
  let badge = 'Plantiko Verified';
  let image = 'assets/monstera.png';
  let desc = 'Cultivated with specialized magnetic bio-nutrients in Plantiko Bio-Garden.';

  // 1. If formEl is passed, read directly from the submitted form's elements
  if (formEl && formEl.tagName === 'FORM') {
    const nEl = formEl.querySelector('#g-p-name-s') || formEl.querySelector('#g-p-name') || formEl.querySelector('input[type="text"]');
    const pEl = formEl.querySelector('#g-p-price-s') || formEl.querySelector('#g-p-price') || formEl.querySelector('input[type="number"][step]');
    const cEl = formEl.querySelector('#g-p-category-s') || formEl.querySelector('#g-p-category') || formEl.querySelector('select');
    const sEl = formEl.querySelector('#g-p-stock-s') || formEl.querySelector('#g-p-stock');
    const bEl = formEl.querySelector('#g-p-badge-s') || formEl.querySelector('#g-p-badge');
    const iEl = formEl.querySelector('#g-p-image-s') || formEl.querySelector('#g-p-image');
    const dEl = formEl.querySelector('#g-p-desc-s') || formEl.querySelector('#g-p-desc');

    if (nEl && nEl.value) name = nEl.value.trim();
    if (pEl && pEl.value) price = parseFloat(pEl.value);
    if (cEl && cEl.value) category = cEl.value;
    if (sEl && sEl.value) stock = parseInt(sEl.value) || 10;
    if (bEl && bEl.value && bEl.value.trim()) badge = bEl.value.trim();
    if (iEl && iEl.value) image = iEl.value;
    if (dEl && dEl.value && dEl.value.trim()) desc = dEl.value.trim();
  }

  // 2. Fallback: inspect standalone page inputs then modal inputs directly
  if (!name || isNaN(price) || price <= 0) {
    const sName = document.getElementById('g-p-name-s')?.value?.trim();
    const sPrice = parseFloat(document.getElementById('g-p-price-s')?.value);
    const mName = document.getElementById('g-p-name')?.value?.trim();
    const mPrice = parseFloat(document.getElementById('g-p-price')?.value);

    if (sName && !isNaN(sPrice) && sPrice > 0) {
      name = sName;
      price = sPrice;
      category = document.getElementById('g-p-category-s')?.value || category;
      stock = parseInt(document.getElementById('g-p-stock-s')?.value) || stock;
      badge = document.getElementById('g-p-badge-s')?.value?.trim() || badge;
      image = document.getElementById('g-p-image-s')?.value || image;
      desc = document.getElementById('g-p-desc-s')?.value?.trim() || desc;
    } else if (mName && !isNaN(mPrice) && mPrice > 0) {
      name = mName;
      price = mPrice;
      category = document.getElementById('g-p-category')?.value || category;
      stock = parseInt(document.getElementById('g-p-stock')?.value) || stock;
      badge = document.getElementById('g-p-badge')?.value?.trim() || badge;
      image = document.getElementById('g-p-image')?.value || image;
      desc = document.getElementById('g-p-desc')?.value?.trim() || desc;
    } else {
      name = name || sName || mName || '';
      price = !isNaN(price) ? price : (!isNaN(sPrice) ? sPrice : (!isNaN(mPrice) ? mPrice : NaN));
    }
  }

  if (!name || isNaN(price) || price <= 0) {
    showToast('Please provide a valid plant name and price.');
    return;
  }

  const currentGarden = state.gardens[0] || { id: 'g-plantiko-01', name: 'Plantiko Bio-Garden', owner: 'Master Kenji (Admin & Gardener)' };

  const newProd = {
    id: 'pk-gardener-' + Date.now(),
    name,
    gardenId: currentGarden.id,
    gardenName: currentGarden.name,
    gardenerName: currentGarden.owner,
    category,
    price,
    stock,
    rating: 5.0,
    reviewsCount: 0,
    image,
    badge,
    light: 'bright',
    water: 'auto',
    pet: 'safe',
    dimensions: '25cm x 25cm x 30cm',
    levitationStability: '100% Lock',
    description: desc,
    isActive: true,
    status: 'active'
  };

  PRODUCTS.unshift(newProd);

  try {
    await fetch(`${API_BASE}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProd)
    });
  } catch (e) {}

  renderProducts();
  renderAdminDashboard();
  renderGardenerPortal();
  showToast(`Added <strong>${name}</strong> ($${price.toFixed(2)}, ${stock} in stock) to Plantiko Bio-Garden!`);
  const form1 = document.getElementById('gardener-add-plant-form');
  if (form1) form1.reset();
  const form2 = document.getElementById('standalone-gardener-add-plant-form');
  if (form2) form2.reset();
  switchAdminTab('products');
  switchGardenerTab('inventory');
}
window.handleGardenerAddPlant = handleGardenerAddPlant;

async function handleUpdatePlantStockAndRate(productId, prefix = 'adm') {
  const p = PRODUCTS.find(prod => prod.id === productId);
  if (!p) return;

  const rateInput = document.getElementById(`${prefix}-rate-input-${productId}`) ||
                    document.getElementById(`${prefix === 'g' ? 'g-rate-input' : 'rate-input'}-${productId}`);
  const stockInput = document.getElementById(`${prefix}-stock-input-${productId}`) ||
                     document.getElementById(`${prefix === 'g' ? 'g-stock-input' : 'stock-input'}-${productId}`);

  const newPrice = rateInput ? parseFloat(rateInput.value) : p.price;
  const newStock = stockInput ? parseInt(stockInput.value) : (p.stock || 10);

  if (isNaN(newPrice) || isNaN(newStock)) {
    showToast('Please enter valid numeric values for price and stock.');
    return;
  }

  p.price = newPrice;
  p.stock = newStock;

  try {
    await fetch(`${API_BASE}/products/${productId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ price: newPrice, stock: newStock })
    });
  } catch (e) {}

  renderProducts();
  renderAdminDashboard();
  if (typeof renderGardenerPortal === 'function') renderGardenerPortal();
  showToast(`Updated <strong>${p.name}</strong>: Price = $${newPrice.toFixed(2)}, Stock = ${newStock} units`);
}
window.handleUpdatePlantStockAndRate = handleUpdatePlantStockAndRate;

// --- 12. Admin & Gardener Control Center Engine ---
function openAdminDashboard() {
  if (!state.user || (state.user.role !== 'gardener' && state.user.role !== 'admin')) {
    showToast('Access Denied: Gardener role required to access Gardener Workspace.');
    selectGateRole('gardener', 'login');
    return;
  }
  renderAdminDashboard();
  updateUserNavUI();
}

function renderAdminDashboard() {
  const currentGarden = state.gardens[0] || { id: 'g-plantiko-01', name: 'Plantiko Bio-Garden', owner: 'Master Kenji (Admin & Gardener)', location: 'Kyoto Bio-Dome, Central Grid', specialty: 'Zero-G Botanicals, Bonsai & Levitating Foliage', totalSales: 1450.00 };

  const gardenNameEl = document.getElementById('adm-stat-garden-name');
  if (gardenNameEl) gardenNameEl.textContent = currentGarden.name;

  const activeProducts = PRODUCTS.filter(p => p.isActive !== false && p.status !== 'deactivated');
  const deactivatedProducts = PRODUCTS.filter(p => p.isActive === false || p.status === 'deactivated');

  const admCountAll = document.getElementById('adm-count-all');
  if (admCountAll) admCountAll.textContent = PRODUCTS.length;
  const admCountActive = document.getElementById('adm-count-active');
  if (admCountActive) admCountActive.textContent = activeProducts.length;
  const admCountDeact = document.getElementById('adm-count-deactivated');
  if (admCountDeact) admCountDeact.textContent = deactivatedProducts.length;

  const admActiveTabCount = document.getElementById('adm-active-plants-tab-count');
  if (admActiveTabCount) admActiveTabCount.textContent = activeProducts.length;
  const admDeactTabCount = document.getElementById('adm-deactivated-plants-tab-count');
  if (admDeactTabCount) admDeactTabCount.textContent = deactivatedProducts.length;

  const prodCountEl = document.getElementById('adm-stat-products');
  if (prodCountEl) prodCountEl.textContent = `${activeProducts.length} (${PRODUCTS.length} total)`;

  const activeOrders = state.orders.filter(o => !o.status.toLowerCase().includes('delivered'));
  const deliveredOrders = state.orders.filter(o => o.status.toLowerCase().includes('delivered'));

  const activeOrdersStatEl = document.getElementById('adm-stat-active-orders');
  if (activeOrdersStatEl) activeOrdersStatEl.textContent = activeOrders.length;

  const activeBadgeEl = document.getElementById('adm-active-orders-count');
  if (activeBadgeEl) activeBadgeEl.textContent = activeOrders.length;

  const deliveredBadgeEl = document.getElementById('adm-delivered-orders-count');
  if (deliveredBadgeEl) deliveredBadgeEl.textContent = deliveredOrders.length;

  // Financial Calculations
  const deliveredRevenue = deliveredOrders.reduce((sum, o) => sum + Number(o.total || 0), 0);
  const pendingRevenue = activeOrders.reduce((sum, o) => sum + Number(o.total || 0), 0);
  const listedStockValue = PRODUCTS.reduce((sum, p) => sum + (p.price * (p.stock !== undefined ? p.stock : 10)), 0);
  const totalRev = (deliveredRevenue + pendingRevenue) || currentGarden.totalSales || 1450.00;

  const revStatEl = document.getElementById('adm-stat-revenue');
  if (revStatEl) revStatEl.textContent = `$${totalRev.toFixed(2)}`;

  // Revenue Breakdown Cards
  const revDeliveredCard = document.getElementById('rev-card-delivered');
  if (revDeliveredCard) revDeliveredCard.textContent = `$${deliveredRevenue.toFixed(2)}`;

  const revPendingCard = document.getElementById('rev-card-pending');
  if (revPendingCard) revPendingCard.textContent = `$${pendingRevenue.toFixed(2)}`;

  const revStockValCard = document.getElementById('rev-card-stockval');
  if (revStockValCard) revStockValCard.textContent = `$${listedStockValue.toFixed(2)}`;

  // 1. Render Active Customer Orders
  const activeOrdersList = document.getElementById('admin-orders-list');
  if (activeOrdersList) {
    if (activeOrders.length === 0) {
      activeOrdersList.innerHTML = `
        <div style="text-align: center; color: var(--text-muted); padding: 40px 20px; background: rgba(255,255,255,0.02); border-radius: var(--radius-md); border: 1px dashed var(--glass-border);">
          <i data-lucide="check-check" style="width: 42px; height: 42px; color: #34d399; margin-bottom: 10px; opacity: 0.8;"></i>
          <h4 style="color: #fff; font-size: 1.1rem; margin-bottom: 6px;">All Active Customer Orders Delivered!</h4>
          <p style="font-size: 0.86rem; color: var(--text-muted); max-width: 440px; margin: 0 auto 16px;">
            There are currently no active pending orders. All completed orders have been moved to the <strong>Delivered Page</strong>.
          </p>
          ${deliveredOrders.length > 0 ? `
            <button class="btn btn-primary btn-sm btn-glow" onclick="switchAdminTab('delivered-orders')">
              <i data-lucide="check-circle-2"></i> View Delivered Orders History (${deliveredOrders.length})
            </button>
          ` : ''}
        </div>
      `;
    } else {
      activeOrdersList.innerHTML = activeOrders.map(o => {
        const tagClass = getStatusTagClass(o.status);
        const currentNote = o.gardenerNote || '';
        const safeId = o.id.replace(/[^a-zA-Z0-9]/g, '');

        return `
          <div style="background: rgba(255,255,255,0.03); border: 1px solid var(--glass-border); padding: 18px; border-radius: var(--radius-md); margin-bottom: 16px; border-left: 4px solid #fbbf24;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 10px; flex-wrap: wrap; gap: 8px;">
              <div>
                <strong style="color: var(--primary-emerald); font-size: 1.05rem;">${o.id}</strong> — <span style="color: #fff; font-weight: 600;">Customer: ${o.customer}</span>
                <div style="font-size: 0.85rem; color: var(--text-muted); margin-top: 4px;">Item: <strong>${o.productName || 'Levitating Plant Parcel'}</strong> | Total: <span style="color: var(--primary-emerald); font-weight: 700;">$${Number(o.total).toFixed(2)}</span> | Date: ${o.date}</div>
                <div style="font-size: 0.8rem; color: var(--text-dim); margin-top: 2px;">Shipping Address: ${o.address || 'Central Bio-Dome, Unit 4B'}</div>
              </div>
              <div style="text-align: right;">
                <span class="status-tag ${tagClass}">${o.status}</span>
                <div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 6px;">Payment: ${o.paymentMethod || 'Card'} (${o.paymentStatus || 'Paid'})</div>
              </div>
            </div>

            <!-- Admin & Gardener Status Control Box -->
            <div style="background: rgba(0,0,0,0.25); padding: 12px 14px; border-radius: var(--radius-sm); border: 1px solid rgba(255,255,255,0.06); margin-top: 10px;">
              <div style="font-size: 0.78rem; color: var(--text-muted); font-weight: 600; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px;">Update Customer Order Status:</div>
              <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center;">
                <button class="btn btn-xs" style="background: rgba(245,158,11,0.2); color: #fbbf24; border: 1px solid rgba(245,158,11,0.4);" onclick="submitGardenerStatus('${o.id}', 'Order Packed')">
                  📦 Mark as Packed
                </button>
                <button class="btn btn-xs" style="background: rgba(59,130,246,0.2); color: #60a5fa; border: 1px solid rgba(59,130,246,0.4);" onclick="submitGardenerStatus('${o.id}', 'Shipped & In Transit')">
                  🚀 Mark as Shipped
                </button>
                <button class="btn btn-xs btn-glow" style="background: rgba(16,185,129,0.25); color: #34d399; border: 1px solid rgba(16,185,129,0.5); font-weight: 700;" onclick="submitGardenerStatus('${o.id}', 'Order Delivered')">
                  ✅ Mark as Delivered (Move to Delivered Page)
                </button>
              </div>
              
              <div style="display: flex; gap: 8px; margin-top: 12px;">
                <input type="text" id="note-input-${safeId}" placeholder="Optional note for customer (e.g. tracking code or care tip)..." value="${currentNote}" style="flex: 1; padding: 7px 12px; font-size: 0.82rem; background: rgba(0,0,0,0.4); border: 1px solid var(--glass-border); border-radius: 4px; color: #fff;" />
                <button class="btn btn-primary btn-xs" style="padding: 7px 14px; font-size: 0.8rem; font-weight: 600;" onclick="submitGardenerNote('${o.id}')">
                  Save & Send Note
                </button>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  // 2. Render Delivered Orders History
  const deliveredListContainer = document.getElementById('admin-delivered-orders-list');
  if (deliveredListContainer) {
    if (deliveredOrders.length === 0) {
      deliveredListContainer.innerHTML = `
        <div style="text-align: center; color: var(--text-muted); padding: 40px 20px; background: rgba(255,255,255,0.02); border-radius: var(--radius-md); border: 1px dashed var(--glass-border);">
          <i data-lucide="package-search" style="width: 42px; height: 42px; color: var(--text-muted); margin-bottom: 10px; opacity: 0.6;"></i>
          <h4 style="color: #fff; font-size: 1.1rem; margin-bottom: 6px;">No Delivered Orders Yet</h4>
          <p style="font-size: 0.86rem; color: var(--text-muted); max-width: 440px; margin: 0 auto 16px;">
            When an order is marked as <strong>Delivered</strong>, it automatically moves to this Delivered Page & updates to <strong>Previously Booked</strong> on the customer's portal.
          </p>
        </div>
      `;
    } else {
      deliveredListContainer.innerHTML = deliveredOrders.map(o => {
        const currentNote = o.gardenerNote || '';
        const safeId = o.id.replace(/[^a-zA-Z0-9]/g, '');

        return `
          <div style="background: linear-gradient(135deg, rgba(15, 23, 42, 0.75), rgba(6, 78, 59, 0.25)); border: 1px solid rgba(52, 211, 153, 0.3); border-left: 4px solid #34d399; padding: 18px; border-radius: var(--radius-md); margin-bottom: 16px;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 10px; flex-wrap: wrap; gap: 8px;">
              <div>
                <div style="display: flex; align-items: center; gap: 8px;">
                  <strong style="color: var(--primary-emerald); font-size: 1.08rem;">${o.id}</strong>
                  <span class="status-tag delivered">✅ Order Delivered</span>
                </div>
                <div style="font-size: 0.95rem; color: #fff; font-weight: 700; margin-top: 4px;">Customer: ${o.customer}</div>
                <div style="font-size: 0.85rem; color: var(--text-muted); margin-top: 4px;">
                  Item: <strong>${o.productName || 'Levitating Plant Parcel'}</strong> | Total: <span style="color: var(--primary-emerald); font-weight: 700;">$${Number(o.total).toFixed(2)}</span> | Booked: ${o.date}
                </div>
                <div style="font-size: 0.8rem; color: var(--text-dim); margin-top: 2px;">Delivery Destination: ${o.address || 'Standard Zero-G Address'}</div>
              </div>
              <div style="text-align: right;">
                <span style="font-size: 0.76rem; background: rgba(52,211,153,0.15); color: #34d399; padding: 4px 10px; border-radius: 12px; font-weight: 600; border: 1px solid rgba(52,211,153,0.3);">
                  Moved to Delivered Page
                </span>
                <div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 6px;">Payment: ${o.paymentMethod || 'Card/UPI'} (${o.paymentStatus || 'Paid'})</div>
              </div>
            </div>

            <div style="font-size: 0.82rem; background: rgba(52,211,153,0.08); border-left: 3px solid var(--primary-emerald); padding: 8px 12px; border-radius: 4px; margin-top: 10px; margin-bottom: 10px; color: #a7f3d0;">
              <strong>Updated Customer Page:</strong> Moved to Previously Booked & Marked as Delivered ✅
            </div>

            <!-- Gardener Note Editor for Delivered Order -->
            <div style="background: rgba(0,0,0,0.25); padding: 12px 14px; border-radius: var(--radius-sm); border: 1px solid rgba(255,255,255,0.06); margin-top: 8px;">
              <div style="font-size: 0.78rem; color: var(--text-muted); font-weight: 600; margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.5px;">Gardener Care Advice to Customer:</div>
              <div style="display: flex; gap: 8px;">
                <input type="text" id="note-input-${safeId}" placeholder="Add or update care tips for delivered plant..." value="${currentNote}" style="flex: 1; padding: 7px 12px; font-size: 0.82rem; background: rgba(0,0,0,0.4); border: 1px solid var(--glass-border); border-radius: 4px; color: #fff;" />
                <button class="btn btn-primary btn-xs" style="padding: 7px 14px; font-size: 0.8rem; font-weight: 600;" onclick="submitGardenerNote('${o.id}')">
                  Update Note
                </button>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  // 3. Render Product Catalog Table
  const prodTableBody = document.getElementById('admin-products-table-body');
  if (prodTableBody) {
    let displayedProducts = PRODUCTS;
    if (state.adminPlantFilter === 'active') {
      displayedProducts = activeProducts;
    } else if (state.adminPlantFilter === 'deactivated') {
      displayedProducts = deactivatedProducts;
    }

    if (displayedProducts.length === 0) {
      prodTableBody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align: center; padding: 30px; color: var(--text-muted);">
            No plants found in this filter view.
          </td>
        </tr>
      `;
    } else {
      prodTableBody.innerHTML = displayedProducts.map(p => {
        const isDeact = (p.isActive === false || p.status === 'deactivated');
        return `
          <tr class="${isDeact ? 'plant-deactivated-row' : ''}">
            <td>
              <img src="${resolveImage(p.image)}" class="adm-thumb" alt="${p.name}" />
              <strong>${p.name}</strong>
            </td>
            <td><span class="tag-badge maglev">${p.category}</span></td>
            <td>
              <div style="display: flex; align-items: center; gap: 4px;">
                <span style="color: var(--primary-emerald); font-weight: 700;">$</span>
                <input type="number" step="0.01" id="rate-input-${p.id}" value="${Number(p.price).toFixed(2)}" style="width: 75px; padding: 4px 6px; font-size: 0.85rem; background: rgba(0,0,0,0.4); border: 1px solid var(--glass-border); border-radius: 4px; color: #fff;" />
              </div>
            </td>
            <td>
              <div style="display: flex; align-items: center; gap: 4px;">
                <input type="number" id="stock-input-${p.id}" value="${p.stock !== undefined ? p.stock : 10}" min="0" style="width: 65px; padding: 4px 6px; font-size: 0.85rem; background: rgba(0,0,0,0.4); border: 1px solid var(--glass-border); border-radius: 4px; color: #fff;" />
                <button class="btn btn-xs btn-glow" onclick="handleUpdatePlantStockAndRate('${p.id}', 'adm')">Save</button>
              </div>
            </td>
            <td>
              ${isDeact 
                ? `<span class="status-badge-deactivated" title="Plant is hidden from customers in shop"><span style="width:7px;height:7px;border-radius:50%;background:#fbbf24;display:inline-block;"></span> Deactivated</span>`
                : `<span class="status-badge-active" title="Plant is active and visible in customer shop"><span style="width:7px;height:7px;border-radius:50%;background:#34d399;display:inline-block;"></span> Active</span>`
              }
            </td>
            <td>
              <div style="display: flex; align-items: center; gap: 6px;">
                ${isDeact 
                  ? `<button type="button" class="btn-sm btn-glow" style="background: rgba(16,185,129,0.25); color: #34d399; border: 1px solid rgba(16,185,129,0.5); font-weight: 700; padding: 4px 10px; font-size: 0.78rem; border-radius: 4px; display: inline-flex; align-items: center; gap: 4px; cursor: pointer;" onclick="handleReactivatePlant('${p.id}')" title="Reactivate plant for customer store"><i data-lucide="refresh-cw"></i> Reactivate</button>`
                  : `<button type="button" class="btn-warning-xs" onclick="openDeactivateConfirmModal('${p.id}')" title="Deactivate plant and hide from customers"><i data-lucide="power"></i> Deactivate</button>`
                }
                <button type="button" class="btn-info-xs" onclick="openPlantHistoryModal('${p.id}')" title="View plant specifications and past order history"><i data-lucide="history"></i> History</button>
              </div>
            </td>
          </tr>
        `;
      }).join('');
    }
  }

  // 3B. Render Admin Deactivated Table
  const adminDeactBody = document.getElementById('admin-deactivated-table-body');
  if (adminDeactBody) {
    if (deactivatedProducts.length === 0) {
      adminDeactBody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align: center; padding: 35px 20px; color: var(--text-muted);">
            <i data-lucide="check-circle" style="width: 32px; height: 32px; color: #34d399; margin-bottom: 6px; opacity: 0.8;"></i>
            <h4 style="color: #fff; margin-bottom: 4px; font-size: 1.05rem;">No Deactivated Plants</h4>
            <p style="font-size: 0.85rem; margin: 0;">All botanical items are currently active and live in the customer store.</p>
          </td>
        </tr>
      `;
    } else {
      adminDeactBody.innerHTML = deactivatedProducts.map(p => `
        <tr class="plant-deactivated-row">
          <td>
            <img src="${resolveImage(p.image)}" class="adm-thumb" alt="${p.name}" />
            <strong>${p.name}</strong>
          </td>
          <td><span class="tag-badge maglev">${p.category}</span></td>
          <td>
            <div style="display: flex; align-items: center; gap: 4px;">
              <span style="color: var(--primary-emerald); font-weight: 700;">$</span>
              <input type="number" step="0.01" id="adm-deact-rate-input-${p.id}" value="${Number(p.price).toFixed(2)}" style="width: 75px; padding: 4px 6px; font-size: 0.85rem; background: rgba(0,0,0,0.4); border: 1px solid var(--glass-border); border-radius: 4px; color: #fff;" />
            </div>
          </td>
          <td>
            <div style="display: flex; align-items: center; gap: 4px;">
              <input type="number" id="adm-deact-stock-input-${p.id}" value="${p.stock !== undefined ? p.stock : 10}" min="0" style="width: 65px; padding: 4px 6px; font-size: 0.85rem; background: rgba(0,0,0,0.4); border: 1px solid var(--glass-border); border-radius: 4px; color: #fff;" />
              <button class="btn btn-xs btn-glow" onclick="handleUpdatePlantStockAndRate('${p.id}', 'adm-deact')">Save</button>
            </div>
          </td>
          <td>
            <span class="status-badge-deactivated" title="Plant is hidden from customers in shop"><span style="width:7px;height:7px;border-radius:50%;background:#fbbf24;display:inline-block;"></span> Deactivated</span>
          </td>
          <td>
            <div style="display: flex; align-items: center; gap: 6px;">
              <button type="button" class="btn-sm btn-glow" style="background: rgba(16,185,129,0.25); color: #34d399; border: 1px solid rgba(16,185,129,0.5); font-weight: 700; padding: 4px 10px; font-size: 0.78rem; border-radius: 4px; display: inline-flex; align-items: center; gap: 4px; cursor: pointer;" onclick="handleReactivatePlant('${p.id}')" title="Reactivate plant for customer store">
                <i data-lucide="refresh-cw"></i> Reactivate
              </button>
              <button type="button" class="btn-info-xs" onclick="openPlantHistoryModal('${p.id}')" title="View plant specifications and past order history">
                <i data-lucide="history"></i> History
              </button>
            </div>
          </td>
        </tr>
      `).join('');
    }
  }

  // 4. Render Garden Revenue Table
  const revTableBody = document.getElementById('admin-revenue-table-body');
  if (revTableBody) {
    revTableBody.innerHTML = `
      <tr>
        <td><strong>${currentGarden.name}</strong></td>
        <td>${currentGarden.owner}</td>
        <td>${currentGarden.location}</td>
        <td>${activeProducts.length} active (${PRODUCTS.length} total)</td>
        <td style="color: var(--primary-emerald); font-weight: 700;">$${totalRev.toFixed(2)}</td>
      </tr>
    `;
  }

  // 5. Render Users Table
  const usersTableBody = document.getElementById('admin-users-table-body');
  if (usersTableBody) {
    usersTableBody.innerHTML = state.usersList.map(u => `
      <tr>
        <td><strong>${u.name}</strong></td>
        <td>${u.email || u.username}</td>
        <td><span class="tag-badge ${u.role === 'admin' || u.role === 'gardener' ? 'maglev' : 'petsafe'}">${u.role.toUpperCase()}</span></td>
        <td>${u.points || 100} pts</td>
        <td><span class="status-tag delivered">${u.status || 'Active'}</span></td>
      </tr>
    `).join('');
  }

  // Populate Gardener Profile Form Fields
  if (state.user) {
    const profName = document.getElementById('g-prof-name');
    if (profName) profName.value = state.user.name || '';
    const profEmail = document.getElementById('g-prof-email');
    if (profEmail) profEmail.value = state.user.email || '';
    const profUsername = document.getElementById('g-prof-username');
    if (profUsername) profUsername.value = state.user.username || '';
  }

  // 6. Populate Settings Form Fields
  const settingName = document.getElementById('g-setting-name');
  if (settingName) settingName.value = currentGarden.name;
  const settingOwner = document.getElementById('g-setting-owner');
  if (settingOwner) settingOwner.value = currentGarden.owner;
  const settingLoc = document.getElementById('g-setting-location');
  if (settingLoc) settingLoc.value = currentGarden.location;
  const settingSpec = document.getElementById('g-setting-specialty');
  if (settingSpec) settingSpec.value = currentGarden.specialty;

  if (window.lucide) window.lucide.createIcons();
}

function switchAdminTab(targetTab) {
  document.querySelectorAll('.admin-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.tab === targetTab);
  });
  document.querySelectorAll('.admin-panel').forEach(p => p.classList.add('hidden'));
  document.getElementById(`admin-panel-${targetTab}`)?.classList.remove('hidden');
}
window.switchAdminTab = switchAdminTab;

async function handleSaveGardenSettings() {
  const name = document.getElementById('g-setting-name').value.trim();
  const owner = document.getElementById('g-setting-owner').value.trim();
  const location = document.getElementById('g-setting-location').value.trim();
  const specialty = document.getElementById('g-setting-specialty').value.trim();

  const currentGarden = state.gardens[0] || { id: 'g-plantiko-01' };
  currentGarden.name = name;
  currentGarden.owner = owner;
  currentGarden.location = location;
  currentGarden.specialty = specialty;

  localStorage.setItem('plantiko_gardens', JSON.stringify(state.gardens));

  try {
    const res = await fetch(`${API_BASE}/gardens/${currentGarden.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, owner, location, specialty })
    });
    if (res.ok) {
      const updatedGarden = await res.json();
      state.gardens[0] = updatedGarden;
    }
  } catch (e) {}

  renderAdminDashboard();
  showToast('Saved & synchronized <strong>Plantiko Garden Profile</strong> in database!');
}
window.handleSaveGardenSettings = handleSaveGardenSettings;

async function handleSaveGardenerProfile() {
  const name = document.getElementById('g-prof-name').value.trim();
  const email = document.getElementById('g-prof-email').value.trim();
  const password = document.getElementById('g-prof-password').value.trim();

  if (!name || !email) {
    showToast('Name and email are required.');
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/auth/profile`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password: password || undefined })
    });

    if (res.ok) {
      const data = await res.json();
      if (data.user) {
        state.user = data.user;
        localStorage.setItem('plantiko_user', JSON.stringify(state.user));
        document.getElementById('g-prof-password').value = '';
        updateUserNavUI();
        renderAdminDashboard();
        showToast('Gardener Account Profile saved successfully in database!');
        return;
      }
    } else {
      const err = await res.json();
      showToast(`Failed to save profile: ${err.error || 'Server error'}`);
      return;
    }
  } catch (e) {
    showToast('Failed to save profile: Network error');
  }
}
window.handleSaveGardenerProfile = handleSaveGardenerProfile;

async function handleAdminAddGarden() {
  const name = document.getElementById('adm-g-name').value;
  const owner = document.getElementById('adm-g-owner').value;
  const location = document.getElementById('adm-g-location').value;
  const specialty = document.getElementById('adm-g-specialty').value || 'Botanical Floating Systems';

  const newGarden = {
    id: 'g-custom-' + Date.now(),
    name,
    owner,
    location,
    specialty,
    totalSales: 0.00,
    plantsCount: 0
  };

  state.gardens.unshift(newGarden);
  localStorage.setItem('plantiko_gardens', JSON.stringify(state.gardens));

  try {
    await fetch(`${API_BASE}/gardens`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newGarden)
    });
  } catch (e) {}

  renderAdminDashboard();
  showToast(`Registered new Garden: <strong>${name}</strong>`);
  document.getElementById('add-garden-form').reset();
}


// =========================================================================
// PLANT DEACTIVATION, REACTIVATION & ORDER HISTORY
// =========================================================================

function openDeactivateConfirmModal(id) {
  const p = PRODUCTS.find(prod => prod.id === id);
  if (!p) return;

  state.pendingDeactivateId = id;
  const modal = document.getElementById('deactivate-confirm-modal');
  const preview = document.getElementById('deactivate-plant-preview');

  if (preview) {
    preview.innerHTML = `
      <img src="${resolveImage(p.image)}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px; border: 1px solid var(--glass-border);" alt="${p.name}" />
      <div style="flex: 1;">
        <h4 style="color: #fff; font-size: 1.05rem; margin: 0 0 4px 0;">${p.name}</h4>
        <div style="font-size: 0.82rem; color: var(--text-muted); display: flex; gap: 10px; flex-wrap: wrap;">
          <span>Category: <strong style="color: #a7f3d0;">${p.category || 'indoor'}</strong></span>
          <span>Fixed Rate: <strong style="color: var(--primary-emerald);">$${Number(p.price).toFixed(2)}</strong></span>
          <span>Stock: <strong style="color: #fff;">${p.stock !== undefined ? p.stock : 10} units</strong></span>
        </div>
      </div>
    `;
  }

  if (modal) {
    modal.classList.remove('hidden');
    if (window.lucide) window.lucide.createIcons();
  }
}
window.openDeactivateConfirmModal = openDeactivateConfirmModal;

function closeDeactivateModal() {
  state.pendingDeactivateId = null;
  const modal = document.getElementById('deactivate-confirm-modal');
  if (modal) modal.classList.add('hidden');
}
window.closeDeactivateModal = closeDeactivateModal;

async function executePlantDeactivation() {
  const id = state.pendingDeactivateId;
  if (!id) return;

  const p = PRODUCTS.find(prod => prod.id === id);
  if (!p) return;

  p.isActive = false;
  p.status = 'deactivated';

  try {
    const res = await fetch(`${API_BASE}/products/${id}/deactivate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    });
    if (!res.ok) {
      await fetch(`${API_BASE}/products/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_active: false, status: 'deactivated' })
      });
    }
  } catch (e) {
    console.warn('Deactivated locally in frontend state:', e);
  }

  closeDeactivateModal();

  // 1. Re-render customer page -> plant immediately removed from customer view
  renderProducts();

  // 2. Re-render gardener & admin dashboards
  renderGardenerPortal();
  renderAdminDashboard();

  // 3. Switch to Deactivated Page
  switchAdminTab('deactivated');
  switchGardenerTab('deactivated');

  showToast(`Plant <strong>${p.name}</strong> has been deactivated and moved to the Deactivated Page. Removed from customer shop.`);
}
window.executePlantDeactivation = executePlantDeactivation;

async function handleReactivatePlant(id) {
  const p = PRODUCTS.find(prod => prod.id === id);
  if (!p) return;

  p.isActive = true;
  p.status = 'active';

  try {
    const res = await fetch(`${API_BASE}/products/${id}/activate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    });
    if (!res.ok) {
      await fetch(`${API_BASE}/products/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_active: true, status: 'active' })
      });
    }
  } catch (e) {
    console.warn('Reactivated locally in frontend state:', e);
  }

  renderProducts();
  renderGardenerPortal();
  renderAdminDashboard();

  switchAdminTab('products');
  switchGardenerTab('inventory');

  showToast(`Plant <strong>${p.name}</strong> reactivated! It is now live in the customer shop.`);
}
window.handleReactivatePlant = handleReactivatePlant;

function deleteAdminProduct(id) {
  openDeactivateConfirmModal(id);
}
window.deleteAdminProduct = deleteAdminProduct;

async function openPlantHistoryModal(id) {
  const p = PRODUCTS.find(prod => prod.id === id);
  if (!p) return;

  const modal = document.getElementById('plant-history-modal');
  if (!modal) return;

  const headerEl = document.getElementById('plant-history-header');
  const metricsEl = document.getElementById('plant-history-metrics');
  const contentEl = document.getElementById('plant-history-content');
  const footerEl = document.getElementById('plant-history-footer');

  if (contentEl) {
    contentEl.innerHTML = `<div style="text-align: center; padding: 40px; color: var(--text-muted);"><i data-lucide="loader" class="spin"></i> Loading botanical history and sales records...</div>`;
    if (window.lucide) window.lucide.createIcons();
  }
  modal.classList.remove('hidden');

  let historyData = null;
  try {
    const res = await fetch(`${API_BASE}/products/${id}/history`);
    if (res.ok) {
      historyData = await res.json();
    }
  } catch (e) { }

  const isDeactivated = (p.isActive === false || p.status === 'deactivated');
  const matchingOrders = (state.orders || []).filter(o => {
    if (o.items && Array.isArray(o.items) && o.items.length > 0) {
      return o.items.some(it => it.productId === p.id || (it.productName && it.productName.trim().toLowerCase() === p.name.trim().toLowerCase()));
    }
    return (o.productName && o.productName.trim().toLowerCase().includes(p.name.trim().toLowerCase()));
  });

  const backendHistory = (historyData && historyData.history) ? historyData.history : [];
  
  let totalUnits = 0;
  let totalRevenue = 0;

  if (backendHistory.length > 0) {
    totalUnits = historyData.stats.totalUnitsSold;
    totalRevenue = historyData.stats.totalRevenue;
  } else {
    matchingOrders.forEach(o => {
      let q = 1;
      let amt = Number(o.total || p.price);
      if (o.items && Array.isArray(o.items)) {
        const item = o.items.find(it => it.productId === p.id || (it.productName && it.productName.trim().toLowerCase() === p.name.trim().toLowerCase()));
        if (item) {
          q = Number(item.quantity || 1);
          amt = Number(item.total ?? (item.price * q));
        }
      }
      totalUnits += q;
      totalRevenue += amt;
    });
  }

  // 1. Header
  if (headerEl) {
    headerEl.innerHTML = `
      <img src="${resolveImage(p.image)}" style="width: 64px; height: 64px; object-fit: cover; border-radius: 10px; border: 1px solid var(--glass-border);" alt="${p.name}" />
      <div style="flex: 1;">
        <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
          <h3 style="color: #fff; font-size: 1.3rem; margin: 0;">${p.name}</h3>
          ${isDeactivated 
            ? `<span class="status-badge-deactivated"><span style="width:7px;height:7px;border-radius:50%;background:#fbbf24;"></span> Deactivated (Hidden from Customer View)</span>`
            : `<span class="status-badge-active"><span style="width:7px;height:7px;border-radius:50%;background:#34d399;"></span> Active in Customer Store</span>`
          }
        </div>
        <p style="color: var(--text-muted); font-size: 0.85rem; margin: 4px 0 0 0;">
          Category: <strong style="color: #a7f3d0;">${p.category}</strong> | Garden: <strong style="color: #fff;">${p.gardenName || 'Plantiko Bio-Garden'}</strong> | Gardener: <strong style="color: #fff;">${p.gardenerName || 'Master Kenji'}</strong>
        </p>
      </div>
    `;
  }

  // 2. Metrics Grid
  if (metricsEl) {
    metricsEl.innerHTML = `
      <div class="admin-metric-card">
        <span class="m-lbl">Current Fixed Rate</span>
        <span class="m-val" style="color: var(--primary-emerald);">$${Number(p.price).toFixed(2)}</span>
      </div>
      <div class="admin-metric-card">
        <span class="m-lbl">Remaining Stock</span>
        <span class="m-val" style="color: #fff;">${p.stock !== undefined ? p.stock : 10}</span>
      </div>
      <div class="admin-metric-card">
        <span class="m-lbl">Total Units Sold</span>
        <span class="m-val" style="color: #60a5fa;">${totalUnits}</span>
      </div>
      <div class="admin-metric-card">
        <span class="m-lbl">Historical Revenue</span>
        <span class="m-val" style="color: var(--primary-emerald);">$${Number(totalRevenue).toFixed(2)}</span>
      </div>
    `;
  }

  // 3. Content: Specifications + Order History
  const ordersToDisplay = backendHistory.length > 0 ? backendHistory : matchingOrders.map(o => {
    let q = 1;
    let amt = Number(o.total || p.price);
    if (o.items && Array.isArray(o.items)) {
      const item = o.items.find(it => it.productId === p.id || (it.productName && it.productName.trim().toLowerCase() === p.name.trim().toLowerCase()));
      if (item) {
        q = Number(item.quantity || 1);
        amt = Number(item.total ?? (item.price * q));
      }
    }
    return {
      orderId: o.id,
      customer: o.customer,
      customerPhone: o.customerPhone || '',
      date: o.date,
      quantity: q,
      amount: amt,
      orderStatus: o.status,
      paymentMethod: o.paymentMethod || 'Card',
      paymentStatus: o.paymentStatus || 'Paid',
      gardenerNote: o.gardenerNote || ''
    };
  });

  if (contentEl) {
    contentEl.innerHTML = `
      <!-- Preserved Botanical Specifications -->
      <div class="plant-spec-card">
        <h4 style="color: #fff; font-size: 0.95rem; margin: 0 0 10px 0; display: flex; align-items: center; gap: 6px;">
          <i data-lucide="file-text" style="width: 16px; height: 16px; color: var(--primary-emerald);"></i> Preserved Plant Data & Specifications
        </h4>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; font-size: 0.83rem;">
          <div><span style="color: var(--text-muted);">Feature Badge:</span> <strong>${p.badge || 'Zero-G MagLev'}</strong></div>
          <div><span style="color: var(--text-muted);">Levitation Stability:</span> <strong>${p.levitationStability || '99.9% Quantum Lock'}</strong></div>
          <div><span style="color: var(--text-muted);">Light Needs:</span> <strong>${p.light || 'Bright indirect'}</strong></div>
          <div><span style="color: var(--text-muted);">Watering Schedule:</span> <strong>${p.water || 'Auto-misting'}</strong></div>
          <div><span style="color: var(--text-muted);">Dimensions:</span> <strong>${p.dimensions || '30cm x 30cm'}</strong></div>
          <div><span style="color: var(--text-muted);">Pet Safety:</span> <strong>${p.pet === 'safe' ? 'Pet Safe' : 'Standard'}</strong></div>
        </div>
        ${p.description ? `
          <div style="margin-top: 10px; padding-top: 8px; border-top: 1px solid rgba(255,255,255,0.06); font-size: 0.82rem; color: #cbd5e1;">
            <span style="color: var(--text-muted);">Description & Care Tips:</span> ${p.description}
          </div>
        ` : ''}
      </div>

      <!-- Past Customer Orders History -->
      <div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
          <h4 style="color: #fff; font-size: 0.95rem; margin: 0; display: flex; align-items: center; gap: 6px;">
            <i data-lucide="history" style="width: 16px; height: 16px; color: #60a5fa;"></i> Customer Order History (${ordersToDisplay.length})
          </h4>
          <span style="font-size: 0.78rem; color: var(--text-muted);">All historical purchases containing this plant</span>
        </div>

        ${ordersToDisplay.length === 0 ? `
          <div style="text-align: center; padding: 25px 15px; background: rgba(255,255,255,0.02); border-radius: 8px; border: 1px dashed var(--glass-border); color: var(--text-muted); font-size: 0.85rem;">
            <i data-lucide="package-open" style="width: 32px; height: 32px; margin-bottom: 6px; opacity: 0.6;"></i>
            <div>No previous customer orders recorded for this botanical.</div>
            <div style="font-size: 0.78rem; margin-top: 4px;">All plant specifications and gardener details are safely archived above.</div>
          </div>
        ` : `
          <div class="table-responsive">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Qty</th>
                  <th>Subtotal</th>
                  <th>Order Status</th>
                  <th>Payment</th>
                </tr>
              </thead>
              <tbody>
                ${ordersToDisplay.map(ord => {
                  const tagClass = getStatusTagClass(ord.orderStatus);
                  return `
                    <tr>
                      <td><strong style="color: var(--primary-emerald);">${ord.orderId}</strong></td>
                      <td>
                        <strong>${ord.customer}</strong>
                        ${ord.customerPhone ? `<div style="font-size: 0.75rem; color: var(--text-muted);">${ord.customerPhone}</div>` : ''}
                      </td>
                      <td><span style="font-size: 0.8rem; color: var(--text-muted);">${ord.date}</span></td>
                      <td><strong>${ord.quantity}</strong></td>
                      <td><strong style="color: var(--primary-emerald);">$${Number(ord.amount).toFixed(2)}</strong></td>
                      <td><span class="status-tag ${tagClass}" style="font-size: 0.72rem;">${ord.orderStatus}</span></td>
                      <td><span style="font-size: 0.78rem; color: var(--text-muted);">${ord.paymentMethod} (${ord.paymentStatus})</span></td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;
  }

  // 4. Footer
  if (footerEl) {
    footerEl.innerHTML = `
      <div>
        ${isDeactivated ? `
          <button type="button" class="btn btn-sm btn-glow" style="background: rgba(16,185,129,0.25); color: #34d399; border: 1px solid rgba(16,185,129,0.5); font-weight: 700;" onclick="handleReactivatePlant('${p.id}'); closePlantHistoryModal();">
            <i data-lucide="refresh-cw"></i> Reactivate Plant for Customer Store
          </button>
        ` : `
          <button type="button" class="btn btn-warning-xs" onclick="closePlantHistoryModal(); openDeactivateConfirmModal('${p.id}');">
            <i data-lucide="power"></i> Deactivate Plant
          </button>
        `}
      </div>
      <button type="button" class="btn btn-secondary btn-sm" onclick="closePlantHistoryModal()">
        Close
      </button>
    `;
  }

  if (window.lucide) window.lucide.createIcons();
}
window.openPlantHistoryModal = openPlantHistoryModal;

function closePlantHistoryModal() {
  const modal = document.getElementById('plant-history-modal');
  if (modal) modal.classList.add('hidden');
}
window.closePlantHistoryModal = closePlantHistoryModal;

function setGardenerPlantFilter(filter) {
  state.gardenerPlantFilter = filter;
  ['all', 'active', 'deactivated'].forEach(f => {
    const btn = document.getElementById(`g-filter-${f}`);
    if (btn) btn.classList.toggle('active', f === filter);
  });
  renderGardenerPortal();
}
window.setGardenerPlantFilter = setGardenerPlantFilter;

function setAdminPlantFilter(filter) {
  state.adminPlantFilter = filter;
  ['all', 'active', 'deactivated'].forEach(f => {
    const btn = document.getElementById(`adm-filter-${f}`);
    if (btn) btn.classList.toggle('active', f === filter);
  });
  renderAdminDashboard();
}
window.setAdminPlantFilter = setAdminPlantFilter;

function handleInitialUrlNavigation() {
  const hash = window.location.hash;
  const path = window.location.pathname;
  if (hash === '#deactivated' || path.includes('/deactivated')) {
    setTimeout(() => {
      switchAdminTab('deactivated');
      switchGardenerTab('deactivated');
    }, 150);
  }
}


async function toggleOrderStatus(orderId) {
  const o = state.orders.find(ord => ord.id === orderId);
  if (o) {
    o.status = o.status.includes('Transit') ? 'Delivered' : 'Levitating in Transit';
    localStorage.setItem('plantiko_orders', JSON.stringify(state.orders));

    try {
      const encodedId = encodeURIComponent(orderId);
      const res = await fetch(`${API_BASE}/orders/${encodedId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRFToken': getCsrfToken()
        },
        body: JSON.stringify({ id: orderId, status: o.status })
      });
      if (!res.ok) {
        await fetch(`${API_BASE}/orders`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'X-CSRFToken': getCsrfToken()
          },
          body: JSON.stringify({ id: orderId, status: o.status })
        });
      }
    } catch (e) {
      try {
        await fetch(`${API_BASE}/orders`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'X-CSRFToken': getCsrfToken()
          },
          body: JSON.stringify({ id: orderId, status: o.status })
        });
      } catch (err) {}
    }

    renderAdminDashboard();
    showToast(`Updated status for ${o.id}`);
  }
}

// --- 12. Quick View Modal Builder ---
function openQuickView(productId) {
  const p = PRODUCTS.find(prod => prod.id === productId);
  if (!p) return;

  const isWish = state.wishlist.has(p.id);
  const currentStock = p.stock !== undefined ? Number(p.stock) : 10;
  const isOutOfStock = currentStock <= 0;

  quickviewContent.innerHTML = `
    <div class="qv-img-box">
      <img src="${resolveImage(p.image)}" alt="${p.name}" />
    </div>

    <div class="qv-details">
      <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
        <span class="product-category">${p.category}</span>
        ${isOutOfStock ? '<span class="tag-badge out-of-stock">Out of Stock</span>' : ''}
      </div>
      <h2>${p.name}</h2>

      <div class="product-rating" style="margin-bottom: 12px;">
        <span class="stars-text">★★★★★</span>
        <span>${p.rating} (${p.reviewsCount} verified reviews)</span>
      </div>

      <div class="qv-price">$${p.price.toFixed(2)}</div>
      <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 16px;">${p.description}</p>

      <div class="qv-spec-list">
        <div><strong>Levitation Field:</strong> ${p.levitationStability}</div>
        <div><strong>Dimensions:</strong> ${p.dimensions}</div>
        <div><strong>Light Specs:</strong> ${p.light.toUpperCase()} Light</div>
        <div><strong>Watering:</strong> ${p.water.toUpperCase()}</div>
        <div><strong>Stock Status:</strong> ${isOutOfStock ? '<span style="color:#f87171; font-weight:600;">Out of Stock (0 units)</span>' : `<span style="color:var(--primary-emerald); font-weight:500;">${currentStock} units available</span>`}</div>
      </div>

      <div style="display: flex; gap: 14px; align-items: center; margin-top: 24px;">
        ${isOutOfStock ? `
          <button class="btn btn-secondary disabled out-of-stock" style="flex-grow: 1; cursor: not-allowed;" disabled title="Currently out of stock">
            <i data-lucide="slash"></i>
            <span>Out of Stock</span>
          </button>
        ` : `
          <button class="btn btn-primary btn-glow" style="flex-grow: 1;" onclick="addToCart('${p.id}'); closeModals();">
            <i data-lucide="shopping-bag"></i>
            <span>Add to Cart</span>
          </button>
        `}
        <button class="icon-btn" onclick="toggleWishlist('${p.id}'); openQuickView('${p.id}');">
          <i data-lucide="heart" ${isWish ? 'fill="currentColor"' : ''}></i>
        </button>
      </div>
    </div>
  `;

  quickviewModal.classList.remove('hidden');
  if (window.lucide) window.lucide.createIcons();
}

// --- 13. Plant Finder Quiz Assistant ---
function initQuizLogic() {
  const quizButtons = document.querySelectorAll('.quiz-btn');
  quizButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const parent = e.target.closest('.quiz-options');
      parent.querySelectorAll('.quiz-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      evaluateQuiz();
    });
  });

  evaluateQuiz();
}

function evaluateQuiz() {
  const light = document.querySelector('.quiz-btn.active[data-param="light"]')?.dataset.val || 'low';
  const water = document.querySelector('.quiz-btn.active[data-param="water"]')?.dataset.val || 'auto';
  const pet = document.querySelector('.quiz-btn.active[data-param="pet"]')?.dataset.val || 'safe';

  let match = PRODUCTS.find(p => p.pet === pet && p.light === light) || PRODUCTS[0];
  const isMatchOutOfStock = match.stock !== undefined && Number(match.stock) <= 0;

  quizRecommendedCard.innerHTML = `
    <div class="product-card" style="margin:0;">
      <div class="product-img-box" style="height: 180px;">
        <img src="${resolveImage(match.image)}" alt="${match.name}" />
      </div>
      <div class="product-info">
        <span class="product-category">${match.category}</span>
        <h4 style="font-family: var(--font-display); font-size: 1.1rem; margin-bottom: 6px;">${match.name}</h4>
        <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 12px;">Matched for ${light} light & ${pet === 'safe' ? 'Pet safe spaces' : 'General care'}.</p>
        <div class="product-footer">
          <span class="price-tag">$${match.price.toFixed(2)}</span>
          ${isMatchOutOfStock ? `
            <button class="add-cart-btn disabled out-of-stock" disabled title="Out of Stock">
              <span>Out of Stock</span>
            </button>
          ` : `
            <button class="add-cart-btn" onclick="addToCart('${match.id}')">Add to Cart</button>
          `}
        </div>
      </div>
    </div>
  `;
}

// --- 14. Mouse 3D Parallax Tilt Physics ---
function initParallaxEffect() {
  const heroCard = document.getElementById('hero-levitation-card');
  const heroPlantImg = document.getElementById('hero-plant-img');
  if (!heroCard || !heroPlantImg) return;

  document.addEventListener('mousemove', (e) => {
    const { clientX, clientY } = e;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    const moveX = (clientX - centerX) / 30;
    const moveY = (clientY - centerY) / 30;

    heroCard.style.transform = `rotateY(${moveX}deg) rotateX(${-moveY}deg)`;
    heroPlantImg.style.transform = `translate(${moveX * 1.5}px, ${moveY * 1.5}px)`;
  });
}

// --- 15. Toast Notification Banner ---
function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <i data-lucide="check-circle-2" style="color: var(--primary-emerald); width: 20px; height: 20px;"></i>
    <span>${message}</span>
  `;
  toastContainer.appendChild(toast);
  if (window.lucide) window.lucide.createIcons();

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

function isOrderForUser(o, user) {
  if (!o) return false;
  if (!user || user.role === 'admin') return true;
  const cust = (o.customer || '').toLowerCase();
  const uname = (user.name || '').toLowerCase();
  const uuser = (user.username || '').toLowerCase();
  const uemail = (user.email || '').toLowerCase();

  if (!cust) return true;
  return (
    (uname && cust.includes(uname)) ||
    (uuser && cust.includes(uuser)) ||
    (uemail && cust.includes(uemail)) ||
    (uname && uname.includes(cust)) ||
    (uuser && uuser.includes(cust))
  );
}

// --- 16. Customer Profile & Order Tracking Renderer ---
function renderProfile() {
  const container = document.getElementById('profile-modal-content');
  if (!container) return;

  const user = state.user || {
    name: 'Commander Alex Rivera',
    email: 'alex@plantiko.com',
    role: 'customer',
    points: 1450,
    status: 'Indoor Pioneer Member'
  };

  // Find customer's orders (matching customer name, email, or all orders if guest/admin)
  let userOrders = state.orders.filter(o => isOrderForUser(o, user));
  if (userOrders.length === 0 && state.orders.length > 0) {
    userOrders = state.orders;
  }

  container.innerHTML = `
    <div class="profile-header">
      <div class="profile-avatar">
        <i data-lucide="${user.role === 'gardener' ? 'sprout' : user.role === 'admin' ? 'shield-check' : 'user-check'}"></i>
      </div>
      <div>
        <h3 style="margin-bottom: 2px;">${user.name}</h3>
        <span class="user-tier">${user.status || 'Active Member'} (${user.role.toUpperCase()})</span>
      </div>
    </div>

    <div class="profile-stats-grid">
      <div class="p-stat">
        <span class="p-val">${userOrders.length}</span>
        <span class="p-lbl">Total Orders</span>
      </div>
      <div class="p-stat">
        <span class="p-val">100%</span>
        <span class="p-lbl">Hydration Score</span>
      </div>
      <div class="p-stat">
        <span class="p-val">${user.points || 1450}</span>
        <span class="p-lbl">Bio-Points</span>
      </div>
    </div>

    <div class="profile-section" style="margin-top: 24px;">
      <h4 style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
        <span style="display: flex; align-items: center; gap: 8px;"><i data-lucide="package" style="color: var(--primary-emerald);"></i> My Orders & Live Status Tracking</span>
        <span style="font-size: 0.78rem; font-weight: normal; color: var(--text-muted);">${userOrders.length} order(s)</span>
      </h4>

      ${userOrders.length === 0 ? `
        <div style="text-align: center; padding: 24px; color: var(--text-muted); background: rgba(255,255,255,0.02); border-radius: 8px;">
          No active orders found for your profile. Explore our levitating plants catalog!
        </div>
      ` : userOrders.map(o => {
        const stageIdx = getOrderStageIndex(o.status);
        const tagClass = getStatusTagClass(o.status);
        return `
          <div style="background: rgba(255,255,255,0.03); border: 1px solid var(--glass-border); padding: 18px; border-radius: var(--radius-md); margin-bottom: 16px;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
              <div>
                <strong style="color: var(--primary-emerald); font-size: 1.05rem;">${o.id}</strong>
                <div style="font-size: 0.9rem; color: #fff; font-weight: 600; margin-top: 2px;">${o.productName || 'Floating Botanical Parcel'}</div>
                <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 4px;">Garden: <strong>${o.gardenName || 'Zero-G Garden'}</strong> | Total: $${o.total.toFixed(2)} | Date: ${o.date}</div>
              </div>
              <span class="status-tag ${tagClass}">${o.status}</span>
            </div>

            <!-- Visual 4-Step Order Tracking Stepper -->
            <div class="order-tracker-stepper">
              <div class="order-tracker-step ${stageIdx >= 1 ? (stageIdx > 1 ? 'completed' : 'active') : ''}">
                <div class="step-icon-bubble">${stageIdx > 1 ? '✓' : '1'}</div>
                <span class="step-label">Placed</span>
              </div>
              <div class="order-tracker-step ${stageIdx >= 2 ? (stageIdx > 2 ? 'completed' : 'active') : ''}">
                <div class="step-icon-bubble">${stageIdx > 2 ? '✓' : '2'}</div>
                <span class="step-label">Packed</span>
              </div>
              <div class="order-tracker-step ${stageIdx >= 3 ? (stageIdx > 3 ? 'completed' : 'active') : ''}">
                <div class="step-icon-bubble">${stageIdx > 3 ? '✓' : '3'}</div>
                <span class="step-label">Shipped</span>
              </div>
              <div class="order-tracker-step ${stageIdx >= 4 ? 'completed' : ''}">
                <div class="step-icon-bubble">${stageIdx >= 4 ? '✓' : '4'}</div>
                <span class="step-label">Delivered</span>
              </div>
            </div>

            ${o.gardenerNote ? `
              <div style="font-size: 0.84rem; background: rgba(52,211,153,0.08); border-left: 3px solid var(--primary-emerald); padding: 8px 12px; border-radius: 4px; margin-top: 12px; color: #a7f3d0;">
                <strong>💬 Gardener Update (${o.gardenerName || 'Gardener'}):</strong> "${o.gardenerNote}"
              </div>
            ` : ''}
          </div>
        `;
      }).join('')}
    </div>
  `;

  if (window.lucide) window.lucide.createIcons();
}

// --- Customer Order Viewing & Dedicated Page Logic ---
function openCustomerOrdersPage() {
  const storefrontMain = document.getElementById('storefront-main');
  const ordersPageView = document.getElementById('customer-orders-page-view');
  if (storefrontMain) storefrontMain.classList.add('hidden');
  if (ordersPageView) ordersPageView.classList.remove('hidden');
  closeModals();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  fetchAndRenderCustomerOrdersPage();
  startCustomerOrderPolling();
}

function closeCustomerOrdersPage() {
  const storefrontMain = document.getElementById('storefront-main');
  const ordersPageView = document.getElementById('customer-orders-page-view');
  if (storefrontMain) storefrontMain.classList.remove('hidden');
  if (ordersPageView) ordersPageView.classList.add('hidden');
  stopCustomerOrderPolling();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openCustomerOrdersModal(orderId = null) {
  openCustomerOrdersPage();
}

function closeCustomerOrdersModal() {
  closeCustomerOrdersPage();
}

function startCustomerOrderPolling() {
  stopCustomerOrderPolling();
  customerOrderPollTimer = setInterval(async () => {
    try {
      const res = await fetch(`${API_BASE}/orders`);
      if (res.ok) {
        const ordersData = await res.json();
        if (ordersData && Array.isArray(ordersData)) {
          const currentStr = JSON.stringify(state.orders);
          const newStr = JSON.stringify(ordersData);
          if (currentStr !== newStr) {
            state.orders = ordersData;
            localStorage.setItem('plantiko_orders', newStr);
            renderCustomerOrders();
            renderGardenerPortal();
            updateNavOrdersCount();
          }
        }
      }
    } catch (e) {}
  }, 1500);
}

// Instant cross-tab real-time sync for customer page & gardener status updates
window.addEventListener('storage', (e) => {
  if ((e.key === 'plantiko_orders' || e.key === 'plantkart_orders') && e.newValue) {
    try {
      const updatedOrders = JSON.parse(e.newValue);
      if (Array.isArray(updatedOrders)) {
        state.orders = updatedOrders;
        renderCustomerOrders();
        renderGardenerPortal();
        updateNavOrdersCount();
      }
    } catch (err) {}
  }
});

function stopCustomerOrderPolling() {
  if (customerOrderPollTimer) {
    clearInterval(customerOrderPollTimer);
    customerOrderPollTimer = null;
  }
}

async function fetchAndRenderCustomerOrdersPage() {
  try {
    const res = await fetch(`${API_BASE}/orders`);
    if (res.ok) {
      const ordersData = await res.json();
      if (ordersData && Array.isArray(ordersData)) {
        state.orders = ordersData;
        localStorage.setItem('plantiko_orders', JSON.stringify(state.orders));
      }
    }
  } catch (e) {}
  renderCustomerOrders();
  updateNavOrdersCount();
}

function updateNavOrdersCount() {
  if (!navOrdersCount) return;
  const user = state.user;
  let userOrders = state.orders.filter(o => isOrderForUser(o, user));
  if (userOrders.length === 0 && state.orders.length > 0) {
    userOrders = state.orders;
  }
  if (userOrders.length > 0) {
    navOrdersCount.textContent = userOrders.length;
    navOrdersCount.classList.remove('hidden');
  } else {
    navOrdersCount.classList.add('hidden');
  }
}

function renderCustomerOrders() {
  renderCustomerOrdersPage();
  renderProfile();
}

function setCustomerOrdersTab(tab) {
  state.customerOrdersTab = tab;
  renderCustomerOrdersPage();
}
window.setCustomerOrdersTab = setCustomerOrdersTab;

function renderCustomerOrdersPage() {
  const container = document.getElementById('customer-orders-page-content');
  if (!container) return;

  if (selectedCustomerOrderId) {
    renderCustomerOrderDetails(selectedCustomerOrderId, container);
    return;
  }

  const user = state.user || { name: 'Commander Alex Rivera', email: 'alex@plantiko.com', role: 'customer' };
  
  let allUserOrders = state.orders.filter(o => isOrderForUser(o, user));
  if (allUserOrders.length === 0 && state.orders.length > 0) {
    allUserOrders = state.orders;
  }

  const activeOrders = allUserOrders.filter(o => !o.status.toLowerCase().includes('delivered'));
  const historyOrders = allUserOrders.filter(o => o.status.toLowerCase().includes('delivered'));
  const totalPlantsBooked = allUserOrders.reduce((sum, o) => sum + (o.itemsCount || 1), 0);
  const mostRecentOrder = allUserOrders.length > 0 ? allUserOrders[0] : null;

  state.customerOrdersTab = state.customerOrdersTab || 'active';
  const currentTab = state.customerOrdersTab;

  let recentHtml = '';
  if (mostRecentOrder) {
    const stageIdx = getOrderStageIndex(mostRecentOrder.status);
    const tagClass = getStatusTagClass(mostRecentOrder.status);

    let statusExplanation = "Your plant order has been recorded and transmitted to the garden master.";
    let estDelivery = "Estimated Express Delivery: 24 - 48 Hours";
    if (stageIdx === 2) {
      statusExplanation = "Gardener has carefully packed your levitating plant with zero-g protective foam and misting core.";
      estDelivery = "Estimated Delivery: Within 24 Hours";
    } else if (stageIdx === 3) {
      statusExplanation = "Parcel has left the nursery bio-dome and is currently in transit to your address.";
      estDelivery = "Estimated Delivery: Out for Delivery Today";
    } else if (stageIdx === 4) {
      statusExplanation = "Parcel successfully delivered and installed at your location.";
      estDelivery = "Status: Delivered & Installed";
    }

    recentHtml = `
      <!-- 🌟 Featured Card: Status of Most Recent Booked Item -->
      <div style="background: linear-gradient(135deg, rgba(15, 23, 42, 0.9), rgba(6, 78, 59, 0.4)); border: 2px solid var(--primary-emerald); border-radius: var(--radius-lg); padding: 24px; margin-bottom: 24px; box-shadow: 0 0 30px rgba(52, 211, 153, 0.2);">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--glass-border); padding-bottom: 14px; margin-bottom: 16px; flex-wrap: wrap; gap: 10px;">
          <div>
            <span style="font-size: 0.78rem; text-transform: uppercase; letter-spacing: 1px; color: var(--primary-emerald); font-weight: 800; display: flex; align-items: center; gap: 6px;">
              ⭐ MOST RECENT BOOKED ITEM STATUS
            </span>
            <div style="display: flex; align-items: center; gap: 12px; margin-top: 4px;">
              <h3 style="font-size: 1.3rem; color: #fff;">${mostRecentOrder.id}</h3>
              <span class="status-tag ${tagClass}">${mostRecentOrder.status}</span>
            </div>
            <div style="font-size: 0.88rem; color: var(--text-muted); margin-top: 2px;">
              Item: <strong style="color: #fff;">${mostRecentOrder.productName || 'Floating Botanical Parcel'}</strong> | Booked on: ${mostRecentOrder.date}
            </div>
          </div>
          <div style="text-align: right;">
            <div style="font-size: 1.25rem; font-weight: 900; color: var(--primary-emerald);">$${mostRecentOrder.total.toFixed(2)}</div>
            <div class="live-sync-badge" style="margin-top: 6px;">
              <span class="live-sync-pulse"></span> Live Gardener Sync
            </div>
          </div>
        </div>

        <!-- 4-Step Stepper -->
        <div class="order-tracker-stepper" style="margin: 20px 0;">
          <div class="order-tracker-step ${stageIdx >= 1 ? (stageIdx > 1 ? 'completed' : 'active') : ''}">
            <div class="step-icon-bubble">${stageIdx > 1 ? '✓' : '1'}</div>
            <span class="step-label">Order Placed</span>
          </div>
          <div class="order-tracker-step ${stageIdx >= 2 ? (stageIdx > 2 ? 'completed' : 'active') : ''}">
            <div class="step-icon-bubble">${stageIdx > 2 ? '✓' : '2'}</div>
            <span class="step-label">Packed by Gardener</span>
          </div>
          <div class="order-tracker-step ${stageIdx >= 3 ? (stageIdx > 3 ? 'completed' : 'active') : ''}">
            <div class="step-icon-bubble">${stageIdx > 3 ? '✓' : '3'}</div>
            <span class="step-label">Shipped & In Transit</span>
          </div>
          <div class="order-tracker-step ${stageIdx >= 4 ? 'completed' : ''}">
            <div class="step-icon-bubble">${stageIdx >= 4 ? '✓' : '4'}</div>
            <span class="step-label">Delivered</span>
          </div>
        </div>

        <div style="font-size: 0.88rem; background: rgba(0,0,0,0.35); border: 1px solid rgba(255,255,255,0.08); padding: 12px 16px; border-radius: var(--radius-sm); color: #d1d5db; margin-top: 14px;">
          <div>📌 <strong>Current Delivery Phase:</strong> ${statusExplanation}</div>
          <div style="color: #34d399; font-weight: 700; margin-top: 4px;">🚀 ${estDelivery}</div>
        </div>

        <!-- Gardener Live Note Callout -->
        <div class="gardener-note-box" style="margin-top: 16px;">
          <div class="note-title">
            <i data-lucide="sprout" style="color: #34d399;"></i>
            Live Note from Gardener (${mostRecentOrder.gardenerName || 'Master Kenji'}):
          </div>
          <p class="note-content">
            ${mostRecentOrder.gardenerNote ? `"${mostRecentOrder.gardenerNote}"` : `No special instructions added yet by the gardener. Your plant is being handled according to standard zero-g biological safety guidelines.`}
          </p>
        </div>

        <!-- Garden Main Support Contact Banner -->
        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 16px; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 12px; font-size: 0.84rem; flex-wrap: wrap; gap: 8px;">
          <div style="color: #a7f3d0;">
            🌿 Main Garden Contact: <a href="mailto:garden@plantiko.in" style="color: #34d399; font-weight: 700; text-decoration: underline;">garden@plantiko.in</a> (Master Kenji)
          </div>
          <a href="mailto:garden@plantiko.in?subject=Order%20${mostRecentOrder.id}%20Status" class="btn btn-secondary btn-xs">Email Garden Support</a>
        </div>
      </div>
    `;
  }

  let mainHtml = `
    <!-- Dedicated Page Header -->
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; border-bottom: 1px solid var(--glass-border); padding-bottom: 16px; flex-wrap: wrap; gap: 12px;">
      <div style="display: flex; align-items: center; gap: 16px;">
        <button class="btn btn-secondary btn-sm" onclick="closeCustomerOrdersPage()" style="display: flex; align-items: center; gap: 6px;">
          <i data-lucide="arrow-left"></i> Return to Plant Storefront
        </button>
        <div>
          <h1 style="font-size: 1.6rem; color: #fff; font-family: 'Outfit', sans-serif;">My Plant Bookings & Order History</h1>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 2px;">Track active deliveries, completed order page history & main garden support.</p>
        </div>
      </div>
      
      <div style="display: flex; align-items: center; gap: 12px;">
        <div style="background: rgba(52, 211, 153, 0.1); border: 1px solid rgba(52, 211, 153, 0.3); padding: 8px 14px; border-radius: var(--radius-md); font-size: 0.85rem; color: #34d399;">
          <strong>Total Plants Booked:</strong> ${totalPlantsBooked}
        </div>
      </div>
    </div>

    <!-- Main Garden Support Contact Bar -->
    <div style="background: linear-gradient(135deg, rgba(52, 211, 153, 0.12), rgba(16, 185, 129, 0.04)); border: 1px solid rgba(52, 211, 153, 0.3); border-radius: var(--radius-md); padding: 16px 20px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
      <div>
        <div style="font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.8px; color: var(--primary-emerald); font-weight: 800;">
          🌿 MAIN GARDEN CONTACT HUB
        </div>
        <div style="font-size: 1.05rem; color: #fff; font-weight: 700; margin-top: 2px;">
          Zero-G Nursery Contact Email: <a href="mailto:garden@plantiko.in" style="color: #34d399; text-decoration: underline;">garden@plantiko.in</a>
        </div>
        <div style="font-size: 0.82rem; color: var(--text-muted); margin-top: 2px;">
          Master Kenji & Botanical Support Hub | Contact main garden for care advice, plant health or delivery help.
        </div>
      </div>
      <a href="mailto:garden@plantiko.in?subject=Customer%20Plant%20Booking%20Support" class="btn btn-primary btn-sm btn-glow" style="display: inline-flex; align-items: center; gap: 6px;">
        <i data-lucide="mail"></i> Email Garden Support (garden@plantiko.in)
      </a>
    </div>

    <!-- 🏷️ Customer Orders Tab Navigation -->
    <div class="cust-orders-tabs">
      <button class="cust-orders-tab ${currentTab === 'active' ? 'active' : ''}" onclick="setCustomerOrdersTab('active')">
        <i data-lucide="truck" style="width: 16px; height: 16px;"></i> Active Orders
        <span class="cust-tab-count">${activeOrders.length}</span>
      </button>
      <button class="cust-orders-tab ${(currentTab === 'completed' || currentTab === 'previously_booked') ? 'active' : ''}" onclick="setCustomerOrdersTab('previously_booked')">
        <i data-lucide="history" style="width: 16px; height: 16px;"></i> Previously Booked
        <span class="cust-tab-count">${historyOrders.length}</span>
      </button>
      <button class="cust-orders-tab ${currentTab === 'all' ? 'active' : ''}" onclick="setCustomerOrdersTab('all')">
        <i data-lucide="list-filter" style="width: 16px; height: 16px;"></i> All Bookings
        <span class="cust-tab-count">${allUserOrders.length}</span>
      </button>
    </div>
  `;

  if (currentTab === 'completed' || currentTab === 'previously_booked') {
    // Dedicated Previously Booked Orders Page View
    mainHtml += `
      <div style="margin-top: 10px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 1px solid var(--glass-border); padding-bottom: 12px; flex-wrap: wrap; gap: 10px;">
          <div>
            <h3 style="display: flex; align-items: center; gap: 10px; font-size: 1.3rem; color: #fff;">
              <i data-lucide="check-circle-2" style="color: #34d399;"></i> Previously Booked Orders (${historyOrders.length})
            </h3>
            <p style="font-size: 0.84rem; color: var(--text-muted); margin-top: 2px;">
              When the gardener marks an order as Delivered, it automatically moves to this Previously Booked page & is marked as Delivered.
            </p>
          </div>
          <div class="live-sync-badge">
            <span class="live-sync-pulse"></span> Instant Gardener Sync
          </div>
        </div>

        ${historyOrders.length === 0 ? `
          <div style="text-align: center; padding: 48px 24px; color: var(--text-muted); background: rgba(255,255,255,0.02); border-radius: var(--radius-lg); border: 1px dashed var(--glass-border);">
            <i data-lucide="package-check" style="width: 48px; height: 48px; color: var(--primary-emerald); opacity: 0.6; margin-bottom: 12px;"></i>
            <h4 style="color: #fff; font-size: 1.15rem; margin-bottom: 6px;">No Previously Booked Orders Yet</h4>
            <p style="font-size: 0.88rem; max-width: 480px; margin: 0 auto; color: var(--text-muted);">
              When the gardener updates your order status to Delivered, it will automatically move to this <strong>Previously Booked</strong> page as soon as it is marked as Delivered!
            </p>
            ${activeOrders.length > 0 ? `
              <button class="btn btn-primary btn-sm" style="margin-top: 20px;" onclick="setCustomerOrdersTab('active')">
                View Active Deliveries (${activeOrders.length})
              </button>
            ` : ''}
          </div>
        ` : `
          <div style="display: flex; flex-direction: column; gap: 20px;">
            ${historyOrders.map(o => {
              return `
                <div class="order-detail-card" style="border-left: 4px solid var(--primary-emerald); background: linear-gradient(135deg, rgba(15, 23, 42, 0.75), rgba(6, 78, 59, 0.22));">
                  <div style="display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 14px; margin-bottom: 14px; flex-wrap: wrap; gap: 10px;">
                    <div>
                      <div style="display: flex; align-items: center; gap: 10px;">
                        <strong style="color: var(--primary-emerald); font-size: 1.12rem;">${o.id}</strong>
                        <span class="status-tag delivered">✅ Order Delivered</span>
                      </div>
                      <div style="font-size: 1.15rem; color: #fff; font-weight: 700; margin-top: 6px;">${o.productName || 'Floating Botanical Plant'}</div>
                      <div style="font-size: 0.85rem; color: var(--text-muted); margin-top: 4px;">
                        Garden Origin: <strong>${o.gardenName || 'Zero-G Bio Garden'}</strong> | Gardener: <strong>${o.gardenerName || 'Master Kenji'}</strong> | Date Booked: ${o.date}
                      </div>
                    </div>
                    <div style="text-align: right;">
                      <div style="font-size: 1.3rem; font-weight: 900; color: var(--primary-emerald);">$${o.total.toFixed(2)}</div>
                      <div style="font-size: 0.8rem; color: var(--text-dim);">${o.itemsCount || 1} item(s) • ${o.paymentMethod || 'Card/UPI'} (${o.paymentStatus || 'Paid'})</div>
                    </div>
                  </div>

                  <!-- 4-Step Stepper (All Completed) -->
                  <div class="order-tracker-stepper" style="margin: 16px 0;">
                    <div class="order-tracker-step completed">
                      <div class="step-icon-bubble">✓</div>
                      <span class="step-label">Order Placed</span>
                    </div>
                    <div class="order-tracker-step completed">
                      <div class="step-icon-bubble">✓</div>
                      <span class="step-label">Packed by Gardener</span>
                    </div>
                    <div class="order-tracker-step completed">
                      <div class="step-icon-bubble">✓</div>
                      <span class="step-label">Shipped & In Transit</span>
                    </div>
                    <div class="order-tracker-step completed">
                      <div class="step-icon-bubble">✓</div>
                      <span class="step-label">Delivered & Installed</span>
                    </div>
                  </div>

                  ${o.gardenerNote ? `
                    <div class="gardener-note-box" style="margin-top: 12px; margin-bottom: 12px; padding: 10px 14px;">
                      <div class="note-title">
                        <i data-lucide="sprout" style="width: 14px; height: 14px; color: #34d399;"></i>
                        Gardener Note & Installation Advice:
                      </div>
                      <p class="note-content">"${o.gardenerNote}"</p>
                    </div>
                  ` : ''}

                  <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 14px; border-top: 1px solid rgba(255,255,255,0.06); padding-top: 12px; font-size: 0.83rem; color: var(--text-muted); flex-wrap: wrap; gap: 8px;">
                    <div>📍 Delivery Location: <span style="color: #d1d5db;">${o.address || 'Standard Zero-G Address'}</span></div>
                    <div style="display: flex; align-items: center; gap: 12px;">
                      <span style="color: #34d399;">🌿 Support: <a href="mailto:garden@plantiko.in?subject=Completed%20Order%20${o.id}" style="color: #34d399; text-decoration: underline;">garden@plantiko.in</a></span>
                      <button class="btn btn-secondary btn-xs" onclick="viewOrderDetails('${o.id}')">View Details</button>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `}
      </div>
    `;
  } else if (currentTab === 'active') {
    // Active Orders Tab View
    mainHtml += `
      ${recentHtml}

      <!-- 🚚 Active Booking Details Section -->
      <div style="margin-bottom: 32px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; border-bottom: 1px solid var(--glass-border); padding-bottom: 10px; flex-wrap: wrap; gap: 8px;">
          <h3 style="display: flex; align-items: center; gap: 10px; font-size: 1.25rem; color: #fff;">
            <i data-lucide="truck" style="color: #60a5fa;"></i> Active Booking Details (${activeOrders.length})
          </h3>
          <span style="font-size: 0.82rem; color: var(--text-muted);">
            Real-time status updates from gardener (Packed, Shipped, Delivered)
          </span>
        </div>

        ${activeOrders.length === 0 ? `
          <div style="text-align: center; padding: 36px 24px; color: var(--text-muted); background: rgba(255,255,255,0.02); border-radius: var(--radius-md); border: 1px dashed var(--glass-border);">
            <i data-lucide="check-check" style="width: 36px; height: 36px; color: var(--primary-emerald); opacity: 0.7; margin-bottom: 10px;"></i>
            <h4 style="color: #fff; font-size: 1.05rem; margin-bottom: 6px;">All Orders Delivered & Completed!</h4>
            <p style="font-size: 0.86rem; color: var(--text-muted); margin-bottom: 16px;">You currently have 0 active orders in transit. Check your completed order page history to review delivered plants!</p>
            <button class="btn btn-primary btn-sm" onclick="setCustomerOrdersTab('completed')">
              Open Completed Orders Page (${historyOrders.length})
            </button>
          </div>
        ` : `
          <div style="display: flex; flex-direction: column; gap: 16px;">
            ${activeOrders.map(o => {
              const stageIdx = getOrderStageIndex(o.status);
              const tagClass = getStatusTagClass(o.status);
              return `
                <div class="order-detail-card">
                  <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px; flex-wrap: wrap; gap: 8px;">
                    <div>
                      <div style="display: flex; align-items: center; gap: 8px;">
                        <strong style="color: var(--primary-emerald); font-size: 1.08rem;">${o.id}</strong>
                        <span class="status-tag ${tagClass}">${o.status}</span>
                        <span style="font-size: 0.74rem; background: rgba(59, 130, 246, 0.15); color: #60a5fa; padding: 2px 8px; border-radius: 4px;">
                          🚚 Active Delivery
                        </span>
                      </div>
                      <div style="font-size: 1rem; color: #fff; font-weight: 700; margin-top: 4px;">${o.productName || 'Floating Botanical Parcel'}</div>
                      <div style="font-size: 0.82rem; color: var(--text-muted); margin-top: 4px;">
                        Garden: <strong>${o.gardenName || 'Zero-G Garden'}</strong> | Gardener: <strong>${o.gardenerName || 'Master Kenji'}</strong> | Date Booked: ${o.date}
                      </div>
                      <div style="font-size: 0.8rem; color: #34d399; margin-top: 2px;">
                        Main Contact: <a href="mailto:garden@plantiko.in" style="color: #34d399; text-decoration: underline;">garden@plantiko.in</a>
                      </div>
                    </div>
                    <div style="text-align: right;">
                      <div style="font-size: 1.15rem; font-weight: 800; color: var(--primary-emerald);">$${o.total.toFixed(2)}</div>
                      <div style="font-size: 0.78rem; color: var(--text-dim);">${o.itemsCount || 1} item(s)</div>
                    </div>
                  </div>

                  <!-- Stepper Timeline -->
                  <div class="order-tracker-stepper">
                    <div class="order-tracker-step ${stageIdx >= 1 ? (stageIdx > 1 ? 'completed' : 'active') : ''}">
                      <div class="step-icon-bubble">${stageIdx > 1 ? '✓' : '1'}</div>
                      <span class="step-label">Placed</span>
                    </div>
                    <div class="order-tracker-step ${stageIdx >= 2 ? (stageIdx > 2 ? 'completed' : 'active') : ''}">
                      <div class="step-icon-bubble">${stageIdx > 2 ? '✓' : '2'}</div>
                      <span class="step-label">Packed</span>
                    </div>
                    <div class="order-tracker-step ${stageIdx >= 3 ? (stageIdx > 3 ? 'completed' : 'active') : ''}">
                      <div class="step-icon-bubble">${stageIdx > 3 ? '✓' : '3'}</div>
                      <span class="step-label">Shipped</span>
                    </div>
                    <div class="order-tracker-step ${stageIdx >= 4 ? 'completed' : ''}">
                      <div class="step-icon-bubble">${stageIdx >= 4 ? '✓' : '4'}</div>
                      <span class="step-label">Delivered</span>
                    </div>
                  </div>

                  ${o.gardenerNote ? `
                    <div class="gardener-note-box" style="margin-top: 12px; margin-bottom: 12px; padding: 10px 14px;">
                      <div class="note-title">
                        <i data-lucide="message-square" style="width: 14px; height: 14px;"></i>
                        Gardener Note:
                      </div>
                      <p class="note-content">"${o.gardenerNote}"</p>
                    </div>
                  ` : ''}

                  <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 12px; border-top: 1px solid rgba(255,255,255,0.06); padding-top: 10px; font-size: 0.8rem; color: var(--text-muted); flex-wrap: wrap; gap: 8px;">
                    <div>📍 Delivery Address: ${o.address || 'Standard Zero-G Address'}</div>
                    <div style="display: flex; align-items: center; gap: 10px;">
                      <span>Payment: <strong>${o.paymentMethod || 'UPI/Card'}</strong> (${o.paymentStatus || 'Paid'})</span>
                      <button class="btn btn-secondary btn-xs" onclick="viewOrderDetails('${o.id}')">View Details</button>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `}
      </div>
    `;
  } else {
    // All Bookings Tab View (Active + Completed)
    mainHtml += `
      ${recentHtml}

      <!-- 🚚 Active Booking Details Section -->
      <div style="margin-bottom: 32px;">
        <h3 style="display: flex; align-items: center; gap: 10px; font-size: 1.25rem; color: #fff; margin-bottom: 16px; border-bottom: 1px solid var(--glass-border); padding-bottom: 10px;">
          <i data-lucide="truck" style="color: #60a5fa;"></i> Active Deliveries (${activeOrders.length})
        </h3>
        ${activeOrders.length === 0 ? `
          <div style="text-align: center; padding: 20px; color: var(--text-muted); background: rgba(255,255,255,0.02); border-radius: var(--radius-md);">
            No active plant deliveries in transit right now.
          </div>
        ` : `
          <div style="display: flex; flex-direction: column; gap: 16px;">
            ${activeOrders.map(o => {
              const stageIdx = getOrderStageIndex(o.status);
              const tagClass = getStatusTagClass(o.status);
              return `
                <div class="order-detail-card">
                  <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
                    <div>
                      <div style="display: flex; align-items: center; gap: 8px;">
                        <strong style="color: var(--primary-emerald); font-size: 1.08rem;">${o.id}</strong>
                        <span class="status-tag ${tagClass}">${o.status}</span>
                      </div>
                      <div style="font-size: 1rem; color: #fff; font-weight: 700; margin-top: 4px;">${o.productName || 'Floating Botanical Parcel'}</div>
                    </div>
                    <div style="text-align: right;">
                      <div style="font-size: 1.15rem; font-weight: 800; color: var(--primary-emerald);">$${o.total.toFixed(2)}</div>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `}
      </div>

      <!-- 📜 Completed Orders Section -->
      <div>
        <h3 style="display: flex; align-items: center; gap: 10px; font-size: 1.25rem; color: #fff; margin-bottom: 16px; border-bottom: 1px solid var(--glass-border); padding-bottom: 10px;">
          <i data-lucide="check-circle-2" style="color: #34d399;"></i> Completed & Delivered Orders (${historyOrders.length})
        </h3>
        ${historyOrders.length === 0 ? `
          <div style="text-align: center; padding: 20px; color: var(--text-muted); background: rgba(255,255,255,0.02); border-radius: var(--radius-md);">
            No completed/delivered plant bookings in your history yet.
          </div>
        ` : `
          <div style="display: flex; flex-direction: column; gap: 16px;">
            ${historyOrders.map(o => `
              <div class="order-detail-card" style="border-left: 3px solid var(--primary-emerald);">
                <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                  <div>
                    <div style="display: flex; align-items: center; gap: 8px;">
                      <strong style="color: var(--primary-emerald); font-size: 1.05rem;">${o.id}</strong>
                      <span class="status-tag delivered">✅ Delivered & Installed</span>
                    </div>
                    <div style="font-size: 0.98rem; color: #fff; font-weight: 700; margin-top: 4px;">${o.productName || 'Floating Botanical Plant'}</div>
                  </div>
                  <div style="text-align: right;">
                    <div style="font-size: 1.1rem; font-weight: 800; color: var(--primary-emerald);">$${o.total.toFixed(2)}</div>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    `;
  }

  container.innerHTML = mainHtml;

  if (window.lucide) window.lucide.createIcons();
}

function viewOrderDetails(orderId) {
  selectedCustomerOrderId = orderId;
  renderCustomerOrders();
}

function renderCustomerOrderDetails(orderId, container) {
  const o = state.orders.find(ord => ord.id === orderId);
  if (!o) {
    selectedCustomerOrderId = null;
    renderCustomerOrders();
    return;
  }

  const stageIdx = getOrderStageIndex(o.status);
  const tagClass = getStatusTagClass(o.status);

  let statusExplanation = "Your plant order has been recorded and transmitted to the garden master.";
  let estDelivery = "Estimated Express Delivery: 24 - 48 Hours";
  if (stageIdx === 2) {
    statusExplanation = "Gardener has carefully packed your levitating plant with zero-g protective foam and misting core.";
    estDelivery = "Estimated Delivery: Within 24 Hours";
  } else if (stageIdx === 3) {
    statusExplanation = "Parcel has left the nursery bio-dome and is currently in transit to your address.";
    estDelivery = "Estimated Delivery: Out for Delivery Today";
  } else if (stageIdx === 4) {
    statusExplanation = "Parcel successfully delivered and installed at your location.";
    estDelivery = "Status: Delivered & Installed";
  }

  container.innerHTML = `
    <div style="margin-bottom: 16px;">
      <button class="btn btn-secondary btn-xs" onclick="selectedCustomerOrderId = null; renderCustomerOrders();" style="display: inline-flex; align-items: center; gap: 6px; margin-bottom: 12px;">
        <i data-lucide="arrow-left" style="width: 14px; height: 14px;"></i> Back to All Orders & History
      </button>

      <div style="display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 1px solid var(--glass-border); padding-bottom: 14px;">
        <div>
          <div style="display: flex; align-items: center; gap: 10px;">
            <h2 style="font-size: 1.3rem; color: var(--primary-emerald);">${o.id}</h2>
            <span class="status-tag ${tagClass}">${o.status}</span>
          </div>
          <p style="font-size: 0.84rem; color: var(--text-muted); margin-top: 4px;">Booked on: <strong>${o.date}</strong></p>
        </div>
        <div class="live-sync-badge">
          <span class="live-sync-pulse"></span> Live Gardener Sync
        </div>
      </div>
    </div>

    <!-- Main Garden Contact Banner -->
    <div style="background: rgba(52, 211, 153, 0.08); border: 1px solid rgba(52, 211, 153, 0.3); padding: 10px 14px; border-radius: var(--radius-sm); margin-bottom: 16px; display: flex; justify-content: space-between; align-items: center; font-size: 0.83rem;">
      <div>
        <strong style="color: #34d399;">🌿 Main Garden Support Contact:</strong>
        <a href="mailto:garden@plantiko.in" style="color: #fff; margin-left: 6px; font-weight: 700; text-decoration: underline;">garden@plantiko.in</a>
        <span style="color: var(--text-muted);"> (Master Kenji)</span>
      </div>
      <a href="mailto:garden@plantiko.in?subject=Order%20${o.id}%20Support" class="btn btn-secondary btn-xs" style="padding: 4px 10px;">Email Garden</a>
    </div>

    <!-- Detailed Plant Delivery Status & Progress Card -->
    <div class="order-detail-card" style="border-left: 4px solid var(--primary-emerald);">
      <h4 style="display: flex; align-items: center; gap: 8px; font-size: 0.95rem; margin-bottom: 12px; color: #fff;">
        <i data-lucide="truck" style="color: var(--primary-emerald);"></i> Detailed Plant Delivery Status & Timeline
      </h4>

      <div class="order-tracker-stepper">
        <div class="order-tracker-step ${stageIdx >= 1 ? (stageIdx > 1 ? 'completed' : 'active') : ''}">
          <div class="step-icon-bubble">${stageIdx > 1 ? '✓' : '1'}</div>
          <span class="step-label">Order Placed</span>
        </div>
        <div class="order-tracker-step ${stageIdx >= 2 ? (stageIdx > 2 ? 'completed' : 'active') : ''}">
          <div class="step-icon-bubble">${stageIdx > 2 ? '✓' : '2'}</div>
          <span class="step-label">Packed by Gardener</span>
        </div>
        <div class="order-tracker-step ${stageIdx >= 3 ? (stageIdx > 3 ? 'completed' : 'active') : ''}">
          <div class="step-icon-bubble">${stageIdx > 3 ? '✓' : '3'}</div>
          <span class="step-label">Shipped & In Transit</span>
        </div>
        <div class="order-tracker-step ${stageIdx >= 4 ? 'completed' : ''}">
          <div class="step-icon-bubble">${stageIdx >= 4 ? '✓' : '4'}</div>
          <span class="step-label">Delivered</span>
        </div>
      </div>

      <div style="font-size: 0.85rem; background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.06); padding: 12px 14px; border-radius: var(--radius-sm); color: #d1d5db; margin-top: 12px; line-height: 1.5;">
        <div>📌 <strong>Current Delivery Phase:</strong> ${statusExplanation}</div>
        <div style="color: #34d399; font-weight: 600; margin-top: 4px;">🚀 ${estDelivery}</div>
      </div>

      <!-- Gardener Live Note Callout -->
      <div class="gardener-note-box">
        <div class="note-title">
          <i data-lucide="sprout" style="color: #34d399;"></i>
          Live Note from Gardener (${o.gardenerName || o.gardenName || 'Master Kenji'}):
        </div>
        <p class="note-content">
          ${o.gardenerNote ? `"${o.gardenerNote}"` : `No special instructions added yet by the gardener. Your plant is being handled according to standard zero-g biological safety guidelines.`}
        </p>
      </div>
    </div>

    <!-- Items Summary -->
    <div class="order-detail-card">
      <h4 style="font-size: 0.95rem; margin-bottom: 10px; color: #fff;">📦 Booked Plant Details</h4>
      <div class="order-items-summary">
        <img src="${resolveImage('assets/monstera.png')}" alt="${o.productName}" />
        <div style="flex: 1;">
          <h4 style="font-size: 0.98rem; color: #fff; margin-bottom: 2px;">${o.productName || 'Floating Botanical Plant'}</h4>
          <div style="font-size: 0.82rem; color: var(--text-muted);">
            Garden Origin: <strong style="color: #a7f3d0;">${o.gardenName || 'Bio-Sphere Nursery'}</strong>
          </div>
          <div style="font-size: 0.8rem; color: var(--text-dim); margin-top: 2px;">
            Gardener Contact: ${o.gardenerName || 'Master Kenji'} (<a href="mailto:garden@plantiko.in" style="color: #34d399;">garden@plantiko.in</a>)
          </div>
        </div>
        <div style="text-align: right;">
          <div style="font-size: 1.05rem; font-weight: 700; color: var(--primary-emerald);">$${o.subtotal ? o.subtotal.toFixed(2) : o.total.toFixed(2)}</div>
          <div style="font-size: 0.78rem; color: var(--text-dim);">Qty: ${o.itemsCount || 1}</div>
        </div>
      </div>
    </div>

    <!-- Delivery & Payment Information Grid -->
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
      <!-- Delivery Address -->
      <div class="order-detail-card" style="margin-bottom: 0;">
        <h4 style="font-size: 0.9rem; margin-bottom: 8px; color: #fff; display: flex; align-items: center; gap: 6px;">
          <i data-lucide="map-pin" style="color: var(--primary-cyan);"></i> Plant Delivery Destination
        </h4>
        <div style="font-size: 0.84rem; color: #e5e7eb; line-height: 1.4;">
          <strong>Customer: ${o.customer}</strong><br />
          ${o.address || 'Standard Zero-G Address'}<br />
          ${o.customerPhone ? `📞 Contact: ${o.customerPhone}` : ''}
        </div>
      </div>

      <!-- Payment Summary -->
      <div class="order-detail-card" style="margin-bottom: 0;">
        <h4 style="font-size: 0.9rem; margin-bottom: 8px; color: #fff; display: flex; align-items: center; gap: 6px;">
          <i data-lucide="credit-card" style="color: var(--primary-emerald);"></i> Payment Information
        </h4>
        <div style="font-size: 0.82rem; color: #d1d5db; line-height: 1.6;">
          <div>Method: <strong>${o.paymentMethod || 'UPI / Card'}</strong></div>
          <div>Status: <strong style="color: #34d399;">${o.paymentStatus || 'PAID & VERIFIED'}</strong></div>
          <div>Details: <span style="color: var(--text-muted);">${o.paymentDetails || 'Instant Verification'}</span></div>
          <div>Ref ID: <span style="font-family: monospace; font-size: 0.78rem; color: var(--primary-cyan);">${o.transactionRef || 'TXN-99841'}</span></div>
        </div>
      </div>
    </div>

    <!-- Total Cost Breakdown -->
    <div class="order-detail-card" style="margin-bottom: 0; background: rgba(0,0,0,0.4);">
      <div style="display: flex; justify-content: space-between; font-size: 0.85rem; color: var(--text-muted); margin-bottom: 6px;">
        <span>Subtotal</span>
        <span>$${(o.subtotal || o.total).toFixed(2)}</span>
      </div>
      <div style="display: flex; justify-content: space-between; font-size: 0.85rem; color: var(--text-muted); margin-bottom: 6px;">
        <span>Shipping Fee</span>
        <span>${o.shippingFee && o.shippingFee > 0 ? `$${o.shippingFee.toFixed(2)}` : 'FREE Indoor Shipping'}</span>
      </div>
      ${o.discount && o.discount > 0 ? `
        <div style="display: flex; justify-content: space-between; font-size: 0.85rem; color: var(--primary-emerald); margin-bottom: 6px;">
          <span>Promo Discount</span>
          <span>-$${o.discount.toFixed(2)}</span>
        </div>
      ` : ''}
      <div style="display: flex; justify-content: space-between; font-size: 1.1rem; font-weight: 800; color: #fff; border-top: 1px solid var(--glass-border); padding-top: 8px; margin-top: 6px;">
        <span>Total Amount</span>
        <span style="color: var(--primary-emerald);">$${o.total.toFixed(2)}</span>
      </div>
    </div>
  `;
}

// --- 17. Event Listeners Setup ---
function setupEventListeners() {
  cartBtn?.addEventListener('click', () => cartDrawer?.classList.remove('hidden'));
  cartClose?.addEventListener('click', () => cartDrawer?.classList.add('hidden'));

  wishlistBtn?.addEventListener('click', openWishlistModal);
  document.getElementById('nav-wishlist-link')?.addEventListener('click', (e) => {
    e.preventDefault();
    openWishlistModal();
  });
  wishlistClose?.addEventListener('click', () => wishlistModal?.classList.add('hidden'));

  profileBtn?.addEventListener('click', () => {
    renderProfile();
    profileModal?.classList.remove('hidden');
  });
  profileClose?.addEventListener('click', () => profileModal?.classList.add('hidden'));

  loginNavBtn?.addEventListener('click', () => loginModal?.classList.remove('hidden'));
  loginClose?.addEventListener('click', () => loginModal?.classList.add('hidden'));
  logoutNavBtn?.addEventListener('click', logoutUser);

  navAdminLink?.addEventListener('click', (e) => {
    e.preventDefault();
    openGardenerPortal();
  });
  adminClose?.addEventListener('click', () => adminModal?.classList.add('hidden'));

  navGardenerLink?.addEventListener('click', (e) => {
    e.preventDefault();
    openGardenerPortal();
  });
  gardenerClose?.addEventListener('click', () => gardenerModal?.classList.add('hidden'));

  quickviewClose?.addEventListener('click', () => quickviewModal?.classList.add('hidden'));
  checkoutClose?.addEventListener('click', () => checkoutModal?.classList.add('hidden'));
  checkoutFinishBtn?.addEventListener('click', () => closeModals());

  if (demoVideoBtn) demoVideoBtn.addEventListener('click', () => videoModal?.classList.remove('hidden'));
  if (videoClose) videoClose.addEventListener('click', () => videoModal?.classList.add('hidden'));

  if (navOrdersLink) {
    navOrdersLink.addEventListener('click', (e) => {
      e.preventDefault();
      openCustomerOrdersPage();
    });
  }

  // Customer nav items return to storefront
  document.querySelectorAll('.customer-nav-item:not(#nav-orders-link)').forEach(item => {
    item.addEventListener('click', () => {
      closeCustomerOrdersPage();
    });
  });

  if (customerOrdersClose) {
    customerOrdersClose.addEventListener('click', () => closeCustomerOrdersPage());
  }

  if (checkoutTrackBtn) {
    checkoutTrackBtn.addEventListener('click', () => {
      closeModals();
      openCustomerOrdersPage();
    });
  }

  // Close overlays on clicking background backdrop
  const deactModal = document.getElementById('deactivate-confirm-modal');
  const histModal = document.getElementById('plant-history-modal');
  [cartDrawer, wishlistModal, quickviewModal, profileModal, customerOrdersModal, loginModal, gardenerModal, checkoutModal, videoModal, deactModal, histModal].forEach(overlay => {
    if (overlay) {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay && overlay !== entryGateModal) {
          overlay.classList.add('hidden');
          if (overlay === customerOrdersModal) stopCustomerOrderPolling();
        }
      });
    }
  });

  // Gardener Portal Tab Switcher
  document.querySelectorAll('.gardener-tab').forEach(tab => {
    tab.addEventListener('click', (e) => {
      const targetTab = e.currentTarget.dataset.tab;
      document.querySelectorAll('.gardener-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.gardener-panel').forEach(p => p.classList.add('hidden'));
      e.currentTarget.classList.add('active');
      document.getElementById(`gardener-panel-${targetTab}`)?.classList.remove('hidden');
    });
  });

  // Auth Modal Tab Switcher
  document.getElementById('auth-tab-login')?.addEventListener('click', (e) => {
    e.preventDefault();
    openAuthTab('login');
  });

  document.getElementById('auth-tab-register')?.addEventListener('click', (e) => {
    e.preventDefault();
    openAuthTab('register');
  });

  // Admin Dashboard Tab Switcher
  document.querySelectorAll('.admin-tab').forEach(tab => {
    tab.addEventListener('click', (e) => {
      const targetTab = e.currentTarget.dataset.tab;
      document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.admin-panel').forEach(p => p.classList.add('hidden'));
      e.currentTarget.classList.add('active');
      document.getElementById(`admin-panel-${targetTab}`)?.classList.remove('hidden');
    });
  });

  // Payment Tabs Listener in Checkout
  document.querySelectorAll('.pay-tab').forEach(tab => {
    tab.addEventListener('click', (e) => {
      const method = e.currentTarget.dataset.method;
      state.paymentMethod = method;
      document.querySelectorAll('.pay-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.pay-panel').forEach(p => p.classList.add('hidden'));
      e.currentTarget.classList.add('active');
      document.getElementById(`pay-panel-${method}`)?.classList.remove('hidden');
    });
  });

  // Search Bar Auto-Complete
  searchInput?.addEventListener('input', (e) => {
    state.searchQuery = e.target.value.trim();
    if (state.searchQuery.length > 0) {
      searchClear?.classList.remove('hidden');
      showSearchSuggestions(state.searchQuery);
    } else {
      searchClear?.classList.add('hidden');
      searchSuggestions?.classList.add('hidden');
    }
    renderProducts();
  });

  searchClear?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    state.searchQuery = '';
    searchClear?.classList.add('hidden');
    searchSuggestions?.classList.add('hidden');
    renderProducts();
  });

  // Sort & Category Selection
  sortSelect?.addEventListener('change', (e) => {
    handleSortChange(e.target.value);
  });

  categoryPills?.addEventListener('click', (e) => {
    const pill = e.target.closest('.cat-pill');
    if (!pill) return;
    const cat = pill.dataset.category || 'all';
    selectCategory(cat);
  });

  // Promo Code Engine
  document.getElementById('promo-apply-btn')?.addEventListener('click', () => {
    const promoInput = document.getElementById('promo-input');
    const promoVal = promoInput ? promoInput.value.trim().toUpperCase() : '';
    const promoMsg = document.getElementById('promo-msg');
    if (promoVal === 'ANTIGRAVITY10' || promoVal === 'PLANTIKO10') {
      state.appliedPromo = promoVal;
      if (promoMsg) {
        promoMsg.className = 'promo-msg success';
        promoMsg.textContent = '✓ 10% Plantiko discount applied!';
      }
      updateCartUI();
    } else {
      if (promoMsg) {
        promoMsg.className = 'promo-msg error';
        promoMsg.textContent = 'Invalid promo code. Try: PLANTIKO10';
      }
    }
  });

  // Checkout Launch
  checkoutBtn?.addEventListener('click', openCheckoutModal);

  // Wishlist card delegation
  productGrid?.addEventListener('click', (e) => {
    const wishToggle = e.target.closest('.wishlist-toggle');
    if (wishToggle) {
      e.preventDefault();
      e.stopPropagation();
      const id = wishToggle.dataset.id;
      toggleWishlist(id);
    }
  });

  // Newsletter Form
  document.getElementById('newsletter-btn')?.addEventListener('click', () => {
    const email = document.getElementById('newsletter-input')?.value;
    if (email && email.includes('@')) {
      showToast('Thank you for subscribing to Indoor Drops!');
      const input = document.getElementById('newsletter-input');
      if (input) input.value = '';
    } else {
      showToast('Please enter a valid email address.');
    }
  });

  // Back to Top button
  document.getElementById('back-to-top')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function showSearchSuggestions(query) {
  const q = (query || '').toLowerCase().trim();
  const matches = PRODUCTS.filter(p => (p.isActive !== false && p.status !== 'deactivated' && p.is_active !== false) && (p.name || '').toLowerCase().includes(q)).slice(0, 4);
  if (matches.length === 0) {
    searchSuggestions?.classList.add('hidden');
    return;
  }

  if (searchSuggestions) {
    searchSuggestions.innerHTML = matches.map(m => `
      <div class="search-item" onclick="openQuickView('${m.id}'); searchSuggestions?.classList.add('hidden');">
        <img src="${resolveImage(m.image)}" alt="${m.name}" />
        <div class="search-item-info">
          <strong>${m.name}</strong>
          <span>$${Number(m.price || 0).toFixed(2)}</span>
        </div>
      </div>
    `).join('');
    searchSuggestions.classList.remove('hidden');
  }
}

function closeModals() {
  document.querySelectorAll('.drawer-overlay, .modal-overlay').forEach(el => el.classList.add('hidden'));
}

