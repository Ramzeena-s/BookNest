// ==========================================
// BOOKNEST - WISHLIST JAVASCRIPT
// ==========================================


// ==========================================
// GET WISHLIST
// ==========================================

function getWishlist() {

    return JSON.parse(
        localStorage.getItem("booknestWishlist")
    ) || [];

}


// ==========================================
// SAVE WISHLIST
// ==========================================

function saveWishlist(wishlist) {

    localStorage.setItem(
        "booknestWishlist",
        JSON.stringify(wishlist)
    );

}


// ==========================================
// DISPLAY WISHLIST
// ==========================================

function displayWishlist() {

    const wishlistContainer =
        document.getElementById("wishlist-items");

    const emptyWishlist =
        document.getElementById("empty-wishlist");

    const wishlistCount =
        document.getElementById("wishlist-count");


    if (!wishlistContainer) {
        return;
    }


    const wishlist = getWishlist();


    wishlistContainer.innerHTML = "";


    // ======================================
    // UPDATE COUNT
    // ======================================

    if (wishlistCount) {

        wishlistCount.textContent =
            wishlist.length === 1
                ? "1 book"
                : `${wishlist.length} books`;

    }


    // ======================================
    // EMPTY WISHLIST
    // ======================================

    if (wishlist.length === 0) {

        emptyWishlist.style.display = "flex";

        return;

    }


    emptyWishlist.style.display = "none";


    // ======================================
    // DISPLAY BOOKS
    // ======================================

    wishlist.forEach(book => {

        const card =
            document.createElement("article");


        card.className = "book-card";


        card.innerHTML = `

            <div class="book-image">

                <div class="book-placeholder">

                    <i class="fa-solid fa-book"></i>

                </div>


                <button
                    class="wishlist-btn active"
                    onclick="removeFromWishlist(${book.id})"
                    title="Remove from wishlist"
                >

                    <i class="fa-solid fa-heart"></i>

                </button>

            </div>


            <div class="book-info">

                <p class="book-category">
                    ${book.subcategory || "Book"}
                </p>


                <h3>
                    ${book.title}
                </h3>


                <p class="author">
                    ${book.author}
                </p>


                <div class="book-bottom">

                    <span class="price">
                        ₹${book.price}
                    </span>


                    <button
                        class="add-cart-btn"
                        onclick="moveToCart(${book.id})"
                    >

                        <i class="fa-solid fa-cart-plus"></i>

                        Add to Cart

                    </button>

                </div>

            </div>

        `;


        wishlistContainer.appendChild(card);

    });

}


// ==========================================
// REMOVE FROM WISHLIST
// ==========================================

function removeFromWishlist(bookId) {

    let wishlist = getWishlist();


    wishlist =
        wishlist.filter(
            book => book.id !== bookId
        );


    saveWishlist(wishlist);


    displayWishlist();

}


// ==========================================
// ADD WISHLIST ITEM TO CART
// ==========================================

function moveToCart(bookId) {

    const wishlist = getWishlist();


    const book =
        wishlist.find(
            item => item.id === bookId
        );


    if (!book) {
        return;
    }


    let cart =
        JSON.parse(
            localStorage.getItem("booknestCart")
        ) || [];


    const existingBook =
        cart.find(
            item => item.id === bookId
        );


    if (existingBook) {

        existingBook.quantity += 1;

    } else {

        cart.push({

            id: book.id,

            title: book.title,

            author: book.author,

            price: book.price,

            quantity: 1

        });

    }


    localStorage.setItem(
        "booknestCart",
        JSON.stringify(cart)
    );


    // Remove from wishlist after adding to cart

    removeFromWishlist(bookId);


    updateWishlistCartCounter();


    alert(
        `"${book.title}" has been added to your cart! 🛒`
    );

}


// ==========================================
// CART COUNTER
// ==========================================

function updateWishlistCartCounter() {

    const cart =
        JSON.parse(
            localStorage.getItem("booknestCart")
        ) || [];


    const totalQuantity =
        cart.reduce(
            (total, item) =>
                total + item.quantity,
            0
        );


    const cartCount =
        document.getElementById("cart-count");


    if (cartCount) {

        cartCount.textContent =
            totalQuantity;

    }

}


// ==========================================
// INITIALIZE
// ==========================================

displayWishlist();

updateWishlistCartCounter();