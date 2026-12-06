
// =====================================
// FARHAN ALI PORTFOLIO
// JAVASCRIPT FUNCTIONALITY
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

// MOBILE NAVIGATION

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");

    const icon = menuToggle.querySelector("i");

    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-xmark");
});

document.querySelectorAll("#navMenu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("open");

        const icon = menuToggle.querySelector("i");

        icon.classList.add("fa-bars");
        icon.classList.remove("fa-xmark");
    });
});

// SCROLL REVEAL ANIMATION

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
    revealObserver.observe(element);
});

// BACK TO TOP

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    backToTop.classList.toggle("show", window.scrollY > 400);
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// ACTIVE NAVIGATION

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll("#navMenu a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 180) {
            current = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${current}`
        );
    });
});

// CONTACT FORM

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    const submitButton = contactForm.querySelector("button[type='submit']");

    submitButton.disabled = true;
    submitButton.innerHTML = "Sending...";

    formStatus.textContent = "";

    const formData = new FormData(contactForm);

    formData.append("_subject", "New Portfolio Contact Message");

    try {
        const response = await fetch(
            "https://formsubmit.co/ajax/farhanali725112@gmail.com",
            {
                method: "POST",
                body: formData,
                headers: {
                    "Accept": "application/json"
                }
            }
        );

        const result = await response.json();

        if (response.ok && result.success) {
            formStatus.textContent =
                "Your message has been sent successfully!";

            contactForm.reset();
        } else {
            formStatus.textContent =
                "Message could not be sent. Please try again.";
        }

    } catch (error) {
        formStatus.textContent =
            "Something went wrong. Please try again.";
    } finally {
        submitButton.disabled = false;

        submitButton.innerHTML =
            'Send Message <i class="fas fa-arrow-right"></i>';
    }
});
