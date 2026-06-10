let appliedDiscountRate = 0;

// Handles increments and decrements via quantity controls
function updateQty(button, direction) {
    const input = button.parentElement.querySelector('input');
    let currentVal = parseInt(input.value);
    
    currentVal += direction;
    if (currentVal < 1) currentVal = 1; // Prevent going below 1 item
    
    input.value = currentVal;
    
    // Recompute values instantly for this specific row
    const row = button.closest('.cart-item');
    const price = parseFloat(row.getAttribute('data-price'));
    const totalCell = row.querySelector('.total-cell');
    totalCell.textContent = `$${price * currentVal}`;

    calculateTotals();
}

// Drops an item completely from the DOM cart table tree
function removeItem(button) {
    const row = button.closest('.cart-item');
    row.remove();
    calculateTotals();
}

// Central state compilation engine for cart pricing math
function calculateTotals() {
    const rows = document.querySelectorAll('.cart-item');
    let subtotal = 0;
    let totalItemsCount = 0;

    rows.forEach(row => {
        const qty = parseInt(row.querySelector('.quantity-control input').value);
        const price = parseFloat(row.getAttribute('data-price'));
        subtotal += (price * qty);
        totalItemsCount += qty;
    });

    // Apply any active discount codes configured
    let discountAmount = subtotal * appliedDiscountRate;
    let runningSubtotal = subtotal - discountAmount;

    // Extract chosen shipping pricing tier value
    const selectedShipping = document.querySelector('input[name="shipping"]:checked');
    const shippingCost = selectedShipping ? parseFloat(selectedShipping.value) : 0;

    const grandTotal = runningSubtotal + shippingCost;

    // Reflect state adjustments back down to DOM elements
    document.getElementById('table-subtotal').textContent = subtotal;
    document.getElementById('summary-subtotal').textContent = runningSubtotal.toFixed(2);
    document.getElementById('summary-grand-total').textContent = grandTotal.toFixed(2);
    document.getElementById('cart-badge-count').textContent = totalItemsCount;
}

// Coupon code validator processor
function applyDiscount() {
    const codeInput = document.getElementById('coupon-code').value.trim().toUpperCase();
    const messageElem = document.getElementById('discount-message');

    if(codeInput === "VOGUE15") {
        appliedDiscountRate = 0.15; // 15% discount
        messageElem.style.color = "green";
        messageElem.textContent = "Promo Code 'VOGUE15' applied! 15% off applied successfully.";
    } else if (codeInput === "") {
        appliedDiscountRate = 0;
        messageElem.textContent = "";
    } else {
        appliedDiscountRate = 0;
        messageElem.style.color = "red";
        messageElem.textContent = "Invalid Code. Try using code: VOGUE15";
    }
    calculateTotals();
}