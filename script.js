
// Select the menu button and navigation
const menuToggle = document.getElementById("menuToggle");
const primaryNav = document.getElementById("primaryNav");

// Open and close the mobile menu
menuToggle.addEventListener("click", () => {
  const isOpen = primaryNav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu"
  );
});

// Close menu after clicking a navigation link
const navLinks = document.querySelectorAll(".nav-link, .header-cta");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    primaryNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});


/* ================= HERO ENQUIRY FORM ================= */

const enquiryForm = document.getElementById("enquiryForm");
const formStatus = document.getElementById("formStatus");

enquiryForm.addEventListener("submit", function (event) {

  event.preventDefault();

  if (!enquiryForm.checkValidity()) {
    enquiryForm.reportValidity();
    return;
  }

  formStatus.textContent =
    "Form validated! Connect a backend to receive enquiries.";

  enquiryForm.reset();

});


// =================================
// SECTION 9: FAQ ACCORDION
// =================================

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    const icon = item.querySelector(".faq-icon");

    question.addEventListener("click", () => {

        // Close all FAQ items
        faqItems.forEach((faq) => {
            faq.classList.remove("active");

            faq.querySelector(".faq-question")
                .setAttribute("aria-expanded", "false");

            faq.querySelector(".faq-icon").textContent = "+";
        });

        // Open the clicked item if it was previously closed
        if (!item.classList.contains("active")) {
            item.classList.add("active");

            question.setAttribute("aria-expanded", "true");
            icon.textContent = "−";
        }

    });
});


// =================================
// FOOTER: DYNAMIC COPYRIGHT YEAR
// =================================

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}
