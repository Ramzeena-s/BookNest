// ==========================================
// BOOKNEST - PRODUCT DETAIL
// ==========================================

// Book data
const books = [
    {
        id: 1,
        title: "The Silent Patient",
        author: "Alex Michaelides",
        category: "Mystery & Thriller",
        price: 499,
        rating: 4.5,
        image: "https://books.google.com/books/content?id=ktLRwQEACAAJ&printsec=frontcover&img=1&zoom=1",
        description:
            "A psychological thriller about a woman who stops speaking after a shocking crime and the therapist determined to uncover the truth."
    },

    {
        id: 2,
        title: "Atomic Habits",
        author: "James Clear",
        category: "Self-Help",
        price: 399,
        rating: 4.8,
        image: "https://books.google.com/books/content?id=XfFvDwAAQBAJ&printsec=frontcover&img=1&zoom=1",
        description:
            "An easy and practical guide to building good habits, breaking bad ones, and making small changes that lead to remarkable results."
    },

    {
        id: 3,
        title: "The Alchemist",
        author: "Paulo Coelho",
        category: "Literary Fiction",
        price: 299,
        rating: 4.7,
        image: "https://books.google.com/books/content?id=ZI3gAQAACAAJ&printsec=frontcover&img=1&zoom=1",
        description:
            "A young shepherd follows his dreams and discovers a journey filled with adventure, wisdom, and self-discovery."
    },

    {
        id: 4,
        title: "Harry Potter and the Sorcerer's Stone",
        author: "J.K. Rowling",
        category: "Fantasy",
        price: 599,
        rating: 4.9,
        image: "https://books.google.com/books/content?id=fo4rzdaHDAwC&printsec=frontcover&img=1&zoom=1",
        description:
            "Follow Harry Potter as he begins his magical journey at Hogwarts and discovers friendship, courage, and adventure."
    },

    {
        id: 5,
        title: "Rich Dad Poor Dad",
        author: "Robert T. Kiyosaki",
        category: "Business & Finance",
        price: 449,
        rating: 4.6,
        image: "https://books.google.com/books/content?id=BcWBoKTPPA0C&printsec=frontcover&img=1&zoom=1",
        description:
            "A classic personal finance book that explores different approaches to money, investing, and financial independence."
    },

    {
        id: 6,
        title: "The Little Prince",
        author: "Antoine de Saint-Exupéry",
        category: "Children's Books",
        price: 249,
        rating: 4.8,
        image: "https://books.google.com/books/content?id=uweLnJpmLd0C&printsec=frontcover&img=1&zoom=1",
        description:
            "A beautiful and timeless story about friendship, love, imagination, and seeing what truly matters."
    }
];


// ==========================================
// GET BOOK ID FROM URL
// ==========================================

const urlParams = new URLSearchParams(
    window.location.search
);

const rawId = urlParams.get("id") || "";

const idMatch = rawId.match(/^\d+/);

const bookId = idMatch
    ? Number(idMatch[0])
    : 0;

// ==========================================
// FIND BOOK
// ==========================================

const book = books.find(
    item => item.id === bookId
);


// ==========================================
// ELEMENTS
// ==========================================

const imageElement =
    document.getElementById("detail-image");

const titleElement =
    document.getElementById("detail-title");

const authorElement =
    document.getElementById("detail-author");

const categoryElement =
    document.getElementById("detail-category");

const priceElement =
    document.getElementById("detail-price");

const ratingElement =
    document.getElementById("detail-rating");

const descriptionElement =
    document.getElementById("detail-description");


// ==========================================
// DISPLAY BOOK
// ==========================================

if (book) {

    document.title =
        `${book.title} | BookNest`;


    imageElement.src =
        book.image;

    imageElement.alt =
        book.title;


    titleElement.textContent =
        book.title;


    authorElement.textContent =
        book.author;


    categoryElement.textContent =
        book.category;


    priceElement.textContent =
        `₹${book.price}`;


    ratingElement.textContent =
        book.rating;


    descriptionElement.textContent =
        book.description;

} else {

    titleElement.textContent =
        "Book Not Found";

    descriptionElement.textContent =
        "Sorry, we couldn't find this book.";

}


// ==========================================
// QUANTITY
// ==========================================

let quantity = 1;

const quantityElement =
    document.getElementById(
        "detail-quantity"
    );

const decreaseButton =
    document.getElementById(
        "decrease-quantity"
    );

const increaseButton =
    document.getElementById(
        "increase-quantity"
    );


increaseButton.addEventListener(
    "click",
    () => {

        quantity++;

        quantityElement.textContent =
            quantity;

    }
);


