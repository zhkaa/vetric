// Globe menu: language label and colour theme. The theme is remembered.
(() => {
  const toggle = document.querySelector("[data-settings-toggle]");
  const panel = document.querySelector("[data-settings-panel]");
  const options = document.querySelectorAll("[data-theme-option]");
  const root = document.documentElement;

  const open = (state) => {
    panel.classList.toggle("is-open", state);
    toggle.setAttribute("aria-expanded", String(state));
  };

  const mark = () => {
    options.forEach((option) => {
      option.setAttribute("aria-pressed", String(option.dataset.themeOption === root.dataset.theme));
    });
  };

  toggle.addEventListener("click", () => open(!panel.classList.contains("is-open")));

  options.forEach((option) => {
    option.addEventListener("click", () => {
      root.dataset.theme = option.dataset.themeOption;
      try {
        localStorage.setItem("theme", root.dataset.theme);
      } catch {
        // Storage can be blocked; the theme still changes for this visit.
      }
      mark();
    });
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest("[data-settings]")) open(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && panel.classList.contains("is-open")) {
      open(false);
      toggle.focus();
    }
  });

  mark();
})();
