// ==========================================
// BOOKNEST - CHECKOUT JAVASCRIPT
// ==========================================


// ==========================================
// GET CART
// ==========================================

function getCheckoutCart() {

    return JSON.parse(
        localStorage.getItem("booknestCart")
    ) || [];

}


// ==========================================
// DISPLAY CART ITEMS
// ==========================================

function displayCheckoutItems() {

    const container =
        document.getElementById("checkout-items");

    if (!container) {
        return;
    }


    const cart = getCheckoutCart();


    container.innerHTML = "";


    if (cart.length === 0) {

        container.innerHTML = `
            <div class="checkout-empty">
                <i class="fa-solid fa-cart-shopping"></i>
                <p>Your cart is empty.</p>
                <a href="products.html">
                    Continue Shopping
                </a>
            </div>
        `;

        return;
    }


    cart.forEach(item => {

        const itemElement =
            document.createElement("div");

        itemElement.className =
            "checkout-item";


        itemElement.innerHTML = `

            <div class="checkout-item-image">

                <i class="fa-solid fa-book"></i>

            </div>

            <div class="checkout-item-info">

                <h3>
                    ${item.title}
                </h3>

                <p>
                    ${item.author}
                </p>

                <span>
                    Qty: ${item.quantity}
                </span>

            </div>

            <strong>
                ₹${item.price * item.quantity}
            </strong>

        `;


        container.appendChild(itemElement);

    });

}


// ==========================================
// CALCULATE SUBTOTAL
// ==========================================

function getSubtotal() {

    const cart = getCheckoutCart();


    return cart.reduce(
        (total, item) => {

            return total +
                (Number(item.price) *
                Number(item.quantity));

        },
        0
    );

}


// ==========================================
// UPDATE CHECKOUT SUMMARY
// ==========================================

function updateCheckoutSummary() {

    const subtotal =
        getSubtotal();


    const delivery =
        document.querySelector(
            'input[name="delivery"]:checked'
        );


    let shipping = 50;


    if (delivery) {

        if (delivery.value === "express") {

            shipping = 100;

        }

        else if (
            delivery.value === "free"
        ) {

            shipping =
                subtotal >= 500
                    ? 0
                    : 50;

        }

    }


    // Automatically make standard delivery free
    // for orders above ₹500

    if (
        delivery &&
        delivery.value === "standard" &&
        subtotal >= 500
    ) {

        shipping = 0;

    }


    // ======================================
    // DISCOUNT
    // ======================================

    let discount = 0;


    if (subtotal >= 1000) {

        discount =
            Math.round(
                subtotal * 0.10
            );

    }


    // ======================================
    // GIFT WRAPPING
    // ======================================

    const giftCheckbox =
        document.getElementById(
            "checkout-gift"
        );


    let giftWrapping = 0;


    if (
        giftCheckbox &&
        giftCheckbox.checked
    ) {

        giftWrapping = 50;

    }


    // ======================================
    // FINAL TOTAL
    // ======================================

    const total =
        subtotal +
        shipping +
        giftWrapping -
        discount;


    // ======================================
    // UPDATE HTML
    // ======================================

    const subtotalElement =
        document.getElementById(
            "checkout-subtotal"
        );


    const shippingElement =
        document.getElementById(
            "checkout-shipping"
        );


    const discountElement =
        document.getElementById(
            "checkout-discount"
        );


    const totalElement =
        document.getElementById(
            "checkout-total"
        );


    if (subtotalElement) {

        subtotalElement.textContent =
            `₹${subtotal}`;

    }


    if (shippingElement) {

        shippingElement.textContent =
            shipping === 0
                ? "FREE"
                : `₹${shipping}`;

    }


    if (discountElement) {

        discountElement.textContent =
            discount > 0
                ? `-₹${discount}`
                : "₹0";

    }


    if (totalElement) {

        totalElement.textContent =
            `₹${total}`;

    }

}


// ==========================================
// PAYMENT METHOD
// ==========================================

