// shop.js - Shop page: filters, cart and checkout

// The cart is two arrays: one for the item names and one for the prices
var cartNames = new Array();
var cartPrices = new Array();

// ---------- Filters ----------
function filterProducts() {
    var category = document.getElementById("categoryFilter").value;
    var size = document.getElementById("sizeFilter").value;
    var cards = document.getElementsByTagName("article");
    var count = 0;

    for (var i = 0; i < cards.length; i++) {
        var show = true;

        // the id of each card starts with its category, like "tee-1" or "cap-2"
        if (category != "all" && cards[i].id.substring(0, category.length) != category) {
            show = false;
        }
        // the class of each card says if it is "clothes" or "onesize"
        if (size != "all" && cards[i].className != "product-card " + size) {
            show = false;
        }

        if (show == true) {
            cards[i].style.display = "block";
            count++;
        } else {
            cards[i].style.display = "none";
        }
    }

    document.getElementById("resultCount").innerHTML = "Showing " + count + " of " + cards.length + " products";
    if (count == 0) {
        document.getElementById("noResults").style.display = "block";
    } else {
        document.getElementById("noResults").style.display = "none";
    }
}

// ---------- Cart ----------
function addToCart(name, price, sizeId) {
    var size = document.getElementById(sizeId).value;
    cartNames.push(name + " (" + size + ")");
    cartPrices.push(price);
    document.getElementById("addedMessage").innerHTML = name + " (" + size + ") was added to your cart.";
    showCart();
}

function showCart() {
    var rows = "";
    var subtotal = 0;

    for (var i = 0; i < cartNames.length; i++) {
        rows += "<tr><td>" + cartNames[i] + "</td><td>\u20B1" + cartPrices[i] + "</td></tr>";
        subtotal += cartPrices[i];
    }
    if (cartNames.length == 0) {
        rows = "<tr><td colspan='2'>Your cart is empty.</td></tr>";
    }

    var shipping = 0;
    if (subtotal > 0 && subtotal < 2000) {
        shipping = 100;
    }

    document.getElementById("cartList").innerHTML = rows;
    document.getElementById("cartCount").innerHTML = cartNames.length;
    document.getElementById("subtotal").innerHTML = "\u20B1" + subtotal;
    document.getElementById("shipping").innerHTML = "\u20B1" + shipping;
    document.getElementById("total").innerHTML = "\u20B1" + (subtotal + shipping);
}

function removeLast() {
    if (cartNames.length == 0) {
        alert("Your cart is already empty.");
    } else {
        cartNames.pop();
        cartPrices.pop();
        showCart();
    }
}

function clearCart() {
    if (confirm("Are you sure you want to clear your cart?")) {
        cartNames = new Array();
        cartPrices = new Array();
        showCart();
    }
}

// ---------- Checkout ----------
function showPayment(method) {
    var info = document.getElementById("payInfo");
    info.style.display = "block";

    switch (method) {
        case "GCash":
            info.innerHTML = "Send the total to GCash 0917 000 0000 (Sprikitik Clothing Co.) and keep your screenshot. This is only a demo.";
            break;
        case "Maya":
            info.innerHTML = "Send the total to Maya 0918 000 0000 (Sprikitik Clothing Co.) and keep your screenshot. This is only a demo.";
            break;
        default:
            info.innerHTML = "Pay the rider in cash when your order arrives.";
    }
}

function checkOrder() {
    var valid = true;

    if (cartNames.length == 0) {
        alert("Your cart is empty. Please add something first!");
        return false;
    }

    // hide the old errors first
    var errors = document.getElementsByTagName("span");
    for (var i = 0; i < errors.length; i++) {
        if (errors[i].className == "error") {
            errors[i].style.display = "none";
        }
    }

    if (document.orderForm.fullName.value.trim() == "") {
        document.getElementById("nameError").style.display = "inline";
        valid = false;
    }

    var mobile = document.orderForm.mobile.value.trim();
    if (!/^09\d{9}$/.test(mobile)) {
        document.getElementById("mobileError").style.display = "inline";
        valid = false;
    }

    var email = document.orderForm.email.value.trim();
    if (!isValidEmail(email)) {
        document.getElementById("emailError").style.display = "inline";
        valid = false;
    }

    if (document.orderForm.address.value.trim() == "") {
        document.getElementById("addressError").style.display = "inline";
        valid = false;
    }

    if (document.orderForm.city.value.trim() == "") {
        document.getElementById("cityError").style.display = "inline";
        valid = false;
    }

    // find which payment method is selected
    var payment = "";
    var radios = document.getElementsByName("payment");
    for (var j = 0; j < radios.length; j++) {
        if (radios[j].checked) {
            payment = radios[j].value;
        }
    }
    if (payment == "") {
        document.getElementById("paymentError").style.display = "inline";
        valid = false;
    }

    if (valid == true) {
        var orderNumber = "SPK-" + (Math.floor(Math.random() * 9000) + 1000);
        var total = document.getElementById("total").innerHTML;

        var orderDone = document.getElementById("orderDone");
        orderDone.style.display = "block";
        orderDone.textContent = "";

        var heading = document.createElement("h3");
        heading.textContent = "Order placed!";
        orderDone.appendChild(heading);

        var thankYou = document.createElement("p");
        thankYou.textContent = "Thank you, " + document.orderForm.fullName.value.trim() +
            ". Your order number is " + orderNumber + ".";
        orderDone.appendChild(thankYou);

        var paymentSummary = document.createElement("p");
        paymentSummary.textContent = "Payment: " + payment + " | Total: " + total;
        orderDone.appendChild(paymentSummary);

        var demoNote = document.createElement("p");
        demoNote.textContent = "This is a school project, so no real order was made.";
        orderDone.appendChild(demoNote);
        alert("Thank you! Your order " + orderNumber + " was placed.");

        cartNames = new Array();
        cartPrices = new Array();
        showCart();
        document.orderForm.reset();
        document.getElementById("payInfo").style.display = "none";
    }
    return false;
}
