document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement;
  const toggleBtns = document.querySelectorAll("#darkModeToggle, #darkModeToggleMobile");

  // Load saved theme
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    html.classList.add("dark");
  } else {
    html.classList.remove("dark");
  }

  // Apply listener to all toggle buttons
  toggleBtns.forEach(btn => {
    if (!btn) return;
    btn.addEventListener("click", () => {
      html.classList.toggle("dark");

      // Save user choice
      if (html.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
      } else {
        localStorage.setItem("theme", "light");
      }
    });
  });
});
