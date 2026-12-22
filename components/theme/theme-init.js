export const themeInitScript = `(() => {
  try {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    document.documentElement.dataset.theme = savedTheme === "dark" ? "dark" : "light";
  } catch {
    document.documentElement.dataset.theme = "light";
  }
})();`;
