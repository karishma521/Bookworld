
let cart = JSON.parse(localStorage.getItem("bookworldCart")) || [];

function addToCart(bookName, price) {
    let existingBook = cart.find(book => book.name === bookName);

    if (existingBook) {
        existingBook.quantity++;
    } else {
        cart.push({
            name: bookName,
            price: price,
            quantity: 1
        });
    }

    localStorage.setItem("bookworldCart", JSON.stringify(cart));
    displayCart();
    alert("Book added to cart!");
}
function displayCart() {
    let cartItems = document.getElementById("cart-items");

    let total = 0;
    let count = 0;

    cart.forEach(book => {
        total += book.price * book.quantity;
        count += book.quantity;
    });

    let cartCountElement = document.getElementById("cart-count");

    if (cartCountElement) {
        cartCountElement.textContent = count;
    }

    let cartTotalElement = document.getElementById("cart-total");

    if (cartTotalElement) {
        cartTotalElement.textContent = total;
    }

    if (!cartItems) {
        localStorage.setItem("bookworldCart", JSON.stringify(cart));
        return;
    }

    cartItems.innerHTML = "";

    cart.forEach((book, index) => {
        let bookTotal = book.price * book.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <h3>${book.name}</h3>
                <p>Price: ₹${book.price}</p>
                <button onclick="changeQuantity(${index}, -1)">−</button>
                <span>${book.quantity}</span>
                <button onclick="changeQuantity(${index}, 1)">+</button>
                <p>Subtotal: ₹${bookTotal}</p>
                <button onclick="removeBook(${index})">Remove</button>
            </div>
        `;
    });

    localStorage.setItem("bookworldCart", JSON.stringify(cart));
}

function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();
}

function removeBook(index) {
    cart.splice(index, 1);
    displayCart();
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    window.location.href = "checkout.html";
}

function searchBooks() {
    let searchValue = document.getElementById("search-input").value.trim();

    if (searchValue === "") {
        alert("Please enter a book title or author name.");
        return;
    }

    window.location.href = "all-books.html?search=" + encodeURIComponent(searchValue);
}

function placeOrder(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let name = document.getElementById("customer-name").value;
    let email = document.getElementById("customer-email").value;

    let total = cart.reduce((sum, book) => {
        return sum + book.price * book.quantity;
    }, 0);

    localStorage.setItem("customerName", name);
    localStorage.setItem("customerEmail", email);
    localStorage.setItem("orderTotal", total);

    cart = [];
    displayCart();

    window.location.href = "order-success.html";
}

function filterBooks() {
    let searchValue = document.getElementById("search-input").value.toLowerCase().trim();

    let books = document.querySelectorAll(".book-card");
    let noResults = document.getElementById("no-results");

    let found = false;

    books.forEach(book => {
        let title = book.querySelector("h3").textContent.toLowerCase();
        let author = book.querySelector("p").textContent.toLowerCase();

        if (title.includes(searchValue) || author.includes(searchValue)) {
            book.style.display = "block";
            found = true;
        } else {
            book.style.display = "none";
        }
    });

    if (noResults) {
        noResults.style.display = found ? "none" : "block";
    }
}

displayCart();

let searchParams = new URLSearchParams(window.location.search);
let searchQuery = searchParams.get("search");

if (searchQuery && document.getElementById("search-input")) {
    document.getElementById("search-input").value = searchQuery;
    filterBooks();
}

const bookDetails = {

    "The Girl in Room 105": {
        author: "Chetan Bhagat",
        price: 199,
        image: "https://covers.openlibrary.org/b/isbn/9781542040464-L.jpg",
        description: "A mystery thriller about a young man investigating the disappearance of his former girlfriend."
    },

    "The Silent Patient": {
        author: "Alex Michaelides",
        price: 299,
        image: "https://covers.openlibrary.org/b/isbn/9781250301697-L.jpg",
        description: "A psychological thriller about a woman who suddenly stops speaking after a shocking incident."
    },

    "Atomic Habits": {
        author: "James Clear",
        price: 399,
        image: "https://covers.openlibrary.org/b/isbn/9781847941831-L.jpg",
        description: "A practical guide to building good habits and breaking bad ones."
    },

    "The Fault in Our Stars": {
        author: "John Green",
        price: 249,
        image: "https://covers.openlibrary.org/b/isbn/9780141355078-L.jpg",
        description: "An emotional love story about two teenagers who meet at a cancer support group."
    },

    "The Da Vinci Code": {
        author: "Dan Brown",
        price: 299,
        image: "https://covers.openlibrary.org/b/isbn/9780307474278-L.jpg",
        description: "A gripping mystery involving hidden clues, ancient secrets and a thrilling investigation."
    },

    "Ikigai": {
        author: "Héctor García",
        price: 249,
        image: "https://covers.openlibrary.org/b/isbn/9780143130727-L.jpg",
        description: "A book exploring the Japanese concept of finding purpose and meaning in everyday life."
    },

    "Half Girlfriend": {
        author: "Chetan Bhagat",
        price: 199,
        image: "https://covers.openlibrary.org/b/isbn/9788129135728-L.jpg",
        description: "A romantic story about Madhav and Riya, exploring love, friendship and relationships."
    },

    "The Alchemist": {
        author: "Paulo Coelho",
        price: 249,
        image: "https://covers.openlibrary.org/b/isbn/9788172234980-L.jpg",
        description: "An inspiring journey of a shepherd named Santiago who follows his dreams and discovers his personal legend."
    },

    "It Ends with Us": {
        author: "Colleen Hoover",
        price: 299,
        image: "https://covers.openlibrary.org/b/isbn/9781501110368-L.jpg",
        description: "A contemporary romance exploring love, difficult choices and the courage to break harmful patterns."
    }
};

function showBookDetails() {
    let params = new URLSearchParams(window.location.search);
    let bookName = params.get("book");

    let book = bookDetails[bookName];
    let detailsContainer = document.getElementById("book-details");

    if (!detailsContainer) {
        return;
    }

    if (!book) {
        detailsContainer.innerHTML = "<h2>Book not found!</h2>";
        return;
    }

    detailsContainer.innerHTML = `
        <img src="${book.image}" alt="${bookName}">

        <div class="book-info">
            <h2>${bookName}</h2>
            <h3>Author: ${book.author}</h3>
            <h2>Price: ₹${book.price}</h2>
            <p>${book.description}</p>

            <button onclick="addToCart('${bookName}', ${book.price})">
                Add to Cart
            </button>
        </div>
    `;
}

showBookDetails();


let wishlist = JSON.parse(localStorage.getItem("bookworldWishlist")) || [];

function addToWishlist(bookName) {
    let book = bookDetails[bookName];

    if (!book) {
        alert("Book not found!");
        return;
    }

    let existingBook = wishlist.find(item => item.name === bookName);

    if (existingBook) {
        alert("This book is already in your wishlist!");
        return;
    }

    wishlist.push({
        name: bookName,
        author: book.author,
        price: book.price,
        image: book.image
    });

    localStorage.setItem("bookworldWishlist", JSON.stringify(wishlist));

    alert("Book added to your wishlist!");
}

function displayWishlist() {
    let container = document.getElementById("wishlist-container");
    let emptyMessage = document.getElementById("empty-wishlist");

    if (!container) return;

    container.innerHTML = "";

    if (wishlist.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }

    emptyMessage.style.display = "none";

    wishlist.forEach(book => {
        container.innerHTML += `
            <div class="book-card">
                <img src="${book.image}" alt="${book.name}">
                <h3>${book.name}</h3>
                <p>${book.author}</p>
                <p>₹${book.price}</p>
                <button onclick="addToCart('${book.name}', ${book.price})">
                    Add to Cart
                </button>
                <button onclick="removeFromWishlist('${book.name}')">
                    Remove
                </button>
            </div>
        `;
    });
}

function removeFromWishlist(bookName) {
    wishlist = wishlist.filter(book => book.name !== bookName);

    localStorage.setItem("bookworldWishlist", JSON.stringify(wishlist));

    displayWishlist();
}

displayWishlist();

