// ==========================
// Typing Animation
// ==========================

const typingElement = document.getElementById("typing");

const words = [
    "Full Stack Developer",
    "AI Enthusiast",
    "Problem Solver",
    "Web Developer",
    "DSA Learner",
    "Tech Explorer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingElement.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;

        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex === words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, deleting ? 60 : 120);

}

typeEffect();


// ==========================
// Dark / Light Mode
// ==========================

const themeBtn = document.getElementById("theme-btn");

let dark = true;

themeBtn.addEventListener("click", () => {

    if (dark) {

        document.documentElement.style.setProperty("--bg", "#f5f5f5");
        document.documentElement.style.setProperty("--bg2", "#ffffff");
        document.documentElement.style.setProperty("--white", "#111827");
        document.documentElement.style.setProperty("--text", "#4b5563");
        document.documentElement.style.setProperty("--card", "rgba(0,0,0,.05)");

        document.body.style.background =
            "linear-gradient(135deg,#f8fafc,#e2e8f0,#ffffff)";

        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';

    } else {

        document.documentElement.style.setProperty("--bg", "#0f172a");
        document.documentElement.style.setProperty("--bg2", "#1e293b");
        document.documentElement.style.setProperty("--white", "#ffffff");
        document.documentElement.style.setProperty("--text", "#d1d5db");
        document.documentElement.style.setProperty("--card", "rgba(255,255,255,.08)");

        document.body.style.background =
            "linear-gradient(135deg,#020617,#0f172a,#1e293b)";

        themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';

    }

    dark = !dark;

});


// ==========================
// Navbar Shadow
// ==========================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 40) {

        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.35)";

    } else {

        header.style.boxShadow = "none";

    }

});


// ==========================
// Scroll Reveal Animation
// ==========================

const revealElements = document.querySelectorAll(
    ".card, .project-card, .learn-card, .goal-card, .contact-card, .skill"
);

function reveal() {

    const trigger = window.innerHeight - 120;

    revealElements.forEach(item => {

        const top = item.getBoundingClientRect().top;

        if (top < trigger) {

            item.style.opacity = "1";
            item.style.transform = "translateY(0px)";

        }

    });

}

revealElements.forEach(item => {

    item.style.opacity = "0";
    item.style.transform = "translateY(50px)";
    item.style.transition = ".8s";

});

window.addEventListener("scroll", reveal);

reveal();


// ==========================
// Active Navigation
// ==========================

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


// ==========================
// Smooth Button Hover Effect
// ==========================

const buttons = document.querySelectorAll(".btn, .btn-outline");

buttons.forEach(btn => {

    btn.addEventListener("mouseenter", () => {

        btn.style.transform = "translateY(-6px) scale(1.03)";

    });

    btn.addEventListener("mouseleave", () => {

        btn.style.transform = "translateY(0px) scale(1)";

    });

});


// ==========================
// Console Message
// ==========================

console.log(
    "%cWelcome to RamKumar R's Portfolio 🚀",
    "color:#38bdf8;font-size:18px;font-weight:bold;"
);