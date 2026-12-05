(() => {
  "use strict";

  const key = "2dsketcher.guide.theme";
  const system = matchMedia("(prefers-color-scheme: dark)");
  const themeColor = document.querySelector('meta[name="theme-color"]');
  let preference;
  let picker;

  try { preference = localStorage.getItem(key); } catch { /* Storage can be unavailable when opened as a file. */ }

  function applyTheme() {
    const theme = preference === "light" || preference === "dark"
      ? preference
      : (system.matches ? "dark" : "light");
    document.documentElement.dataset.theme = theme;
    themeColor.content = theme === "dark" ? "#15181e" : "#ffffff";
    if (picker) {
      for (const button of picker.children) {
        button.setAttribute("aria-pressed", String(button.dataset.theme === theme));
      }
    }
  }
  applyTheme();
  system.addEventListener("change", applyTheme);
  window.addEventListener("storage", event => {
    if (event.key !== key && event.key !== null) return;
    preference = event.newValue;
    applyTheme();
  });
  document.addEventListener("DOMContentLoaded", () => {
    picker = document.querySelector(".theme-picker");
    picker.addEventListener("click", event => {
      const button = event.target.closest("button");
      if (!button) return;
      preference = button.dataset.theme;
      applyTheme();
      try { localStorage.setItem(key, preference); } catch { /* The current page still uses the selection. */ }
    });
    applyTheme();
    picker.hidden = false;
  });
})();
