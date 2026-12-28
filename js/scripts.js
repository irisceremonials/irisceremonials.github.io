// Menu bar on phones and tablets: it scrolls away with the first photo instead of passing over
// the faces. Further down the page it comes back when scrolling up.
document.addEventListener("DOMContentLoaded", () => {
  const bar = document.querySelector(".site-header");
  const menu = document.getElementById("menu");
  const photo = document.querySelector("main > section");
  const touch = window.matchMedia("(max-width: 767.98px), (hover: none)");
  let last = 0;

  const move = (offset, slide) => {
    bar.classList.toggle("is-sliding", slide);
    bar.style.transform = offset ? `translateY(${-offset}px)` : "";
  };

  const update = () => {
    const y = Math.max(0, window.scrollY);
    const height = bar.offsetHeight;
    if (!touch.matches || menu.classList.contains("show") || menu.classList.contains("collapsing")) {
      move(0, false);
    } else if (y < photo.offsetTop + photo.offsetHeight) {
      move(Math.min(y, height), y > height);
    } else if (Math.abs(y - last) > 4) {
      move(y < last ? 0 : height, true);
    }
    last = y;
  };

  window.addEventListener("scroll", update, { passive: true });
  touch.addEventListener("change", update);
  menu.addEventListener("hidden.bs.collapse", update);
  bar.addEventListener("focusin", () => move(0, true));
  update();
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
