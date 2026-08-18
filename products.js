// ==========================================
// BOOKNEST - PRODUCTS DATA & FUNCTIONALITY
// ==========================================

window.books = [
    {
        id: 1,
        title: "The Midnight Library",
        author: "Matt Haig",
        category: "fiction",
        subcategory: "Literary Fiction",
        price: 499,
        rating: 4.8,
        reviews: 245,
        image: "https://books.google.com/books/content?id=7uqNEAAAQBAJ&printsec=frontcover&img=1&zoom=1",
        icon: "fa-book"
    },

    {
        id: 2,
        title: "The Silent Patient",
        author: "Alex Michaelides",
        category: "fiction",
        subcategory: "Mystery & Thriller",
        price: 449,
        rating: 4.7,
        reviews: 318,
        image: "https://books.google.com/books/content?id=tLdiDwAAQBAJ&printsec=frontcover&img=1&zoom=1",
        icon: "fa-book"
    },

    {
        id: 3,
        title: "Dune",
        author: "Frank Herbert",
        category: "fiction",
        subcategory: "Science Fiction",
        price: 599,
        rating: 4.9,
        reviews: 421,
        image: "https://books.google.com/books/content?id=B1hSG45JCX4C&printsec=frontcover&img=1&zoom=1",
        icon: "fa-book"
    },

    {
        id: 4,
        title: "Harry Potter",
        author: "J.K. Rowling",
        category: "fiction",
        subcategory: "Fantasy",
        price: 699,
        rating: 4.9,
        reviews: 389,
        image: "https://books.google.com/books/content?id=fo4rzdaHDAwC&printsec=frontcover&img=1&zoom=1",
        icon: "fa-book"
    },

    {
        id: 5,
        title: "Atomic Habits",
        author: "James Clear",
        category: "non-fiction",
        subcategory: "Self-Help",
        price: 599,
        rating: 4.9,
        reviews: 512,
        image: "https://books.google.com/books/content?id=XfFvDwAAQBAJ&printsec=frontcover&img=1&zoom=1",
        icon: "fa-lightbulb"
    },

    {
        id: 6,
        title: "Steve Jobs",
        author: "Walter Isaacson",
        category: "non-fiction",
        subcategory: "Biographies",
        price: 749,
        rating: 4.7,
        reviews: 198,
        image: "https://books.google.com/books/content?id=6e4cDvhrKhgC&printsec=frontcover&img=1&zoom=1",
        icon: "fa-user"
    },

    {
        id: 7,
        title: "A Brief History of Time",
        author: "Stephen Hawking",
        category: "non-fiction",
        subcategory: "Science",
        price: 699,
        rating: 4.8,
        reviews: 276,
        image: "https://books.google.com/books/content?id=PgCOEAAAQBAJ&printsec=frontcover&img=1&zoom=1",
        icon: "fa-atom"
    },

    {
        id: 8,
        title: "The Very Hungry Caterpillar",
        author: "Eric Carle",
        category: "children",
        subcategory: "Picture Books",
        price: 299,
        rating: 4.9,
        reviews: 156,
        image: "https://books.google.com/books/content?id=JguTEAAAQBAJ&printsec=frontcover&img=1&zoom=1",
        icon: "fa-child"
    },

    {
        id: 9,
        title: "Charlotte's Web",
        author: "E.B. White",
        category: "children",
        subcategory: "Story Books",
        price: 349,
        rating: 4.8,
        reviews: 134,
        image: "https://books.google.com/books/content?id=aqe9RoZorLIC&printsec=frontcover&img=1&zoom=1",
        icon: "fa-paw"
    },

    {
        id: 10,
        title: "The Little Prince",
        author: "Antoine de Saint-Exupéry",
        category: "children",
        subcategory: "Educational Books",
        price: 399,
        rating: 4.9,
        reviews: 289,
        image: "https://books.google.com/books/content?id=nbkAiXfRlqkC&printsec=frontcover&img=1&zoom=1",
        icon: "fa-star"
    },

    {
        id: 11,
        title: "Classic Notebook",
        author: "BookNest",
        category: "stationery",
        subcategory: "Notebooks & Journals",
        price: 249,
        rating: 4.6,
        reviews: 87,
        image: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=600",
        icon: "fa-book"
    },

    {
        id: 12,
        title: "Premium Pen Set",
        author: "BookNest",
        category: "stationery",
        subcategory: "Pens & Pencils",
        price: 399,
        rating: 4.7,
        reviews: 65,
        image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=600",
        icon: "fa-pen"
    }
];
// ==========================================
// GET ELEMENTS
// ==========================================

const productsGrid =
    document.getElementById("products-grid");

const searchInput =
    document.getElementById("book-search");

const categoryFilter =
    document.getElementById("category-filter");

const priceFilter =
    document.getElementById("price-filter");

const sortProducts =
    document.getElementById("sort-products");

const productCount =
    document.getElementById("product-count");

const noResults =
    document.getElementById("no-results");


// ==========================================
// DISPLAY BOOKS
// ==========================================

function displayBooks(bookList) {

    if (!productsGrid) {
        return;
    }

    productsGrid.innerHTML = "";

    if (bookList.length === 0) {

        noResults.style.display = "block";

        if (productCount) {
            productCount.textContent = "0";
        }

        return;
    }

    noResults.style.display = "none";

    if (productCount) {
        productCount.textContent = bookList.length;
    }


    bookList.forEach(book => {

        const card = document.createElement("article");

        card.className = "book-card";

        card.innerHTML = `

            <div class="book-image">

    <img 
        src="${book.image}" 
        alt="${book.title}"
    >

    <button 
        class="wishlist-btn" 
        onclick="toggleWishlist(${book.id})" 
        title="Add to wishlist"
    >

        <i class="fa-regular fa-heart"></i>

    </button>

</div>


<div class="book-info">

    <p class="book-category">
        ${book.subcategory}
    </p>

    <h3>
        ${book.title}
    </h3>

    <p class="author">
        ${book.author}
    </p>

    <div class="rating">

        ${generateStars(book.rating)}

        <span>
            (${book.reviews})
        </span>

    </div>

    <div class="book-bottom">

        <span class="price">
            ₹${book.price}
        </span>

        <button 
            class="add-cart-btn" 
            onclick="addToCart(${book.id})"
        >

            <i class="fa-solid fa-cart-plus"></i>

            Add

        </button>

    </div>

</div>
        `;

        productsGrid.appendChild(card);

    });

}


