// MENU MOBILE
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// AUTO CLOSE MENU
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// NAVBAR EFFECT
window.addEventListener("scroll", () => {

  const nav = document.querySelector("nav");

  if(window.scrollY > 50){
    nav.style.background = "#5c1409";
    nav.style.boxShadow = "0 5px 15px rgba(0,0,0,0.2)";
  }else{
    nav.style.background = "#7a1f11";
    nav.style.boxShadow = "none";
  }

});

// SCROLL ANIMATION
const observer = new IntersectionObserver((entries) => {

  entries.forEach((entry) => {

    if(entry.isIntersecting){
      entry.target.classList.add("show");
    }

  });

});

const hiddenElements = document.querySelectorAll(
  ".menu-card, .profile, .contact-box"
);

hiddenElements.forEach((el) => observer.observe(el));

// TYPING EFFECT
const heroText = document.getElementById("heroText");

const text = "Pedasnya Nagih, Gurihnya Bikin Ketagihan!";
let index = 0;

function typeText(){

  if(index < text.length){

    heroText.innerHTML += text.charAt(index);

    index++;

    setTimeout(typeText, 60);

  }

}

typeText();