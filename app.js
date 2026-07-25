/**
 * =====================================================
 * INDUSTROHUB - Industrial B2B eCommerce Platform
 * =====================================================
 * Main Application JavaScript
 * Author: IndustroHub Dev Team
 * Version: 1.0.0
 * Description: Core application logic including navigation,
 *              product rendering, cart, wishlist, search,
 *              sliders, theme toggling, and more.
 * =====================================================
 */

(function () {
  'use strict';

  // ============================================
  // STATE MANAGEMENT
  // ============================================
  const State = {
    products: [],
    cart: [],
    wishlist: [],
    currentCategory: 'all',
    currentSort: 'default',
    currentSlide: 0,
    totalSlides: 3,
    isLoggedIn: false,
  };

  // ============================================
  // DOM ELEMENT CACHEING
  // ============================================
  const DOM = {
    loadingScreen: document.getElementById('loading-screen'),
    loaderProgress: document.getElementById('loader-progress'),
    navbar: document.getElementById('navbar'),
    searchInput: document.getElementById('search-input'),
    searchSuggestions: document.getElementById('search-suggestions'),
    searchBtn: document.getElementById('search-btn'),
    hamburger: document.getElementById('hamburger'),
    navLinks: document.getElementById('nav-links'),
    mobileNav: document.getElementById('modal-overlay'),
    mobileOverlay: document.getElementById('mobile-overlay'),
    mobileNavEl: document.getElementById('mobile-nav'),
    mobileNavClose: document.getElementById('mobile-nav-close'),
    heroSlider: document.getElementById('hero-slider'),
    sliderPrev: document.getElementById('slider-prev'),
    sliderNext: document.getElementById('slider-next'),
    indicators: document.getElementById('slider-indicators'),
    categoriesGrid: document.getElementById('categories-grid'),
    featuredProducts: document.getElementById('featured-products'),
    latestProducts: document.getElementById('latest-products'),
    trendingProducts: document.getElementById('trending-products'),
    filterButtons: document.getElementById('filter-buttons'),
    sortSelect: document.getElementById('sort-select'),
    brandsTrack: document.getElementById('brands-track'),
    brandPrev: document.getElementById('brand-prev'),
    brandNext: document.getElementById('brand-next'),
    testimonialsTrack: document.getElementById('testimonials-track'),
    testPrev: document.getElementById('test-prev'),
    testNext: document.getElementById('test-next'),
    testimonialIndicators: document.getElementById('testimonial-indicators'),
    newsletterForm: document.getElementById('newsletter-form'),
    newsletterEmail: document.getElementById('newsletter-email'),
    newsletterMessage: document.getElementById('newsletter-message'),
    modalOverlay: document.getElementById('modal-overlay'),
    modal: document.getElementById('modal'),
    modalBody: document.getElementById('modal-body'),
    modalClose: document.getElementById('modal-close'),
    cartSidebar: document.getElementById('cart-sidebar'),
    cartOverlay: document.getElementById('cart-overlay'),
    cartOpenBtn: document.getElementById('cart-btn'),
    cartClose: document.getElementById('cart-close'),
    cartItems: document.getElementById('cart-items'),
    cartTotal: document.getElementById('cart-total'),
    cartCount: document.getElementById('cart-count'),
    wishlistCount: document.getElementById('wishlist-count'),
    wishlistBtn: document.getElementById('wishlist-btn'),
    darkModeToggle: document.getElementById('dark-mode-toggle'),
    backToTop: document.getElementById('back-to-top'),
    scrollProgress: document.getElementById('scroll-progress'),
    scrollProgressBar: document.getElementById('scroll-progress-bar'),
    toastContainer: document.getElementById('toast-container'),
  };

  // ============================================
  // CATEGORIES DATA
  // ============================================
  const categories = [
    { key: 'electronics', name: 'Electronics', icon: 'fa-microchip', desc: '3,200+ Products' },
    { key: 'automation', name: 'Automation', icon: 'fa-robot', desc: '5,800+ Products' },
    { key: 'electrical', name: 'Electrical', icon: 'fa-bolt', desc: '4,100+ Products' },
    { key: 'mechanical', name: 'Mechanical', icon: 'fa-gears', desc: '2,600+ Products' },
    { key: 'solar', name: 'Solar', icon: 'fa-solar-panel', desc: '1,400+ Products' },
    { key: 'safety', name: 'Safety', icon: 'fa-hard-hat', desc: '1,900+ Products' },
    { key: 'sensors', name: 'Sensors', icon: 'fa-temperature-half', desc: '2,200+ Products' },
    { key: 'cables', name: 'Cables', icon: 'fa-plug', desc: '3,600+ Products' },
  ];

  // ============================================
  // BRANDS DATA
  // ============================================
  const brands = [
    'SIEMENS', 'ABB', 'SCHNEIDER', 'PHILIPS', 'HONEYWELL',
    'OMRON', 'SMC', 'FESTO', 'ROCKWELL', 'EMERSON',
    'SIEMENS', 'ABB', 'SCHNEIDER', 'PHILIPS', 'HONEYWELL',
    'OMRON', 'SMC', 'FESTO', 'ROCKWELL', 'EMERSON',
  ];

  // ============================================
  // TESTIMONIALS DATA
  // ============================================
  const testimonialsList = [
    {
      name: 'Rajesh Patel',
      company: 'Patel Engineering Co.',
      avatar: 'RP',
      rating: 5,
      text: 'IndustroHub has been our primary supplier for industrial electronics. Their product quality and on-time delivery is remarkable. Highly recommended for any manufacturing unit.',
    },
    {
      name: 'Sarah Chen',
      company: 'Smart Automation Ltd.',
      avatar: 'SC',
      rating: 5,
      text: 'We source all our automation components from IndustroHub. Their catalog is extensive, pricing is competitive, and the technical support team is incredibly knowledgeable.',
    },
    {
      name: 'Arjun Singh',
      company: 'Singh Industrial Group',
      avatar: 'AS',
      rating: 4,
      text: 'A reliable B2B platform with genuine products. The bulk ordering system saves us significant time and the dedicated account manager is very helpful.',
    },
    {
      name: 'Maria Gonzalez',
      company: 'Gonzalez Manufacturing',
      avatar: 'MG',
      rating: 5,
      text: 'Excellent platform for industrial procurement. The product range covers everything we need, from safety equipment to precision sensors. Delivery is always on time.',
    },
    {
      name: 'James Wilson',
      company: 'Wilson Tech Solutions',
      avatar: 'JW',
      rating: 4,
      text: 'Great experience with IndustroHub. The quality assurance on products gives us confidence in every purchase. Their customer service team goes above and beyond.',
    },
  ];

  // ============================================
  // HELPER FUNCTIONS
  // ============================================

  /**
   * Generate star rating HTML string
   * @param {number} rating - Rating value (1-5)
   * @param {number} [count] - Optional review count
   * @returns {string} HTML string for star rating
   */
  function renderStars(rating, count) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(rating)) {
        stars += '<i class="fas fa-star"></i>';
      } else if (i - rating < 1) {
        stars += '<i class="fas fa-star-half-alt"></i>';
      } else {
        stars += '<i class="far fa-star"></i>';
      }
    }
    if (count !== undefined) {
      stars += `<span class="count">(${count})</span>`;
    }
    return `<div class="stars">${stars}</div>`;
  }

  /**
   * Format currency
   * @param {number} price - Price value
   * @returns {string} Formatted currency string
   */
  function formatCurrency(price) {
    return '$' + price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  /**
   * Get product icon based on category
   * @param {string} category - Product category
   * @returns {string} Font Awesome icon class
   */
  function getProductIcon(category) {
    const icons = {
      electronics: 'fa-microchip',
      automation: 'fa-robot',
      electrical: 'fa-bolt',
      mechanical: 'fa-wrench',
      solar: 'fa-solar-panel',
      safety: 'fa-hard-hat',
      sensors: 'fa-satellite-dish',
      cables: 'fa-plug',
    };
    return icons[category] || 'fa-cube';
  }

  /**
   * Debounce function to limit function calls
   * @param {Function} func - Function to debounce
   * @param {number} wait - Delay in milliseconds
   * @returns {Function} Debounced function
   */
  function debounce(func, wait) {
    let timeout;
    return function (...args) {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(this, args), wait);
    };
  }

  /**
   * Save state to localStorage
   * @param {string} key - Storage key
   * @param {any} value - Value to store
   */
  function saveToLocal(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('localStorage unavailable:', e);
    }
  }

  /**
   * Load state from localStorage
   * @param {string} key - Storage key
   * @returns {any|null} Stored value or null
   */
  function loadFromLocal(key) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.warn('localStorage read error:', e);
      return null;
    }
  }

  /**
   * Show toast notification
   * @param {string} message - Toast message
   * @param {string} type - Toast type (success, error, info)
   * @param {number} duration - Duration in ms before auto-dismiss
   */
  function showToast(message, type = 'info', duration = 3000) {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', info: 'fa-info-circle' };
    const colors = { success: '#10B981', error: '#EF4444', info: '#2563EB' };
    toast.innerHTML = `<i class="fas ${icons[type] || icons.info}" style="color:${colors[type] || colors.info};font-size:1.2rem;"></i><span>${message}</span>`;
    DOM.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      toast.style.transition = 'all 0.4s ease';
      setTimeout(() => toast.remove(), 400);
    }, duration);
  }

  /**
   * Create a product card element
   * @param {object} product - Product data object
   * @returns {HTMLElement} Product card DOM element
   */
  function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-category', product.category);
    card.setAttribute('data-id', product.id);

    const badgeClass = product.badge === 'New' ? 'new' : product.badge === 'Hot' ? 'hot' : 'sale';
    const discountPercent = product.oldPrice ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;

    card.innerHTML = `
      <span class="product-badge ${badgeClass}">${product.badge}</span>
      <button class="product-wishlist ${State.wishlist.includes(product.id) ? 'active' : ''}" data-id="${product.id}" aria-label="Add to Wishlist">
        <i class="fas fa-heart"></i>
      </button>
      <div class="product-image">
        <i class="fas ${getProductIcon(product.category)}"></i>
      </div>
      <div class="product-info">
        <div class="product-brand">${product.brand}</div>
        <h3 class="product-name">${product.name}</h3>
        <span class="product-category-tag">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</span>
        <div class="product-rating">
          ${renderStars(product.rating, product.reviewCount || 0)}
        </div>
        <div class="product-pricing">
          <span class="product-price">${formatCurrency(product.price)}</span>
          ${product.oldPrice ? `<span class="product-old-price">${formatCurrency(product.oldPrice)}</span>` : ''}
          ${discountPercent > 0 ? `<span class="product-discount">-${discountPercent}%</span>` : ''}
        </div>
        <div class="product-actions">
          <button class="btn quick-view-btn" data-id="${product.id}" aria-label="Quick View"><i class="fas fa-eye"></i> Quick View</button>
          <button class="btn btn-primary btn-add-cart" data-id="${product.id}"><i class="fas fa-cart-plus"></i> Add</button>
        </div>
      </div>
    `;

    // Event listeners on card
    card.querySelector('.product-wishlist').addEventListener('click', function (e) {
      e.stopPropagation();
      toggleWishlist(product.id);
    });

    card.querySelector('.btn-add-cart').addEventListener('click', function (e) {
      e.stopPropagation();
      addToCart(product.id);
    });

    card.querySelector('.quick-view-btn').addEventListener('click', function (e) {
      e.stopPropagation();
      openQuickView(product.id);
    });

    return card;
  }

  /**
   * Create a featured product card (horizontal layout)
   * @param {object} product - Product data object
   * @returns {HTMLElement} Featured product card DOM element
   */
  function createFeaturedProductCard(product) {
    const card = document.createElement('div');
    card.className = 'featured-card';
    card.setAttribute('data-category', product.category);

    const discountPercent = product.oldPrice ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;

    card.innerHTML = `
      <div class="featured-card-image">
        <i class="fas ${getProductIcon(product.category)}"></i>
      </div>
      <div class="featured-card-info">
        <div>
          <div class="product-brand">${product.brand}</div>
          <h3 class="product-name" style="font-size:var(--text-base);">${product.name}</h3>
          <span class="product-category-tag">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</span>
          ${renderStars(product.rating)}
        </div>
        <div class="product-pricing">
          <span class="product-price">${formatCurrency(product.price)}</span>
          ${product.oldPrice ? `<span class="product-old-price">${formatCurrency(product.oldPrice)}</span>` : ''}
          ${discountPercent > 0 ? `<span class="product-discount">-${discountPercent}%</span>` : ''}
        </div>
        <div style="display:flex;gap:8px;margin-top:4px;">
          <button class="btn quick-view-btn btn-sm" data-id="${product.id}" aria-label="Quick View"><i class="fas fa-eye"></i> View</button>
          <button class="btn btn-primary btn-sm btn-add-cart" data-id="${product.id}"><i class="fas fa-cart-plus"></i> Add to Cart</button>
        </div>
      </div>
    `;

    card.querySelector('.quick-view-btn').addEventListener('click', function () {
      openQuickView(product.id);
    });
    card.querySelector('.btn-add-cart').addEventListener('click', function (e) {
      e.stopPropagation();
      addToCart(product.id);
    });

    return card;
  }

  // ============================================
  // RENDERING FUNCTIONS
  // ============================================

  /**
   * Render categories section
   */
  function renderCategories() {
    DOM.categoriesGrid.innerHTML = '';
    categories.forEach(function (cat) {
      const card = document.createElement('div');
      card.className = 'category-card animate-on-scroll';
      card.setAttribute('data-category', cat.key);
      card.innerHTML = `
        <div class="category-icon ${cat.key}"><i class="fas ${cat.icon}"></i></div>
        <h3>${cat.name}</h3>
        <p>${cat.desc}</p>
      `;
      card.addEventListener('click', function () {
        // Smooth scroll to featured products and filter
        document.getElementById('featured').scrollIntoView({ behavior: 'smooth' });
        setTimeout(function () {
          filterProducts(cat.key);
        }, 500);
      });
      DOM.categoriesGrid.appendChild(card);
    });
  }

  /**
   * Render products grid
   * @param {string} containerId - Target container element ID
   * @param {Array} products - Array of product objects to render
   * @param {boolean} featured - Whether to use featured card layout
   */
  function renderProducts(containerId, products, featured) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    products.forEach(function (product) {
      const card = featured ? createFeaturedProductCard(product) : createProductCard(product);
      container.appendChild(card);
    });
  }

  /**
   * Render featured products
   */
  function renderFeaturedProducts() {
    let products = State.products;
    if (State.currentCategory !== 'all') {
      products = products.filter(function (p) { return p.category === State.currentCategory; });
    }

    // Filter to featured products (mark in products.json)
    let featured = products.filter(function (p) { return p.featured; });
    if (featured.length === 0) featured = products.slice(0, 8);

    // Sort
    featured = sortProducts(featured, State.currentSort);

    renderProducts('featured-products', featured, true);
  }

  /**
   * Render latest products
   */
  function renderLatestProducts() {
    const products = State.products
      .slice()
      .sort(function (a, b) { return new Date(b.dateAdded || 0) - new Date(a.dateAdded || 0); })
      .slice(0, 8);
    renderProducts('latest-products', products, false);
  }

  /**
   * Render trending products
   */
  function renderTrendingProducts() {
    const products = State.products
      .slice()
      .sort(function (a, b) { return (b.rating || 0) - (a.rating || 0); })
      .slice(0, 8);
    renderProducts('trending-products', products, false);
  }

  /**
   * Sort products based on selected criteria
   * @param {Array} products - Products array to sort
   * @param {string} sortBy - Sort criteria
   * @returns {Array} Sorted products array
   */
  function sortProducts(products, sortBy) {
    var sorted = products.slice();
    switch (sortBy) {
      case 'price-low':
        sorted.sort(function (a, b) { return a.price - b.price; });
        break;
      case 'price-high':
        sorted.sort(function (a, b) { return b.price - a.price; });
        break;
      case 'rating':
        sorted.sort(function (a, b) { return b.rating - a.rating; });
        break;
      case 'name':
        sorted.sort(function (a, b) { return a.name.localeCompare(b.name); });
        break;
      default:
        break;
    }
    return sorted;
  }

  /**
   * Render brands slider
   */
  function renderBrands() {
    DOM.brandsTrack.innerHTML = '';
    // Duplicate brands for seamless scrolling
    var allBrands = brands.concat(brands);
    allBrands.forEach(function (brand) {
      var card = document.createElement('div');
      card.className = 'brand-card';
      card.innerHTML = `<span>${brand}</span>`;
      DOM.brandsTrack.appendChild(card);
    });
  }

  /**
   * Render testimonials slider
   */
  function renderTestimonials() {
    DOM.testimonialsTrack.innerHTML = '';
    var duplicated = testimonialsList.concat(testimonialsList);
    duplicated.forEach(function (item) {
      var card = document.createElement('div');
      card.className = 'testimonial-card';
      card.innerHTML = `
        <div class="testimonial-stars">${renderStars(item.rating)}</div>
        <p class="testimonial-text">"${item.text}"</p>
        <div class="testimonial-header">
          <div class="testimonial-avatar">${item.avatar}</div>
          <div class="testimonial-author">
            <span class="testimonial-name">${item.name}</span>
            <span class="testimonial-company">${item.company}</span>
          </div>
        </div>
      `;
      DOM.testimonialsTrack.appendChild(card);
    });
    renderTestimonialIndicators();
  }

  /**
   * Render testimonial indicator dots
   */
  function renderTestimonialIndicators() {
    DOM.testimonialIndicators.innerHTML = '';
    testimonialsList.forEach(function (_, index) {
      var dot = document.createElement('button');
      dot.className = 'testimonial-dot' + (index === 0 ? ' active' : '');
      dot.setAttribute('data-index', index);
      dot.addEventListener('click', function () {
        goToTestimonial(index);
      });
      DOM.testimonialIndicators.appendChild(dot);
    });
  }

  /**
   * Render cart UI
   */
  function renderCart() {
    if (State.cart.length === 0) {
      DOM.cartItems.innerHTML = `
        <div class="cart-empty">
          <i class="fas fa-shopping-cart"></i>
          <h3>Your cart is empty</h3>
          <p>Add products to your cart to see them here.</p>
        </div>`;
      DOM.cartTotal.textContent = formatCurrency(0);
      DOM.cartCount.textContent = '0';
      return;
    }

    DOM.cartItems.innerHTML = '';
    var total = 0;
    State.cart.forEach(function (item) {
      var product = State.products.find(function (p) { return p.id === item; });
      if (!product) return;
      total += product.price;
      var el = document.createElement('div');
      el.className = 'cart-item';
      el.innerHTML = `
        <div class="cart-item-image"><i class="fas ${getProductIcon(product.category)}"></i></div>
        <div class="cart-item-details">
          <div class="cart-item-name">${product.name}</div>
          <div class="cart-item-price">${formatCurrency(product.price)}</div>
        </div>
        <button class="cart-item-remove" data-id="${product.id}" aria-label="Remove"><i class="fas fa-trash-alt"></i></button>
      `;
      el.querySelector('.cart-item-remove').addEventListener('click', function () {
        removeFromCart(product.id);
      });
      DOM.cartItems.appendChild(el);
    });

    DOM.cartTotal.textContent = formatCurrency(total);
    DOM.cartCount.textContent = State.cart.length;
  }

  /**
   * Render wishlist count
   */
  function renderWishlist() {
    DOM.wishlistCount.textContent = State.wishlist.length;
    // Update all wishlist buttons
    document.querySelectorAll('.product-wishlist').forEach(function (btn) {
      var id = parseInt(btn.getAttribute('data-id'), 10);
      if (State.wishlist.includes(id)) {
        btn.classList.add('active');
        btn.innerHTML = '<i class="fas fa-heart"></i>';
      } else {
        btn.classList.remove('active');
        btn.innerHTML = '<i class="far fa-heart"></i>';
      }
    });
  }

  // ============================================
  // ACTION FUNCTIONS
  // ============================================

  /**
   * Toggle product in wishlist
   * @param {number} productId - Product ID to toggle
   */
  function toggleWishlist(productId) {
    var index = State.wishlist.indexOf(productId);
    if (index > -1) {
      State.wishlist.splice(index, 1);
      showToast('Removed from wishlist', 'info');
    } else {
      State.wishlist.push(productId);
      showToast('Added to wishlist!', 'success');
    }
    saveToLocal('industro_wishlist', State.wishlist);
    renderWishlist();
  }

  /**
   * Add product to cart
   * @param {number} productId - Product ID to add
   */
  function addToCart(productId) {
    if (State.cart.includes(productId)) {
      showToast('Product already in cart', 'info');
      return;
    }
    State.cart.push(productId);
    saveToLocal('industro_cart', State.cart);
    renderCart();
    showToast('Added to cart!', 'success');
  }

  /**
   * Remove product from cart
   * @param {number} productId - Product ID to remove
   */
  function removeFromCart(productId) {
    var index = State.cart.indexOf(productId);
    if (index > -1) {
      State.cart.splice(index, 1);
      saveToLocal('industro_cart', State.cart);
      renderCart();
      showToast('Removed from cart', 'info');
    }
  }

  /**
   * Filter products by category
   * @param {string} category - Category key
   */
  function filterProducts(category) {
    State.currentCategory = category;
    // Update filter button states
    document.querySelectorAll('.filter-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-category') === category);
    });
    renderFeaturedProducts();
    renderLatestProducts();
    renderTrendingProducts();
  }

  /**
   * Open quick view modal for a product
   * @param {number} productId - Product ID
   */
  function openQuickView(productId) {
    var product = State.products.find(function (p) { return p.id === productId; });
    if (!product) return;

    var discountPercent = product.oldPrice
      ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
      : 0;

    DOM.modalBody.innerHTML = `
      <div class="modal-product-image">
        <i class="fas ${getProductIcon(product.category)}"></i>
      </div>
      <span class="modal-product-brand">${product.brand}</span>
      <h2 class="modal-product-name">${product.name}</h2>
      <div class="modal-product-rating">
        ${renderStars(product.rating)}
        <span>(${product.reviewCount || 0} reviews)</span>
      </div>
      <div class="product-pricing" style="margin-bottom:20px;">
        <span class="product-price" style="font-size:1.8rem;">${formatCurrency(product.price)}</span>
        ${product.oldPrice ? `<span class="product-old-price">${formatCurrency(product.oldPrice)}</span>` : ''}
        ${discountPercent > 0 ? `<span class="product-discount">-${discountPercent}%</span>` : ''}
      </div>
      <p class="modal-product-description">${product.description}</p>
      <div class="modal-product-details">
        <div class="modal-detail-item">
          <label>Category</label>
          <span>${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</span>
        </div>
        <div class="modal-detail-item">
          <label>Brand</label>
          <span>${product.brand}</span>
        </div>
        <div class="modal-detail-item">
          <label>Availability</label>
          <span style="color:${product.stock > 0 ? '#10B981' : '#EF4444'};">${product.stock > 0 ? 'In Stock (' + product.stock + ')' : 'Out of Stock'}</span>
        </div>
        <div class="modal-detail-item">
          <label>Rating</label>
          <span>${product.rating} / 5.0</span>
        </div>
      </div>
      <div class="modal-actions">
        <button class="btn btn-primary" id="modal-add-cart" ${product.stock <= 0 ? 'disabled style="opacity:0.5;cursor:not-allowed;"' : ''}>
          <i class="fas fa-cart-plus"></i> ${product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
        </button>
        <button class="btn btn-outline" id="modal-add-wishlist">
          <i class="fas fa-heart"></i> ${State.wishlist.includes(product.id) ? 'Wishlisted' : 'Add to Wishlist'}
        </button>
      </div>
    `;

    // Modal action listeners
    var addCartBtn = document.getElementById('modal-add-cart');
    if (addCartBtn && product.stock > 0) {
      addCartBtn.addEventListener('click', function () {
        addToCart(product.id);
        closeModal();
      });
    }

    var wishlistBtn = document.getElementById('modal-add-wishlist');
    if (wishlistBtn) {
      wishlistBtn.addEventListener('click', function () {
        toggleWishlist(product.id);
        closeModal();
        openQuickView(productId); // Refresh modal
      });
    }

    DOM.modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  /**
   * Close the modal
   */
  function closeModal() {
    DOM.modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  /**
   * Open cart sidebar
   */
  function openCart() {
    DOM.cartSidebar.classList.add('active');
    DOM.cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  /**
   * Close cart sidebar
   */
  function closeCart() {
    DOM.cartSidebar.classList.remove('active');
    DOM.cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  // ============================================
  // HERO SLIDER
  // ============================================

  /**
   * Go to specific slide
   * @param {number} index - Slide index
   */
  function goToSlide(index) {
    State.currentSlide = index;
    var offset = -index * 100;
    DOM.heroSlider.style.transform = 'translateX(' + offset + '%)';

    // Update indicators
    document.querySelectorAll('.indicator').forEach(function (ind, i) {
      ind.classList.toggle('active', i === index);
    });
  }

  /**
   * Next slide
   */
  function nextSlide() {
    var next = (State.currentSlide + 1) % State.totalSlides;
    goToSlide(next);
  }

  /**
   * Previous slide
   */
  function prevSlide() {
    var prev = (State.currentSlide - 1 + State.totalSlides) % State.totalSlides;
    goToSlide(prev);
  }

  // ============================================
  // TESTIMONIAL SLIDER
  // ============================================

  var testimonialIndex = 0;
  var testimonialTotal = testimonialsList.length;

  /**
   * Go to specific testimonial
   * @param {number} index - Testimonial index
   */
  function goToTestimonial(index) {
    testimonialIndex = index;
    var offset = -index * (100 / testimonialTotal) * (testimonialTotal / (testimonialTotal - 1));
    // Simpler approach: use flex with proper width
    var cardWidth = 100 / testimonialTotal;
    DOM.testimonialsTrack.style.transform = 'translateX(-' + (index * cardWidth * (testimonialTotal / 3)) + '%)';

    // Update dots
    document.querySelectorAll('.testimonial-dot').forEach(function (dot, i) {
      dot.classList.toggle('active', i === index);
    });
  }

  /**
   * Next testimonial
   */
  function nextTestimonial() {
    testimonialIndex = (testimonialIndex + 1) % testimonialTotal;
    goToTestimonial(testimonialIndex);
  }

  /**
   * Previous testimonial
   */
  function prevTestimonial() {
    testimonialIndex = (testimonialIndex - 1 + testimonialTotal) % testimonialTotal;
    goToTestimonial(testimonialIndex);
  }

  // ============================================
  // THEME TOGGLE (DARK MODE)
  // ============================================

  /**
   * Toggle dark/light theme
   */
  function toggleTheme() {
    var html = document.documentElement;
    var currentTheme = html.getAttribute('data-theme');
    var newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    saveToLocal('industro_theme', newTheme);
    updateThemeIcon(newTheme);
    showToast('Switched to ' + newTheme + ' mode', 'info');
  }

  /**
   * Update theme toggle icon
   * @param {string} theme - Current theme
   */
  function updateThemeIcon(theme) {
    var icon = DOM.darkModeToggle.querySelector('i');
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }

  // ============================================
  // SEARCH FUNCTIONALITY
  // ============================================

  /**
   * Handle product search with suggestions
   */
  function handleSearch() {
    var query = DOM.searchInput.value.trim().toLowerCase();

    if (query.length < 1) {
      DOM.searchSuggestions.classList.remove('active');
      return;
    }

    var matches = State.products.filter(function (p) {
      return (
        p.name.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
      );
    });

    DOM.searchSuggestions.innerHTML = '';

    if (matches.length === 0) {
      DOM.searchSuggestions.innerHTML = '<div class="search-suggestion-item"><span>No products found</span></div>';
    } else {
      matches.slice(0, 8).forEach(function (product) {
        var item = document.createElement('div');
        item.className = 'search-suggestion-item';
        var highlightedName = highlightMatch(product.name, query);
        item.innerHTML = `<i class="fas ${getProductIcon(product.category)}"></i><span>${highlightedName}</span>`;
        item.addEventListener('click', function () {
          // Scroll to featured section and filter to that product's category
          document.getElementById('featured').scrollIntoView({ behavior: 'smooth' });
          setTimeout(function () {
            filterProducts(product.category);
          }, 500);
          DOM.searchSuggestions.classList.remove('active');
          DOM.searchInput.value = '';
        });
        DOM.searchSuggestions.appendChild(item);
      });
    }

    DOM.searchSuggestions.classList.add('active');
  }

  /**
   * Highlight matching text
   * @param {string} text - Full text
   * @param {string} query - Search query
   * @returns {string} HTML with highlighted match
   */
  function highlightMatch(text, query) {
    var regex = new RegExp('(' + query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
    return text.replace(regex, '<strong style="color:var(--secondary);">$1</strong>');
  }

  // ============================================
  // COUNTER ANIMATION
  // ============================================

  /**
   * Animate number counters in stats section
   */
  function animateCounters() {
    var counters = document.querySelectorAll('.stat-number');
    counters.forEach(function (counter) {
      var target = parseInt(counter.getAttribute('data-target'), 10);
      var duration = 2000;
      var start = 0;
      var increment = target / (duration / 16);

      function updateCounter() {
        start += increment;
        if (start < target) {
          counter.textContent = formatNumber(Math.floor(start));
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = formatNumber(target);
        }
      }
      updateCounter();
    });
  }

  /**
   * Format large numbers with K suffix
   * @param {number} num - Number to format
   * @returns {string} Formatted number
   */
  function formatNumber(num) {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  }

  // ============================================
  // SCROLL ANIMATIONS
  // ============================================

  /**
   * Observe elements for scroll animation
   */
  function setupScrollAnimations() {
    var observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    };

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(function (el) {
      observer.observe(el);
    });
  }

  // ============================================
  // SCROLL PROGRESS BAR
  // ============================================

  /**
   * Update scroll progress bar width
   */
  function updateScrollProgress() {
    var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    var docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    var progress = (scrollTop / docHeight) * 100;
    DOM.scrollProgressBar.style.width = progress + '%';
  }

  // ============================================
  // BACK TO TOP BUTTON
  // ============================================

  /**
   * Toggle back to top button visibility
   */
  function toggleBackToTop() {
    if (window.scrollY > 500) {
      DOM.backToTop.classList.add('visible');
    } else {
      DOM.backToTop.classList.remove('visible');
    }
  }

  // ============================================
  // NAVBAR SCROLL EFFECT
  // ============================================

  /**
   * Add scrolled class to navbar
   */
  function handleNavbarScroll() {
    if (window.scrollY > 50) {
      DOM.navbar.classList.add('scrolled');
    } else {
      DOM.navbar.classList.remove('scrolled');
    }
  }

  // ============================================
  // MOBILE NAVIGATION
  // ============================================

  /**
   * Toggle mobile navigation
   */
  function toggleMobileNav() {
    DOM.mobileNavEl.classList.toggle('active');
    DOM.mobileOverlay.classList.toggle('active');
    DOM.hamburger.classList.toggle('active');
    document.body.style.overflow = DOM.mobileNavEl.classList.contains('active') ? 'hidden' : '';
  }

  // ============================================
  // INITIALIZATION
  // ============================================

  /**
   * Loading screen animation and initialization
   */
  function initLoadingScreen() {
    var progress = 0;
    var interval = setInterval(function () {
      progress += Math.random() * 15;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        // Hide loading screen after a brief pause
        setTimeout(function () {
          DOM.loadingScreen.classList.add('hidden');
          document.body.style.overflow = '';
          // Start auto-sliding for hero
          startHeroSlider();
          startBrandSlider();
          startTestimonialAutoSlide();
        }, 400);
      }
      DOM.loaderProgress.style.width = progress + '%';
    }, 100);
  }

  /**
   * Check for saved theme preference
   */
  function initTheme() {
    var savedTheme = loadFromLocal('industro_theme');
    if (savedTheme) {
      document.documentElement.setAttribute('data-theme', savedTheme);
      updateThemeIcon(savedTheme);
    }

    // Check system preference
    if (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.setAttribute('data-theme', 'dark');
      updateThemeIcon('dark');
    }
  }

  /**
   * Initialize hero auto slider
   */
  var heroInterval;
  function startHeroSlider() {
    heroInterval = setInterval(nextSlide, 5000);
  }

  function stopHeroSlider() {
    clearInterval(heroInterval);
  }

  /**
   * Initialize brand auto slider
   */
  var brandInterval;
  function startBrandSlider() {
    // CSS animation handles this; pause on hover is CSS-only
  }

  /**
   * Initialize testimonial auto slider
   */
  var testimonialInterval;
  function startTestimonialAutoSlide() {
    testimonialInterval = setInterval(nextTestimonial, 5000);
  }

  function stopTestimonialAutoSlide() {
    clearInterval(testimonialInterval);
  }

  /**
   * Main initialization function
   */
  function init() {
    // Load saved state
    var savedCart = loadFromLocal('industro_cart');
    var savedWishlist = loadFromLocal('industro_wishlist');
    if (savedCart) State.cart = savedCart;
    if (savedWishlist) State.wishlist = savedWishlist;

    // Initialize loading screen
    initLoadingScreen();

    // Initialize theme
    initTheme();

    // Render all sections
    renderCategories();
    renderFeaturedProducts();
    renderLatestProducts();
    renderTrendingProducts();
    renderBrands();
    renderTestimonials();
    renderCart();
    renderWishlist();

    // Setup scroll animations
    setupScrollAnimations();

    // Event Listeners

    // Hero slider controls
    DOM.sliderPrev.addEventListener('click', function () {
      stopHeroSlider();
      prevSlide();
    });
    DOM.sliderNext.addEventListener('click', function () {
      stopHeroSlider();
      nextSlide();
    });
    DOM.indicators.addEventListener('click', function (e) {
      if (e.target.classList.contains('indicator')) {
        stopHeroSlider();
        goToSlide(parseInt(e.target.getAttribute('data-slide'), 10));
      }
    });

    // Filter buttons
    DOM.filterButtons.addEventListener('click', function (e) {
      if (e.target.classList.contains('filter-btn')) {
        filterProducts(e.target.getAttribute('data-category'));
      }
    });

    // Sort select
    DOM.sortSelect.addEventListener('change', function () {
      State.currentSort = this.value;
      renderFeaturedProducts();
      renderLatestProducts();
      renderTrendingProducts();
      showToast('Products sorted', 'info');
    });

    // Brand slider
    DOM.brandPrev.addEventListener('click', function () {
      DOM.brandsTrack.style.animationPlayState = 'paused';
    });
    DOM.brandNext.addEventListener('click', function () {
      DOM.brandsTrack.style.animationPlayState = 'paused';
    });

    // Testimonial slider
    DOM.testPrev.addEventListener('click', function () {
      stopTestimonialAutoSlide();
      prevTestimonial();
    });
    DOM.testNext.addEventListener('click', function () {
      stopTestimonialAutoSlide();
      nextTestimonial();
    });

    // Search with debounce
    var debouncedSearch = debounce(handleSearch, 300);
    DOM.searchInput.addEventListener('input', debouncedSearch);
    DOM.searchInput.addEventListener('focus', function () {
      if (DOM.searchInput.value.trim().length > 0) {
        handleSearch();
      }
    });
    // Close suggestions on outside click
    document.addEventListener('click', function (e) {
      if (!DOM.searchContainer.contains(e.target)) {
        DOM.searchSuggestions.classList.remove('active');
      }
    });

    // Dark mode toggle
    DOM.darkModeToggle.addEventListener('click', toggleTheme);
    document.getElementById('mobile-dark-toggle').addEventListener('click', function () {
      toggleTheme();
      toggleMobileNav();
    });

    // Cart
    DOM.cartOpenBtn.addEventListener('click', openCart);
    DOM.cartClose.addEventListener('click', closeCart);
    DOM.cartOverlay.addEventListener('click', closeCart);

    // Modal
    DOM.modalClose.addEventListener('click', closeModal);
    DOM.modalOverlay.addEventListener('click', function (e) {
      if (e.target === DOM.modalOverlay) closeModal();
    });

    // Mobile navigation
    DOM.hamburger.addEventListener('click', toggleMobileNav);
    DOM.mobileNavClose.addEventListener('click', toggleMobileNav);
    DOM.mobileOverlay.addEventListener('click', toggleMobileNav);

    // Mobile nav links close menu on click
    document.querySelectorAll('.mobile-nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        toggleMobileNav();
      });
    });

    // Newsletter form validation and submission
    DOM.newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = DOM.newsletterEmail.value.trim();
      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!email) {
        DOM.newsletterMessage.textContent = 'Please enter your email address.';
        DOM.newsletterMessage.className = 'newsletter-message error';
        return;
      }

      if (!emailRegex.test(email)) {
        DOM.newsletterMessage.textContent = 'Please enter a valid email address.';
        DOM.newsletterMessage.className = 'newsletter-message error';
        return;
      }

      DOM.newsletterMessage.textContent = '✓ Successfully subscribed! Thank you for joining our newsletter.';
      DOM.newsletterMessage.className = 'newsletter-message success';
      DOM.newsletterEmail.value = '';
      showToast('Subscribed successfully!', 'success');

      setTimeout(function () {
        DOM.newsletterMessage.textContent = '';
        DOM.newsletterMessage.className = 'newsletter-message';
      }, 5000);
    });

    // Window scroll events
    window.addEventListener('scroll', function () {
      handleNavbarScroll();
      updateScrollProgress();
      toggleBackToTop();
    });

    // Back to top
    DOM.backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Smooth scrolling for nav links
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        var targetId = this.getAttribute('href');
        var targetEl = document.querySelector(targetId);
        if (targetEl) {
          var offset = DOM.navbar.offsetHeight + 20;
          var targetPosition = targetEl.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        }
      });
    });

    // Keyboard accessibility for modal
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeModal();
        closeCart();
        if (DOM.mobileNavEl.classList.contains('active')) {
          toggleMobileNav();
        }
      }
    });
  }

  // Run initialization when DOM is fully loaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();