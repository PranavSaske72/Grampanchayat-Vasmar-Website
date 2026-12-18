
// SELECT ELEMENTS

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

const dropdownBtn = document.getElementById("dropdownBtn");
const dropdown = document.querySelector(".dropdown");


// MOBILE NAVIGATION

menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("active");

    menuToggle.textContent =
        navMenu.classList.contains("active") ? "✕" : "☰";

});


// MOBILE DROPDOWN

dropdownBtn.addEventListener("click", function () {

    if (window.innerWidth <= 760) {
        dropdown.classList.toggle("open");
    }

});


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-menu a").forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("active");
        dropdown.classList.remove("open");

        menuToggle.textContent = "☰";

    });

});


// CONSOLE MESSAGE

console.log("Vasmar Gram Panchayat website is running!");


// CONTACT FORM DEMO

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("formMessage").textContent =
      " ";

    contactForm.reset();
  });
}


// AUTOMATIC COPYRIGHT YEAR

const yearElement = document.getElementById("currentYear");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
