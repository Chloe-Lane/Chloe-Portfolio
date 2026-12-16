(() => {
  const root = document.documentElement;
  const preference = window.matchMedia("(prefers-color-scheme: dark)");
  const storageKey = "chloe-portfolio-theme";
  let chosenTheme;

  try {
    const savedTheme = localStorage.getItem(storageKey);
    if (savedTheme === "dark" || savedTheme === "light") chosenTheme = savedTheme;
  } catch {
    // The switch can still work on this page when storage is unavailable.
  }

  function applyTheme() {
    root.dataset.theme = chosenTheme ?? (preference.matches ? "dark" : "light");
  }

  applyTheme();

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".theme-toggle");
    const themeColor = document.querySelector('meta[name="theme-color"]');

    function syncControls() {
      toggle.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
      themeColor.content = getComputedStyle(root).getPropertyValue("--background").trim();
    }

    syncControls();
    toggle.hidden = false;
    toggle.addEventListener("click", () => {
      chosenTheme = root.dataset.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(storageKey, chosenTheme);
      } catch {
        // The chosen theme remains active for this page.
      }
      applyTheme();
      syncControls();
    });

    preference.addEventListener("change", () => {
      if (chosenTheme) return;
      applyTheme();
      syncControls();
    });
  }, { once: true });
})();
