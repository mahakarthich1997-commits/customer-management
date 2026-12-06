
// ================= CUSTOMER DATA =================

let customers = JSON.parse(localStorage.getItem("customers")) || [
    {
        id: 1,
        name: "Arun Kumar",
        email: "arun@gmail.com",
        phone: "9876543210",
        city: "Chennai"
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        phone: "9876543211",
        city: "Coimbatore"
    }
];


// SAVE CUSTOMER DATA

function saveData() {
    localStorage.setItem("customers", JSON.stringify(customers));
}


// ================= PAGE NAVIGATION =================

function showPage(pageId, element) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.add("hidden");
    });

    let selectedPage = document.getElementById(pageId);

    if (!selectedPage) return;

    selectedPage.classList.remove("hidden");

    document.querySelectorAll(".sidebar nav a").forEach(link => {
        link.classList.remove("active");
    });

    if (element) {
        element.classList.add("active");
    }

    let titles = {
        dashboard: "Dashboard",
        customers: "Customers",
        add: "Add Customer",
        orders: "Orders",
        reports: "Reports",
        payments: "Payments"
    };

    document.getElementById("pageTitle").innerText =
        titles[pageId] || pageId;

    if (pageId === "customers") {
        displayCustomers();
    }

    if (pageId === "payments") {
        displayPayments();
    }
}


// ================= ADD CUSTOMER =================

let customerForm = document.getElementById("customerForm");

if (customerForm) {

    customerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let phone = document.getElementById("phone").value.trim();
        let address = document.getElementById("address").value.trim();
        let city = document.getElementById("city").value;

        if (!name || !email || !phone || !address || !city) {
            alert("Please fill all fields");
            return;
        }

        let newCustomer = {
            id: customers.length
                ? Math.max(...customers.map(c => c.id)) + 1
                : 1,
            name: name,
            email: email,
            phone: phone,
            address: address,
            city: city
        };

        customers.push(newCustomer);

        saveData();

        customerForm.reset();

        displayCustomers();
        updateDashboard();

        alert("Customer Added Successfully!");

        showPage("customers",
            document.querySelectorAll(".sidebar nav a")[1]
        );

    });

}


// ================= DISPLAY CUSTOMERS =================

function displayCustomers() {

    let table = document.getElementById("customerTable");

    if (!table) return;

    table.innerHTML = "";

    customers.forEach(customer => {

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${customer.id}</td>
            <td>${customer.name}</td>
            <td>${customer.email}</td>
            <td>${customer.phone}</td>
            <td>${customer.city}</td>
            <td>
                <button class="edit-btn"
                    onclick="editCustomer(${customer.id})">
                    Edit
                </button>

                <button class="delete-btn"
                    onclick="deleteCustomer(${customer.id})">
                    Delete
                </button>
            </td>
        `;

        table.appendChild(row);

    });

    updateDashboard();
}


// ================= DELETE CUSTOMER =================

function deleteCustomer(id) {

    if (confirm("Are you sure you want to delete?")) {

        customers = customers.filter(customer => customer.id !== id);

        saveData();

        displayCustomers();

        alert("Customer Deleted Successfully!");
    }
}


// ================= EDIT CUSTOMER =================

function editCustomer(id) {

    let customer = customers.find(item => item.id === id);

    if (!customer) return;

    let newName = prompt("Enter Customer Name", customer.name);

    if (newName === null || newName.trim() === "") return;

    let newEmail = prompt("Enter Email", customer.email);

    if (newEmail === null || newEmail.trim() === "") return;

    let newPhone = prompt("Enter Phone", customer.phone);

    if (newPhone === null || newPhone.trim() === "") return;

    let newCity = prompt("Enter City", customer.city);

    if (newCity === null || newCity.trim() === "") return;

    customer.name = newName.trim();
    customer.email = newEmail.trim();
    customer.phone = newPhone.trim();
    customer.city = newCity.trim();

    saveData();

    displayCustomers();

    alert("Customer Updated Successfully!");
}


// ================= SEARCH CUSTOMER =================

let searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("input", function() {

        let searchValue = searchInput.value.toLowerCase();

        let filteredCustomers = customers.filter(customer => {

            return customer.name.toLowerCase().includes(searchValue) ||
                   customer.email.toLowerCase().includes(searchValue) ||
                   customer.city.toLowerCase().includes(searchValue);

        });

        displayFilteredCustomers(filteredCustomers);

    });

}


function displayFilteredCustomers(data) {

    let table = document.getElementById("customerTable");

    if (!table) return;

    table.innerHTML = "";

    data.forEach(customer => {

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${customer.id}</td>
            <td>${customer.name}</td>
            <td>${customer.email}</td>
            <td>${customer.phone}</td>
            <td>${customer.city}</td>
            <td>
                <button class="edit-btn"
                    onclick="editCustomer(${customer.id})">
                    Edit
                </button>

                <button class="delete-btn"
                    onclick="deleteCustomer(${customer.id})">
                    Delete
                </button>
            </td>
        `;

        table.appendChild(row);

    });

}