decreaseButton.addEventListener(
    "click",
    () => {

        if (quantity > 1) {

            quantity--;

            quantityElement.textContent =
                quantity;

        }

    }
);


// ==========================================
// GET CART
// ==========================================

function getCart() {

    return JSON.parse(
        localStorage.getItem(
            "booknestCart"
        )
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
// ADD TO CART
// ==========================================

const addCartButton =
    document.getElementById(
        "add-detail-cart"
    );


addCartButton.addEventListener(
    "click",
    () => {

        if (!book) {
            return;
        }


        const cart =
            getCart();


        const existingBook =
            cart.find(
                item =>
                    Number(item.id) === book.id
            );


        if (existingBook) {

            existingBook.quantity +=
                quantity;

        } else {

            cart.push({

                id: book.id,

                title: book.title,

                author: book.author,

                category: book.category,

                price: book.price,

                image: book.image,

                quantity: quantity

            });

        }


        saveCart(cart);

        updateCartCount();


        alert(
            `${book.title} added to your cart!`
        );

    }
);


// ==========================================
// CART COUNT
// ==========================================

function updateCartCount() {

    const cart =
        getCart();


    const count =
        cart.reduce(
            (total, item) =>
                total + Number(item.quantity || 1),
            0
        );


    const cartCount =
        document.getElementById(
            "cart-count"
        );


    if (cartCount) {

        cartCount.textContent =
            count;

    }

}


updateCartCount();


// ==========================================
// WISHLIST
// ==========================================

const wishlistButton =
    document.getElementById(
        "detail-wishlist"
    );


function getWishlist() {

    return JSON.parse(
        localStorage.getItem(
            "booknestWishlist"
        )
    ) || [];

}


function saveWishlist(wishlist) {

    localStorage.setItem(
        "booknestWishlist",
        JSON.stringify(wishlist)
    );

}


function updateWishlistButton() {

    if (!book) {
        return;
    }


    const wishlist =
        getWishlist();


    const exists =
        wishlist.some(
            item =>
                Number(item.id) === book.id
        );


    if (exists) {

        wishlistButton.innerHTML =
            '<i class="fa-solid fa-heart"></i>';

        wishlistButton.classList.add(
            "active"
        );

    } else {

        wishlistButton.innerHTML =
            '<i class="fa-regular fa-heart"></i>';

        wishlistButton.classList.remove(
            "active"
        );

    }

}


wishlistButton.addEventListener(
    "click",
    () => {

        if (!book) {
            return;
        }


        const wishlist =
            getWishlist();


        const index =
            wishlist.findIndex(
                item =>
                    Number(item.id) === book.id
            );


        if (index !== -1) {

            wishlist.splice(
                index,
                1
            );

            alert(
                "Removed from wishlist."
            );

        } else {

            wishlist.push({

                id: book.id,

                title: book.title,

                author: book.author,

                category: book.category,

                price: book.price,

                image: book.image

            });


            alert(
                "Added to wishlist!"
            );

        }


        saveWishlist(wishlist);

        updateWishlistButton();

    }
);


updateWishlistButton();
// ==========================================
// RELATED BOOKS
// ==========================================

function displayRelatedBooks() {

    const container =
        document.getElementById("related-books");

    if (!container || !book) {
        return;
    }

    const relatedBooks =
        books
            .filter(item =>
                item.id !== book.id &&
                item.category === book.category
            )
            .slice(0, 4);


    // If there are not enough books
    // in the same category, add other books.

    if (relatedBooks.length < 4) {

        books.forEach(item => {

            if (
                item.id !== book.id &&
                !relatedBooks.some(
                    related => related.id === item.id
                ) &&
                relatedBooks.length < 4
            ) {

                relatedBooks.push(item);

            }

        });

    }


    container.innerHTML = "";


    relatedBooks.forEach(item => {

        const card =
            document.createElement("div");

        card.className =
            "related-book-card";


        card.innerHTML = `

            <img
                src="${item.image}"
                alt="${item.title}"
                class="related-book-image"
            >

            <div class="related-book-info">

                <span class="related-book-category">
                    ${item.category}
                </span>

                <h3>
                    ${item.title}
                </h3>

                <p class="related-book-author">
                    By ${item.author}
                </p>

                <p class="related-book-price">
                    ₹${item.price}
                </p>

                <a
                    href="product-details.html?id=${item.id}"
                    class="related-book-btn">

                    View Book

                </a>

            </div>

        `;


        container.appendChild(card);

    });

}


displayRelatedBooks();