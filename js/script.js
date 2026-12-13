
// ==========================================
// 1. SCROLL REVEAL ANIMATION
// ==========================================

const revealElements = document.querySelectorAll(
    ".reveal, .reveal-up, .reveal-left, .reveal-right"
);

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach((element) => {
        observer.observe(element);
    });

} else {

    revealElements.forEach((element) => {
        element.classList.add("active");
    });

}


// ==========================================
// 2. TESTIMONIAL SLIDER
// ==========================================

const testimonialTrack = document.getElementById("testimonialTrack");
const testimonials = document.querySelectorAll(".testimonial");

let currentReview = 0;
let autoSlide = null;

function showReview() {

    if (!testimonialTrack || testimonials.length === 0) return;

    testimonialTrack.style.transform =
        `translateX(-${currentReview * 100}%)`;

}

function nextReview() {

    if (testimonials.length === 0) return;

    currentReview++;

    if (currentReview >= testimonials.length) {
        currentReview = 0;
    }

    showReview();

}

function prevReview() {

    if (testimonials.length === 0) return;

    currentReview--;

    if (currentReview < 0) {
        currentReview = testimonials.length - 1;
    }

    showReview();

}


// AUTOMATIC SLIDER WITH HOVER PAUSE

const testimonialSection = document.getElementById("testimonial");

if (testimonialTrack && testimonials.length > 1 && testimonialSection) {

    autoSlide = setInterval(nextReview, 4000);

    testimonialSection.addEventListener("mouseenter", () => {
        clearInterval(autoSlide);
    });

    testimonialSection.addEventListener("mouseleave", () => {
        clearInterval(autoSlide);
        autoSlide = setInterval(nextReview, 4000);
    });

}


// ==========================================
// 3. MOBILE NAVIGATION MENU
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

if (menuToggle && mobileMenu) {

    menuToggle.addEventListener("click", () => {

        mobileMenu.classList.toggle("hidden");

        const isOpen = !mobileMenu.classList.contains("hidden");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });


    // CLOSE MENU AFTER CLICKING A LINK

    mobileMenu.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", () => {

            mobileMenu.classList.add("hidden");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        });

    });

}


// ==========================================
// 4. ACTIVE NAVIGATION HIGHLIGHT
// ==========================================

const sections = document.querySelectorAll(
    "#home, #services, #about, #projects, #process"
);

const navLinks = document.querySelectorAll(".nav-link");

if (sections.length > 0 && navLinks.length > 0) {

    window.addEventListener("scroll", () => {

        let currentSection = "";

        sections.forEach((section) => {

            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {
                currentSection = section.getAttribute("id");
            }

        });

        navLinks.forEach((link) => {

            link.classList.remove("active");

            if (
                link.getAttribute("href") === `#${currentSection}`
            ) {
                link.classList.add("active");
            }

        });

    });

}


// ==========================================
// 5. ABOUT SECTION COUNTER ANIMATION
// ==========================================

function animateCounter(element, target, suffix = "") {

    if (!element) return;

    let current = 0;
    const duration = 1500;
    const increment = target / (duration / 16);

    const counter = setInterval(() => {

        current += increment;

        if (current >= target) {
            current = target;
            clearInterval(counter);
        }

        element.textContent = Math.floor(current) + suffix;

    }, 16);

}

const projectsCount = document.getElementById("projectsCount");
const responsiveCount = document.getElementById("responsiveCount");

if (projectsCount && responsiveCount) {

    const aboutSection = document.getElementById("about");

    if (aboutSection) {

        const counterObserver = new IntersectionObserver((entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    animateCounter(projectsCount, 4, "+");
                    animateCounter(responsiveCount, 100, "%");

                    observer.unobserve(entry.target);

                }

            });

        }, { threshold: 0.3 });

        counterObserver.observe(aboutSection);

    }

}
