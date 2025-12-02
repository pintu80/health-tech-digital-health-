const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// Toggle mobile menu
menuBtn.addEventListener("click", () => {
    if (navLinks.style.right === "0px") {
        navLinks.style.right = "-100%";
    } else {
        navLinks.style.right = "0px";
    }
});

// Smooth scroll
document.querySelectorAll("a[href^='#']").forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});