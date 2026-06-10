// ── DATA ──
const ALL_PRODUCTS = [
  { id:1, brand:'Under Armour', name:'Training Stretch Denim Half-Zip Jacket in White', price:200, emoji:'🧍', bg:'#f0ede8', category:'Jeans', colors:['White'], sizes:['S','M','L'] },
  { id:2, brand:'Under Armour', name:'Training Stretch Denim Half-Zip in Navy', price:200, emoji:'🧍‍♂️', bg:'#dde3f0', category:'Jeans', colors:['Navy'], sizes:['M','L','XL'] },
  { id:3, brand:'Nike', name:'Classic Slim Denim Jacket in White', price:180, emoji:'🧍', bg:'#f5f5f5', category:'Shirts', colors:['White','Grey'], sizes:['S','M'] },
  { id:4, brand:'Adidas', name:'Urban Performance Jacket in Black', price:220, emoji:'🕴️', bg:'#e8e8e8', category:'Tops', colors:['Black'], sizes:['S','M','L','XL'] },
  { id:5, brand:'Under Armour', name:'Training Stretch Denim Jacket in Beige', price:200, emoji:'🧍‍♀️', bg:'#f5efdf', category:'Jeans', colors:['Beige'], sizes:['XS','S','M'] },
  { id:6, brand:'Puma', name:'Sport Lifestyle Jacket in Grey', price:160, emoji:'🧑', bg:'#f0ede8', category:'Tops', colors:['Grey','White'], sizes:['M','L','XL'] },
  { id:7, brand:'Nike', name:'Classic Stretch Denim in Grey', price:195, emoji:'🧍', bg:'#eeeeee', category:'Jeans', colors:['Grey'], sizes:['S','M','L'] },
  { id:8, brand:'Adidas', name:'Training Stretch Jacket in Navy Blue', price:210, emoji:'🧍‍♂️', bg:'#dde6f5', category:'Shirts', colors:['Navy'], sizes:['M','L','XL'] },
  { id:9, brand:'Puma', name:'Athletic Slim-Fit Top in Black', price:140, emoji:'🧑‍🦱', bg:'#e0e0e0', category:'Tops', colors:['Black','White'], sizes:['S','M','L'] },
  { id:10, brand:'Nike', name:'Flex Stretch Footwear Jacket White', price:175, emoji:'🧑‍🦰', bg:'#faf0e0', category:'Footwear', colors:['White','Beige'], sizes:['M','L'] },
];

const COUPONS = { 'VOGUE10': 10, 'SAVE20': 20, 'WELCOME15': 15 };

let cart = JSON.parse(localStorage.getItem('vogueCart') || '[]');
let orders = JSON.parse(localStorage.getItem('voguePlacedOrders') || '[]');
let selectedSizeFilter = 'S';
let priceMax = 400;
let appliedDiscount = 0;
let selectedPaymentMethod = 'visa';

// ── FILTER LOGIC ──
function getActiveCategories() {
  return [...document.querySelectorAll('.filter-option input[type=checkbox]:checked')].map(c => c.value);
}
function getActiveColors() {
  return [...document.querySelectorAll('.swatch.active')].map(s => s.dataset.color);
}

function applyFilters() {
  const cats = getActiveCategories();
  const colors = getActiveColors();

  let filtered = ALL_PRODUCTS.filter(p => {
    if (cats.length && !cats.includes(p.category)) return false;
    if (colors.length && !p.colors.some(c => colors.includes(c))) return false;
    if (!p.sizes.includes(selectedSizeFilter)) return false;
    if (p.price > priceMax) return false;
    return true;
  });

  // Update UI labels
  const title = cats.length === 1 ? cats[0] : cats.length > 1 ? cats.join(' & ') : 'All Products';
  const mainTitleEl = document.getElementById('mainTitle');
  const breadcrumbTitleEl = document.getElementById('breadcrumbTitle');
  const countLabelEl = document.getElementById('countLabel');
  
  if (mainTitleEl) mainTitleEl.textContent = title;
  if (breadcrumbTitleEl) breadcrumbTitleEl.textContent = title;
  if (countLabelEl) countLabelEl.textContent = `${filtered.length * 10 + 8} items found`;

  // Update clear filter count
  const activeCount = cats.length + (colors.length > 0 ? 1 : 0);
  const clearFilterBtnEl = document.getElementById('clearFilterBtn');
  if (clearFilterBtnEl) clearFilterBtnEl.textContent = `Clear Filter (${activeCount})`;

  renderGrid(filtered);
}

