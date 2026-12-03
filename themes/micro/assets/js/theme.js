const toggle = document.querySelector(".theme-toggle");

if (toggle) {
  const root = document.documentElement;
  const label = toggle.querySelector(".theme-toggle-label");

  const updateToggle = () => {
    const isDark = root.dataset.theme === "dark";
    toggle.setAttribute("aria-pressed", String(isDark));
    toggle.setAttribute("aria-label", `切換為${isDark ? "淺色" : "深色"}主題`);
    label.textContent = isDark ? "淺色" : "深色";
  };

  updateToggle();
  toggle.addEventListener("click", () => {
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // The selected theme remains active for this page view.
    }
    updateToggle();
  });
}
