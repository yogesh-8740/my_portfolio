// frontend/js/main.js
// Shared behavior across all pages: mobile nav toggle, scroll reveal, active nav link, navbar shrink

document.addEventListener('DOMContentLoaded', () => {
    initNavToggle();
    initScrollReveal();
    setActiveNavLink();
});

// ---------------------------------------------------
// Mobile nav toggle
// ---------------------------------------------------
function initNavToggle() {
    const toggle = document.querySelector('.nav-toggle');
    const links = document.querySelector('.nav-links');

    if (!toggle || !links) return;

    toggle.addEventListener('click', () => {
        links.classList.toggle('active');
    });

    // Close menu when a link is clicked (mobile)
    links.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            links.classList.remove('active');
        });
    });
}

// ---------------------------------------------------
// Scroll reveal using IntersectionObserver
// ---------------------------------------------------
function initScrollReveal() {
    const revealEls = document.querySelectorAll('.reveal');

    if (!revealEls.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    revealEls.forEach((el) => observer.observe(el));
}

// ---------------------------------------------------
// Highlight current page link in navbar
// ---------------------------------------------------
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach((link) => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });
}