function handleSearch(query) {
  const q = query.toLowerCase();
  const filtered = q ? ALL_PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
  ) : ALL_PRODUCTS;
  renderGrid(filtered);
}

function renderGrid(products) {
  const grid = document.getElementById('productGrid');
  if (!grid) return;
  
  if (products.length === 0) {
    grid.innerHTML = `<div class="no-results" style="grid-column:1/-1;"><p style="font-size:40px;">🔍</p><p>No products match your filters.</p></div>`;
    return;
  }
  let html = '';
  products.forEach((p, i) => {
    const inCart = cart.some(c => c.id === p.id);
    const ordered = orders.some(o => o.id === p.id);
    if (i === 3) {
      html += `<div class="promo-card"><div class="promo-card-content"><div class="promo-tag">New Season</div><div class="promo-title">Summer<br>Collection<br>2025</div><button class="promo-btn">EXPLORE NOW →</button></div></div>`;
    }
    html += `
    <div class="product-card" onclick="goToProduct(${p.id})">
      ${ordered ? '<div class="ordered-tag">✓ Ordered</div>' : ''}
      <div class="product-img-wrap">
        <div class="img-placeholder" style="background:${p.bg};">${p.emoji}</div>
        <div class="add-cart-overlay">
          <button class="mini-cart-btn ${inCart ? 'added' : ''}" id="mcb-${p.id}"
            onclick="event.stopPropagation();addToCart(${p.id})" title="Add to cart">
            ${inCart ? '✓' : '+'}
          </button>
        </div>
        <div class="card-overlay">
          <button class="quick-view-btn" onclick="event.stopPropagation();goToProduct(${p.id})">VIEW PRODUCT</button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-brand">${p.brand}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-price">$${p.price}</div>
      </div>
    </div>`;
  });
  grid.innerHTML = html;
}

function toggleSwatch(el) {
  el.classList.toggle('active');
  applyFilters();
}
function toggleSize(el) {
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  selectedSizeFilter = el.dataset.size;
  applyFilters();
}
function updatePrice(el) {
  priceMax = parseInt(el.value);
  document.getElementById('priceDisplay').textContent = `$0 — $${priceMax}`;
  applyFilters();
}
function clearFilters() {
  document.querySelectorAll('.filter-option input[type=checkbox]').forEach(c => c.checked = false);
  document.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
  const firstSizeBtn = document.querySelector('.size-btn');
  if (firstSizeBtn) firstSizeBtn.classList.add('active');
  selectedSizeFilter = 'S';
  priceMax = 400;
  const rangeInput = document.querySelector('input[type=range]');
  if (rangeInput) rangeInput.value = 400;
  document.getElementById('priceDisplay').textContent = '$0 — $400';
  document.getElementById('clearFilterBtn').textContent = 'Clear Filter (0)';
  renderGrid(ALL_PRODUCTS);
  document.getElementById('mainTitle').textContent = 'All Products';
  document.getElementById('breadcrumbTitle').textContent = 'All Products';
  document.getElementById('countLabel').textContent = `${ALL_PRODUCTS.length * 10 + 8} items found`;
}

// ── CART ──
function addToCart(id) {
  const p = ALL_PRODUCTS.find(x => x.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...p, qty: 1 });
  }
  localStorage.setItem('vogueCart', JSON.stringify(cart));
  updateCartBadge();
  // Update button
  const btn = document.getElementById(`mcb-${id}`);
  if (btn) { btn.textContent = '✓'; btn.classList.add('added'); }
  applyFilters();
  openCart();
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  localStorage.setItem('vogueCart', JSON.stringify(cart));
  updateCartBadge();
  renderCartPanel();
  applyFilters();
}

function changeCartQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  localStorage.setItem('vogueCart', JSON.stringify(cart));
  renderCartPanel();
}

function updateCartBadge() {
  const total = cart.reduce((s, c) => s + c.qty, 0);
  const badge = document.getElementById('cartBadge');
  if (badge) {
    badge.textContent = total;
    badge.classList.toggle('visible', total > 0);
  }
}

function openCart() {
  renderCartPanel();
  const cartModal = document.getElementById('cartModal');
  if (cartModal) cartModal.classList.add('open');
}

function renderCartPanel() {
  const list = document.getElementById('cartList');
  const footer = document.getElementById('cartFooter');
  if (!list) return;
  
  if (cart.length === 0) {
    list.innerHTML = `<div class="empty-panel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg><p>Your cart is empty.</p></div>`;
    if (footer) footer.style.display = 'none';
  } else {
    list.innerHTML = cart.map((c, i) => `
      <div class="cart-item" style="animation-delay:${i*.05}s">
        <div class="cart-item-img" style="background:${c.bg}">${c.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${c.name}</div>
          <div class="cart-item-meta">${c.brand} · Size ${selectedSizeFilter}</div>
          <div class="cart-item-row">
            <div class="cart-qty">
              <button onclick="changeCartQty(${c.id},-1)">−</button>
              <span>${c.qty}</span>
              <button onclick="changeCartQty(${c.id},1)">+</button>
            </div>
            <div style="display:flex;align-items:center;gap:12px;">
              <div class="cart-item-price">$${c.price * c.qty}</div>
              <button class="cart-delete" onclick="removeFromCart(${c.id})" title="Remove">✕</button>
            </div>
          </div>
        </div>
      </div>`).join('');
    const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
    const subtotalEl = document.getElementById('cartSubtotal');
    if (subtotalEl) subtotalEl.textContent = `$${subtotal}`;
    if (footer) footer.style.display = 'block';
  }
}

// ── ORDERS ──
function updateOrderBadge() {
  const badge = document.getElementById('orderBadge');
  if (badge) {
    badge.textContent = orders.length;
    badge.classList.toggle('visible', orders.length > 0);
  }
}

function openOrders() {
  const list = document.getElementById('orderList');
  if (!list) return;
  
  if (orders.length === 0) {
    list.innerHTML = `<div class="empty-panel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/></svg><p>No orders placed yet.</p></div>`;
  } else {
    list.innerHTML = orders.map((o, i) => `
      <div class="order-item" style="animation-delay:${i*.06}s">
        <div class="order-item-img" style="background:${o.bg}">${o.emoji}</div>
        <div class="order-item-info">
          <div class="order-item-name">${o.name}</div>
          <div class="order-item-meta">Qty: ${o.qty} · Size: ${o.size} · Color: ${o.color}</div>
          <div class="order-item-price">$${o.total}</div>
        </div>
      </div>`).join('');
  }
  const orderModal = document.getElementById('orderModal');
  if (orderModal) orderModal.classList.add('open');
}

// ── CHECKOUT ──
function openCheckout() {
  closePanel('cartModal');
  appliedDiscount = 0;
  const couponInput = document.getElementById('couponInput');
  const couponMsg = document.getElementById('couponMsg');
  if (couponInput) couponInput.value = '';
  if (couponMsg) couponMsg.textContent = '';
  renderCheckoutSummary();
  selectPayment('visa');
  const checkoutModal = document.getElementById('checkoutModal');
  if (checkoutModal) {
    setTimeout(() => checkoutModal.classList.add('open'), 200);
  }
}

