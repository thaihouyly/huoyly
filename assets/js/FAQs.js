
  const faqs = [
    // ORDERS
    { cat: "orders", q: "How do I place an order?", a: "Browse our collection, select your size and color, then click Add to Cart. When you are ready, go to your cart and click Checkout. Follow the steps to enter your shipping details and payment." },
    { cat: "orders", q: "Can I change or cancel my order after placing it?", a: "You can change or cancel your order within 1 hour of placing it. After that, your order may already be packed. Please contact us immediately at hello@styleshop.com and we will do our best to help." },
    { cat: "orders", q: "How do I track my order?", a: "Once your order is shipped, you will receive a confirmation email with a tracking number. You can use this to track your package on our website or the carrier's site." },
    { cat: "orders", q: "Why haven't I received an order confirmation email?", a: "Please check your spam or junk folder. If it's not there, make sure the email address in your account is correct. You can also find your order details under My Account → Orders." },

    // SHIPPING
    { cat: "shipping", q: "How long does delivery take?", a: "Standard delivery takes 3–5 business days. Express delivery takes 1–2 business days. International orders may take 7–14 business days depending on your location." },
    { cat: "shipping", q: "Do you offer free shipping?", a: "Yes! We offer free standard shipping on all orders over $50. Orders below this amount have a flat shipping fee of $5.99." },
    { cat: "shipping", q: "Do you ship internationally?", a: "Yes, we ship to over 30 countries worldwide. International shipping rates and delivery times are calculated at checkout based on your destination." },
    { cat: "shipping", q: "What happens if my package is lost?", a: "If your package has not arrived after the expected delivery window, please contact us at hello@styleshop.com. We will investigate with the carrier and send a replacement or issue a full refund." },

    // RETURNS
    { cat: "returns", q: "What is your return policy?", a: "We accept returns within 30 days of delivery. Items must be unworn, unwashed, and in their original condition with all tags attached. Sale items are final sale and cannot be returned." },
    { cat: "returns", q: "How do I start a return?", a: "Go to My Account → Orders, select the item you wish to return, and click Start Return. We will email you a prepaid return label. Simply pack the item and drop it off at any post office." },
    { cat: "returns", q: "How long does a refund take?", a: "Once we receive your returned item, we process your refund within 3–5 business days. The refund will appear on your original payment method within 5–10 business days depending on your bank." },
    { cat: "returns", q: "Can I exchange an item for a different size or color?", a: "Yes. In the return form, select Exchange instead of Refund and choose your preferred size or color. Exchanges are shipped free of charge." },

    // SIZING
    { cat: "sizing", q: "How do I find my correct size?", a: "Each product page has a detailed size guide with measurements in both cm and inches. We recommend measuring yourself and comparing with our size chart. If you are between sizes, we suggest sizing up for a more relaxed fit." },
    { cat: "sizing", q: "Do your clothes run true to size?", a: "Most of our items run true to size. Where a style runs small or large, we note this on the product page. Customer reviews also often include useful sizing tips." },
    { cat: "sizing", q: "What if I ordered the wrong size?", a: "No worries! You can exchange for a different size within 30 days. See our exchange process above or contact our team and we will sort it out quickly." },

    // PAYMENT
    { cat: "payment", q: "What payment methods do you accept?", a: "We accept Visa, Mastercard, American Express, PayPal, and Apple Pay. All payments are processed securely with SSL encryption." },
    { cat: "payment", q: "Is it safe to pay on your website?", a: "Absolutely. Our website uses industry-standard SSL encryption. We never store your full card details — all payments are processed through secure, PCI-compliant providers." },
    { cat: "payment", q: "Do you offer buy now, pay later?", a: "Yes, we offer Klarna and Afterpay at checkout, allowing you to split your purchase into 4 interest-free payments." },
    { cat: "payment", q: "Can I use a discount code?", a: "Yes! Enter your discount code at checkout in the Promo Code field and click Apply. Only one discount code can be used per order." },

    // ACCOUNT
    { cat: "account", q: "Do I need an account to shop?", a: "No, you can check out as a guest. However, creating an account lets you track orders, save your addresses, manage returns, and earn loyalty points." },
    { cat: "account", q: "How do I reset my password?", a: "On the login page, click Forgot Password. Enter your email address and we will send you a link to reset your password." },
    { cat: "account", q: "How do I unsubscribe from emails?", a: "Click the Unsubscribe link at the bottom of any promotional email. You can also manage email preferences in My Account → Notifications." },
  ];

  const catMeta = {
    orders:   { label: "Orders & Tracking",  icon: `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M9 17H7A5 5 0 0 1 7 7h10a5 5 0 0 1 4.9 6M9 12h6M9 16h3"/><circle cx="17" cy="17" r="3"/><path d="m19 19 1.5 1.5"/></svg>` },
    shipping: { label: "Shipping & Delivery", icon: `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>` },
    returns:  { label: "Returns & Refunds",   icon: `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>` },
    sizing:   { label: "Sizing & Fit",        icon: `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"/><path d="M16 2v4M8 2v4M3 10h5m4 0h9"/><rect x="13" y="14" width="8" height="7" rx="1"/><path d="M16 14v7M13 17h8"/></svg>` },
    payment:  { label: "Payment",             icon: `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><rect x="1" y="4" width="22" height="16" rx="2"/><path d="M1 10h22"/></svg>` },
    account:  { label: "My Account",          icon: `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>` },
  };

  let activeCat = "all";
  let searchTerm = "";

  function escapeRegex(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  function highlight(text, term) {
    if (!term) return text;
    const re = new RegExp(`(${escapeRegex(term)})`, 'gi');
    return text.replace(re, '<mark>$1</mark>');
  }

  function render() {
    const container = document.getElementById("faqContainer");
    const term = searchTerm.trim().toLowerCase();

    const filtered = faqs.filter(f => {
      const matchCat = activeCat === "all" || f.cat === activeCat;
      const matchSearch = !term || f.q.toLowerCase().includes(term) || f.a.toLowerCase().includes(term);
      return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="no-results">
          <svg width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/><path d="M8 11h6M11 8v6"/></svg>
          <p>No results found for "<strong>${term}</strong>". Try a different keyword.</p>
        </div>`;
      return;
    }

    const groups = {};
    filtered.forEach(f => {
      if (!groups[f.cat]) groups[f.cat] = [];
      groups[f.cat].push(f);
    });

    let html = "";
    Object.entries(groups).forEach(([cat, items]) => {
      const meta = catMeta[cat];
      html += `<div class="faq-group">`;
      if (activeCat === "all") {
        html += `<div class="group-title">${meta.icon} ${meta.label}</div>`;
      }
      items.forEach((f, i) => {
        const id = `faq-${cat}-${i}`;
        html += `
          <div class="faq-item" id="${id}">
            <div class="faq-question" onclick="toggle('${id}')" role="button" tabindex="0" aria-expanded="false">
              <span class="faq-q-text">${highlight(f.q, term)}</span>
              <div class="faq-icon" aria-hidden="true">
                <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                  <path d="M12 5v14M5 12h14"/>
                </svg>
              </div>
            </div>
            <div class="faq-answer"><p>${highlight(f.a, term)}</p></div>
          </div>`;
      });
      html += `</div>`;
    });

    container.innerHTML = html;

    container.querySelectorAll(".faq-question").forEach(btn => {
      btn.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          btn.click();
        }
      });
    });
  }

  function toggle(id) {
    const el = document.getElementById(id);
    const isOpen = el.classList.contains("open");
    el.classList.toggle("open");
    el.querySelector(".faq-question").setAttribute("aria-expanded", String(!isOpen));
  }

  document.getElementById("searchInput").addEventListener("input", e => {
    searchTerm = e.target.value;
    render();
  });

  document.getElementById("tabsContainer").addEventListener("click", e => {
    const btn = e.target.closest(".tab");
    if (!btn) return;
    document.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCat = btn.dataset.cat;
    render();
  });

  render();
