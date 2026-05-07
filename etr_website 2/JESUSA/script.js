


const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");
const hamburger = document.getElementById("hamburger");
const navLinksList = document.querySelector(".nav-links");

// highlight nav link based on scroll position
window.addEventListener("scroll", function () {
  let current = "";

  sections.forEach(function (section) {
    if (window.scrollY >= section.offsetTop - 80) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(function (link) {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

// hamburger menu toggle
hamburger.addEventListener("click", function () {
  navLinksList.classList.toggle("open");
});

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    navLinksList.classList.remove("open");
  });
});

// fade in sections on scroll
const fadeTargets = document.querySelectorAll(
  ".about-container, .skills-grid, .interest-grid, .contact-container, .skill-card, .interest-card"
);

fadeTargets.forEach(function (el) {
  el.classList.add("fade-in");
});

const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

fadeTargets.forEach(function (el) {
  observer.observe(el);
});

// contact form
const sendBtn = document.getElementById("send-btn");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const msgInput = document.getElementById("message");
const successMsg = document.getElementById("form-success");

sendBtn.addEventListener("click", function () {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = msgInput.value.trim();

  if (name === "") {
    alert("Please enter your name.");
    nameInput.focus();
    return;
  }

  if (email === "" || !email.includes("@")) {
    alert("Please enter a valid email address.");
    emailInput.focus();
    return;
  }

  if (message === "") {
    alert("Please enter a message.");
    msgInput.focus();
    return;
  }

  successMsg.classList.remove("hidden");
  nameInput.value = "";
  emailInput.value = "";
  msgInput.value = "";

  setTimeout(function () {
    successMsg.classList.add("hidden");
  }, 4000);
});