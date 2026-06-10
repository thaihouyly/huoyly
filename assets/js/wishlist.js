/* =========================================
   VOGUE – WISHLIST PAGE  |  script.js
   ========================================= */

'use strict';

/* ── DATA ── */
const PALETTE = [
  '#2c2c2c', '#4a3728', '#1a3a2a', '#2a2a4a',
  '#3a1a1a', '#1a2a3a', '#3a2a1a', '#2a3a1a'
];

let wishlistItems = [
  {
    id: 1,
    name: 'Funny Shorts with Mesh Lining Swimwear Bathing Suits',
    price: 300,
    inStock: true,
    color: PALETTE[0]
  },
  {
    id: 2,
    name: 'Funny Shorts with Mesh Lining Swimwear Bathing Suits',
    price: 300,
    inStock: false,
    color: PALETTE[1]
  }
];

/* ── HELPERS ── */
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2400);
}

function formatPrice(n) {
  return '$' + n.toLocaleString();
}

/* ── PRODUCT PLACEHOLDER SVG ── */
function makeProductPlaceholder(color) {
  return `
    <div class="product-thumb-placeholder" style="background:${color};">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="1.2">
        <path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/>
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
        <line x1="12" y1="12" x2="12" y2="16"/>
        <line x1="10" y1="14" x2="14" y2="14"/>
      </svg>
    </div>`;
}

/* ── RENDER TABLE ── */
function renderWishlist() {
  const tbody = document.getElementById('wishlistBody');
  tbody.innerHTML = '';

  if (wishlistItems.length === 0) {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td colspan="5" style="text-align:center; padding:56px 20px; color:#aaa; font-size:14px; letter-spacing:.04em;">
        Your wishlist is empty
      </td>`;
    tbody.appendChild(tr);
    return;
  }

  wishlistItems.forEach((item, index) => {
    const tr = document.createElement('tr');
    tr.className = 'wishlist-row';
    tr.dataset.id = item.id;
    tr.style.animationDelay = `${index * 0.08}s`;

    const statusHtml = item.inStock
      ? `<span class="status-in">In Stock</span>`
      : `<span class="status-out">Out of Stock</span>`;

    const actionHtml = item.inStock
      ? `<button class="btn-add-cart" onclick="addToCart(${item.id})">ADD TO CART</button>`
      : `<button class="btn-add-cart" disabled>NOTIFY ME</button>`;

    tr.innerHTML = `
      <td>
        <button class="btn-remove" title="Remove item" onclick="removeItem(${item.id})">
          &times;
        </button>
      </td>
      <td>
        <div class="product-cell">
          ${makeProductPlaceholder(item.color)}
          <span class="product-name">${item.name}</span>
        </div>
      </td>
      <td class="price-cell">${formatPrice(item.price)}</td>
      <td>${statusHtml}</td>
      <td>${actionHtml}</td>`;

    tbody.appendChild(tr);
  });
}

/* ── ACTIONS ── */
function removeItem(id) {
  const row = document.querySelector(`[data-id="${id}"]`);
  if (row) {
    row.style.transition = 'opacity 0.28s ease, transform 0.28s ease';
    row.style.opacity = '0';
    row.style.transform = 'translateX(20px)';
    setTimeout(() => {
      wishlistItems = wishlistItems.filter(i => i.id !== id);
      renderWishlist();
    }, 280);
  }
  showToast('Item removed from wishlist');
}

function addToCart(id) {
  const item = wishlistItems.find(i => i.id === id);
  if (!item) return;

  // Save item to localStorage
  let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

  cartItems.push({
    id: item.id,
    name: item.name,
    price: item.price,
    qty: 1,
    color: item.color
  });

  localStorage.setItem("cartItems", JSON.stringify(cartItems));

  // Redirect to cart page
  window.location.href = "/e-commerce/pages/cart.html";

  // Update cart badge
  const badge = document.querySelector('.badge');
  if (badge) {
    const current = parseInt(badge.textContent) || 0;
    badge.textContent = current + 1;
    badge.style.transform = 'scale(1.4)';
    setTimeout(() => badge.style.transform = '', 300);
  }

  showToast(`"${item.name.slice(0, 30)}…" added to cart`);
}

/* ── INSTAGRAM GRID ── */
const instaColors = [
  { bg: '#2c3e50', label: 'Style' },
  { bg: '#4a3728', label: 'Street' },
  { bg: '#3d4f3d', label: 'Look' },
  { bg: '#3a3050', label: 'Fashion' },
  { bg: '#50382c', label: 'Vogue' },
  { bg: '#2c4050', label: 'Edit' },
];

const FIGURE_SVGS = [
  // Standing figure
  `<svg viewBox="0 0 80 160" width="52" height="104" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1.2">
     <circle cx="40" cy="22" r="12"/>
     <line x1="40" y1="34" x2="40" y2="90"/>
     <line x1="40" y1="50" x2="18" y2="75"/>
     <line x1="40" y1="50" x2="62" y2="75"/>
     <line x1="40" y1="90" x2="22" y2="140"/>
     <line x1="40" y1="90" x2="58" y2="140"/>
   </svg>`,
  // Leaning figure
  `<svg viewBox="0 0 80 160" width="52" height="104" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1.2">
     <circle cx="40" cy="22" r="12"/>
     <path d="M40 34 Q38 62 36 90"/>
     <line x1="38" y1="52" x2="14" y2="70"/>
     <line x1="38" y1="52" x2="64" y2="65"/>
     <line x1="36" y1="90" x2="20" y2="140"/>
     <line x1="36" y1="90" x2="54" y2="138"/>
   </svg>`,
  // Sitting figure
  `<svg viewBox="0 0 80 160" width="52" height="104" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1.2">
     <circle cx="40" cy="22" r="12"/>
     <line x1="40" y1="34" x2="40" y2="80"/>
     <line x1="40" y1="50" x2="16" y2="72"/>
     <line x1="40" y1="50" x2="64" y2="72"/>
     <line x1="40" y1="80" x2="20" y2="100"/>
     <line x1="20" y1="100" x2="20" y2="140"/>
     <line x1="40" y1="80" x2="60" y2="100"/>
     <line x1="60" y1="100" x2="60" y2="140"/>
   </svg>`,
];

function buildInstaGrid() {
  const grid = document.getElementById('instaGrid');
  instaColors.forEach((item, i) => {
    const div = document.createElement('div');
    div.className = 'insta-item';
    div.style.background = item.bg;
    div.innerHTML = `
      <div class="insta-placeholder" style="flex-direction:column; gap:10px;">
        ${FIGURE_SVGS[i % FIGURE_SVGS.length]}
        <span style="font-size:10px; letter-spacing:.18em; text-transform:uppercase; color:rgba(255,255,255,.35);">${item.label}</span>
      </div>`;
    grid.appendChild(div);
  });
}

/* ── NEWSLETTER ── */
document.addEventListener('DOMContentLoaded', () => {
  const sendBtn = document.querySelector('.newsletter-form button');
  const emailInput = document.querySelector('.newsletter-form input');

  if (sendBtn && emailInput) {
    sendBtn.addEventListener('click', () => {
      const val = emailInput.value.trim();
      if (!val || !val.includes('@')) {
        showToast('Please enter a valid email address');
        return;
      }
      showToast('🎉 You\'re in! Check your inbox for 15% off');
      emailInput.value = '';
    });

    emailInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') sendBtn.click();
    });
  }
});

/* ── SEARCH ── */

/* ── INIT ── */
renderWishlist();
buildInstaGrid();
