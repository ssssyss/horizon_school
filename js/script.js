// PART 8 — MOBILE MENU AND SMALL INTERACTIONS
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

// Close the mobile menu after selecting a section.
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  });
});

// Highlight the Home link when the logo is selected.
document.querySelector('.brand').addEventListener('click', () => {
  navLinks.querySelectorAll('a').forEach((link) => link.classList.remove('active'));
  navLinks.querySelector('a[href="#home"]').classList.add('active');
});


// SUNNY — gives a short hint based on the section currently being viewed.
const mascot = document.querySelector('.mascot-guide');
const mascotMessage = document.querySelector('#mascot-message');
const mascotButton = document.querySelector('#mascot-button');

const sectionHints = [
  { id: 'home', message: "Welcome! Start here and discover our happy school." },
  { id: 'about', message: "This is our school story. Every little learner belongs!" },
  { id: 'classes', message: "Choose a class to explore the right learning stage." },
  { id: 'activities', message: "Let's explore the fun activities and little discoveries!" },
  { id: 'teachers', message: "Meet the caring people who help children grow." },
  { id: 'gallery', message: "Take a peek at our colorful school world!" },
  { id: 'contact', message: "Have a question? Contact the school right here." }
];

let currentHint = 0;
let messageTimer;

function showMascotMessage(message) {
  mascotMessage.textContent = message;
  mascot.classList.add('show-message');
  window.clearTimeout(messageTimer);
  messageTimer = window.setTimeout(() => mascot.classList.remove('show-message'), 5000);
}

if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const index = sectionHints.findIndex((item) => item.id === entry.target.id);
        if (index !== -1) {
          currentHint = index;
          showMascotMessage(sectionHints[index].message);
        }
      }
    });
  }, { threshold: 0.35 });

  sectionHints.forEach((item) => {
    const section = document.getElementById(item.id);
    if (section) sectionObserver.observe(section);
  });
}

mascotButton.addEventListener('click', () => {
  currentHint = (currentHint + 1) % sectionHints.length;
  const next = sectionHints[currentHint];
  showMascotMessage(next.message);
  const target = document.getElementById(next.id);
  if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// Show Sunny's welcome hint shortly after the page opens.
window.setTimeout(() => {
  showMascotMessage(sectionHints[0].message);
}, 900);
