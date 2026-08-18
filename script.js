// ===============================
// BOOKNEST - MAIN JAVASCRIPT
// ===============================


// ===============================
// MOBILE MENU
// ===============================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        const icon = menuToggle.querySelector("i");

        if (icon) {

            if (navLinks.classList.contains("active")) {
                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");
            } else {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }

        }

    });

}


// ===============================
// CLOSE MOBILE MENU
// ===============================

if (navLinks) {

    const links = navLinks.querySelectorAll("a");

    links.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            const icon = menuToggle?.querySelector("i");

            if (icon) {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }

        });

    });

}


// ===============================
// GET CART
// ===============================

function getCart() {

    return JSON.parse(
        localStorage.getItem("booknestCart")
    ) || [];

}


// ===============================
// SAVE CART
// ===============================

function saveCart(cart) {

    localStorage.setItem(
        "booknestCart",
        JSON.stringify(cart)
    );

    updateCartCount();

}


// ===============================
// UPDATE CART COUNT
// ===============================

function updateCartCount() {

    const cart = getCart();

    const totalQuantity = cart.reduce(
        (total, item) => total + Number(item.quantity || 1),
        0
    );

    const cartCounter =
        document.getElementById("cart-count");

    if (cartCounter) {
        cartCounter.textContent = totalQuantity;
    }

    // Keep old count key synchronized
    localStorage.setItem(
        "booknestCartCount",
        totalQuantity
    );

}


// ===============================
// ADD TO CART
// ===============================

function addToCart(id) {

    // Get books from products.js
    const bookList = window.books || [];

    const book = bookList.find(
        item => Number(item.id) === Number(id)
    );

    if (!book) {

        console.error(
            "Book not found:",
            id
        );

        alert("Sorry, this book could not be added.");

        return;

    }


    let cart = getCart();


    const existingBook =
        cart.find(
            item => Number(item.id) === Number(id)
        );


    if (existingBook) {

        existingBook.quantity =
            Number(existingBook.quantity || 1) + 1;

    } else {

        cart.push({
            ...book,
            quantity: 1
        });

    }


    saveCart(cart);


    // Button feedback
    const buttons =
        document.querySelectorAll(
            `.add-cart-btn`
        );

    buttons.forEach(button => {

        if (
            button.getAttribute("onclick") ===
            `addToCart(${id})`
        ) {

            const originalText =
                button.innerHTML;

            button.innerHTML =
                '<i class="fa-solid fa-check"></i> Added';

            setTimeout(() => {
                button.innerHTML = originalText;
            }, 1200);

        }

    });

}


// ===============================
// GET WISHLIST
// ===============================

function getWishlist() {

    return JSON.parse(
        localStorage.getItem("booknestWishlist")
    ) || [];

}


// ===============================
// SAVE WISHLIST
// ===============================

function saveWishlist(wishlist) {

    localStorage.setItem(
        "booknestWishlist",
        JSON.stringify(wishlist)
    );

}


// ===============================
// TOGGLE WISHLIST
// ===============================

function toggleWishlist(id) {

    const bookList = window.books || [];

    const book = bookList.find(
        item => Number(item.id) === Number(id)
    );


    if (!book) {

        console.error(
            "Wishlist book not found:",
            id
        );

        return;

    }


    let wishlist = getWishlist();


    const existingIndex =
        wishlist.findIndex(
            item => Number(item.id) === Number(id)
        );


    if (existingIndex !== -1) {

        // Remove from wishlist

        wishlist.splice(
            existingIndex,
            1
        );

        saveWishlist(wishlist);

        updateWishlistButtons();

        return;

    }


    // Add to wishlist

    wishlist.push(book);

    saveWishlist(wishlist);

    updateWishlistButtons();

}


// ===============================
// UPDATE WISHLIST BUTTONS
// ===============================

function updateWishlistButtons() {

    const wishlist = getWishlist();

    const wishlistIds =
        wishlist.map(
            item => Number(item.id)
        );


    const buttons =
        document.querySelectorAll(
            ".wishlist-btn"
        );


    buttons.forEach(button => {

        const onclick =
            button.getAttribute("onclick");

        if (!onclick) return;


        const match =
            onclick.match(
                /toggleWishlist\((\d+)\)/
            );


        if (!match) return;


        const id =
            Number(match[1]);


        const icon =
            button.querySelector("i");


        if (
            wishlistIds.includes(id)
        ) {

            if (icon) {

                icon.classList.remove(
                    "fa-regular"
                );

                icon.classList.add(
                    "fa-solid"
                );

            }

            button.style.color =
                "#b64b4b";

        } else {

            if (icon) {

                icon.classList.remove(
                    "fa-solid"
                );

                icon.classList.add(
                    "fa-regular"
                );

            }

            button.style.color = "";

        }

    });

}


// ===============================
// NEWSLETTER FORM
// ===============================

const newsletterForm =
    document.querySelector(".newsletter-form");


if (newsletterForm) {

    newsletterForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const emailInput =
                newsletterForm.querySelector("input");


            if (
                emailInput &&
                emailInput.value.trim() !== ""
            ) {

                alert(
                    "Thank you for subscribing to BookNest! 📚"
                );

                emailInput.value = "";

            }

        }
    );

}


// ===============================
// INITIALIZE
// ===============================

updateCartCount();

updateWishlistButtons();