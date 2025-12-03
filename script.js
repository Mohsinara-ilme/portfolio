// Typed effect
var typed = new Typed('#typed', {
    strings: ['Web Designer', 'Front-End Developer', 'UI/UX Enthusiast'],
    typeSpeed: 60,
    backSpeed: 40,
    loop: true
});

// Smooth scroll
const navLinks = document.querySelectorAll('.navbar a');
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById(this.getAttribute('href').substring(1)).scrollIntoView({ behavior: 'smooth' });
    });
});

// Scroll reveal
const sections = document.querySelectorAll('.about, .skills, .projects, .contact');

function revealSections() {
    const triggerBottom = window.innerHeight * 0.85;
    sections.forEach(section => {
        const top = section.getBoundingClientRect().top;
        if (top < triggerBottom) section.classList.add('show');
        else section.classList.remove('show');
    });
}
window.addEventListener('scroll', revealSections);

// Animate skill bars
const skillBars = document.querySelectorAll('.skill-bar div');

function fillSkills() {
    skillBars.forEach((bar, i) => {
        const parent = bar.parentElement;
        const rect = parent.getBoundingClientRect();
        if (rect.top < window.innerHeight - 50) {
            bar.style.width = bar.getAttribute('data-width');
        }
    });
}
window.addEventListener('scroll', fillSkills);

// Particles.js
particlesJS("particles-js", {
    "particles": {
        "number": { "value": 80 },
        "size": { "value": 3 },
        "move": { "speed": 2 },
        "line_linked": { "enable": true, "distance": 120, "color": "#0ef", "opacity": 0.4, "width": 1 }
    },
    "interactivity": {
        "events": { "onhover": { "enable": true, "mode": "repulse" } }
    }
});