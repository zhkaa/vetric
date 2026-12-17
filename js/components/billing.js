// Monthly / yearly prices.
(() => {
  const options = document.querySelectorAll("[data-billing]");
  const prices = document.querySelectorAll("[data-monthly]");

  options.forEach((option) => {
    option.addEventListener("click", () => {
      options.forEach((item) => item.setAttribute("aria-pressed", String(item === option)));
      prices.forEach((price) => {
        price.textContent = price.dataset[option.dataset.billing];
      });
    });
  });
})();
