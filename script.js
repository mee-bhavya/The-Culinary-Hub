const menuCategories = [
    {
        name: "Breakfast & Morning Plates",
        items: [
            ["English Breakfast", "₹289"],
            ["American Breakfast", "₹289"],
            ["Choice of Eggs with Toasted Bread", "₹179"],
            ["Puri with Cholar Dal / Aloo Dum", "₹79"],
            ["Hing Diye Dal Puri", "₹89"],
            ["Stuffed Aloo Paratha", "₹99"],
            ["Tawa Lachha Parotta", "₹79"]
        ]
    },
    {
        name: "Quick Bites",
        items: [
            ["French Fries", "From ₹99"],
            ["Garlic Bread", "₹139 / ₹189"],
            ["Jalapeno Cheese Poppers", "₹219"],
            ["Paneer Nuggets", "₹219"],
            ["Exotic Butter Garlic Sauteed Veggies", "₹189"],
            ["Sauteed Chilli Butter Garlic Mushrooms", "₹219"],
            ["Chicken Cutlet with Kaffir Lime Mayo", "₹139"],
            ["Crispy Chicken Popcorn", "₹219"],
            ["Fish Fingers with Tartar Sauce", "₹249"],
            ["Tempura Prawns", "₹319"]
        ]
    },
    {
        name: "Chaat & Snacks",
        items: [
            ["Pani Puri", "₹30"],
            ["Dahi Puri", "₹60"],
            ["Dahi Papdi", "₹60"],
            ["Dahi Kachori", "₹60"],
            ["Bhel Puri", "₹60"],
            ["Sev Puri", "₹60"],
            ["Samosa Ragda", "₹60"],
            ["Papdi Chaat", "₹60"],
            ["Aloo Tikki", "₹60"],
            ["Pav Bhaji", "From ₹80"]
        ]
    },
    {
        name: "Soups",
        items: [
            ["Dumplings & Fried Noodles Soup", "From ₹120"],
            ["Manchow Soup", "From ₹80"],
            ["Hot and Sour Soup", "From ₹80"],
            ["Tomato Basil Soup", "From ₹100"],
            ["Thai Creamy Coconut Soup", "From ₹120"]
        ]
    },
    {
        name: "From the Wok – Vegetarian",
        items: [
            ["Veg Momos", "From ₹99"],
            ["Veg Manchurian", "From ₹179"],
            ["Mushroom Manchurian", "From ₹199"],
            ["Chilli Paneer", "From ₹249"],
            ["Kung Pao Paneer", "From ₹249"],
            ["Chilli Mushroom", "From ₹249"],
            ["Gobi Manchurian", "From ₹159"],
            ["Crispy Corn", "Check menu"],
            ["Veg Spring Rolls", "₹179"],
            ["Crispy Honey Chilli Lotus Stem", "₹179"],
            ["Crispy Honey Chilli Potato", "₹179"]
        ]
    },
    {
        name: "From the Wok – Non-Vegetarian",
        items: [
            ["Chilli Garlic Soya Chunks", "From ₹229"],
            ["Chicken Momos", "From ₹129"],
            ["Chilli Chicken", "₹279"],
            ["Butter Garlic Chicken", "From ₹269"],
            ["Chicken 65", "₹249"],
            ["Dragon Chicken", "₹259"],
            ["Chicken Majestic", "₹259"],
            ["Spicy Korean Chicken Wings", "₹269"],
            ["Chicken Lollipops", "₹269"],
            ["Wok Tossed Basil Chilli Garlic Fish", "From ₹349"],
            ["Spicy Schezwan Fish", "From ₹359"],
            ["Chilli Prawns", "From ₹429"],
            ["Loose Prawns", "₹449"]
        ]
    }
];
// Load previously saved admin menu items

const savedMenuItems = JSON.parse(
    localStorage.getItem("culinaryExtraMenuItems")
) || [];

savedMenuItems.forEach(savedItem => {
    const category = menuCategories.find(
        item => item.name === savedItem.category
    );

    if (category) {
        category.items.push([
            savedItem.name,
            "₹" + savedItem.price
        ]);
    }
});

const menuContainer = document.getElementById("menu-container");

menuCategories.forEach(category => {
    const section = document.createElement("div");
    section.className = "menu-category";

    const heading = document.createElement("h3");
    heading.textContent = category.name;
    section.appendChild(heading);

    const grid = document.createElement("div");
    grid.className = "menu-category-grid";

    category.items.forEach(item => {
        const card = document.createElement("div");
        card.className = "menu-card";

        card.innerHTML = `
            <div class="menu-card-content">
                <h3>${item[0]}</h3>
                <span class="price">${item[1]}</span>
                <button class="add-to-cart-btn"
            data-name="${item[0]}"
            data-price="${parseInt(item[1].replace(/[^\d]/g, "")) || 0}">
            + Add to Cart
        </button>
            </div>
        `;

        grid.appendChild(card);
    });

    section.appendChild(grid);
    menuContainer.appendChild(section);
});
// Shopping Cart
let cart = [];

