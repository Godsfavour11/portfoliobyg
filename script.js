// ================= NAVBAR =================
const menuBtn = document.getElementById("menu-btn");
const closeBtn = document.getElementById("close-btn");
const mobileMenu = document.getElementById("mobile-menu");

if (menuBtn && closeBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.remove("hidden");
    menuBtn.classList.add("hidden");
    closeBtn.classList.remove("hidden");
  });

  closeBtn.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
    menuBtn.classList.remove("hidden");
    closeBtn.classList.add("hidden");
  });
}

// ================= TYPING EFFECT =================
const words = [
  "Front-end Web Developer",
  "Law Student",
  "Cybersecurity enthusiast",
  "Customer service support",
  "Determined Individual"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typing = document.getElementById("typing");

function typeEffect() {
  if (!typing) return;

  const currentWord = words[wordIndex];

  if (isDeleting) {
    typing.textContent = currentWord.substring(0, charIndex--);
  } else {
    typing.textContent = currentWord.substring(0, charIndex++);
  }

  if (!isDeleting && charIndex === currentWord.length) {
    isDeleting = true;
    setTimeout(typeEffect, 1000);
    return;
  }

  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
  }

  setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();

// ================= SCROLL ANIMATION =================
const reveals = document.querySelectorAll(".reveal");
const items = document.querySelectorAll(".reveal-item");
const projects = document.querySelectorAll(".project");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.remove("opacity-0", "translate-y-10");
      entry.target.classList.add("opacity-100", "translate-y-0");
    }
  });
}, { threshold: 0.2 });

reveals.forEach((el) => {
  el.classList.add("opacity-0", "translate-y-10", "transition-all", "duration-700");
  observer.observe(el);
});

items.forEach((el, index) => {
  el.classList.add("opacity-0", "translate-y-10", "transition-all", "duration-700");
  el.style.transitionDelay = `${index * 0.2}s`;
  observer.observe(el);
});

projects.forEach((p) => observer.observe(p));

// EMAIL JS//
(function () {
  emailjs.init("xufHc3_hlQ8WNJL4P");
})();

// Form handling
const form = document.getElementById("contact-form");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  emailjs
    .sendForm(
      "service_eouzix9",
      "template_vbm0eau",
      this
    )
    .then(
      () => {
        alert("Message sent successfully!");
        form.reset();
      },
      (error) => {
        console.log("FAILED...", error);
        alert("Message failed. Try again.");
      }
    );
});

