// ==========================================
// BOOKNEST - CART JAVASCRIPT
// ==========================================


// ==========================================
// GET CART
// ==========================================

function getCart() {

    return JSON.parse(
        localStorage.getItem("booknestCart")
    ) || [];

}


// ==========================================
// SAVE CART
// ==========================================

function saveCart(cart) {

    localStorage.setItem(
        "booknestCart",
        JSON.stringify(cart)
    );

}


// ==========================================
// DISPLAY CART
// ==========================================

function displayCart() {

    const cartItemsContainer =
        document.getElementById("cart-items");

    const emptyCart =
        document.getElementById("empty-cart");

    if (!cartItemsContainer) {
        return;
    }


    const cart = getCart();


    cartItemsContainer.innerHTML = "";


    // ======================================
    // EMPTY CART
    // ======================================

    if (cart.length === 0) {

        emptyCart.style.display = "flex";

        updateSummary([]);

        updateCartCounter();

        return;

    }


    emptyCart.style.display = "none";


    // ======================================
    // DISPLAY EACH ITEM
    // ======================================

    cart.forEach(item => {

        const cartItem =
            document.createElement("div");

        cartItem.className = "cart-item";


        cartItem.innerHTML = `

            <div class="cart-item-image">

                <i class="fa-solid fa-book"></i>

            </div>


            <div class="cart-item-info">

                <h3>
                    ${item.title}
                </h3>

                <p>
                    ${item.author}
                </p>

                <span class="cart-item-price">
                    ₹${item.price}
                </span>

            </div>


            <div class="quantity-control">

                <button
                    onclick="changeQuantity(${item.id}, -1)"
                    aria-label="Decrease quantity"
                >
                    <i class="fa-solid fa-minus"></i>
                </button>

                <span>
                    ${item.quantity}
                </span>

                <button
                    onclick="changeQuantity(${item.id}, 1)"
                    aria-label="Increase quantity"
                >
                    <i class="fa-solid fa-plus"></i>
                </button>

            </div>


            <div class="cart-item-total">

                ₹${item.price * item.quantity}

            </div>


            <button
                class="remove-item"
                onclick="removeFromCart(${item.id})"
                aria-label="Remove item"
            >

                <i class="fa-solid fa-trash"></i>

            </button>

        `;


        cartItemsContainer.appendChild(
            cartItem
        );

    });


    updateSummary(cart);

    updateCartCounter();

}


// ==========================================
// CHANGE QUANTITY
// ==========================================

function changeQuantity(bookId, change) {

    const cart = getCart();


    const item =
        cart.find(item => item.id === bookId);


    if (!item) {
        return;
    }


    item.quantity += change;


    // Remove item if quantity reaches 0

    if (item.quantity <= 0) {

        const updatedCart =
            cart.filter(
                item => item.id !== bookId
            );

        saveCart(updatedCart);

    } else {

        saveCart(cart);

    }


    displayCart();

}


// ==========================================
// REMOVE FROM CART
// ==========================================

function removeFromCart(bookId) {

    let cart = getCart();


    cart =
        cart.filter(
            item => item.id !== bookId
        );


    saveCart(cart);


    displayCart();

}


// ==========================================
// UPDATE ORDER SUMMARY
// ==========================================

function updateSummary(cart) {

    const subtotalElement =
        document.getElementById("cart-subtotal");

    const shippingElement =
        document.getElementById("cart-shipping");

    const discountElement =
        document.getElementById("cart-discount");

    const totalElement =
        document.getElementById("cart-total");


    const itemCountElement =
        document.getElementById("cart-items-count");


    // ======================================
    // SUBTOTAL
    // ======================================

    const subtotal =
        cart.reduce(
            (total, item) =>
                total +
                (item.price * item.quantity),
            0
        );


    // ======================================
    // SHIPPING
    // ======================================

    let shipping = 0;


    if (subtotal > 0 && subtotal < 500) {

        shipping = 50;

    }


    // Free shipping above ₹500


    // ======================================
    // DISCOUNT
    // ======================================

    let discount = 0;


    if (subtotal >= 1000) {

        discount = Math.round(
            subtotal * 0.10
        );

    }


    // ======================================
    // GIFT WRAPPING
    // ======================================

    const giftWrapping =
        document.getElementById(
            "gift-wrapping"
        );


    let giftCost = 0;


    if (
        giftWrapping &&
        giftWrapping.checked &&
        subtotal > 0
    ) {

        giftCost = 50;

    }


    // ======================================
    // FINAL TOTAL
    // ======================================

    const total =
        subtotal +
        shipping +
        giftCost -
        discount;


    // ======================================
    // UPDATE HTML
    // ======================================

    if (subtotalElement) {

        subtotalElement.textContent =
            `₹${subtotal}`;

    }


    if (shippingElement) {

        shippingElement.textContent =
            shipping === 0 && subtotal > 0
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


    // ======================================
    // ITEM COUNT
    // ======================================

    if (itemCountElement) {

        const totalItems =
            cart.reduce(
                (total, item) =>
                    total + item.quantity,
                0
            );


        itemCountElement.textContent =
            totalItems === 1
                ? "1 item"
                : `${totalItems} items`;

    }

}


// ==========================================
// CART COUNTER
// ==========================================

function updateCartCounter() {

    const cart = getCart();


    const totalItems =
        cart.reduce(
            (total, item) =>
                total + item.quantity,
            0
        );


    const cartCount =
        document.getElementById(
            "cart-count"
        );


    if (cartCount) {

        cartCount.textContent =
            totalItems;

    }

}


// ==========================================
// GIFT WRAPPING
// ==========================================

const giftWrapping =
    document.getElementById(
        "gift-wrapping"
    );


if (giftWrapping) {

    giftWrapping.addEventListener(
        "change",
        () => {

            displayCart();

        }
    );

}


// ==========================================
// CHECKOUT BUTTON
// ==========================================

const checkoutButton =
    document.getElementById(
        "checkout-btn"
    );


if (checkoutButton) {

    checkoutButton.addEventListener(
        "click",
        function(event) {

            const cart = getCart();


            if (cart.length === 0) {

                event.preventDefault();

                alert(
                    "Your cart is empty. Please add a book before checkout."
                );

            }

        }
    );

}


// ==========================================
// INITIALIZE CART
// ==========================================
localStorage.setItem("booknestCartCount", "0");
displayCart();