// Smooth scroll

document.querySelectorAll("nav a").forEach(link => {

link.addEventListener("click", function(e){

e.preventDefault();

const target = document.querySelector(this.getAttribute("href"));

target.scrollIntoView({
behavior:"smooth"
});

});

});


// Form message

document.querySelector("form").addEventListener("submit",function(e){

e.preventDefault();

alert("Thank you! We will contact you soon.");

});


// Mobile menu toggle

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

menuToggle.addEventListener("click", () => {

navMenu.classList.toggle("active");

});


// Close menu after clicking

document.querySelectorAll(".nav-menu a").forEach(link => {

link.addEventListener("click", () => {

navMenu.classList.remove("active");

});

});