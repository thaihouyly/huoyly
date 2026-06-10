document.getElementById("trackBtn").addEventListener("click", () => {

    const orderId =
        document.querySelector('input[type="text"]').value;

    const email =
        document.querySelector('input[type="email"]').value;

    if(orderId === "" || email === ""){
        alert("Please enter Order ID and Billing Email.");
        return;
    }

    alert(
        `Tracking Order\n\nOrder ID: ${orderId}\nEmail: ${email}`
    );
});