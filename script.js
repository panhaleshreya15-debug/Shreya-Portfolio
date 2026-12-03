
/* NAVIGATION, ACTIVE SECTION & FOOTER YEAR*/

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");
const yearElement = document.getElementById("currentYear");

// Open mobile navigation menu
function openMenu() {
  navLinks.classList.add("show");
  menuToggle.classList.add("open");
  menuToggle.setAttribute("aria-expanded", "true");
  menuToggle.setAttribute("aria-label", "Close navigation menu");
}

// Close mobile navigation menu
function closeMenu() {
  navLinks.classList.remove("show");
  menuToggle.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
}

// Toggle mobile menu on button click
menuToggle.addEventListener("click", () => {
  const isOpen =
    menuToggle.getAttribute("aria-expanded") === "true";

  isOpen ? closeMenu() : openMenu();
});

// Close menu after clicking a navigation link
navItems.forEach((link) => {
  link.addEventListener("click", () => closeMenu());
});

// Close menu when clicking outside navigation
document.addEventListener("click", (event) => {
  const clickedInsideNav = navLinks.contains(event.target);
  const clickedToggle = menuToggle.contains(event.target);

  if (!clickedInsideNav && !clickedToggle) {
    closeMenu();
  }
});

// Close menu using the Escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
    menuToggle.focus();
  }
});

// Reset navigation when switching to desktop view
window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    closeMenu();
  }
});

// Highlight the currently visible section
function setActiveLink(sectionId) {
  navItems.forEach((link) => {
    const isActive =
      link.getAttribute("href") === `#${sectionId}`;

    link.classList.toggle("active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

// Detect visible sections while scrolling
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort(
          (a, b) =>
            b.intersectionRatio - a.intersectionRatio
        );

      if (visible.length) {
        setActiveLink(visible[0].target.id);
      }
    },
    {
      root: null,
      threshold: [0.2, 0.4, 0.6],
      rootMargin: "-20% 0px -55% 0px"
    }
  );

  sections.forEach((section) => {
    sectionObserver.observe(section);
  });
}

// Automatically update copyright year
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

console.log("Shreya's portfolio is running successfully!");
