// ===== TYPING ANIMATION =====
const typedTextSpan = document.querySelector(".typed-text");
const cursorSpan = document.querySelector(".cursor");

const textArray = ["Web Developer", "UI/UX Enthusiast", "Student", "Problem Solver"];
const typingDelay = 100;
const erasingDelay = 50;
const newTextDelay = 2000;
let textArrayIndex = 0;
let charIndex = 0;

function type() {
    if (charIndex < textArray[textArrayIndex].length) {
        if (!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
        typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingDelay);
    } else {
        cursorSpan.classList.remove("typing");
        setTimeout(erase, newTextDelay);
    }
}

function erase() {
    if (charIndex > 0) {
        if (!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
        typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingDelay);
    } else {
        cursorSpan.classList.remove("typing");
        textArrayIndex++;
        if (textArrayIndex >= textArray.length) textArrayIndex = 0;
        setTimeout(type, typingDelay + 1100);
    }
}

document.addEventListener("DOMContentLoaded", function() {
    if (textArray.length) setTimeout(type, newTextDelay + 250);
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(15, 15, 26, 0.95)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(15, 15, 26, 0.9)';
        navbar.style.boxShadow = 'none';
    }
});

// ===== ACTIVE NAVIGATION LINK =====
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// ===== MOBILE MENU TOGGLE =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ===== SMOOTH SCROLLING =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== SCROLL REVEAL ANIMATION =====
const revealElements = document.querySelectorAll('.skill-card, .project-card, .contact-card');

const revealOnScroll = () => {
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementTop < windowHeight - 100) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

revealElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'all 0.6s ease';
});

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ===== PARALLAX EFFECT FOR HERO =====
document.addEventListener('mousemove', (e) => {
    const boxes = document.querySelectorAll('.floating-box');
    const mouseX = e.clientX / window.innerWidth - 0.5;
    const mouseY = e.clientY / window.innerHeight - 0.5;

    boxes.forEach((box, index) => {
        const speed = (index + 1) * 20;
        const x = mouseX * speed;
        const y = mouseY * speed;
        box.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// ===== COPY TO CLIPBOARD =====
function showCopySuccess(text) {
    const existing = document.querySelector('.copy-success');
    if (existing) existing.remove();
    
    const msg = document.createElement('div');
    msg.className = 'copy-success';
    msg.textContent = `✅ Copied: ${text}`;
    document.body.appendChild(msg);
    
    setTimeout(() => msg.remove(), 2000);
}

const emailCard = document.getElementById('copy-email');
if (emailCard) {
    emailCard.addEventListener('click', async () => {
        const email = 'kp561692@gmail.com';
        try {
            await navigator.clipboard.writeText(email);
            showCopySuccess(email);
            emailCard.style.transform = 'scale(0.98)';
            setTimeout(() => emailCard.style.transform = '', 150);
        } catch {
            const ta = document.createElement('textarea');
            ta.value = email;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            showCopySuccess(email);
        }
    });
}

const phoneCard = document.getElementById('copy-phone');
if (phoneCard) {
    phoneCard.addEventListener('click', async () => {
        const phone = '+91 9663866188';
        try {
            await navigator.clipboard.writeText(phone);
            showCopySuccess(phone);
            phoneCard.style.transform = 'scale(0.98)';
            setTimeout(() => phoneCard.style.transform = '', 150);
        } catch {
            const ta = document.createElement('textarea');
            ta.value = phone;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            showCopySuccess(phone);
        }
    });
}

// ===== FOOTER SOCIAL LINKS - SINGLE CLEAN HANDLER =====
document.addEventListener('DOMContentLoaded', function() {
    const socialLinks = document.querySelectorAll('.social-links a');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Don't prevent default – let the browser handle naturally
            // But we add a small animation and optional logging
            const href = this.getAttribute('href');
            console.log('Navigating to:', href);
            
            // Simple click feedback
            this.style.transform = 'scale(0.9)';
            setTimeout(() => this.style.transform = '', 150);
            
            // The browser will open the link according to its type:
            // - http/https: open in new tab (target="_blank")
            // - mailto: open default email client
            // No need for window.open or preventDefault
        });
    });
});

// ===== PROJECT CARD HOVER =====
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        const icon = card.querySelector('.project-img i');
        if (icon) {
            icon.style.transform = 'scale(1.1) rotate(5deg)';
            icon.style.transition = 'transform 0.3s ease';
        }
    });
    card.addEventListener('mouseleave', () => {
        const icon = card.querySelector('.project-img i');
        if (icon) icon.style.transform = 'scale(1) rotate(0)';
    });
});

// ===== CONTACT CARD HOVER =====
document.querySelectorAll('.contact-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        const icon = card.querySelector('i');
        if (icon) {
            icon.style.transform = 'scale(1.2) rotate(5deg)';
            icon.style.transition = 'transform 0.3s ease';
        }
    });
    card.addEventListener('mouseleave', () => {
        const icon = card.querySelector('i');
        if (icon) icon.style.transform = 'scale(1) rotate(0)';
    });
});

// ===== UPDATE COPYRIGHT YEAR =====
document.addEventListener('DOMContentLoaded', () => {
    const footerYear = document.querySelector('.footer p');
    if (footerYear) {
        const currentYear = new Date().getFullYear();
        footerYear.innerHTML = footerYear.innerHTML.replace('2026', currentYear);
    }
});