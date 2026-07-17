// ================================
// Power Gym Website JavaScript
// ================================

// Welcome Message
window.addEventListener("load", () => {
    console.log("Welcome to Power Gym!");

    setTimeout(() => {
        alert("🏋️ Welcome to Power Gym! Start Your Fitness Journey Today.");
    }, 1000);
});


// ================================
// Sticky Navbar
// ================================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "#000";
        header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.6)";

    } else {

        header.style.background = "transparent";
        header.style.boxShadow = "none";

    }

});


// ================================
// Smooth Scroll
// ================================

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", function(e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        target.scrollIntoView({

            behavior: "smooth"

        });

    });

});


// ================================
// Contact Form Validation
// ================================

const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const inputs = form.querySelectorAll("input");

    let valid = true;

    inputs.forEach(input=>{

        if(input.value.trim()===""){

            valid=false;

        }

    });

    if(valid){

        alert("✅ Thank You! We will contact you soon.");

        form.reset();

    }

    else{

        alert("❌ Please fill all required fields.");

    }

});


// ================================
// Button Hover Effect
// ================================

const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn=>{

    btn.addEventListener("mouseenter",()=>{

        btn.style.transform="scale(1.08)";

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.transform="scale(1)";

    });

});


// ================================
// Trainer Card Animation
// ================================

const trainerCards = document.querySelectorAll(".trainer-card");

trainerCards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.boxShadow="0 0 25px #ff3c00";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.boxShadow="none";

    });

});


// ================================
// Service Card Animation
// ================================

const serviceCards = document.querySelectorAll(".card");

serviceCards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-12px)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0px)";

    });

});


// ================================
// Scroll Reveal Animation
// ================================

const revealElements = document.querySelectorAll(
".about,.services,.plans,.trainers,.contact"
);

function reveal(){

    revealElements.forEach(element=>{

        const top = element.getBoundingClientRect().top;

        const screen = window.innerHeight;

        if(top < screen - 100){

            element.style.opacity="1";

            element.style.transform="translateY(0px)";

        }

    });

}

revealElements.forEach(element=>{

    element.style.opacity="0";

    element.style.transform="translateY(80px)";

    element.style.transition="all 0.8s ease";

});

window.addEventListener("scroll",reveal);

reveal();


// ================================
// Console Message
// ================================

console.log("Power Gym Website Loaded Successfully!");