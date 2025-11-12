document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement;

  // Select all dark mode toggle buttons (desktop + mobile)
  const toggleBtns = document.querySelectorAll("#darkModeToggle, #darkModeToggleMobile");

  // Load and apply saved theme
  if (localStorage.getItem("theme") === "dark") {
    html.classList.add("dark");
  } else {
    html.classList.remove("dark");
  }

  // Add click event to every toggle button
  toggleBtns.forEach((btn) => {
    if (!btn) return; // safety check
    btn.addEventListener("click", () => {
      html.classList.toggle("dark");

      // Save theme preference
      if (html.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
      } else {
        localStorage.setItem("theme", "light");
      }
    });
  });
});
s