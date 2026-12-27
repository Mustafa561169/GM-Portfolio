// =====================================
// GM SHOES STORE - JAVASCRIPT
// =====================================

// 1. ALL PRODUCTS

const shoes = [
    { name: "Nike Air Max Sneakers", category: "Sneakers", price: 8500, image: "image3.jpg" },
    { name: "Adidas Runner Sports", category: "Sports", price: 9000, image: "image4.jfif" },
    { name: "Puma Classic Casual", category: "Casual", price: 7500, image: "image5.jfif" },
    { name: "Bata Classic Formal", category: "Formal", price: 6500, image: "image16.jfif" },
    { name: "Leather Premium", category: "Leather", price: 9500, image: "image17.jfif" },

    { name: "Nike Revolution Sports", category: "Sports", price: 7800, image: "images (1).jfif" },
    { name: "Adidas Superstar Sneakers", category: "Sneakers", price: 10500, image: "images (2).jfif" },
    { name: "Puma Suede Casual", category: "Casual", price: 8200, image: "images.jfif" },
    { name: "Bata Oxford Formal", category: "Formal", price: 7200, image: "images6.jfif" },
    { name: "Black Leather Pro", category: "Leather", price: 11000, image: "images8.jfif" },

    { name: "Nike Jordan Sneakers", category: "Sneakers", price: 12500, image: "images9.jfif" },
    { name: "Adidas Ultraboost Sports", category: "Sports", price: 13500, image: "images10.jfif" },
    { name: "Puma Rider Casual", category: "Casual", price: 8800, image: "images11.jfif" },
    { name: "Bata Executive Formal", category: "Formal", price: 8500, image: "images12.jfif" },
    { name: "Royal Leather", category: "Leather", price: 12000, image: "images13.jfif" },

    { name: "Nike Air Force", category: "Sneakers", price: 11500, image: "images14.jfif" },
    { name: "Adidas Galaxy", category: "Sports", price: 8000, image: "images15.jfif" },
    { name: "Puma Smash Casual", category: "Casual", price: 7000, image: "images18.jfif" },
    { name: "Bata Derby Formal", category: "Formal", price: 7500, image: "images19.jfif" },
    { name: "Premium Brown Leather", category: "Leather", price: 10500, image: "images20.jfif" },

    { name: "Nike Dunk Low", category: "Sneakers", price: 13000, image: "images21.jfif" },
    { name: "Adidas Duramo", category: "Sports", price: 8500, image: "images22.jfif" },
    { name: "Puma Flyer Casual", category: "Casual", price: 7600, image: "images23.jfif" },
    { name: "Bata Formal Pro", category: "Formal", price: 9000, image: "images24.jfif" },
    { name: "Classic Brown Boots", category: "Boots", price: 11500, image: "images25.jfif" },

    { name: "Nike Court Vision", category: "Sneakers", price: 9800, image: "images26.jfif" },
    { name: "Adidas Predator", category: "Sports", price: 14000, image: "images27.jfif" },
    { name: "Puma Anzarun", category: "Casual", price: 9200, image: "images28.jfif" },
    { name: "Premium Chelsea Boots", category: "Boots", price: 12500, image: "images29.jfif" },
    { name: "Comfort Sandals", category: "Sandals", price: 4500, image: "images30.jfif" }
];


// 2. CART

let cart = [];

const productContainer = document.getElementById("productContainer");
const cartItems = document.getElementById("cartItems");
const totalElement = document.getElementById("total");


// 3. DISPLAY PRODUCTS

function displayProducts(category = "All") {

    productContainer.innerHTML = "";

    shoes.forEach((shoe, index) => {

        if (category === "All" || shoe.category === category) {

            productContainer.innerHTML += `
                <div class="product-card">

                    <img
                        src="${shoe.image}"
                        alt="${shoe.name}"
                        class="product-image"
                        onerror="this.src='https://placehold.co/400x300/1a1a1a/d4af37?text=GM+Shoes'"
                    >

                    <h3>${shoe.name}</h3>

                    <p>Category: ${shoe.category}</p>

                    <p>Price: Rs. ${shoe.price.toLocaleString("en-PK")}</p>

                    <button class="add-cart-btn" data-index="${index}">
                        Add To Cart
                    </button>

                </div>
            `;
        }

    });

}


// 4. CATEGORY FILTER

document.querySelectorAll(".category-btn").forEach(button => {

    button.addEventListener("click", function () {

        const category = this.dataset.category;

        document.querySelectorAll(".category-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        displayProducts(category);

    });

});


// 5. ADD TO CART

productContainer.addEventListener("click", function (event) {

    if (event.target.classList.contains("add-cart-btn")) {

        const index = Number(event.target.dataset.index);

        addToCart(index);

    }

});


function addToCart(index) {

    const selectedShoe = shoes[index];

    const existingItem = cart.find(item => item.name === selectedShoe.name);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...selectedShoe,
            quantity: 1
        });

    }

    updateCart();

}


// 6. UPDATE CART

function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";

    }

    cart.forEach((item, index) => {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        cartItems.innerHTML += `
            <div class="cart-item">

                <h3>${item.name}</h3>

                <p>Price: Rs. ${item.price.toLocaleString("en-PK")}</p>

                <p>Quantity: ${item.quantity}</p>

                <p>Subtotal: Rs. ${itemTotal.toLocaleString("en-PK")}</p>

                <button data-action="decrease" data-index="${index}">
                    -
                </button>

                <button data-action="increase" data-index="${index}">
                    +
                </button>

                <button data-action="remove" data-index="${index}">
                    Remove
                </button>

            </div>
        `;

    });

    totalElement.innerText = "Total: Rs. " + total.toLocaleString("en-PK");

}


// 7. CART BUTTONS

cartItems.addEventListener("click", function (event) {

    const button = event.target;

    const index = Number(button.dataset.index);

    const action = button.dataset.action;

    if (action === "increase") {

        cart[index].quantity++;

    }

    else if (action === "decrease") {

        cart[index].quantity--;

        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }

    }

    else if (action === "remove") {

        cart.splice(index, 1);

    }

    updateCart();

});


// 8. WHATSAPP ORDER

const whatsappBtn = document.getElementById("whatsappBtn");

whatsappBtn.addEventListener("click", function (event) {

    event.preventDefault();

    const customer = document.getElementById("customer").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const address = document.getElementById("address").value.trim();


    if (cart.length === 0) {

        alert("Please add products to your cart first!");

        return;

    }

    if (customer === "" || phone === "" || address === "") {

        alert("Please fill in all your details!");

        return;

    }


    let message = "Hello GM Shoes Store! I want to place an order.%0A%0A";

    message += "Customer Name: " + encodeURIComponent(customer) + "%0A";

    message += "Phone: " + encodeURIComponent(phone) + "%0A";

    message += "Address: " + encodeURIComponent(address) + "%0A%0A";

    message += "My Order:%0A";


    let total = 0;

    cart.forEach(item => {

        message += encodeURIComponent(item.name) +
            " x " + item.quantity +
            " = Rs. " + (item.price * item.quantity) +
            "%0A";

        total += item.price * item.quantity;

    });


    message += "%0ATotal Amount: Rs. " + total;


    const whatsappNumber = "923182714233";

    const whatsappURL = "https://wa.me/" + whatsappNumber + "?text=" + message;

    window.open(whatsappURL, "_blank");

});


// 9. START WEBSITE

displayProducts();

updateCart();