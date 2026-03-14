document.querySelectorAll("nav a").forEach(link => {

link.addEventListener("click", function(e){

e.preventDefault();

const target = document.querySelector(this.getAttribute("href"));

target.scrollIntoView({
behavior:"smooth"
});

});

});


document.querySelector("form").addEventListener("submit",function(e){

e.preventDefault();

alert("Thank you! We will contact you soon.");

});