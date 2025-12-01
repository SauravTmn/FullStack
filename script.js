// ===== MOBILE MENU =====
const menuButton = document.getElementById("menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", function () {
    // Toggle the menu visibility
    navLinks.classList.toggle("open");

    // Check if it's open
    const isOpen = navLinks.classList.contains("open");

    // Update button text + accessibility
    if (isOpen) {
        menuButton.textContent = "✕"; 
        menuButton.setAttribute("aria-expanded", "true");
    } else {
        menuButton.textContent = "☰";
        menuButton.setAttribute("aria-expanded", "false");
    }
});
