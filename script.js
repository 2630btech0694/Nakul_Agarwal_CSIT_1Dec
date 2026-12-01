
// Show or hide additional information

function toggleInfo() {
    const moreInfo = document.getElementById("more-info");
    const button = document.getElementById("toggle-btn");

    if (moreInfo.hidden) {
        moreInfo.hidden = false;
        button.textContent = "Read Less";
        button.setAttribute("aria-expanded", "true");
    } else {
        moreInfo.hidden = true;
        button.textContent = "Read More";
        button.setAttribute("aria-expanded", "false");
    }
}


// Contact Form Validation

const form = document.getElementById("contact-form");

form.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get input values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const status = document.getElementById("form-status");

    // Email validation pattern
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Validate empty fields
    if (name === "" || email === "" || message === "") {
        status.textContent = "Please fill in all the fields.";
        status.className = "error";
        return;
    }

    // Validate name
    if (name.length < 2) {
        status.textContent = "Please enter a valid name.";
        status.className = "error";
        return;
    }

    // Validate email
    if (!emailPattern.test(email)) {
        status.textContent = "Please enter a valid email address.";
        status.className = "error";
        return;
    }

    // Validate message
    if (message.length < 10) {
        status.textContent =
            "Message must contain at least 10 characters.";
        status.className = "error";
        return;
    }

    // Successful submission confirmation
    status.textContent =
        "Thank you, " + name + "! Your form has been submitted successfully.";

    status.className = "success";

    // Display confirmation alert
    alert("Form submitted successfully!");

    // Clear all input fields
    form.reset();
});
