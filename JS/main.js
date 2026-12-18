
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





// AUTOMATIC COPYRIGHT YEAR

const yearElement = document.getElementById("currentYear");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const form = document.getElementById("contactForm");

if (form) {

    const form = document.getElementById("contactForm");

    if (form);

    form.addEventListener("submit", async (e) => {

        e.preventDefault();

        const message = document.getElementById("formMessage");
        const button = form.querySelector('button[type="submit"]');

        button.disabled = true;
        button.textContent = "Submitting...";

        const submission = {
            name: document.getElementById("visitorName").value.trim(),
            email: document.getElementById("visitorEmail").value.trim(),
            phone: document.getElementById("visitorPhone").value.trim(),
            submission_type: document.getElementById("submissionType").value,
            subject: document.getElementById("visitorSubject").value.trim(),
            message: document.getElementById("visitorMessage").value.trim(),
            status: "new"
        };

        try {

            const { error } = await window.supabaseClient
                .from("submissions")
                .insert([submission]);

            if (error) throw error;

            message.textContent = "आपली माहिती यशस्वीरित्या पाठवली!";
            message.style.color = "green";

            form.reset();

        } catch (error) {

            console.error("Submission error:", error);

            message.textContent =
                "माहिती पाठवताना समस्या आली. कृपया पुन्हा प्रयत्न करा.";

            message.style.color = "red";

        } finally {

            button.disabled = false;
            button.textContent = "चौकशी समाविष्ट करा →";

        }

    });

}
