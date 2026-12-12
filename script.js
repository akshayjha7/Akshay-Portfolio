//auto change heading text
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

//hamburger button functionality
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

const navLinks = document.querySelectorAll("nav ul a");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        navMenu.classList.remove("active");
    });
});

//light and dark mode functionality
const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeBtn.textContent = "Dark Mode";
    } else {
        themeBtn.textContent = "Light Mode";
    }

});

//contact form functionality
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Your message has been submitted successfully!");

    contactForm.reset();
});