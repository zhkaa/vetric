// Running rows: the group is doubled so that the loop has no seam.
(() => {
  document.querySelectorAll("[data-marquee]").forEach((track) => {
    const copy = track.firstElementChild.cloneNode(true);
    copy.setAttribute("aria-hidden", "true");
    track.append(copy);
    track.classList.add("is-running");
  });
})();
