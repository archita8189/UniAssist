// ==========================
// Smooth Scroll for Navbar
// ==========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});



// ==========================
// Navbar Shadow on Scroll
// ==========================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {

        header.style.boxShadow = "0 10px 30px rgba(0,0,0,0.12)";

        header.style.background = "rgba(255,255,255,0.92)";

    }

    else {

        header.style.boxShadow = "none";

        header.style.background = "rgba(255,255,255,.75)";

    }

});



// ==========================
// Back To Top Button
// ==========================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "flex";

    }

    else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});



// ==========================
// Fade In Animation
// ==========================

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.2

});

document.querySelectorAll(
    ".stat-card, .feature-card, .step-card, .testimonial-card, .faq-item, .about-left, .about-right"
).forEach((el) => {

    el.classList.add("hidden");

    observer.observe(el);

});



// ==========================
// Animated Counter
// ==========================

const counters = document.querySelectorAll(".stat-card h2");

const speed = 80;

counters.forEach(counter => {

    const animate = () => {

        const targetText = counter.innerText;

        const target = parseInt(targetText.replace(/\D/g, ""));

        if (isNaN(target)) return;

        let count = 0;

        const update = () => {

            count += Math.ceil(target / speed);

            if (count < target) {

                counter.innerText = count + targetText.replace(/[0-9]/g, "");

                requestAnimationFrame(update);

            }

            else {

                counter.innerText = targetText;

            }

        };

        update();

    };

    observer.observe(counter);

    animate();

});



// ==========================
// Floating Robot Effect
// ==========================

const robot = document.querySelector(".hero-right img");

document.addEventListener("mousemove", (e) => {

    const x = (window.innerWidth / 2 - e.pageX) / 50;

    const y = (window.innerHeight / 2 - e.pageY) / 50;

    robot.style.transform = `translate(${x}px, ${y}px)`;

});



// ==========================
// Active Navbar Link
// ==========================

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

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
// Console Welcome Message
// ==========================

console.log("%c🎓 Welcome to UniAssist 🚀", 
"color:#2563eb; font-size:20px; font-weight:bold;");