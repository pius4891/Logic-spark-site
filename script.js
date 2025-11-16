// Select all buttons and pages
function showPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll(".page");
    pages.forEach(page => page.classList.remove("active"));

    // Show selected page
    const activePage = document.getElementById(pageId);
    if (activePage) {
        activePage.classList.add("active");
        window.scrollTo(0, 0); // Scroll to top for cleaner navigation
    }

    // Update active button style
    const buttons = document.querySelectorAll("nav button");
    buttons.forEach(btn => btn.classList.remove("active-link"));

    const targetButton = Array.from(buttons).find(btn => 
        btn.getAttribute("onclick").includes(pageId)
    );

    if (targetButton) {
        targetButton.classList.add("active-link");
    }
}

// Default page load
document.addEventListener("DOMContentLoaded", () => {
    showPage("home");
});
