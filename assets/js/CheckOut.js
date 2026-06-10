document.addEventListener('DOMContentLoaded', () => {
    
    // --- SYSTEM OBJECT DATA ---
    const orderData = {
        subtotal: 600,
        shipping: 10
    };

    // --- DOM ELEMENT CACHE ---
    const couponTrigger = document.getElementById('coupon-reveal-trigger');
    const couponPanel = document.getElementById('coupon-panel');
    const shippingRadios = document.querySelectorAll('input[name="shipping-selection"]');
    const ultimateTotalDisplay = document.getElementById('order-ultimate-total');
    const paymentRadios = document.querySelectorAll('input[name="active-payment-method"]');
    const paymentInstructions = document.getElementById('bank-instructions-panel');
    const masterForm = document.getElementById('global-checkout-form');

    // --- INTERACTIVE METHODS ---

    // 1. Coupon Accordion Panel Switch
    couponTrigger.addEventListener('click', (event) => {
        event.preventDefault();
        couponPanel.classList.toggle('panel-collapsed');
    });

    // 2. Real-time Cart Financial Math Updates
    function updateCartTotals() {
        shippingRadios.forEach((radio) => {
            if (radio.checked) {
                orderData.shipping = parseInt(radio.value, 10);
            }
        });
        const dynamicCalculatedTotal = orderData.subtotal + orderData.shipping;
        ultimateTotalDisplay.textContent = `$${dynamicCalculatedTotal}`;
    }

    shippingRadios.forEach((radio) => {
        radio.addEventListener('change', updateCartTotals);
    });

    // 3. Conditional Payment Information Drawer
    paymentRadios.forEach((radio) => {
        radio.addEventListener('change', (event) => {
            if (event.target.id === 'pay-method-bank') {
                paymentInstructions.classList.add('active-body');
            } else {
                paymentInstructions.classList.remove('active-body');
            }
        });
    });

    // 4. Form Submission Mock Validation Gateway
    masterForm.addEventListener('submit', (event) => {
        event.preventDefault();
        
        const customerDetails = {
            first: document.getElementById('bill-first-name').value,
            last: document.getElementById('bill-last-name').value,
            email: document.getElementById('bill-email').value
        };

        alert(`Processing Order Successful!\n\nThank you, ${customerDetails.first} ${customerDetails.last}.\nA validation receipt was routed internally to ${customerDetails.email}.`);
    });
});