// ==========================================
// GENERATE STAR RATING
// ==========================================

function generateStars(rating) {

    let stars = "";

    const roundedRating = Math.round(rating);

    for (let i = 1; i <= 5; i++) {

        if (i <= roundedRating) {

            stars +=
                '<i class="fa-solid fa-star"></i>';

        } else {

            stars +=
                '<i class="fa-regular fa-star"></i>';

        }

    }

    return stars;
}


// ==========================================
// SEARCH + FILTER
// ==========================================

function filterBooks() {

    const searchTerm =
        searchInput
            ? searchInput.value.toLowerCase().trim()
            : "";

    const selectedCategory =
        categoryFilter
            ? categoryFilter.value
            : "all";

    const selectedPrice =
        priceFilter
            ? priceFilter.value
            : "all";


    let filteredBooks = books.filter(book => {


        // SEARCH

        const matchesSearch =
            book.title.toLowerCase().includes(searchTerm) ||
            book.author.toLowerCase().includes(searchTerm) ||
            book.subcategory.toLowerCase().includes(searchTerm);


        // CATEGORY

        const matchesCategory =
            selectedCategory === "all" ||
            book.category === selectedCategory;


        // PRICE

        let matchesPrice = true;


        if (selectedPrice === "under500") {

            matchesPrice = book.price < 500;

        } else if (selectedPrice === "500-700") {

            matchesPrice =
                book.price >= 500 &&
                book.price <= 700;

        } else if (selectedPrice === "above700") {

            matchesPrice = book.price > 700;

        }


        return (
            matchesSearch &&
            matchesCategory &&
            matchesPrice
        );

    });


    // ======================================
    // SORT
    // ======================================

    if (sortProducts) {

        const sortValue =
            sortProducts.value;


        if (sortValue === "low-high") {

            filteredBooks.sort(
                (a, b) => a.price - b.price
            );

        } else if (sortValue === "high-low") {

            filteredBooks.sort(
                (a, b) => b.price - a.price
            );

        } else if (sortValue === "name") {

            filteredBooks.sort(
                (a, b) =>
                    a.title.localeCompare(b.title)
            );

        }

    }


    displayBooks(filteredBooks);
}


// ==========================================
// EVENT LISTENERS
// ==========================================

if (searchInput) {

    searchInput.addEventListener(
        "input",
        filterBooks
    );

}


if (categoryFilter) {

    categoryFilter.addEventListener(
        "change",
        filterBooks
    );

}


if (priceFilter) {

    priceFilter.addEventListener(
        "change",
        filterBooks
    );

}


if (sortProducts) {

    sortProducts.addEventListener(
        "change",
        filterBooks
    );

}


// ==========================================
// ADD TO CART
// ==========================================

function addToCart(bookId) {

    const book =
        books.find(item => item.id === bookId);

    if (!book) {
        return;
    }


    let cart =
        JSON.parse(
            localStorage.getItem("booknestCart")
        ) || [];


    const existingBook =
        cart.find(item => item.id === bookId);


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


    updateCartCounter();


    // Button feedback

    const buttons =
        document.querySelectorAll(
            `.add-cart-btn`
        );


    buttons.forEach(button => {

        if (
            button.getAttribute("onclick") ===
            `addToCart(${bookId})`
        ) {

            const oldText =
                button.innerHTML;

            button.innerHTML =
                '<i class="fa-solid fa-check"></i> Added';

            setTimeout(() => {

                button.innerHTML = oldText;

            }, 1000);

        }

    });

}


// ==========================================
// UPDATE CART COUNTER
// ==========================================

function updateCartCounter() {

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
// WISHLIST
// ==========================================

function toggleWishlist(bookId) {

    const book =
        books.find(item => item.id === bookId);

    if (!book) {
        return;
    }


    let wishlist =
        JSON.parse(
            localStorage.getItem("booknestWishlist")
        ) || [];


    const existingIndex =
        wishlist.findIndex(
            item => item.id === bookId
        );


    if (existingIndex !== -1) {

        wishlist.splice(
            existingIndex,
            1
        );

    } else {

        wishlist.push({

            id: book.id,
            title: book.title,
            author: book.author,
            price: book.price

        });

    }


    localStorage.setItem(
        "booknestWishlist",
        JSON.stringify(wishlist)
    );


    displayBooks(
        getCurrentFilteredBooks()
    );

}


// ==========================================
// GET CURRENT FILTERED BOOKS
// ==========================================

function getCurrentFilteredBooks() {

    const searchTerm =
        searchInput
            ? searchInput.value.toLowerCase().trim()
            : "";

    const selectedCategory =
        categoryFilter
            ? categoryFilter.value
            : "all";


    return books.filter(book => {

        const matchesSearch =
            book.title.toLowerCase().includes(searchTerm) ||
            book.author.toLowerCase().includes(searchTerm) ||
            book.subcategory.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            book.category === selectedCategory;

        return (
            matchesSearch &&
            matchesCategory
        );

    });

}


// ==========================================
// INITIAL DISPLAY
// ==========================================

displayBooks(books);

updateCartCounter();