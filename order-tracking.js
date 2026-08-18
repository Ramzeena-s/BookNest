// ==========================================
// BOOKNEST - ORDER TRACKING
// ==========================================

const order = JSON.parse(
    localStorage.getItem("booknestOrder")
);


// ==========================================
// CHECK ORDER
// ==========================================

if (!order) {

    alert("No order found. Please place an order first.");

    window.location.href = "products.html";

}


// ==========================================
// DISPLAY ORDER DETAILS
// ==========================================

if (order) {

    // Order ID
    const orderId =
        document.getElementById("tracking-order-id");

    if (orderId) {
        orderId.textContent = order.orderId;
    }


    // Status
    const status =
        document.getElementById("tracking-status");

    if (status) {
        status.textContent = order.status;
    }


    // Order date
    const placedDate =
        document.getElementById("placed-date");

    if (placedDate) {
        placedDate.textContent =
            `Placed on ${order.date}`;
    }


    // Address
    const address =
        document.getElementById("tracking-address");

    if (address) {

        address.textContent =
            `${order.address.address}, ` +
            `${order.address.city}, ` +
            `${order.address.state} - ` +
            `${order.address.pincode}`;

    }


    // Delivery method
    const delivery =
        document.getElementById("tracking-delivery");

    if (delivery) {

        let deliveryText =
            "Standard Delivery";

        if (order.delivery === "express") {
            deliveryText =
                "Express Delivery";
        }

        if (order.delivery === "free") {
            deliveryText =
                "Free Delivery";
        }

        delivery.textContent =
            deliveryText;
    }


    // Total
    const total =
        document.getElementById("tracking-total");

    if (total) {
        total.textContent =
            `₹${order.total}`;
    }

}


// ==========================================
// CART COUNTER
// ==========================================

function updateTrackingCartCounter() {

    const cart =
        JSON.parse(
            localStorage.getItem("booknestCart")
        ) || [];


    const count =
        cart.reduce(
            (sum, item) =>
                sum + Number(item.quantity),
            0
        );


    const cartCount =
        document.getElementById("cart-count");


    if (cartCount) {
        cartCount.textContent = count;
    }

}


updateTrackingCartCounter();