// ================= DASHBOARD UPDATE =================

function updateDashboard() {

    let cards = document.querySelectorAll(
        "#dashboard .stat-card h1"
    );

    if (cards.length >= 3) {

        cards[0].innerText = customers.length;
        cards[1].innerText = customers.length;
        cards[2].innerText = customers.length;

    }
}


// ================= PAYMENT DATA =================

let payments = JSON.parse(localStorage.getItem("payments")) || [];


// SAVE PAYMENT DATA

function savePayments() {

    localStorage.setItem("payments", JSON.stringify(payments));

}


// ================= ADD PAYMENT =================

let paymentForm = document.getElementById("paymentForm");

if (paymentForm) {

    paymentForm.addEventListener("submit", function(e) {

        e.preventDefault();

        let customer = document.getElementById("customerName").value.trim();
        let order = document.getElementById("orderId").value.trim();
        let total = Number(document.getElementById("totalAmount").value);
        let paid = Number(document.getElementById("paidAmount").value);
        let method = document.getElementById("paymentMethod").value;
        let date = document.getElementById("paymentDate").value;

        if (!customer || !order || !method || !date) {
            alert("Please fill all fields");
            return;
        }

        if (total <= 0 || paid < 0 || paid > total) {
            alert("Please enter valid amount");
            return;
        }

        let newPayment = {
            id: "PAY" + Date.now(),
            customer: customer,
            order: order,
            total: total,
            paid: paid,
            pending: total - paid,
            method: method,
            date: date
        };

        payments.push(newPayment);

        savePayments();

        displayPayments();

        paymentForm.reset();

        alert("Payment Added Successfully!");

    });

}


// ================= DISPLAY PAYMENTS =================

function displayPayments() {

    let table = document.getElementById("paymentTable");

    if (!table) return;

    table.innerHTML = "";

    payments.forEach((p, index) => {

        let pending = p.total - p.paid;

        let status = pending === 0
            ? "Paid"
            : p.paid === 0
            ? "Pending"
            : "Partial";

        table.innerHTML += `
            <tr>
                <td>${p.id}</td>
                <td>${p.customer}</td>
                <td>${p.order}</td>
                <td>₹${p.total}</td>
                <td>₹${p.paid}</td>
                <td>₹${pending}</td>
                <td>${p.method || "-"}</td>
                <td>${p.date || "-"}</td>
                <td>${status}</td>
                <td>
                    <button class="delete-btn"
                        onclick="deletePayment(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

    });

    updateSummary();

}


// ================= DELETE PAYMENT =================

function deletePayment(index) {

    if (confirm("Are you sure you want to delete this payment?")) {

        payments.splice(index, 1);

        savePayments();

        displayPayments();

        alert("Payment Deleted Successfully!");

    }

}


// ================= PAYMENT SUMMARY =================

function updateSummary() {

    let total = 0;
    let paid = 0;
    let pending = 0;

    payments.forEach(p => {

        total += p.total;
        paid += p.paid;
        pending += p.total - p.paid;

    });

    let cards = document.querySelectorAll(
        "#payments .stat-card h1"
    );

    if (cards.length >= 3) {

        cards[0].innerText = "₹" + total;
        cards[1].innerText = "₹" + paid;
        cards[2].innerText = "₹" + pending;

    }

}


// ================= LOGIN =================

let loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(e) {

        e.preventDefault();

        let username = document.getElementById("username").value.trim();
        let password = document.getElementById("password").value;

        if (username === "admin" && password === "1234") {

            sessionStorage.setItem("login", "true");

            document.getElementById("loginPage").style.display = "none";
            document.getElementById("appContent").style.display = "block";

        } else {

            document.getElementById("loginError").innerText =
                "Invalid Username or Password";

        }

    });

}


// ================= LOGOUT =================

function logout() {

    sessionStorage.removeItem("login");

    document.getElementById("appContent").style.display = "none";
    document.getElementById("loginPage").style.display = "flex";

}


// ================= PAGE REFRESH CHECK =================

if (sessionStorage.getItem("login") === "true") {

    document.getElementById("loginPage").style.display = "none";
    document.getElementById("appContent").style.display = "block";

}


// ================= INITIAL DISPLAY =================

displayCustomers();
displayPayments();
updateDashboard();