function renderCheckoutSummary() {
  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const discountAmt = Math.round(subtotal * appliedDiscount / 100);
  const total = subtotal - discountAmt;
  const summaryEl = document.getElementById('checkoutSummary');
  if (summaryEl) {
    summaryEl.innerHTML = `
      <div class="summary-row"><span>${cart.length} item(s)</span><span>$${subtotal}</span></div>
      ${appliedDiscount ? `<div class="summary-row summary-discount"><span>Discount (${appliedDiscount}%)</span><span>-$${discountAmt}</span></div>` : ''}
      <div class="summary-row"><span>Shipping</span><span>${subtotal >= 150 ? 'Free' : '$9.99'}</span></div>
      <div class="summary-row total"><span>Total</span><span>$${total + (subtotal < 150 ? 9.99 : 0)}</span></div>`;
  }
  const qrAmountEl = document.getElementById('qrAmount');
  if (qrAmountEl) qrAmountEl.textContent = `Total: $${total}`;
}

function applyCoupon() {
  const couponInput = document.getElementById('couponInput');
  if (!couponInput) return;
  const code = couponInput.value.trim().toUpperCase();
  const msg = document.getElementById('couponMsg');
  if (!msg) return;
  
  if (COUPONS[code]) {
    appliedDiscount = COUPONS[code];
    msg.className = 'coupon-msg ok';
    msg.textContent = `✓ Coupon applied! ${appliedDiscount}% off your order.`;
    renderCheckoutSummary();
  } else {
    appliedDiscount = 0;
    msg.className = 'coupon-msg err';
    msg.textContent = code ? '✗ Invalid coupon code.' : '✗ Please enter a coupon code.';
    renderCheckoutSummary();
  }
}

function selectPayment(method) {
  selectedPaymentMethod = method;
  const payVisa = document.getElementById('payVisa');
  const payQR = document.getElementById('payQR');
  const visaFields = document.getElementById('visaFields');
  const qrBox = document.getElementById('qrBox');
  
  if (payVisa) payVisa.classList.toggle('selected', method === 'visa');
  if (payQR) payQR.classList.toggle('selected', method === 'qr');
  if (visaFields) visaFields.classList.toggle('show', method === 'visa');
  if (qrBox) qrBox.classList.toggle('show', method === 'qr');
}

function formatCard(input) {
  let v = input.value.replace(/\D/g,'').substring(0,16);
  input.value = v.replace(/(.{4})/g,'$1 ').trim();
}

function placeCheckoutOrder() {
  if (cart.length === 0) return;
  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const discountAmt = Math.round(subtotal * appliedDiscount / 100);
  const total = subtotal - discountAmt + (subtotal < 150 ? 9.99 : 0);

  cart.forEach(c => {
    if (!orders.some(o => o.id === c.id)) {
      orders.push({ id: c.id, name: c.name, emoji: c.emoji, bg: c.bg, qty: c.qty, size: selectedSizeFilter, color: c.colors[0], total: c.price * c.qty, timestamp: Date.now() });
    }
  });
  localStorage.setItem('voguePlacedOrders', JSON.stringify(orders));

  cart = [];
  localStorage.setItem('vogueCart', JSON.stringify(cart));

  updateCartBadge();
  updateOrderBadge();
  closePanel('checkoutModal');
  showToast();
  applyFilters();
}

function showToast() {
  const t = document.getElementById('successToast');
  if (!t) return;
  t.style.transform = 'translateX(-50%) translateY(0)';
  t.style.opacity = '1';
  setTimeout(() => { t.style.transform = 'translateX(-50%) translateY(80px)'; t.style.opacity = '0'; }, 3500);
}

// ── PANELS ──
function closePanel(id) { 
  const panel = document.getElementById(id);
  if (panel) panel.classList.remove('open'); 
}
function closeOnOverlay(e, id) { 
  if (e.target === document.getElementById(id)) closePanel(id); 
}

function goToProduct(id) {
  localStorage.setItem('vogueSelectedProduct', id);
  window.location.href = 'product.html';
}

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  updateOrderBadge();
  applyFilters();
});