function setupPaymentMethods() {

    const paymentOptions =
        document.querySelectorAll(
            'input[name="payment"]'
        );


    const cardDetails =
        document.getElementById(
            "card-details"
        );


    const upiDetails =
        document.getElementById(
            "upi-details"
        );


    paymentOptions.forEach(option => {

        option.addEventListener(
            "change",
            function() {

                if (cardDetails) {

                    cardDetails.style.display =
                        "none";

                }


                if (upiDetails) {

                    upiDetails.style.display =
                        "none";

                }


                if (
                    this.value === "card" &&
                    cardDetails
                ) {

                    cardDetails.style.display =
                        "block";

                }


                if (
                    this.value === "upi" &&
                    upiDetails
                ) {

                    upiDetails.style.display =
                        "block";

                }

            }
        );

    });

}


// ==========================================
// DELIVERY METHOD
// ==========================================

function setupDeliveryMethods() {

    const deliveryOptions =
        document.querySelectorAll(
            'input[name="delivery"]'
        );


    deliveryOptions.forEach(option => {

        option.addEventListener(
            "change",
            updateCheckoutSummary
        );

    });

}


// ==========================================
// GIFT WRAPPING
// ==========================================

function setupGiftWrapping() {

    const giftCheckbox =
        document.getElementById(
            "checkout-gift"
        );


    if (giftCheckbox) {

        giftCheckbox.addEventListener(
            "change",
            updateCheckoutSummary
        );

    }

}


// ==========================================
// PIN CODE VALIDATION
// ==========================================

function validatePincode() {

    const pincode =
        document.getElementById(
            "pincode"
        );


    if (!pincode) {
        return true;
    }


    const value =
        pincode.value.trim();


    if (!/^[0-9]{6}$/.test(value)) {

        pincode.setCustomValidity(
            "Please enter a valid 6-digit PIN code."
        );

        return false;

    }


    pincode.setCustomValidity("");

    return true;

}


const pincodeInput =
    document.getElementById("pincode");


if (pincodeInput) {

    pincodeInput.addEventListener(
        "input",
        validatePincode
    );

}


// ==========================================
// PHONE VALIDATION
// ==========================================

function validatePhone() {

    const phone =
        document.getElementById(
            "checkout-phone"
        );


    if (!phone) {
        return true;
    }


    const value =
        phone.value.replace(/\s/g, "");


    if (
        !/^[0-9]{10}$/.test(value)
    ) {

        phone.setCustomValidity(
            "Please enter a valid 10-digit phone number."
        );

        return false;

    }


    phone.setCustomValidity("");

    return true;

}


const phoneInput =
    document.getElementById(
        "checkout-phone"
    );


if (phoneInput) {

    phoneInput.addEventListener(
        "input",
        validatePhone
    );

}


// ==========================================
// PAYMENT VALIDATION
// ==========================================

function validatePayment() {

    const payment =
        document.querySelector(
            'input[name="payment"]:checked'
        );


    if (!payment) {

        alert(
            "Please select a payment method."
        );

        return false;

    }


    // CARD

    if (payment.value === "card") {

        const cardNumber =
            document.getElementById(
                "card-number"
            ).value.replace(/\s/g, "");


        const expiry =
            document.getElementById(
                "expiry"
            ).value.trim();


        const cvv =
            document.getElementById(
                "cvv"
            ).value.trim();


        if (
            !/^[0-9]{16}$/.test(
                cardNumber
            )
        ) {

            alert(
                "Please enter a valid 16-digit card number."
            );

            return false;

        }


        if (
            !/^[0-9]{2}\/[0-9]{2}$/.test(
                expiry
            )
        ) {

            alert(
                "Please enter expiry date as MM/YY."
            );

            return false;

        }


        if (
            !/^[0-9]{3}$/.test(cvv)
        ) {

            alert(
                "Please enter a valid 3-digit CVV."
            );

            return false;

        }

    }


    // UPI

    if (payment.value === "upi") {

        const upi =
            document.getElementById(
                "upi-id"
            ).value.trim();


        if (
            !/^[\w.-]+@[\w.-]+$/.test(upi)
        ) {

            alert(
                "Please enter a valid UPI ID."
            );

            return false;

        }

    }


    return true;

}


// ==========================================
// PLACE ORDER
// ==========================================

const checkoutForm =
    document.getElementById(
        "checkout-form"
    );


