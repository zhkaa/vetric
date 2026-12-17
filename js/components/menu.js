// Mobile menu.
(() => {
  const burger = document.querySelector("[data-burger]");
  const menu = document.querySelector("[data-menu]");
  if (!burger || !menu) return;

  const toggle = (open) => {
    menu.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };

  burger.addEventListener("click", () => toggle(!menu.classList.contains("is-open")));

  document.addEventListener("click", (event) => {
    const inside = event.target.closest(".header");
    const link = menu.contains(event.target) && event.target.closest("a");
    if (!inside || link) toggle(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) {
      toggle(false);
      burger.focus();
    }
  });
})();
