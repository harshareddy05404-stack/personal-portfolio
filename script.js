document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  document.querySelectorAll("img").forEach((image) => {
    image.addEventListener("error", () => image.classList.add("image-missing"));
    if (image.complete && image.naturalWidth === 0) {
      image.classList.add("image-missing");
    }
  });

  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });

  document.querySelectorAll(".nav-link, .footer-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
  });

  const sections = [...document.querySelectorAll("main section[id]")];
  const navItems = [...document.querySelectorAll(".nav-link")];

  const setActiveLink = () => {
    const currentPosition = window.scrollY + 140;
    let activeId = "about";
    sections.forEach((section) => {
      if (section.offsetTop <= currentPosition) activeId = section.id;
    });
    navItems.forEach((item) => {
      item.classList.toggle("active", item.getAttribute("href") === `#${activeId}`);
    });
  };

  window.addEventListener("scroll", setActiveLink, { passive: true });
  setActiveLink();

  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealElements.forEach((element) => revealObserver.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add("visible"));
  }

  document.getElementById("copyright-year").textContent = new Date().getFullYear();

  const form = document.getElementById("contact-form");
  emailjs.init({
  publicKey: "V-EJcbsC1NPJJ9PNK"
});
  const status = document.getElementById("form-status");
  const fields = {
    name: document.getElementById("name"),
    email: document.getElementById("email"),
    message: document.getElementById("message")
  };

  const clearFieldError = (field) => {
    field.classList.remove("invalid");
    field.removeAttribute("aria-invalid");
    const error = document.getElementById(`${field.id}-error`);
    if (error) error.textContent = "";
  };

  const showFieldError = (field, message) => {
    field.classList.add("invalid");
    field.setAttribute("aria-invalid", "true");
    const error = document.getElementById(`${field.id}-error`);
    if (error) error.textContent = message;
  };

  Object.values(fields).forEach((field) => {
    field.addEventListener("input", () => clearFieldError(field));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "";
    let isValid = true;

    Object.values(fields).forEach(clearFieldError);

    if (!fields.name.value.trim()) {
      showFieldError(fields.name, "Please enter your name.");
      isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!fields.email.value.trim()) {
      showFieldError(fields.email, "Please enter your email address.");
      isValid = false;
    } else if (!emailPattern.test(fields.email.value.trim())) {
      showFieldError(fields.email, "Please enter a valid email address.");
      isValid = false;
    }

    if (!fields.message.value.trim()) {
      showFieldError(fields.message, "Please enter a message.");
      isValid = false;
    }

    if (!isValid) {
      status.textContent = "Please correct the highlighted fields.";
      form.querySelector(".invalid")?.focus();
      return;
    }

    status.textContent = "Sending message...";

emailjs.send("service_4drk93r", "template_f6tnjcu", {
  name: fields.name.value.trim(),
  email: fields.email.value.trim(),
  message: fields.message.value.trim()
})
.then(() => {
  status.textContent = "Message sent successfully!";
  form.reset();
})
.catch((error) => {
  console.error("EmailJS error:", error);
  status.textContent = "Sorry, message could not be sent. Please try again.";
});
  });
});
