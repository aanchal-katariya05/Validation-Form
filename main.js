const form = document.querySelector("form");

const nameInput = document.querySelector('input[type="text"]');
const phoneInput = document.querySelector('input[type="tel"]');
const emailInput = document.querySelector('input[type="email"]');
const messageInput = document.querySelector("textarea");

// Error Message Elements
const nameError = document.createElement("span");
const phoneError = document.createElement("span");
const emailError = document.createElement("span");
const messageError = document.createElement("span");

nameInput.parentElement.appendChild(nameError);
phoneInput.parentElement.appendChild(phoneError);
emailInput.parentElement.appendChild(emailError);
messageInput.parentElement.appendChild(messageError);

[nameError, phoneError, emailError, messageError].forEach(error => {
    error.style.color = "red";
    error.style.fontSize = "13px";
    error.style.display = "block";
    error.style.marginTop = "5px";
});

// Name Validation
function validateName() {
    const name = nameInput.value.trim();

    if (name === "") {
        nameError.textContent = "Name is required";
        return false;
    }

    if (!/^[A-Za-z ]+$/.test(name)) {
        nameError.textContent = "Only letters are allowed";
        return false;
    }

    if (name.length < 3) {
        nameError.textContent = "Minimum 3 characters required";
        return false;
    }

    nameError.textContent = "";
    return true;
}

// Phone Validation
function validatePhone() {
    const phone = phoneInput.value.trim();

    if (phone === "") {
        phoneError.textContent = "Phone number is required";
        return false;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        phoneError.textContent = "Enter a valid 10-digit number";
        return false;
    }

    phoneError.textContent = "";
    return true;
}

// Email Validation
function validateEmail() {
    const email = emailInput.value.trim();

    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        emailError.textContent = "Email is required";
        return false;
    }

    if (!pattern.test(email)) {
        emailError.textContent = "Invalid email address";
        return false;
    }

    emailError.textContent = "";
    return true;
}

// Message Validation
function validateMessage() {
    const message = messageInput.value.trim();

    if (message.length < 20) {
        messageError.textContent = `Minimum 20 characters required (${20 - message.length} left)`;
        return false;
    }

    messageError.textContent = "";
    return true;
}

// Live Validation
nameInput.addEventListener("keyup", validateName);
phoneInput.addEventListener("keyup", validatePhone);
emailInput.addEventListener("keyup", validateEmail);
messageInput.addEventListener("keyup", validateMessage);

// Submit
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const valid =
        validateName() &&
        validatePhone() &&
        validateEmail() &&
        validateMessage();

    if (valid) {
        alert("Form submitted successfully!");
        form.reset();
    }
});