// Contact form, sent through the service set in data-endpoint in contact.html (see README.md).
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const status = form.querySelector(".form-status");
  const button = form.querySelector("button[type=submit]");

  const say = (text, isError = false) => {
    status.textContent = text;
    status.classList.toggle("is-error", isError);
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    say("");
    form.classList.add("was-validated");
    if (!form.checkValidity()) {
      form.querySelector(":invalid").focus();
      return;
    }
    button.disabled = true;
    try {
      const response = await fetch(form.dataset.endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message);
      form.reset();
      form.classList.remove("was-validated");
      say(form.dataset.sent);
    } catch {
      say(form.dataset.failed, true);
    } finally {
      button.disabled = false;
    }
  });
});
