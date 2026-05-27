// Loader
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');

    setTimeout(() => {
        loader.style.opacity = '0';

        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);

    }, 500);
});


// Typing Animation
const typingText = document.getElementById('typing-text');

const words = [
    "Web Developer",
    "CSE Student",
    "Open Source Enthusiast",
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (isDeleting) {
        typingText.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

    } else {

        typingText.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;
    }

    if (!isDeleting && charIndex === currentWord.length) {

        isDeleting = true;

        setTimeout(typeEffect, 1500);

    } else if (isDeleting && charIndex === 0) {

        isDeleting = false;

        wordIndex = (wordIndex + 1) % words.length;

        setTimeout(typeEffect, 300);

    } else {

        setTimeout(typeEffect, isDeleting ? 70 : 120);
    }
}

typeEffect();


// Sticky Navbar + Back To Top
const navbar = document.querySelector('.navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {

    if (window.scrollY > 50) {

        navbar.classList.add('scrolled');
        backToTop.style.display = 'block';

    } else {

        navbar.classList.remove('scrolled');
        backToTop.style.display = 'none';
    }
});


// Back To Top Click
backToTop.addEventListener('click', () => {

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

});


// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add('active');

        }

    });

}, {
    threshold: 0.1
});

revealElements.forEach((el) => {
    revealObserver.observe(el);
});


// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {

    navLinks.classList.toggle('active');

});


// Close Mobile Menu On Click
document.querySelectorAll('.nav-links a').forEach(link => {

    link.addEventListener('click', () => {

        navLinks.classList.remove('active');

    });

});


// Navbar Active Link Highlight
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {

    let current = '';

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        if (scrollY >= sectionTop - 200) {

            current = section.getAttribute('id');

        }

    });

    navItems.forEach(link => {

        link.classList.remove('active');

        if (link.getAttribute('href') === `#${current}`) {

            link.classList.add('active');

        }

    });

});