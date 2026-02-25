// js/script.js

// =========================
// Mobile Navigation Toggle
// =========================
function setupMobileNav() {
    const navToggle = document.querySelector(".nav-toggle");
    const mainNav = document.querySelector(".main-nav");
    const navLinks = document.querySelectorAll(".nav-link");

    if (!navToggle || !mainNav) return;

    navToggle.addEventListener("click", () => {
        const isOpen = navToggle.classList.toggle("is-open");
        mainNav.classList.toggle("nav-open", isOpen);
        navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            if (mainNav.classList.contains("nav-open")) {
                mainNav.classList.remove("nav-open");
                navToggle.classList.remove("is-open");
                navToggle.setAttribute("aria-expanded", "false");
            }
        });
    });
}

// =========================
// Smooth Scrolling
// =========================
function setupSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href");

            // Only handle internal page anchors like "#section"
            if (!targetId || targetId === "#" || !targetId.startsWith("#")) return;

            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;

            event.preventDefault();
            targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
        });
    });
}

// =========================
// Scroll Reveal Animations
// =========================
function setupScrollReveal() {
    const revealElements = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window) || revealElements.length === 0) {
        revealElements.forEach((el) => el.classList.add("active"));
        return;
    }

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    obs.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.18,
        }
    );

    revealElements.forEach((el) => observer.observe(el));
}

// =========================
// Sticky Navbar Effect
// =========================
function setupStickyHeader() {
    const header = document.querySelector(".site-header");
    if (!header) return;

    const handleScroll = () => {
        if (window.scrollY > 10) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
}

// =========================
// Footer Year
// =========================
function setCurrentYear() {
    const yearSpans = document.querySelectorAll("#year");
    const year = String(new Date().getFullYear());

    yearSpans.forEach((span) => {
        span.textContent = year;
    });
}

// =========================
// Contact Form Handling
// =========================
function setupContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = form.elements["name"];
        const phone = form.elements["phone"];
        const message = form.elements["message"];

        if (!name.value.trim() || !phone.value.trim() || !message.value.trim()) {
            alert("Please fill in all required fields before submitting.");
            return;
        }

        alert(
            "Thank you! Your inquiry has been received. Shri Ram Graphics will contact you soon."
        );

        form.reset();
    });
}

// =========================
// Init on DOM Ready
// =========================
document.addEventListener("DOMContentLoaded", () => {
    setupMobileNav();
    setupSmoothScroll();
    setupScrollReveal();
    setupStickyHeader();
    setCurrentYear();
    setupContactForm();
});