menuContainer.insertAdjacentHTML("afterend", `
    <div class="cart-section" id="cart">
        <h2>Your Shopping Cart</h2>
        <p>Items in cart: <span id="cart-count">0</span></p>
        <div id="cart-items">Your cart is empty.</div>
        <h3>Estimated Total: ₹<span id="cart-total">0</span></h3>
        <button id="checkout-btn">Proceed to Order</button>
    </div>
`);

const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");

function updateCart() {
    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItems.textContent = "Your cart is empty.";
    }

    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.name} × ${item.quantity}</span>
                <span>₹${item.price * item.quantity}</span>
                <button onclick="changeQuantity(${index}, -1)">−</button>
                <button onclick="changeQuantity(${index}, 1)">+</button>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    });

    cartCount.textContent = count;
    cartTotal.textContent = total;
}

menuContainer.addEventListener("click", function(event) {
    if (event.target.classList.contains("add-to-cart-btn")) {
        const name = event.target.dataset.name;
        const price = Number(event.target.dataset.price);

        const existingItem = cart.find(item => item.name === name);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ name, price, quantity: 1 });
        }

        updateCart();
        document.getElementById("cart").scrollIntoView({
            behavior: "smooth"
        });
    }
});

function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

document.getElementById("checkout-btn").addEventListener("click", function() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let message = "Hello The Culinary Hub! I would like to place an order:\n\n";
    let total = 0;

    cart.forEach(item => {
        message += `${item.name} x ${item.quantity} - ₹${item.price * item.quantity}\n`;
        total += item.price * item.quantity;
    });

    message += `\nEstimated Total: ₹${total}`;
// Save order for Admin Dashboard

const newOrder = {
    id: Date.now(),
    items: cart.map(item => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price
    })),
    total: total,
    status: "Pending",
    date: new Date().toLocaleString()
};

let savedOrders = JSON.parse(
    localStorage.getItem("culinaryOrders")
) || [];

savedOrders.push(newOrder);

localStorage.setItem(
    "culinaryOrders",
    JSON.stringify(savedOrders)
);
    const phoneNumber = "07286866565";
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
});
// Table Reservation System
const reservationForm = document.getElementById("reservation-form");
if (reservationForm) {

reservationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("customer-name").value;
    const phone = document.getElementById("customer-phone").value;
    const date = document.getElementById("reservation-date").value;
    const time = document.getElementById("reservation-time").value;
    const guests = document.getElementById("guest-count").value;
// Save reservation for Admin Dashboard

const newReservation = {
    id: Date.now(),
    name: name,
    phone: phone,
    date: date,
    time: time,
    guests: guests,
    status: "Pending"
};

let savedReservations = JSON.parse(
    localStorage.getItem("culinaryReservations")
) || [];

savedReservations.push(newReservation);

localStorage.setItem(
    "culinaryReservations",
    JSON.stringify(savedReservations)
);
displayAdminReservations();
updateAdminSummary();
    const message = `Hello The Culinary Hub!

I would like to reserve a table.

Name: ${name}
Phone: ${phone}
Date: ${date}
Time: ${time}
Guests: ${guests}`;

    const phoneNumber = "07286866565";

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
});
}
// Customer Registration System

const registerForm = document.getElementById("register-form");
const loginForm = document.getElementById("login-form");
const authMessage = document.getElementById("auth-message");

registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("register-name").value.trim();
    const email = document.getElementById("register-email").value.trim().toLowerCase();
    const password = document.getElementById("register-password").value;

    let users = JSON.parse(localStorage.getItem("culinaryUsers")) || [];

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        authMessage.textContent = "This email is already registered.";
        return;
    }

    users.push({ name, email, password });

    localStorage.setItem("culinaryUsers", JSON.stringify(users));

    authMessage.textContent = "Registration successful! You can now log in.";
    registerForm.reset();
});

// Customer Login System

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;

    const users = JSON.parse(localStorage.getItem("culinaryUsers")) || [];

    const user = users.find(
        user => user.email === email && user.password === password
    );

    if (user) {
        authMessage.textContent = "Welcome, " + user.name + "! Login successful.";
        localStorage.setItem("culinaryLoggedInUser", JSON.stringify({
            name: user.name,
            email: user.email
        }));
        loginForm.reset();
        updateLogoutButton();
    } else {
        authMessage.textContent = "Incorrect email or password.";
    }
});
const logoutBtn = document.getElementById("logout-btn");

