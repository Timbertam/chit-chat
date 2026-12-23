// Slides #topbar up after 3 seconds of no interaction.
// It comes back when you scroll up, move the mouse to the top of the screen, or focus the search box.
// Load it after nav.js.
(() => {
  const HIDE_AFTER_MS = 3000;
  const TOP_ZONE_PX = 40;

  const bar = document.getElementById("topbar");
  const field = document.getElementById("search");
  let hideTimer;
  let lastScrollY = window.scrollY;

function scheduleHide() {
  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => {
    if (window.scrollY < 1) return scheduleHide();   // at the very top: stay, check again later
    // never hide while the mouse is on the bar or the search box is in use
    const busy = bar.matches(":hover") || document.activeElement === field;
    if (!busy) bar.classList.add("tucked");
  }, HIDE_AFTER_MS);
}

  function showBar() {
    bar.classList.remove("tucked");
    scheduleHide();
  }

  bar.addEventListener("mouseleave", scheduleHide);
  bar.addEventListener("focusin", showBar);
  field.addEventListener("blur", scheduleHide);

  document.addEventListener("mousemove", e => {
    if (e.clientY < TOP_ZONE_PX) showBar();
  });

  window.addEventListener("scroll", () => {
    if (window.scrollY < lastScrollY) showBar();   // scrolling up
    lastScrollY = window.scrollY;
  });

  showBar();
})();
