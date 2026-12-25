const toggle = document.querySelector(".theme-toggle");

if (toggle) {
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');

  const updateToggle = () => {
    const next = root.dataset.theme === "dark" ? "淺色" : "深色";
    toggle.textContent = next;
    toggle.setAttribute("aria-label", `切換為${next}主題`);
    themeColor.content = getComputedStyle(root).getPropertyValue("--paper").trim();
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