// Show Logout button when a customer is logged in
function updateLogoutButton() {
    const loggedInUser = localStorage.getItem("culinaryLoggedInUser");
    logoutBtn.style.display = loggedInUser ? "inline-block" : "none";
}

updateLogoutButton();

// Logout customer
logoutBtn.addEventListener("click", function() {
    localStorage.removeItem("culinaryLoggedInUser");

    authMessage.textContent = "You have been logged out successfully.";

    updateLogoutButton();
});
// Dynamic Food Gallery

const galleryImages = [
    {
        name: "Delicious Breakfast",
        image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=600"
    },
    {
        name: "Fresh Pizza",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"
    },
    {
        name: "Tasty Burger",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
    },
    {
        name: "Delicious Pasta",
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600"
    }
];

const galleryContainer = document.getElementById("gallery-container");

galleryImages.forEach(item => {
    const imageCard = document.createElement("div");
    imageCard.className = "gallery-card";

    imageCard.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <h3>${item.name}</h3>
    `;

    galleryContainer.appendChild(imageCard);
});
// Menu Search Feature

const menuSearch = document.getElementById("menu-search");

menuSearch.addEventListener("input", function() {
    const searchText = menuSearch.value.toLowerCase();

    const menuCards = document.querySelectorAll(".menu-card");

    menuCards.forEach(card => {
        const dishName = card.querySelector("h3").textContent.toLowerCase();

        card.style.display = dishName.includes(searchText) ? "block" : "none";
    });

    document.querySelectorAll(".menu-category").forEach(category => {
        const visibleCards = category.querySelectorAll(".menu-card:not([style*='display: none'])");
        category.style.display = visibleCards.length > 0 ? "block" : "none";
    });
});
// Admin: Add New Menu Item

const addMenuForm = document.getElementById("add-menu-form");
const adminMessage = document.getElementById("admin-message");

addMenuForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const dishName = document.getElementById("dish-name").value.trim();
    const dishPrice = Number(document.getElementById("dish-price").value);
    const dishCategory = document.getElementById("dish-category").value;

    const category = menuCategories.find(
        item => item.name === dishCategory
    );

    if (!category) {
        adminMessage.textContent = "Please select a valid category.";
        return;
    }

    category.items.push([dishName, "₹" + dishPrice]);
    savedMenuItems.push({
    name: dishName,
    price: dishPrice,
    category: dishCategory
});

localStorage.setItem(
    "culinaryExtraMenuItems",
    JSON.stringify(savedMenuItems)
);
displayAdminOrders();
updateAdminSummary();
    const categorySection = [...document.querySelectorAll(".menu-category")]
        .find(section => section.querySelector("h3").textContent === dishCategory);

    const grid = categorySection.querySelector(".menu-category-grid");

    const card = document.createElement("div");
    card.className = "menu-card";

    const content = document.createElement("div");
    content.className = "menu-card-content";

    const heading = document.createElement("h3");
    heading.textContent = dishName;

    const price = document.createElement("span");
    price.className = "price";
    price.textContent = "₹" + dishPrice;

    const button = document.createElement("button");
    button.className = "add-to-cart-btn";
    button.dataset.name = dishName;
    button.dataset.price = dishPrice;
    button.textContent = "+ Add to Cart";

    content.append(heading, price, button);
    card.appendChild(content);
    grid.appendChild(card);

    adminMessage.textContent = "New dish added successfully!";

    addMenuForm.reset();
});
// Admin: Display Customer Orders

const adminOrders = document.getElementById("admin-orders");

function displayAdminOrders() {
    const orders = JSON.parse(
        localStorage.getItem("culinaryOrders")
    ) || [];

    adminOrders.innerHTML = "";

    if (orders.length === 0) {
        adminOrders.textContent = "No orders received yet.";
        return;
    }

    orders.forEach(order => {
        const orderCard = document.createElement("div");
        orderCard.className = "admin-order-card";

        const heading = document.createElement("h4");
        heading.textContent = "Order #" + order.id;

        const date = document.createElement("p");
        date.textContent = "Date: " + order.date;

        const items = document.createElement("p");
        items.textContent = "Items: " + order.items.map(
            item => `${item.name} × ${item.quantity}`
        ).join(", ");

        const total = document.createElement("p");
        total.textContent = "Total: ₹" + order.total;

        const status = document.createElement("select");

        ["Pending", "Preparing", "Completed"].forEach(optionText => {
            const option = document.createElement("option");
            option.value = optionText;
            option.textContent = optionText;
            status.appendChild(option);
        });

        status.value = order.status;

        status.addEventListener("change", function() {
            order.status = status.value;
            localStorage.setItem("culinaryOrders", JSON.stringify(orders));
        });
const deleteButton = document.createElement("button");
deleteButton.textContent = "Delete Order";
deleteButton.style.marginTop = "12px";
deleteButton.style.padding = "10px 15px";
deleteButton.style.background = "#9b4b35";
deleteButton.style.color = "white";
deleteButton.style.border = "none";
deleteButton.style.borderRadius = "6px";
deleteButton.style.cursor = "pointer";

deleteButton.addEventListener("click", function() {
    const updatedOrders = orders.filter(item => item.id !== order.id);

    localStorage.setItem(
        "culinaryOrders",
        JSON.stringify(updatedOrders)
    );

    displayAdminOrders();
    updateAdminSummary();
});
        orderCard.append(heading, date, items, total, status, deleteButton);
        adminOrders.appendChild(orderCard);
    });
}

displayAdminOrders();
// Admin: Display Customer Reservations

const adminReservations = document.getElementById("admin-reservations");

function displayAdminReservations() {
    const reservations = JSON.parse(
        localStorage.getItem("culinaryReservations")
    ) || [];

    adminReservations.innerHTML = "";

    if (reservations.length === 0) {
        adminReservations.textContent = "No reservations received yet.";
        return;
    }

    reservations.forEach(reservation => {
        const card = document.createElement("div");
        card.className = "admin-order-card";

        const heading = document.createElement("h4");
        heading.textContent = "Reservation #" + reservation.id;

        const name = document.createElement("p");
        name.textContent = "Customer: " + reservation.name;

        const phone = document.createElement("p");
        phone.textContent = "Phone: " + reservation.phone;

        const date = document.createElement("p");
        date.textContent = "Date: " + reservation.date;

        const time = document.createElement("p");
        time.textContent = "Time: " + reservation.time;

        const guests = document.createElement("p");
        guests.textContent = "Guests: " + reservation.guests;

        const status = document.createElement("select");

        ["Pending", "Confirmed", "Completed", "Cancelled"].forEach(optionText => {
            const option = document.createElement("option");
            option.value = optionText;
            option.textContent = optionText;
            status.appendChild(option);
        });

        status.value = reservation.status;

        status.addEventListener("change", function() {
            reservation.status = status.value;
            localStorage.setItem(
                "culinaryReservations",
                JSON.stringify(reservations)
            );
        });
const deleteButton = document.createElement("button");
deleteButton.textContent = "Delete Reservation";
deleteButton.style.marginTop = "12px";
deleteButton.style.padding = "10px 15px";
deleteButton.style.background = "#9b4b35";
deleteButton.style.color = "white";
deleteButton.style.border = "none";
deleteButton.style.borderRadius = "6px";
deleteButton.style.cursor = "pointer";

deleteButton.addEventListener("click", function() {
    const updatedReservations = reservations.filter(
        item => item.id !== reservation.id
    );

    localStorage.setItem(
        "culinaryReservations",
        JSON.stringify(updatedReservations)
    );

    displayAdminReservations();
    updateAdminSummary();
});

card.append(
    heading, name, phone, date, time, guests, status, deleteButton
);
        

        adminReservations.appendChild(card);
    });
}

displayAdminReservations();
// Admin Dashboard Summary

function updateAdminSummary() {
    const orders = JSON.parse(
        localStorage.getItem("culinaryOrders")
    ) || [];

    const reservations = JSON.parse(
        localStorage.getItem("culinaryReservations")
    ) || [];

    document.getElementById("total-orders").textContent =
        orders.length;

    document.getElementById("total-reservations").textContent =
        reservations.length;

    document.getElementById("pending-orders").textContent =
        orders.filter(order => order.status === "Pending").length;
}

updateAdminSummary();
// Demo Admin Login
const adminLoginForm = document.getElementById("admin-login-form");
const adminDashboard = document.getElementById("admin");

adminDashboard.style.display = "none";

adminLoginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("admin-username").value;
    const password = document.getElementById("admin-password").value;
    const message = document.getElementById("admin-login-message");

    if (username === "admin" && password === "12345") {
        adminDashboard.style.display = "block";
        message.textContent = "Login successful!";
        adminLoginForm.reset();
    } else {
        message.textContent = "Incorrect username or password.";
    }
});
// Demo Admin Logout
const adminLogoutBtn = document.getElementById("admin-logout-btn");

adminLogoutBtn.addEventListener("click", function() {
    adminDashboard.style.display = "none";
    adminLoginForm.reset();

    document.getElementById("admin-login-message").textContent =
        "You have been logged out successfully.";

    document.getElementById("admin-login").scrollIntoView({
        behavior: "smooth"
    });
});