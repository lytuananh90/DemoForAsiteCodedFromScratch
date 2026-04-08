
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    siteNav.classList.toggle("open");
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
  });
}
const themeToggle = document.getElementById("themeToggle");
function applySavedTheme() {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    if (themeToggle) themeToggle.textContent = "☀️";
  }
}
applySavedTheme();
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    themeToggle.textContent = isDark ? "☀️" : "🌙";
  });
}
const backToTop = document.getElementById("backToTop");
if (backToTop) {
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("show", window.scrollY > 300);
  });
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
const testimonials = [
  {text:"“This portfolio feels personal and the LLM agent topic gives it a strong academic direction.”",author:"— Peer Reviewer"},
  {text:"“The site is responsive, well structured, and clearly designed with original content.”",author:"— Course Evaluator"},
  {text:"“The use of FPT-inspired colors is subtle and professional without depending on a logo.”",author:"— Design Feedback"}
];
let testimonialIndex = 0;
const testimonialText = document.getElementById("testimonialText");
const testimonialAuthor = document.getElementById("testimonialAuthor");
const prevTestimonial = document.getElementById("prevTestimonial");
const nextTestimonial = document.getElementById("nextTestimonial");
function updateTestimonial() {
  if (testimonialText && testimonialAuthor) {
    testimonialText.textContent = testimonials[testimonialIndex].text;
    testimonialAuthor.textContent = testimonials[testimonialIndex].author;
  }
}
if (prevTestimonial && nextTestimonial) {
  prevTestimonial.addEventListener("click", () => {
    testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length;
    updateTestimonial();
  });
  nextTestimonial.addEventListener("click", () => {
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
    updateTestimonial();
  });
}
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
if (filterButtons.length && projectCards.length) {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      const filter = button.dataset.filter;
      projectCards.forEach((card) => {
        card.style.display = filter === "all" || card.dataset.category === filter ? "block" : "none";
      });
    });
  });
}
const contactForm = document.getElementById("contactForm");
const charCount = document.getElementById("charCount");
const messageField = document.getElementById("message");
const formSuccess = document.getElementById("formSuccess");
if (messageField && charCount) {
  messageField.addEventListener("input", () => {
    charCount.textContent = `${messageField.value.length} / 250 characters`;
  });
}
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formSuccess.textContent = "";
    let isValid = true;
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const topic = document.getElementById("topic");
    const message = document.getElementById("message");
    [name, email, topic, message].forEach((field) => {
      field.parentElement.querySelector(".error-message").textContent = "";
    });
    if (name.value.trim().length < 2) {
      name.parentElement.querySelector(".error-message").textContent = "Please enter at least 2 characters.";
      isValid = false;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
      email.parentElement.querySelector(".error-message").textContent = "Please enter a valid email address.";
      isValid = false;
    }
    if (topic.value.trim() === "") {
      topic.parentElement.querySelector(".error-message").textContent = "Please choose a topic.";
      isValid = false;
    }
    if (message.value.trim().length < 10) {
      message.parentElement.querySelector(".error-message").textContent = "Please enter at least 10 characters.";
      isValid = false;
    }
    if (isValid) {
      formSuccess.textContent = "Message sent successfully! (Demo only)";
      contactForm.reset();
      if (charCount) charCount.textContent = "0 / 250 characters";
    }
  });
}
