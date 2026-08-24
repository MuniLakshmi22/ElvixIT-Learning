// ===============================
// MOBILE MENU
// ===============================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
});

// ===============================
// CLOSE MENU AFTER CLICK
// ===============================

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");
        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';

    });

});

// ===============================
// SMOOTH SCROLLING
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});

// ===============================
// ADMISSION FORM
// ===============================

const form = document.getElementById("admissionForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const studentName = form.querySelector('input[type="text"]').value.trim();
    const email = form.querySelector('input[type="email"]').value.trim();
    const phone = form.querySelector('input[type="tel"]').value.trim();
    const studentClass = form.querySelector("select").value;

    if(studentName === ""){
        alert("Please enter student name.");
        return;
    }

    if(email === ""){
        alert("Please enter email address.");
        return;
    }

    if(phone.length < 10){
        alert("Please enter a valid mobile number.");
        return;
    }

    if(studentClass === ""){
        alert("Please select a class.");
        return;
    }

    alert("🎉 Admission Application Submitted Successfully!");

    form.reset();

});

// ===============================
// STICKY NAVBAR SHADOW
// ===============================

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if(window.scrollY > 40){

        header.style.boxShadow = "0 5px 15px rgba(0,0,0,0.15)";

    }else{

        header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.08)";

    }

});

// ===============================
// ACTIVE NAVIGATION
// ===============================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if(pageYOffset >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});

// ===============================
// SCROLL ANIMATION
// ===============================

const cards = document.querySelectorAll(
".feature-box, .teacher-card, .event-card, .contact-box div"
);

const revealCards = () => {

    cards.forEach(card => {

        const windowHeight = window.innerHeight;
        const cardTop = card.getBoundingClientRect().top;

        if(cardTop < windowHeight - 80){

            card.style.opacity = "1";
            card.style.transform = "translateY(0px)";

        }

    });

};

cards.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition = "0.8s";

});

window.addEventListener("scroll", revealCards);

revealCards();

// ===============================
// HERO BUTTON EFFECT
// ===============================

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "scale(1.05)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "scale(1)";

    });

});

// ===============================
// FOOTER YEAR
// ===============================

const footer = document.querySelector("footer");

const year = new Date().getFullYear();

footer.innerHTML = `
<p>© ${year} EduManage School Management System</p>
<p>Designed with ❤️ for Education</p>
`;

console.log("EduManage Website Loaded Successfully!");