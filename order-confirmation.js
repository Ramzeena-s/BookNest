// ==========================================
// BOOKNEST - ORDER CONFIRMATION
// ==========================================

const order = JSON.parse(
    localStorage.getItem("booknestOrder")
);


// ==========================================
// CHECK ORDER
// ==========================================

if (!order) {

    alert("No recent order found.");

    window.location.href = "index.html";

}


// ==========================================
// DISPLAY ORDER
// ==========================================

if (order) {

    document.getElementById("order-id").textContent =
        order.orderId;

    document.getElementById("order-date").textContent =
        order.date;

    document.getElementById("order-total").textContent =
        `₹${order.total}`;


    // Payment method

    let paymentText = "Credit / Debit Card";

    if (order.payment === "upi") {
        paymentText = "UPI";
    }

    if (order.payment === "cod") {
        paymentText = "Cash on Delivery";
    }

    document.getElementById("order-payment").textContent =
        paymentText;


    // Customer

    document.getElementById("customer-name").textContent =
        order.customer.name;


    document.getElementById("customer-address").textContent =
        `${order.address.address}, ${order.address.city}, ${order.address.state} - ${order.address.pincode}`;


    document.getElementById("customer-phone").textContent =
        `Phone: ${order.customer.phone}`;

}