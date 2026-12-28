// Menu bar on phones and tablets: it hides when scrolling down and comes back as soon as
// the page scrolls up. It always shows when the page is opened or reloaded.
document.addEventListener("DOMContentLoaded", () => {
  const bar = document.querySelector(".site-header");
  const menu = document.getElementById("menu");
  const touch = window.matchMedia("(max-width: 767.98px), (hover: none)");
  const show = () => bar.classList.remove("is-hidden");
  let last = 0;
  let userScrolled = false; // false while the browser itself restores the scroll position

  const update = () => {
    // Ignore the bounce past the top and bottom of the page
    const end = document.documentElement.scrollHeight - window.innerHeight;
    const y = Math.min(Math.max(0, window.scrollY), end);
    const menuOpen = menu.matches(".show, .collapsing");
    if (!touch.matches || !userScrolled || menuOpen || y < 5) show();
    else if (Math.abs(y - last) < 5) return;
    else bar.classList.toggle("is-hidden", y > last);
    last = y;
  };

  window.addEventListener("scroll", update, { passive: true });
  for (const gesture of ["touchmove", "wheel", "keydown", "mousedown"]) {
    window.addEventListener(gesture, () => { userScrolled = true; }, { passive: true });
  }
  window.addEventListener("pageshow", () => {
    userScrolled = false;
    last = window.scrollY;
    show();
  });
  touch.addEventListener("change", update);
  bar.addEventListener("focusin", show);
});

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
