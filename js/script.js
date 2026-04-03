// Initialize Lucide icons
lucide.createIcons();

// Sticky Navigation Background on Scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.add('scrolled'); // Force glass effect even at top for some premium feel
        navbar.classList.remove('scrolled');
        if (window.scrollY > 10) navbar.classList.add('scrolled');
    }
});
// Init trigger once
if (window.scrollY > 10) navbar.classList.add('scrolled');

// Scroll Animations using Intersection Observer
document.addEventListener("DOMContentLoaded", () => {
    // Add fade-in classes to elements we want to animate
    const sectionsToAnimate = document.querySelectorAll('.section-title, .case-card, .about-grid, .skills-wrapper, .timeline, .testimonial-card');
    
    sectionsToAnimate.forEach(el => {
        el.classList.add('fade-in-section');
    });

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-section').forEach(section => {
        observer.observe(section);
    });
});

// Theme toggling
const themeToggleBtn = document.getElementById('theme-toggle');
const sunIcon = document.querySelector('.sun-icon');
const moonIcon = document.querySelector('.moon-icon');

if (themeToggleBtn && sunIcon && moonIcon) {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
    }

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        if (currentTheme === 'light') {
            // Switch to dark
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'dark');
            sunIcon.style.display = 'block';
            moonIcon.style.display = 'none';
        } else {
            // Switch to light
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'block';
        }
    });
}
