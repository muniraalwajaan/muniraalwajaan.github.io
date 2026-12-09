// =========================
// 1. Select Elements
// =========================

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.querySelector("#theme-icon use");

const languageToggle = document.getElementById("language-toggle");
const languageLabel = document.getElementById("language-label");

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

const navigationLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section");


// =========================
// 2. Local Storage
// =========================

function savePreference(key, value) {

    try {

        localStorage.setItem(key, value);

    } catch (error) {

        console.warn("Unable to save preference:", key);

    }

}


function getPreference(key) {

    try {

        return localStorage.getItem(key);

    } catch (error) {

        return null;

    }

}


// =========================
// 3. Dark and Light Mode
// =========================

function setTheme(theme) {

    if (theme === "light") {

        document.body.classList.add("light-mode");

        themeIcon.setAttribute("href", "#icon-moon");

    } else {

        document.body.classList.remove("light-mode");

        themeIcon.setAttribute("href", "#icon-sun");

    }

    savePreference("portfolio-theme", theme);

}


// Load saved theme

const savedTheme = getPreference("portfolio-theme");

setTheme(savedTheme === "light" ? "light" : "dark");


// Change theme

themeToggle.addEventListener("click", function () {

    if (document.body.classList.contains("light-mode")) {

        setTheme("dark");

    } else {

        setTheme("light");

    }

});


// =========================
// 4. Arabic and English
// =========================

function setLanguage(language) {

    const translatedElements = document.querySelectorAll(
        "[data-en][data-ar]"
    );

    translatedElements.forEach(function (element) {

        element.textContent = element.getAttribute(
            "data-" + language
        );

    });


    if (language === "ar") {

        document.documentElement.lang = "ar";
        document.documentElement.dir = "rtl";

        languageLabel.textContent = "EN";

        document.title = "منيرة الوجعان | الموقع الشخصي";

        languageToggle.setAttribute(
            "aria-label",
            "Switch to English"
        );

        themeToggle.setAttribute(
            "aria-label",
            "تغيير مظهر الموقع"
        );

        menuToggle.setAttribute(
            "aria-label",
            "فتح أو إغلاق القائمة"
        );

        document.querySelector(".brand").setAttribute(
            "aria-label",
            "الرئيسية"
        );

        document.querySelector(".scroll-down").setAttribute(
            "aria-label",
            "الانتقال إلى نبذة عني"
        );

        document.querySelector(".social-links a[href^='mailto:']")
            .setAttribute("aria-label", "البريد الإلكتروني");

    } else {

        document.documentElement.lang = "en";
        document.documentElement.dir = "ltr";

        languageLabel.textContent = "العربية";

        document.title = "Munira Alwajaan | Portfolio";

        languageToggle.setAttribute(
            "aria-label",
            "التبديل إلى العربية"
        );

        themeToggle.setAttribute(
            "aria-label",
            "Change theme"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Toggle menu"
        );

        document.querySelector(".brand").setAttribute(
            "aria-label",
            "Home"
        );

        document.querySelector(".scroll-down").setAttribute(
            "aria-label",
            "Scroll to about"
        );

        document.querySelector(".social-links a[href^='mailto:']")
            .setAttribute("aria-label", "Email");

    }

    savePreference("portfolio-language", language);

    updateActiveLink();

}


// Load saved language

const savedLanguage = getPreference("portfolio-language");

setLanguage(savedLanguage === "ar" ? "ar" : "en");


// Change language

languageToggle.addEventListener("click", function () {

    if (document.documentElement.lang === "en") {

        setLanguage("ar");

    } else {

        setLanguage("en");

    }

    closeMenu();

});


// =========================
// 5. Mobile Navigation
// =========================

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

});


function closeMenu() {

    navLinks.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

}


// Close menu after clicking a link

navigationLinks.forEach(function (link) {

    link.addEventListener("click", closeMenu);

});


// Close menu when clicking outside

document.addEventListener("click", function (event) {

    if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {

        closeMenu();

    }

});


// Close menu with Escape

document.addEventListener("keydown", function (event) {

    if (
        event.key === "Escape" &&
        navLinks.classList.contains("active")
    ) {

        closeMenu();

        menuToggle.focus();

    }

});


// Close menu when switching to desktop

window.addEventListener("resize", function () {

    if (window.innerWidth > 1050) {

        closeMenu();

    }

    updateActiveLink();

});


// =========================
// 6. Scroll Reveal
// =========================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    document.body.classList.add("js-enabled");

    const revealObserver = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    revealObserver.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.08
        }

    );


    revealElements.forEach(function (element) {

        revealObserver.observe(element);

    });

}


// =========================
// 7. Active Navigation Link
// =========================

function updateActiveLink() {

    let currentSection = "home";

    sections.forEach(function (section) {

        const sectionTop =
            section.getBoundingClientRect().top +
            window.scrollY - 150;

        if (window.scrollY >= sectionTop) {

            currentSection = section.id;

        }

    });


    // Highlight contact at the bottom of the page

    const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5;

    if (atBottom) {

        currentSection = "contact";

    }


    navigationLinks.forEach(function (link) {

        link.classList.remove("active");

        link.removeAttribute("aria-current");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

            link.setAttribute("aria-current", "location");

        }

    });

}


window.addEventListener("scroll", updateActiveLink, {
    passive: true
});

window.addEventListener("load", updateActiveLink);

updateActiveLink();


// =========================
// 8. Resume Availability
// =========================

const cvLink = document.getElementById("cv-link");
const cvMessage = document.getElementById("cv-message");


// Check whether the CV file exists

fetch("cv.pdf", { method: "HEAD" })

    .then(function (response) {

        const contentType =
            response.headers.get("content-type") || "";

        const cvExists =
            response.ok &&
            contentType.toLowerCase().includes("application/pdf");

        cvLink.hidden = !cvExists;

        cvMessage.hidden = cvExists;

    })

    .catch(function () {

        cvLink.hidden = true;

        cvMessage.hidden = false;

    });


// =========================
// 9. Automatic Footer Year
// =========================

document.getElementById("year").textContent =
    new Date().getFullYear();