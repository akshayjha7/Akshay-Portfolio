let a = ["Hi, I'm Akshay Jha", "Welcome to my Portfolio!"];

let b = document.getElementById("intro");

let index = 0;

setInterval(function() {
    b.textContent = a[index];

    index++;

    if (index === a.length) {
        index = 0;
    }

}, 1000);

const menuBtn = document.getElementById("menu-btn");
const navMenu = document.querySelector("nav ul");

menuBtn.addEventListener("click", function(event) {
    event.stopPropagation();
    navMenu.classList.toggle("active");
});

document.addEventListener("click", function(event) {
    if (!navMenu.contains(event.target) && !menuBtn.contains(event.target)) {
        navMenu.classList.remove("active");
    }
});