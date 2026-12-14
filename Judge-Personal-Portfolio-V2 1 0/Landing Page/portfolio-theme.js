(() => {
  const toggles = document.querySelectorAll("[data-theme-toggle]");
  const savedTheme = localStorage.getItem("jt-theme");
  const setTheme = (theme) => {
    if (theme === "light") {
      document.documentElement.dataset.theme = "light";
    } else {
      document.documentElement.removeAttribute("data-theme");
    }

    toggles.forEach((toggle) => {
      const icon = toggle.querySelector("i");
      const label = theme === "light" ? "Switch to dark mode" : "Switch to light mode";
      icon.className = theme === "light" ? "fas fa-moon" : "fas fa-sun";
      toggle.setAttribute("aria-label", label);
      toggle.setAttribute("title", label);
      toggle.setAttribute("aria-pressed", String(theme === "light"));
    });
  };

  setTheme(savedTheme === "light" ? "light" : "dark");

  toggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
      localStorage.setItem("jt-theme", nextTheme);
      setTheme(nextTheme);
    });
  });
})();
