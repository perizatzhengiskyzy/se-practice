document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      if (!name || !email.includes("@") || !message) {
        status.textContent = "Please fill in all fields with a valid email address.";
        return;
      }

      status.textContent = `Thank you, ${name}! Your message has been validated.`;
      form.reset();
    });
  }
});