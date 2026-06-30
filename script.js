// ===============================
// COUNTER ANIMATION
// ===============================

function counter(id,target,symbol,speed){

    let count = 0;

    const element = document.getElementById(id);

    const interval = setInterval(function(){

        count++;

        element.innerHTML = count + symbol;

        if(count>=target){

            clearInterval(interval);

        }

    },speed);

}

counter("players",5000,"+",1);

counter("tournaments",120,"+",20);

counter("games",10,"+",150);

counter("rating",99,"%",25);
// ============================
// TOURNAMENT COUNTDOWN
// ============================

const tournamentDate = new Date("July 15, 2026 10:00:00").getTime();

setInterval(function () {

    const now = new Date().getTime();

    const distance = tournamentDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    if(document.getElementById("days")){

        document.getElementById("days").innerHTML = days;
        document.getElementById("hours").innerHTML = hours;
        document.getElementById("minutes").innerHTML = minutes;
        document.getElementById("seconds").innerHTML = seconds;

    }

},1000);
// ============================
// CONTACT FORM
// ============================

const contactForm = document.getElementById("contactForm");

if(contactForm){

    contactForm.addEventListener("submit", function(e){

        e.preventDefault();

        alert("✅ Thank you! Your message has been sent.");

        contactForm.reset();

    });

}
// ============================
// SCROLL TO TOP
// ============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function(){

    if(topBtn){

        if(window.scrollY > 300){

            topBtn.style.display = "block";

        }else{

            topBtn.style.display = "none";

        }

    }

});

if(topBtn){

    topBtn.onclick = function(){

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    }

}
// ============================
// MOBILE MENU
// ============================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

if(menuToggle && navLinks){

    menuToggle.addEventListener("click", function(){

        navLinks.classList.toggle("active");

    });

}
// ============================
// SCROLL ANIMATION
// ============================

const hiddenElements = document.querySelectorAll(
".hero, .stats-bar, .games, .features, .tournament, .testimonials, .community, .newsletter, .footer, .about-content, .mission, .team, .games-list, .game-features, .tournament-list, .countdown-section, .contact-section"
);

hiddenElements.forEach((el)=>{
    el.classList.add("hidden");
});

const observer = new IntersectionObserver((entries)=>{

    entries.forEach((entry)=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

hiddenElements.forEach((el)=>observer.observe(el));
// ============================
// PAGE LOADER
// ============================

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    console.log("Page Loaded");

    if(loader){

        loader.style.display = "none";

    }

});