const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");

menuIcon.addEventListener("click", (e) => {
    e.stopPropagation();
    navbar.classList.toggle("active");
    document.body.classList.toggle("menu-open");
});

document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
        document.body.classList.remove("menu-open");
    });
});

document.addEventListener("click", (e) => {
    if (!navbar.contains(e.target) && !menuIcon.contains(e.target)) {
        navbar.classList.remove("active");
        document.body.classList.remove("menu-open");
    }
});