if (checkoutForm) {

    checkoutForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const cart =
                getCheckoutCart();


            // Empty cart

            if (cart.length === 0) {

                alert(
                    "Your cart is empty. Please add a book before checkout."
                );

                return;

            }


            // Validate phone

            if (!validatePhone()) {

                phoneInput.reportValidity();

                return;

            }


            // Validate PIN

            if (!validatePincode()) {

                pincodeInput.reportValidity();

                return;

            }


            // Validate payment

            if (!validatePayment()) {

                return;

            }


            // ==================================
            // GET CUSTOMER DETAILS
            // ==================================

            const name =
                document.getElementById(
                    "checkout-name"
                ).value.trim();


            const email =
                document.getElementById(
                    "checkout-email"
                ).value.trim();


            const phone =
                document.getElementById(
                    "checkout-phone"
                ).value.trim();


            const address =
                document.getElementById(
                    "address"
                ).value.trim();


            const city =
                document.getElementById(
                    "city"
                ).value.trim();


            const state =
                document.getElementById(
                    "state"
                ).value.trim();


            const pincode =
                document.getElementById(
                    "pincode"
                ).value.trim();


            const delivery =
                document.querySelector(
                    'input[name="delivery"]:checked'
                );


            const payment =
                document.querySelector(
                    'input[name="payment"]:checked'
                );


            // ==================================
            // CALCULATE TOTAL
            // ==================================

            const subtotal =
                getSubtotal();


            let shipping = 50;


            if (
                delivery &&
                delivery.value === "express"
            ) {

                shipping = 100;

            }


            if (
                delivery &&
                (
                    delivery.value === "free" ||
                    delivery.value === "standard"
                ) &&
                subtotal >= 500
            ) {

                shipping = 0;

            }


            const discount =
                subtotal >= 1000
                    ? Math.round(
                        subtotal * 0.10
                    )
                    : 0;


            const giftCheckbox =
                document.getElementById(
                    "checkout-gift"
                );


            const giftWrapping =
                giftCheckbox &&
                giftCheckbox.checked
                    ? 50
                    : 0;


            const total =
                subtotal +
                shipping +
                giftWrapping -
                discount;


            // ==================================
            // CREATE ORDER
            // ==================================

            const orderId =
                "BN" +
                Date.now()
                    .toString()
                    .slice(-8);


            const order = {

                orderId: orderId,

                date:
                    new Date().toLocaleDateString(
                        "en-IN"
                    ),

                customer: {

                    name: name,

                    email: email,

                    phone: phone

                },

                address: {

                    address: address,

                    city: city,

                    state: state,

                    pincode: pincode

                },

                items: cart,

                subtotal: subtotal,

                shipping: shipping,

                discount: discount,

                giftWrapping: giftWrapping,

                total: total,

                delivery:
                    delivery
                        ? delivery.value
                        : "standard",

                payment:
                    payment
                        ? payment.value
                        : "card",

                status: "Order Placed"

            };


            // ==================================
            // SAVE ORDER
            // ==================================

            localStorage.setItem(
                "booknestOrder",
                JSON.stringify(order)
            );


            // Clear cart

            localStorage.removeItem(
                "booknestCart"
            );


            // ==================================
            // REDIRECT
            // ==================================

            window.location.href =
                "order-confirmation.html";

        }
    );

}


// ==========================================
// LOAD LOGGED-IN USER
// ==========================================

function loadUserInformation() {

    const currentUser =
        JSON.parse(
            localStorage.getItem(
                "booknestCurrentUser"
            )
        );


    if (!currentUser) {
        return;
    }


    const nameInput =
        document.getElementById(
            "checkout-name"
        );


    const emailInput =
        document.getElementById(
            "checkout-email"
        );


    if (
        nameInput &&
        currentUser.name
    ) {

        nameInput.value =
            currentUser.name;

    }


    if (
        emailInput &&
        currentUser.email
    ) {

        emailInput.value =
            currentUser.email;

    }

}


// ==========================================
// CART COUNTER
// ==========================================

function updateCheckoutCartCounter() {

    const cart =
        getCheckoutCart();


    const total =
        cart.reduce(
            (sum, item) =>
                sum + item.quantity,
            0
        );


    const cartCount =
        document.getElementById(
            "cart-count"
        );


    if (cartCount) {

        cartCount.textContent =
            total;

    }

}


// ==========================================
// INITIALIZE
// ==========================================

displayCheckoutItems();

updateCheckoutSummary();

setupPaymentMethods();

setupDeliveryMethods();

setupGiftWrapping();

loadUserInformation();

updateCheckoutCartCounter();