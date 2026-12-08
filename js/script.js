// ==========================================================
// script.js - checks the contact form before sending it
// ==========================================================

// 1. Find the form on the page (by its id)
const form = document.getElementById("contact-form");

// 2. Run the function "checkForm" when the visitor clicks "Send"
form.addEventListener("submit", checkForm);

// 3. The function that checks the three fields
function checkForm(event) {
  // Stop the browser from reloading the page
  event.preventDefault();

  // Read what the visitor typed (trim removes extra spaces)
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // The paragraph where we show the result
  const output = document.getElementById("form-message");

  // Check each field, one at a time
  if (name === "") {
    output.textContent = "Please write your name.";
  } else if (!email.includes("@") || !email.includes(".")) {
    output.textContent = "Please write a valid e-mail address.";
  } else if (message.length < 10) {
    output.textContent = "Please write a message (at least 10 characters).";
  } else {
    // Everything is fine: open the visitor's e-mail app with the text ready
    output.textContent = "Thank you, " + name + "! Your e-mail app will open now.";
    window.location.href =
      "mailto:isabella.finholdt@gmail.com" +
      "?subject=" + encodeURIComponent("Contact from website - " + name) +
      "&body=" + encodeURIComponent(message + "\n\nFrom: " + email);
  }
}
