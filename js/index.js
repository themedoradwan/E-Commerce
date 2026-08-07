

document.addEventListener('DOMContentLoaded', () => {

  // --- 1. PRODUCT DATASET ---
  const productsData = [
    {
      id: 1,
      title: "Aura Pods Pro Wireless",
      category: "Audio",
      price: 179.99,
      originalPrice: 219.99,
      rating: 4.9,
      reviewsCount: 142,
      badge: "SALE",
      image: "assets/headphones.jpg",
      inStock: true,
      description: "Next-generation active noise-canceling headphones with spatial audio, 38-hour battery life, and crystal-clear acoustic precision.",
      specs: ["Active Noise Cancellation", "38 Hours Playtime", "Multipoint Bluetooth 5.3", "IPX5 Sweat Resistant"]
    },
    {
      id: 2,
      title: "AuraWatch Ultra Fitness",
      category: "Wearables",
      price: 299.99,
      originalPrice: 349.99,
      rating: 4.8,
      reviewsCount: 98,
      badge: "BESTSELLER",
      image: "assets/smartwatch.jpg",
      inStock: true,
      description: "Rugged aerospace-grade metallic smartwatch featuring dual-frequency GPS, health metrics monitoring, and bright 2000-nit AMOLED display.",
      specs: ["1.96-inch AMOLED Display", "Dual-Band GPS", "ECG & Heart Rate Sensor", "100m Water Resistance"]
    },
    {
      id: 3,
      title: "SonicBoom Portable Speaker",
      category: "Audio",
      price: 89.99,
      originalPrice: 109.99,
      rating: 4.6,
      reviewsCount: 75,
      badge: "NEW",
      image: "assets/speaker.jpg",
      inStock: true,
      description: "Compact outdoor wireless speaker with 360-degree room-filling sound, punchy bass radiator, and ambient RGB illumination ring.",
      specs: ["20W Room-Filling Audio", "IP67 Waterproof & Dustproof", "16 Hours Battery", "PartySync Stereo Link"]
    },
    {
      id: 4,
      title: "Tactile Pro Mechanical Keyboard",
      category: "Electronics",
      price: 129.99,
      originalPrice: null,
      rating: 4.7,
      reviewsCount: 110,
      badge: "BESTSELLER",
      image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80",
      inStock: true,
      description: "Ultra-thin wireless mechanical keyboard with custom hot-swappable switches, PBT keycaps, and customizable per-key RGB backlighting.",
      specs: ["Hot-Swappable Switches", "Bluetooth & 2.4GHz Wireless", "Seamless Mac/Windows Switch", "Aluminum Top Frame"]
    },
    {
      id: 5,
      title: "VisionStream 4K Pro Webcam",
      category: "Electronics",
      price: 119.99,
      originalPrice: 139.99,
      rating: 4.4,
      reviewsCount: 54,
      badge: "NEW",
      image: "https://zoka.co/cdn/shop/files/Logitech__Group.webp?v=1770836017&width=800",
      inStock: true,
      description: "Ultra HD 4K webcam with AI auto-framing, dual noise-reducing microphones, and HDR light optimization for streaming & meetings.",
      specs: ["4K UHD at 30fps / 1080p at 60fps", "AI Auto-Framing & Autofocus", "Dual Stereo Microphones", "Privacy Shutter Included"]
    },
    {
      id: 6,
      title: "AuraHub Smart Home Display",
      category: "Smart Home",
      price: 149.99,
      originalPrice: 179.99,
      rating: 4.5,
      reviewsCount: 63,
      badge: "SALE",
      image: "https://images.unsplash.com/photo-1543512214-318c7553f230?auto=format&fit=crop&w=600&q=80",
      inStock: true,
      description: "10-inch HD smart touch display for controlling smart home lights, security cameras, music, and hands-free voice commands.",
      specs: ["10.1\" Touchscreen Display", "Matter & Zigbee Compatible", "Built-in HD Security Camera", "Stereo Speaker Base"]
    },
    {
      id: 7,
      title: "Precision Ergonomic Gaming Mouse",
      category: "Accessories",
      price: 69.99,
      originalPrice: null,
      rating: 4.6,
      reviewsCount: 88,
      badge: null,
      image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=600&q=80",
      inStock: true,
      description: "Lightweight 58g wireless mouse with 26,000 DPI optical sensor, zero motion delay, and PTFE smooth glide feet.",
      specs: ["26,000 DPI Optical Sensor", "Ultra-lightweight 58 grams", "80-Hour Rechargeable Battery", "Optical Micro Switches"]
    },
    {
      id: 8,
      title: "HyperCharge 100W GaN Charging Dock",
      category: "Accessories",
      price: 49.99,
      originalPrice: 59.99,
      rating: 4.9,
      reviewsCount: 205,
      badge: "BESTSELLER",
      image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80",
      inStock: true,
      description: "Compact 4-port 100W GaN desktop charger capable of fast charging laptops, tablets, and phones simultaneously.",
      specs: ["100W Maximum Power Output", "3 USB-C + 1 USB-A Ports", "Advanced GaN III Technology", "Universal Device Compatibility"]
    },
    {
      id: 9,
      title: "AuraFit Pulse Fitness Tracker",
      category: "Wearables",
      price: 79.99,
      originalPrice: 99.99,
      rating: 4.3,
      reviewsCount: 42,
      badge: "SALE",
      image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&w=600&q=80",
      inStock: false,
      description: "Sleek fitness wristband with continuous blood oxygen monitoring, sleep quality analysis, and 14-day battery life.",
      specs: ["SpO2 & Heart Rate Tracking", "14-Day Battery Stamina", "50+ Workout Modes", "5ATM Water Resistance"]
    },
    {
      id: 10,
      title: "StudioBass Studio Headphones",
      category: "Audio",
      price: 249.99,
      originalPrice: 289.99,
      rating: 4.9,
      reviewsCount: 160,
      badge: "NEW",
      image: "assets/headphones.jpg",
      inStock: true,
      description: "Audiophile-grade open-back over-ear headphones with neodymium planar magnetic drivers for precise sound engineering.",
      specs: ["Planar Magnetic Drivers", "High-Resolution Audio Certified", "Memory Foam Ear Cushions", "Detachable Braided Cable"]
    },
    {
      id: 11,
      title: "LumiGlow Smart Desk Lamp",
      category: "Smart Home",
      price: 59.99,
      originalPrice: null,
      rating: 4.7,
      reviewsCount: 39,
      badge: null,
      image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80",
      inStock: true,
      description: "Eye-care LED architect desk lamp with customizable color temperature, wireless phone charging base, and app schedule controls.",
      specs: ["10 W Qi Wireless Charger", "Auto-Dimming Light Sensor", "Color Temp 2700K - 6500K", "Touch Control Panel"]
    },
    {
      id: 12,
      title: "OmniStand Aluminum Laptop Mount",
      category: "Accessories",
      price: 39.99,
      originalPrice: null,
      rating: 4.2,
      reviewsCount: 31,
      badge: null,
      image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=80",
      inStock: true,
      description: "Foldable ergonomic aluminum laptop stand designed for optimal cooling airflow and eye-level neck relief posture.",
      specs: ["6 Height Angle Settings", "Premium Anodized Aluminum", "Non-slip Silicone Pads", "Folds Flat for Travel"]
    }
  ];

  // --- 2. APPLICATION STATE ---
  const state = {
    cart: JSON.parse(localStorage.getItem('auratech_cart')) || [
      { productId: 1, qty: 1 },
      { productId: 3, qty: 1 }
    ],
    wishlist: JSON.parse(localStorage.getItem('auratech_wishlist')) || [2],
    theme: localStorage.getItem('auratech_theme') || 'light',
    appliedCoupon: null,
    filters: {
      search: '',
      category: 'All',
      maxPrice: 400,
      minRating: 0,
      inStockOnly: false,
      sortBy: 'featured',
      viewMode: 'grid'
    }
  };

  // --- 3. DOM ELEMENTS CACHE ---
  const elements = {
    // Header & Actions
    themeToggle: document.getElementById('themeToggle'),
    themeIconSun: document.getElementById('themeIconSun'),
    themeIconMoon: document.getElementById('themeIconMoon'),
    searchInput: document.getElementById('searchInput'),
    clearSearchBtn: document.getElementById('clearSearchBtn'),
    wishlistToggle: document.getElementById('wishlistToggle'),
    wishlistCount: document.getElementById('wishlistCount'),
    cartToggle: document.getElementById('cartToggle'),
    cartCount: document.getElementById('cartCount'),
    
    // Sidebar Filters
    filtersSidebar: document.getElementById('filtersSidebar'),
    mobileFilterToggle: document.getElementById('mobileFilterToggle'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    categoryList: document.getElementById('categoryList'),
    priceRange: document.getElementById('priceRange'),
    minPriceInput: document.getElementById('minPriceInput'),
    maxPriceInput: document.getElementById('maxPriceInput'),
    ratingRadios: document.querySelectorAll('input[name="ratingFilter"]'),
    stockToggle: document.getElementById('stockToggle'),

    // Controls & Showcase
    resultsCount: document.getElementById('resultsCount'),
    sortSelect: document.getElementById('sortSelect'),
    gridViewBtn: document.getElementById('gridViewBtn'),
    listViewBtn: document.getElementById('listViewBtn'),
    activeChips: document.getElementById('activeChips'),
    productGrid: document.getElementById('productGrid'),
    emptyState: document.getElementById('emptyState'),
    clearEmptyFiltersBtn: document.getElementById('clearEmptyFiltersBtn'),

    // Cart Drawer
    cartDrawerBackdrop: document.getElementById('cartDrawerBackdrop'),
    closeCartBtn: document.getElementById('closeCartBtn'),
    cartItemsWrapper: document.getElementById('cartItemsWrapper'),
    couponInput: document.getElementById('couponInput'),
    applyCouponBtn: document.getElementById('applyCouponBtn'),
    cartSubtotal: document.getElementById('cartSubtotal'),
    discountRow: document.getElementById('discountRow'),
    cartDiscount: document.getElementById('cartDiscount'),
    cartShipping: document.getElementById('cartShipping'),
    cartTax: document.getElementById('cartTax'),
    cartTotal: document.getElementById('cartTotal'),
    checkoutBtn: document.getElementById('checkoutBtn'),

    // Modals
    quickViewBackdrop: document.getElementById('quickViewBackdrop'),
    closeQuickViewBtn: document.getElementById('closeQuickViewBtn'),
    quickViewContent: document.getElementById('quickViewContent'),

    checkoutBackdrop: document.getElementById('checkoutBackdrop'),
    closeCheckoutBtn: document.getElementById('closeCheckoutBtn'),
    checkoutForm: document.getElementById('checkoutForm'),
    checkoutTotalAmount: document.getElementById('checkoutTotalAmount'),

    receiptBackdrop: document.getElementById('receiptBackdrop'),
    closeReceiptBtn: document.getElementById('closeReceiptBtn'),
    receiptOrderId: document.getElementById('receiptOrderId'),

    toastContainer: document.getElementById('toastContainer')
  };

  // --- 4. INITIALIZATION ---
  function init() {
    applyTheme(state.theme);
    renderCategories();
    renderProducts();
    updateCartUI();
    updateWishlistUI();
    setupEventListeners();
  }

  // --- 5. THEME SWITCHER ---
  function applyTheme(theme) {
    state.theme = theme;
    localStorage.setItem('auratech_theme', theme);
    if (theme === 'dark') {
      document.body.classList.add('dark-mode');
      elements.themeIconSun.style.display = 'none';
      elements.themeIconMoon.style.display = 'block';
    } else {
      document.body.classList.remove('dark-mode');
      elements.themeIconSun.style.display = 'block';
      elements.themeIconMoon.style.display = 'none';
    }
  }

  // --- 6. CATEGORIES & FILTERS RENDERING ---
  function renderCategories() {
    const categories = ['All', ...new Set(productsData.map(p => p.category))];
    elements.categoryList.innerHTML = categories.map(cat => {
      const count = cat === 'All' ? productsData.length : productsData.filter(p => p.category === cat).length;
      const isActive = state.filters.category === cat ? 'active' : '';
      return `
        <li>
          <button type="button" class="category-btn ${isActive}" data-category="${cat}">
            <span>${cat}</span>
            <span class="cat-count">${count}</span>
          </button>
        </li>
      `;
    }).join('');
  }

  // --- 7. PRODUCT FILTERING & SORTING ENGINE ---
  function getFilteredProducts() {
    return productsData.filter(product => {
      // Search Query Filter
      if (state.filters.search) {
        const query = state.filters.search.toLowerCase();
        const matchesTitle = product.title.toLowerCase().includes(query);
        const matchesCat = product.category.toLowerCase().includes(query);
        const matchesDesc = product.description.toLowerCase().includes(query);
        if (!matchesTitle && !matchesCat && !matchesDesc) return false;
      }

      // Category Filter
      if (state.filters.category !== 'All' && product.category !== state.filters.category) {
        return false;
      }

      // Price Slider Filter
      if (product.price > state.filters.maxPrice) {
        return false;
      }

      // Rating Filter
      if (product.rating < state.filters.minRating) {
        return false;
      }

      // In-Stock Only Filter
      if (state.filters.inStockOnly && !product.inStock) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      switch (state.filters.sortBy) {
        case 'price-asc': return a.price - b.price;
        case 'price-desc': return b.price - a.price;
        case 'rating-desc': return b.rating - a.rating;
        case 'name-asc': return a.title.localeCompare(b.title);
        default: return a.id - b.id; // Featured
      }
    });
  }

  // --- 8. RENDER PRODUCTS GRID ---
  function renderProducts() {
    const filtered = getFilteredProducts();
    elements.resultsCount.textContent = filtered.length;

    // Update Active Filter Chips
    renderActiveChips();

    if (filtered.length === 0) {
      elements.productGrid.style.display = 'none';
      elements.emptyState.style.display = 'block';
      return;
    }

    elements.emptyState.style.display = 'none';
    elements.productGrid.style.display = 'grid';

    elements.productGrid.className = `product-grid ${state.filters.viewMode === 'list' ? 'list-view' : ''}`;

    elements.productGrid.innerHTML = filtered.map(product => {
      const isWishlisted = state.wishlist.includes(product.id);
      const discountPercentage = product.originalPrice 
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
        : 0;

      return `
        <div class="product-card" data-id="${product.id}">
          <div class="card-image-wrapper">
            ${product.badge ? `<span class="badge-tag badge-${product.badge.toLowerCase()}">${product.badge}</span>` : ''}
            <button type="button" class="wishlist-card-btn ${isWishlisted ? 'active' : ''}" data-wishlist-id="${product.id}" title="${isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </button>
            <img src="${product.image}" alt="${product.title}" class="card-image" loading="lazy">
            <div class="quick-view-overlay">
              <button type="button" class="btn-quick-view" data-quickview-id="${product.id}">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                Quick View
              </button>
            </div>
          </div>

          <div class="card-content">
            <span class="card-category">${product.category}</span>
            <h3 class="card-title">${product.title}</h3>
            
            <div class="card-rating">
              <div class="stars-row">★★★★★</div>
              <span class="rating-score">${product.rating}</span>
              <span class="rating-count">(${product.reviewsCount})</span>
            </div>

            <div class="card-price-row">
              <span class="current-price">$${product.price.toFixed(2)}</span>
              ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
              ${discountPercentage > 0 ? `<span class="discount-tag">-${discountPercentage}%</span>` : ''}
            </div>

            <div class="card-footer">
              <button type="button" class="btn-add-cart" data-add-cart-id="${product.id}" ${!product.inStock ? 'disabled' : ''}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="9" cy="21" r="1"></circle>
                  <circle cx="20" cy="21" r="1"></circle>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                ${product.inStock ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // --- 9. ACTIVE FILTER CHIPS ---
  function renderActiveChips() {
    const chips = [];

    if (state.filters.search) {
      chips.push({ key: 'search', label: `Search: "${state.filters.search}"` });
    }
    if (state.filters.category !== 'All') {
      chips.push({ key: 'category', label: `Category: ${state.filters.category}` });
    }
    if (state.filters.maxPrice < 400) {
      chips.push({ key: 'price', label: `Under $${state.filters.maxPrice}` });
    }
    if (state.filters.minRating > 0) {
      chips.push({ key: 'rating', label: `${state.filters.minRating}+ Stars` });
    }
    if (state.filters.inStockOnly) {
      chips.push({ key: 'stock', label: `In Stock Only` });
    }

    elements.activeChips.innerHTML = chips.map(c => `
      <span class="active-chip">
        ${c.label}
        <button type="button" class="chip-remove" data-remove-chip="${c.key}">×</button>
      </span>
    `).join('');
  }

  function removeChip(key) {
    if (key === 'search') {
      state.filters.search = '';
      elements.searchInput.value = '';
      elements.clearSearchBtn.classList.remove('visible');
    } else if (key === 'category') {
      state.filters.category = 'All';
      renderCategories();
    } else if (key === 'price') {
      state.filters.maxPrice = 400;
      elements.priceRange.value = 400;
      elements.maxPriceInput.value = 400;
    } else if (key === 'rating') {
      state.filters.minRating = 0;
      document.querySelector('input[name="ratingFilter"][value="0"]').checked = true;
    } else if (key === 'stock') {
      state.filters.inStockOnly = false;
      elements.stockToggle.checked = false;
    }
    renderProducts();
  }

  function resetAllFilters() {
    state.filters.search = '';
    state.filters.category = 'All';
    state.filters.maxPrice = 400;
    state.filters.minRating = 0;
    state.filters.inStockOnly = false;
    state.filters.sortBy = 'featured';

    elements.searchInput.value = '';
    elements.clearSearchBtn.classList.remove('visible');
    elements.priceRange.value = 400;
    elements.maxPriceInput.value = 400;
    elements.sortSelect.value = 'featured';
    elements.stockToggle.checked = false;
    document.querySelector('input[name="ratingFilter"][value="0"]').checked = true;

    renderCategories();
    renderProducts();
    showToast("Filters reset to default", "ℹ️");
  }

  // --- 10. CART ENGINE (LOCALSTORAGE PERSISTED) ---
  function updateCartUI() {
    localStorage.setItem('auratech_cart', JSON.stringify(state.cart));

    const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
    elements.cartCount.textContent = totalQty;

    if (state.cart.length === 0) {
      elements.cartItemsWrapper.innerHTML = `
        <div style="text-align: center; padding: 3rem 1rem; color: var(--text-muted);">
          <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin-bottom: 1rem;">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          <p style="font-weight: 600; font-size: 1.1rem; color: var(--text-primary);">Your Cart is Empty</p>
          <p style="font-size: 0.9rem;">Add items from the store to see them here.</p>
        </div>
      `;
      elements.cartSubtotal.textContent = "$0.00";
      elements.cartTax.textContent = "$0.00";
      elements.cartTotal.textContent = "$0.00";
      elements.discountRow.style.display = "none";
      return;
    }

    let subtotal = 0;

    elements.cartItemsWrapper.innerHTML = state.cart.map(item => {
      const product = productsData.find(p => p.id === item.productId);
      if (!product) return '';
      const itemSubtotal = product.price * item.qty;
      subtotal += itemSubtotal;

      return `
        <div class="cart-item">
          <img src="${product.image}" alt="${product.title}" class="cart-item-thumb">
          <div class="cart-item-details">
            <h4 class="cart-item-title">${product.title}</h4>
            <div class="cart-item-price">$${product.price.toFixed(2)}</div>
            <div class="cart-qty-controls">
              <button type="button" class="qty-btn" data-change-qty="${product.id}" data-change-delta="-1">-</button>
              <span class="qty-display">${item.qty}</span>
              <button type="button" class="qty-btn" data-change-qty="${product.id}" data-change-delta="1">+</button>
            </div>
          </div>
          <button type="button" class="remove-cart-item" data-remove-cart="${product.id}" title="Remove item">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
        </div>
      `;
    }).join('');

    // Promo Discount Calculation
    let discountAmount = 0;
    if (state.appliedCoupon === 'SAVE10') {
      discountAmount = subtotal * 0.10;
      elements.discountRow.style.display = "flex";
      elements.cartDiscount.textContent = `-$${discountAmount.toFixed(2)}`;
    } else if (state.appliedCoupon === 'DISCOUNT20') {
      discountAmount = subtotal * 0.20;
      elements.discountRow.style.display = "flex";
      elements.cartDiscount.textContent = `-$${discountAmount.toFixed(2)}`;
    } else {
      elements.discountRow.style.display = "none";
    }

    const netSubtotal = subtotal - discountAmount;
    const tax = netSubtotal * 0.08;
    const shipping = subtotal > 150 ? 0 : 9.99;
    const finalTotal = netSubtotal + tax + shipping;

    elements.cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    elements.cartShipping.textContent = shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`;
    elements.cartTax.textContent = `$${tax.toFixed(2)}`;
    elements.cartTotal.textContent = `$${finalTotal.toFixed(2)}`;
    elements.checkoutTotalAmount.textContent = `$${finalTotal.toFixed(2)}`;
  }

  function addToCart(productId, qty = 1) {
    const product = productsData.find(p => p.id === productId);
    if (!product || !product.inStock) return;

    const existingIndex = state.cart.findIndex(item => item.productId === productId);
    if (existingIndex > -1) {
      state.cart[existingIndex].qty += qty;
    } else {
      state.cart.push({ productId, qty });
    }

    updateCartUI();
    showToast(`Added "${product.title}" to cart!`, "🛒");
  }

  function updateCartQty(productId, delta) {
    const index = state.cart.findIndex(item => item.productId === productId);
    if (index > -1) {
      state.cart[index].qty += delta;
      if (state.cart[index].qty <= 0) {
        state.cart.splice(index, 1);
        showToast("Item removed from cart", "🗑️");
      }
      updateCartUI();
    }
  }

  function removeFromCart(productId) {
    state.cart = state.cart.filter(item => item.productId !== productId);
    updateCartUI();
    showToast("Item removed from cart", "🗑️");
  }

  // --- 11. WISHLIST OPERATIONS ---
  function updateWishlistUI() {
    localStorage.setItem('auratech_wishlist', JSON.stringify(state.wishlist));
    elements.wishlistCount.textContent = state.wishlist.length;
  }

  function toggleWishlist(productId) {
    const index = state.wishlist.indexOf(productId);
    const product = productsData.find(p => p.id === productId);
    if (index > -1) {
      state.wishlist.splice(index, 1);
      showToast(`Removed "${product?.title}" from wishlist`, "🤍");
    } else {
      state.wishlist.push(productId);
      showToast(`Added "${product?.title}" to wishlist!`, "❤️");
    }
    updateWishlistUI();
    renderProducts();
  }

  // --- 12. QUICK VIEW MODAL ---
  function openQuickView(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    elements.quickViewContent.innerHTML = `
      <div class="quickview-grid">
        <div>
          <img src="${product.image}" alt="${product.title}" class="quickview-img">
        </div>
        <div class="quickview-details">
          <span class="quickview-category">${product.category}</span>
          <h2 class="quickview-title">${product.title}</h2>
          
          <div class="card-rating" style="margin-bottom: 1rem;">
            <div class="stars-row">★★★★★</div>
            <span class="rating-score">${product.rating}</span>
            <span class="rating-count">(${product.reviewsCount} customer reviews)</span>
          </div>

          <div class="card-price-row" style="margin-bottom: 1rem;">
            <span class="current-price" style="font-size: 1.75rem;">$${product.price.toFixed(2)}</span>
            ${product.originalPrice ? `<span class="original-price" style="font-size: 1.1rem;">$${product.originalPrice.toFixed(2)}</span>` : ''}
          </div>

          <p class="quickview-desc">${product.description}</p>

          <ul class="quickview-specs">
            ${product.specs.map(s => `<li><span class="spec-bullet"></span> ${s}</li>`).join('')}
          </ul>

          <button type="button" class="btn-add-cart" id="modalAddToCartBtn" style="padding: 0.9rem 1.5rem; font-size: 1rem; margin-top: auto;">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            Add to Cart
          </button>
        </div>
      </div>
    `;

    document.getElementById('modalAddToCartBtn').addEventListener('click', () => {
      addToCart(product.id, 1);
      elements.quickViewBackdrop.classList.remove('active');
    });

    elements.quickViewBackdrop.classList.add('active');
  }

  // --- 13. TOAST NOTIFICATIONS ---
  function showToast(message, icon = "✅") {
    const toast = document.createElement('div');
    toast.className = 'toast-msg';
    toast.innerHTML = `
      <span class="toast-icon">${icon}</span>
      <span>${message}</span>
    `;
    elements.toastContainer.appendChild(toast);

    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 3000);
  }

  // --- 14. EVENT LISTENERS SETUP ---
  function setupEventListeners() {
    // Theme Switcher
    elements.themeToggle.addEventListener('click', () => {
      applyTheme(state.theme === 'light' ? 'dark' : 'light');
    });

    // Live Search Input
    elements.searchInput.addEventListener('input', (e) => {
      state.filters.search = e.target.value.trim();
      if (state.filters.search) {
        elements.clearSearchBtn.classList.add('visible');
      } else {
        elements.clearSearchBtn.classList.remove('visible');
      }
      renderProducts();
    });

    elements.clearSearchBtn.addEventListener('click', () => {
      state.filters.search = '';
      elements.searchInput.value = '';
      elements.clearSearchBtn.classList.remove('visible');
      renderProducts();
    });

    // Mobile Sidebar Drawer Toggle
    elements.mobileFilterToggle.addEventListener('click', () => {
      elements.filtersSidebar.classList.toggle('active');
    });

    // Category Filter Selection
    elements.categoryList.addEventListener('click', (e) => {
      const btn = e.target.closest('.category-btn');
      if (btn) {
        state.filters.category = btn.dataset.category;
        renderCategories();
        renderProducts();
        if (window.innerWidth <= 840) {
          elements.filtersSidebar.classList.remove('active');
        }
      }
    });

    // Price Range Slider
    elements.priceRange.addEventListener('input', (e) => {
      const val = parseFloat(e.target.value);
      state.filters.maxPrice = val;
      elements.maxPriceInput.value = val;
      renderProducts();
    });

    // Rating Filter Radios
    elements.ratingRadios.forEach(radio => {
      radio.addEventListener('change', (e) => {
        state.filters.minRating = parseFloat(e.target.value);
        renderProducts();
      });
    });

    // Stock Filter Switch
    elements.stockToggle.addEventListener('change', (e) => {
      state.filters.inStockOnly = e.target.checked;
      renderProducts();
    });

    // Reset Filters Buttons
    elements.resetFiltersBtn.addEventListener('click', resetAllFilters);
    elements.clearEmptyFiltersBtn.addEventListener('click', resetAllFilters);

    // Sort Dropdown
    elements.sortSelect.addEventListener('change', (e) => {
      state.filters.sortBy = e.target.value;
      renderProducts();
    });

    // View Mode Toggle (Grid / List)
    elements.gridViewBtn.addEventListener('click', () => {
      state.filters.viewMode = 'grid';
      elements.gridViewBtn.classList.add('active');
      elements.listViewBtn.classList.remove('active');
      renderProducts();
    });

    elements.listViewBtn.addEventListener('click', () => {
      state.filters.viewMode = 'list';
      elements.listViewBtn.classList.add('active');
      elements.gridViewBtn.classList.remove('active');
      renderProducts();
    });

    // Active Chip Removal Event Delegation
    elements.activeChips.addEventListener('click', (e) => {
      const removeBtn = e.target.closest('.chip-remove');
      if (removeBtn) {
        removeChip(removeBtn.dataset.removeChip);
      }
    });

    // Product Grid Delegate (Add to Cart, Quick View, Wishlist)
    elements.productGrid.addEventListener('click', (e) => {
      const addCartBtn = e.target.closest('[data-add-cart-id]');
      if (addCartBtn) {
        addToCart(parseInt(addCartBtn.dataset.addCartId));
        return;
      }

      const quickViewBtn = e.target.closest('[data-quickview-id]');
      if (quickViewBtn) {
        openQuickView(parseInt(quickViewBtn.dataset.quickviewId));
        return;
      }

      const wishlistBtn = e.target.closest('[data-wishlist-id]');
      if (wishlistBtn) {
        toggleWishlist(parseInt(wishlistBtn.dataset.wishlistId));
        return;
      }
    });

    // Cart Drawer Toggle
    elements.cartToggle.addEventListener('click', () => {
      elements.cartDrawerBackdrop.classList.add('active');
    });

    elements.closeCartBtn.addEventListener('click', () => {
      elements.cartDrawerBackdrop.classList.remove('active');
    });

    elements.cartDrawerBackdrop.addEventListener('click', (e) => {
      if (e.target === elements.cartDrawerBackdrop) {
        elements.cartDrawerBackdrop.classList.remove('active');
      }
    });

    // Cart Quantity & Removal Event Delegation
    elements.cartItemsWrapper.addEventListener('click', (e) => {
      const qtyBtn = e.target.closest('[data-change-qty]');
      if (qtyBtn) {
        const id = parseInt(qtyBtn.dataset.changeQty);
        const delta = parseInt(qtyBtn.dataset.changeDelta);
        updateCartQty(id, delta);
        return;
      }

      const removeBtn = e.target.closest('[data-remove-cart]');
      if (removeBtn) {
        removeFromCart(parseInt(removeBtn.dataset.removeCart));
        return;
      }
    });

    // Apply Coupon Code
    elements.applyCouponBtn.addEventListener('click', () => {
      const code = elements.couponInput.value.trim().toUpperCase();
      if (code === 'SAVE10') {
        state.appliedCoupon = 'SAVE10';
        showToast("Coupon 'SAVE10' applied (10% OFF)!", "🎉");
        updateCartUI();
      } else if (code === 'DISCOUNT20') {
        state.appliedCoupon = 'DISCOUNT20';
        showToast("Coupon 'DISCOUNT20' applied (20% OFF)!", "🎉");
        updateCartUI();
      } else {
        showToast("Invalid promo code. Try 'SAVE10'", "⚠️");
      }
    });

    // Checkout Flow
    elements.checkoutBtn.addEventListener('click', () => {
      if (state.cart.length === 0) {
        showToast("Your cart is empty!", "⚠️");
        return;
      }
      elements.cartDrawerBackdrop.classList.remove('active');
      elements.checkoutBackdrop.classList.add('active');
    });

    elements.closeCheckoutBtn.addEventListener('click', () => {
      elements.checkoutBackdrop.classList.remove('active');
    });

    elements.checkoutBackdrop.addEventListener('click', (e) => {
      if (e.target === elements.checkoutBackdrop) {
        elements.checkoutBackdrop.classList.remove('active');
      }
    });

    // Payment Method Selection inside Checkout Modal
    const paymentOptions = document.querySelectorAll('.payment-option');
    paymentOptions.forEach(opt => {
      opt.addEventListener('click', () => {
        paymentOptions.forEach(o => o.classList.remove('active'));
        opt.classList.add('active');
      });
    });

    // Checkout Form Submit
    elements.checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const randomOrder = 'AUR-' + Math.floor(10000 + Math.random() * 90000);
      elements.receiptOrderId.textContent = `#${randomOrder}`;
      
      elements.checkoutBackdrop.classList.remove('active');
      elements.receiptBackdrop.classList.add('active');

      // Clear Cart
      state.cart = [];
      state.appliedCoupon = null;
      elements.couponInput.value = '';
      updateCartUI();

      showToast("Order placed successfully!", "🎉");
    });

    elements.closeReceiptBtn.addEventListener('click', () => {
      elements.receiptBackdrop.classList.remove('active');
    });

    // Quick View Close
    elements.closeQuickViewBtn.addEventListener('click', () => {
      elements.quickViewBackdrop.classList.remove('active');
    });

    elements.quickViewBackdrop.addEventListener('click', (e) => {
      if (e.target === elements.quickViewBackdrop) {
        elements.quickViewBackdrop.classList.remove('active');
      }
    });
  }

  // Run initial state
  init();

});
