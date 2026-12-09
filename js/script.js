// script.js - used on every page (menu, countdown, newsletter, FAQ, size finder, lookbook, contact form)

// ---------- Mobile menu ----------
function toggleMenu() {
    var header = document.getElementById("siteHeader");
    if (header.className == "open") {
        header.className = "";
    } else {
        header.className = "open";
    }
}

// ---------- Home page: drop countdown ----------
var timer;

function countdown() {
    var now = new Date();
    var drop = new Date(2026, 11, 20, 20, 0, 0);   // Dec 20, 2026 8:00 PM
    var diff = drop.getTime() - now.getTime();

    if (diff <= 0) {
        clearInterval(timer);
        document.getElementById("countdown").innerHTML = "The drop is live! Go to the Shop page.";
        return;
    }

    var totalSeconds = Math.floor(diff / 1000);
    var days = Math.floor(totalSeconds / 86400);
    var hours = Math.floor((totalSeconds % 86400) / 3600);
    var mins = Math.floor((totalSeconds % 3600) / 60);
    var secs = totalSeconds % 60;

    if (hours < 10) { hours = "0" + hours; }
    if (mins < 10) { mins = "0" + mins; }
    if (secs < 10) { secs = "0" + secs; }

    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("mins").innerHTML = mins;
    document.getElementById("secs").innerHTML = secs;
}

function startCountdown() {
    countdown();
    timer = setInterval('countdown()', 1000);
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ---------- Home page: newsletter ----------
function checkNewsletter() {
    var email = document.newsForm.newsEmail.value.trim();

    document.getElementById("newsError").style.display = "none";

    if (!isValidEmail(email)) {
        document.getElementById("newsError").style.display = "inline";
        document.getElementById("newsMessage").innerHTML = "";
        return false;
    }

    document.getElementById("newsMessage").innerHTML = "Thank you! We will email you before the next drop.";
    document.newsForm.newsEmail.value = "";
    return false;
}

// ---------- Lookbook page: show a bigger photo ----------
function showPhoto(src, caption) {
    document.getElementById("bigPhoto").src = src;
    document.getElementById("bigCaption").innerHTML = caption;
}

// ---------- Size Guide page: find my size ----------
function findSize() {
    var chest = parseInt(document.sizeForm.chest.value);
    var result = document.getElementById("sizeResult");

    if (document.sizeForm.chest.value == "") {
        result.innerHTML = "Please type in your chest size in centimeters.";
    } else if (chest < 84) {
        result.innerHTML = "You are smaller than our XS. XS will fit you oversized.";
    } else if (chest <= 89) {
        result.innerHTML = "Your size is XS.";
    } else if (chest <= 95) {
        result.innerHTML = "Your size is S.";
    } else if (chest <= 101) {
        result.innerHTML = "Your size is M.";
    } else if (chest <= 107) {
        result.innerHTML = "Your size is L.";
    } else if (chest <= 113) {
        result.innerHTML = "Your size is XL.";
    } else {
        result.innerHTML = "You are bigger than our XL. Please message us on Messenger.";
    }
}

// ---------- Size Guide page: FAQ show / hide ----------
function showAnswer(id) {
    var answer = document.getElementById(id);
    if (answer.style.display == "block") {
        answer.style.display = "none";
    } else {
        answer.style.display = "block";
    }
}

// ---------- Contact page: form validation ----------
function checkContact() {
    var valid = true;

    document.getElementById("nameError").style.display = "none";
    document.getElementById("emailError").style.display = "none";
    document.getElementById("messageError").style.display = "none";

    var name = document.contactForm.fullName.value.trim();
    if (name == "") {
        document.getElementById("nameError").style.display = "inline";
        valid = false;
    }

    var email = document.contactForm.email.value.trim();
    if (!isValidEmail(email)) {
        document.getElementById("emailError").style.display = "inline";
        valid = false;
    }

    if (document.contactForm.message.value.trim().length < 10) {
        document.getElementById("messageError").style.display = "inline";
        valid = false;
    }

    if (valid == true) {
        alert("Thank you, " + name + "! Your message was sent.");
        document.contactForm.reset();
    }
    return false;
}
