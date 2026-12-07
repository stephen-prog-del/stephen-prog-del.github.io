
// =================================
// MOBILE NAVIGATION MENU
// =================================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("open");

        const isOpen = navLinks.classList.contains("open");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

}


// =================================
// DARK/LIGHT MODE
// =================================

const themeToggle = document.querySelector(".theme-toggle");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

function updateThemeButton() {

    if (themeToggle) {

        const isDarkMode = document.body.classList.contains("dark-mode");

        themeToggle.textContent = isDarkMode ? "☀️" : "🌙";

        themeToggle.setAttribute(
            "aria-label",
            isDarkMode ? "Switch to light mode" : "Switch to dark mode"
        );

    }

}

updateThemeButton();

if (themeToggle) {

    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        const isDarkMode = document.body.classList.contains("dark-mode");

        localStorage.setItem("theme", isDarkMode ? "dark" : "light");

        updateThemeButton();

    });

}


// =================================
// BACK-TO-TOP BUTTON
// =================================

// Create the button

const backToTop = document.createElement("button");

backToTop.textContent = "↑";

backToTop.className = "back-to-top";

backToTop.setAttribute("aria-label", "Back to top");

// Add the button to the webpage

document.body.appendChild(backToTop);


// Show button when visitor scrolls down

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});


// Return to the top when clicked

backToTop.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// =================================
// CONTACT FORM VALIDATION & EMAILJS
// =================================

const contactForm = document.querySelector("#contact-form");

if (contactForm) {

    const formFeedback = document.querySelector("#form-feedback");

    const submitButton = contactForm.querySelector(".submit-button");

    const requiredFields = [
        "full-name",
        "email",
        "category",
        "subject",
        "message"
    ];


    // =================================
    // EMAILJS CONFIGURATION
    // =================================

    const EMAILJS_PUBLIC_KEY = "3j1I8s-b8MIoGd36y";

    const EMAILJS_SERVICE_ID = "service_vvivryw";

    const EMAILJS_TEMPLATE_ID = "template_6hcdsf2";


    // Initialize EmailJS

    if (typeof emailjs !== "undefined") {

        emailjs.init({
            publicKey: EMAILJS_PUBLIC_KEY
        });

    }


    // =================================
    // VALIDATE AN INDIVIDUAL FIELD
    // =================================

    function validateField(field) {

        const errorMessage =
            field.parentElement.querySelector(".error-message");

        let error = "";

        // Check for empty fields

        if (field.value.trim() === "") {

            error = "This field is required.";

        }

        // Check email format

        else if (field.type === "email") {

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(field.value.trim())) {

                error = "Please enter a valid email address.";

            }

        }


        // Display or remove error

        if (error) {

            errorMessage.textContent = error;

            field.classList.add("invalid");

            field.setAttribute("aria-invalid", "true");

            return false;

        } else {

            errorMessage.textContent = "";

            field.classList.remove("invalid");

            field.removeAttribute("aria-invalid");

            return true;

        }

    }


    // =================================
    // VALIDATE FIELDS AS VISITORS TYPE
    // =================================

    requiredFields.forEach(function (fieldId) {

        const field = document.getElementById(fieldId);

        field.addEventListener("input", function () {

            validateField(field);

        });

        field.addEventListener("change", function () {

            validateField(field);

        });

    });


    // =================================
    // HANDLE FORM SUBMISSION
    // =================================

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        let formIsValid = true;

        let firstInvalidField = null;


        // Check all required fields

        requiredFields.forEach(function (fieldId) {

            const field = document.getElementById(fieldId);

            const isValid = validateField(field);

            if (!isValid) {

                formIsValid = false;

                if (!firstInvalidField) {

                    firstInvalidField = field;

                }

            }

        });


        // Stop if validation fails

        if (!formIsValid) {

            formFeedback.textContent =
                "Please correct the highlighted fields before submitting.";

            formFeedback.className = "form-feedback error";

            firstInvalidField.focus();

            return;

        }


        // Check whether EmailJS is available

        if (typeof emailjs === "undefined") {

            formFeedback.textContent =
                "The email service could not be loaded. Please refresh the page and try again.";

            formFeedback.className = "form-feedback error";

            return;

        }


        // Prevent repeated submissions

        submitButton.disabled = true;

        submitButton.textContent = "Sending Message...";

        formFeedback.textContent = "Please wait while your message is being sent.";

        formFeedback.className = "form-feedback";


        try {

            // Send the form through EmailJS

            await emailjs.sendForm(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                contactForm
            );


            // Display success only after EmailJS confirms delivery

            formFeedback.textContent =
                "Your message has been sent successfully! Thank you for reaching out. I'll get back to you.";

            formFeedback.className = "form-feedback success";


            // Clear the form after successful submission

            contactForm.reset();


            // Clear previous validation errors

            requiredFields.forEach(function (fieldId) {

                const field = document.getElementById(fieldId);

                const errorMessage =
                    field.parentElement.querySelector(".error-message");

                errorMessage.textContent = "";

                field.classList.remove("invalid");

                field.removeAttribute("aria-invalid");

            });


        } catch (error) {

            // Display an error if message delivery fails

            console.error("EmailJS Error:", error);

            formFeedback.textContent =
                "Sorry, your message could not be sent. Please try again or contact me directly by email.";

            formFeedback.className = "form-feedback error";

        } finally {

            // Restore the submit button

            submitButton.disabled = false;

            submitButton.innerHTML =
                'Send My Message <span>→</span>';

        }

    });

}
