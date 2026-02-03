/* ===================================
   NAVIGATION SCROLL BEHAVIOR
   =================================== */

// Add scrolled class to navbar when user scrolls
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  if (window.scrollY > 100) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

/* ===================================
   MOBILE NAVIGATION TOGGLE
   =================================== */

const navToggle = document.getElementById("navToggle");
const navMenu = document.querySelector(".nav-menu");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");

    // Animate hamburger to X
    const spans = navToggle.querySelectorAll("span");
    if (navMenu.classList.contains("active")) {
      spans[0].style.transform = "rotate(45deg) translate(5px, 5px)";
      spans[1].style.opacity = "0";
      spans[2].style.transform = "rotate(-45deg) translate(7px, -6px)";
    } else {
      spans[0].style.transform = "none";
      spans[1].style.opacity = "1";
      spans[2].style.transform = "none";
    }
  });

  // Close menu when clicking a link
  const navLinks = document.querySelectorAll(".nav-menu a");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      const spans = navToggle.querySelectorAll("span");
      spans[0].style.transform = "none";
      spans[1].style.opacity = "1";
      spans[2].style.transform = "none";
    });
  });
}

/* ===================================
   SMOOTH SCROLLING FOR ANCHOR LINKS
   =================================== */

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");

    // Skip if href is just "#" (used for modal triggers, etc.)
    if (href === "#") {
      e.preventDefault();
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const navbarHeight = document.querySelector(".navbar").offsetHeight;
      const targetPosition =
        target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  });
});

/* ===================================
   SCROLL REVEAL ANIMATIONS
   =================================== */

// Simple intersection observer for fade-in effects
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Apply to specific elements
const animateElements = document.querySelectorAll(
  ".collection-card, .creator-card, .gallery-item",
);
animateElements.forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(30px)";
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observer.observe(el);
});

/* ===================================
   IMAGE LAZY LOADING ENHANCEMENT
   =================================== */

// Add loading indicator for images
document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll("img[src]");

  images.forEach((img) => {
    // Add loading class
    img.classList.add("loading");

    // Remove loading class when image is loaded
    img.addEventListener("load", () => {
      img.classList.remove("loading");
      img.style.opacity = "1";
    });

    // Handle loading errors
    img.addEventListener("error", () => {
      img.classList.remove("loading");
      // Set a dark placeholder background
      img.style.backgroundColor = "#1C1C1C";
    });
  });
});

/* ===================================
   GALLERY ITEM CLICK HANDLER
   =================================== */

// Handle gallery item clicks (can be extended to open lightbox/modal)
const galleryItems = document.querySelectorAll(".gallery-item");

galleryItems.forEach((item) => {
  item.addEventListener("click", () => {
    // Placeholder for lightbox/modal functionality
    // Can be extended to show full-screen image viewer
    console.log("Gallery item clicked - implement lightbox here");

    // Example: You could add a lightbox modal here
    // openLightbox(item.querySelector('img').src);
  });
});

/* ===================================
   SUBSCRIPTION BUTTON HANDLERS
   =================================== */

// Handle all subscription/CTA button clicks
const ctaButtons = document.querySelectorAll(
  ".btn-primary, .btn-accent, .nav-cta",
);

ctaButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    // Only prevent default for # links
    if (button.getAttribute("href") === "#") {
      e.preventDefault();

      // Placeholder for subscription modal/form
      console.log("Subscription triggered - implement modal here");

      // Example: You could show a modal here
      // showSubscriptionModal();
    }
  });
});

/* ===================================
   PARALLAX EFFECT FOR HERO/HEADER
   =================================== */

const heroImage = document.querySelector(".hero-image img, .header-image img");

if (heroImage) {
  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset;
    const parallaxSpeed = 0.5;
    heroImage.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
  });
}

/* ===================================
   PRICE OPTION SELECTION
   =================================== */

const priceOptions = document.querySelectorAll(".price-option");

priceOptions.forEach((option) => {
  option.addEventListener("click", () => {
    // Remove active class from all options
    priceOptions.forEach((opt) => opt.classList.remove("selected"));

    // Add active class to clicked option
    option.classList.add("selected");

    // Update button text based on selection
    const unlockButtons = document.querySelectorAll(".unlock-buttons .btn");
    if (option.classList.contains("recommended")) {
      // Subscription selected
      if (unlockButtons[0]) {
        unlockButtons[0].textContent = "Subscribe Now";
      }
    } else {
      // One-time purchase selected
      if (unlockButtons[1]) {
        unlockButtons[1].textContent = "Purchase Now";
      }
    }
  });
});

/* ===================================
   RESPONSIVE IMAGE HANDLING
   =================================== */

// Adjust layout based on viewport size
function handleResize() {
  const width = window.innerWidth;

  // Adjust grid layouts for very small screens
  if (width < 480) {
    document.querySelectorAll(".grid-4").forEach((grid) => {
      grid.style.gridTemplateColumns = "1fr";
    });
  }
}

window.addEventListener("resize", handleResize);
handleResize(); // Call on load

/* ===================================
   FORM VALIDATION (if forms are added)
   =================================== */

// Placeholder for subscription form validation
function validateSubscriptionForm(formData) {
  // Add email validation, payment validation, etc.
  const email = formData.get("email");
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    return { valid: false, message: "Please enter a valid email address" };
  }

  return { valid: true };
}

/* ===================================
   LOCAL STORAGE FOR USER PREFERENCES
   =================================== */

// Save user preferences (e.g., content filters, favorites)
const savePreference = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.log("Local storage not available");
  }
};

const getPreference = (key) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  } catch (e) {
    console.log("Local storage not available");
    return null;
  }
};

/* ===================================
   CONSOLE WELCOME MESSAGE
   =================================== */

console.log(
  "%c LUXE ",
  "background: #C41E3A; color: #fff; font-size: 20px; font-weight: bold; padding: 10px;",
);
console.log(
  "%c Bold. Confident. Unapologetic. ",
  "font-size: 14px; color: #D4A574;",
);
console.log(
  "Welcome to the console. This site is built with modern web standards.",
);
