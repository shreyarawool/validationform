document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Stop form submission

    // Get values
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    // Error fields
    let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");
    let messageError = document.getElementById("messageError");
    let successMessage = document.getElementById("successMessage");

    // Clear old messages
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    successMessage.textContent = "";

    let valid = true;

    // Validate Name
    if (name === "") {
        nameError.textContent = "Name cannot be empty";
        valid = false;
    }

    // Validate Email using regex
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        emailError.textContent = "Enter a valid email address";
        valid = false;
    }

    // Validate Message
    if (message === "") {
        messageError.textContent = "Message cannot be empty";
        valid = false;
    }

    // If everything is valid
    if (valid) {
        successMessage.textContent = "Form submitted successfully!";
    }
});