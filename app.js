// Portfolio App JavaScript

// Global variables for state management
let currentSection = 'home';
let isMenuOpen = false;
let scrollTimeout = null;

// DOM elements
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contact-form');

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupNavigation();
    setupScrollEffects();
    setupAnimations();
    setupContactForm();
    setupSkillBars();
    
    console.log('Portfolio app initialized successfully');
}

// Navigation Setup
function setupNavigation() {
    // Mobile hamburger menu toggle
    hamburger.addEventListener('click', toggleMobileMenu);
    
    // Navigation link clicks
    navLinks.forEach(link => {
        link.addEventListener('click', handleNavClick);
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
            closeMobileMenu();
        }
    });
    
    // Handle scroll for navbar background
    window.addEventListener('scroll', handleNavbarScroll);
    
    // Update active nav link on scroll
    window.addEventListener('scroll', updateActiveNavLink);
}

function toggleMobileMenu() {
    isMenuOpen = !isMenuOpen;
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
    
    // Animate hamburger bars
    const bars = hamburger.querySelectorAll('.bar');
    if (isMenuOpen) {
        bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
        bars[1].style.opacity = '0';
        bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
    } else {
        bars.forEach(bar => {
            bar.style.transform = 'none';
            bar.style.opacity = '1';
        });
    }
}

function closeMobileMenu() {
    if (isMenuOpen) {
        toggleMobileMenu();
    }
}

function handleNavClick(e) {
    e.preventDefault();
    const targetId = e.target.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    
    if (targetSection) {
        // Close mobile menu if open
        closeMobileMenu();
        
        // Smooth scroll to section
        const offsetTop = targetSection.offsetTop - navbar.offsetHeight;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
        
        // Update current section
        currentSection = targetId;
        updateActiveNavLink();
    }
}

function handleNavbarScroll() {
    // Clear existing timeout
    if (scrollTimeout) {
        clearTimeout(scrollTimeout);
    }
    
    scrollTimeout = setTimeout(() => {
        const scrollY = window.scrollY;
        
        if (scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 253, 0.95)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 253, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    }, 10);
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + navbar.offsetHeight + 50;
    
    let activeSection = 'home';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            activeSection = sectionId;
        }
    });
    
    // Update nav links
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${activeSection}`) {
            link.classList.add('active');
        }
    });
    
    currentSection = activeSection;
}

// Scroll Effects and Animations
function setupScrollEffects() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(handleIntersection, observerOptions);
    
    // Observe sections and cards
    const elementsToAnimate = document.querySelectorAll(
        'section, .experience-item, .project-card, .achievement-card, .skill-category, .education-item'
    );
    
    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });
}

function handleIntersection(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const element = entry.target;
            
            // Add fade-in animation class
            if (!element.classList.contains('animated')) {
                element.classList.add('fade-in-up', 'animated');
                
                // Trigger skill bar animations if in skills section
                if (element.classList.contains('skill-category')) {
                    animateSkillBars(element);
                }
            }
        }
    });
}

function setupAnimations() {
    // Add hover effects to cards
    const cards = document.querySelectorAll('.project-card, .achievement-card, .experience-content');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add click ripple effect to buttons
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            createRippleEffect(e, this);
        });
    });
}

function createRippleEffect(e, element) {
    const rect = element.getBoundingClientRect();
    const ripple = document.createElement('span');
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Skill Bars Animation
function setupSkillBars() {
    // This will be called when the skills section comes into view
    const skillBars = document.querySelectorAll('.skill-progress');
    
    skillBars.forEach(bar => {
        bar.style.width = '0%';
    });
}

function animateSkillBars(skillCategory) {
    const skillBars = skillCategory.querySelectorAll('.skill-progress');
    
    skillBars.forEach((bar, index) => {
        const targetWidth = bar.getAttribute('data-width') + '%';
        
        setTimeout(() => {
            bar.style.width = targetWidth;
        }, index * 200); // Stagger the animations
    });
}

// Contact Form Setup
function setupContactForm() {
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactFormSubmit);
        
        // Add real-time validation
        const formInputs = contactForm.querySelectorAll('.form-control');
        formInputs.forEach(input => {
            input.addEventListener('blur', validateInput);
            input.addEventListener('input', clearValidationError);
        });
    }
}

function handleContactFormSubmit(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        subject: document.getElementById('subject').value.trim(),
        message: document.getElementById('message').value.trim()
    };
    
    // Validate form
    if (!validateForm(formData)) {
        return;
    }
    
    // Create mailto link with form data
    const mailtoLink = createMailtoLink(formData);
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Show success message
    showNotification('Email client opened! Please send the email to complete your message.', 'success');
    
    // Reset form after short delay
    setTimeout(() => {
        contactForm.reset();
    }, 1000);
}

function validateForm(data) {
    let isValid = true;
    
    // Clear previous errors
    clearAllValidationErrors();
    
    // Validate name
    if (!data.name) {
        showValidationError('name', 'Name is required');
        isValid = false;
    }
    
    // Validate email
    if (!data.email) {
        showValidationError('email', 'Email is required');
        isValid = false;
    } else if (!isValidEmail(data.email)) {
        showValidationError('email', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Validate subject
    if (!data.subject) {
        showValidationError('subject', 'Subject is required');
        isValid = false;
    }
    
    // Validate message
    if (!data.message) {
        showValidationError('message', 'Message is required');
        isValid = false;
    } else if (data.message.length < 10) {
        showValidationError('message', 'Message must be at least 10 characters long');
        isValid = false;
    }
    
    return isValid;
}

function validateInput(e) {
    const input = e.target;
    const value = input.value.trim();
    
    switch (input.id) {
        case 'name':
            if (!value) {
                showValidationError('name', 'Name is required');
            }
            break;
        case 'email':
            if (!value) {
                showValidationError('email', 'Email is required');
            } else if (!isValidEmail(value)) {
                showValidationError('email', 'Please enter a valid email address');
            }
            break;
        case 'subject':
            if (!value) {
                showValidationError('subject', 'Subject is required');
            }
            break;
        case 'message':
            if (!value) {
                showValidationError('message', 'Message is required');
            } else if (value.length < 10) {
                showValidationError('message', 'Message must be at least 10 characters long');
            }
            break;
    }
}

function clearValidationError(e) {
    const input = e.target;
    const errorElement = input.parentElement.querySelector('.error-message');
    if (errorElement) {
        errorElement.remove();
    }
    input.classList.remove('error');
}

function showValidationError(inputId, message) {
    const input = document.getElementById(inputId);
    const formGroup = input.parentElement;
    
    // Remove existing error
    const existingError = formGroup.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Add error styling
    input.classList.add('error');
    
    // Create error message
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    errorElement.style.color = 'var(--color-error)';
    errorElement.style.fontSize = 'var(--font-size-sm)';
    errorElement.style.marginTop = 'var(--space-4)';
    
    formGroup.appendChild(errorElement);
}

function clearAllValidationErrors() {
    const errorMessages = contactForm.querySelectorAll('.error-message');
    errorMessages.forEach(error => error.remove());
    
    const errorInputs = contactForm.querySelectorAll('.error');
    errorInputs.forEach(input => input.classList.remove('error'));
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function createMailtoLink(data) {
    const subject = encodeURIComponent(data.subject);
    const body = encodeURIComponent(
        `Hello Mimat,\n\n${data.message}\n\nBest regards,\n${data.name}\n${data.email}`
    );
    
    return `mailto:mimatsingh1304@gmail.com?subject=${subject}&body=${body}`;
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.textContent = message;
    
    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: 'var(--space-16)',
        backgroundColor: type === 'success' ? 'var(--color-success)' : 'var(--color-info)',
        color: 'white',
        borderRadius: 'var(--radius-base)',
        boxShadow: 'var(--shadow-lg)',
        zIndex: '10000',
        maxWidth: '300px',
        transform: 'translateX(100%)',
        transition: 'transform var(--duration-normal) var(--ease-standard)'
    });
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after delay
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 300);
    }, 4000);
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Performance optimized scroll handler
const optimizedScrollHandler = throttle(updateActiveNavLink, 100);
window.addEventListener('scroll', optimizedScrollHandler);

// Add CSS for error states and animations
const additionalStyles = `
    .error {
        border-color: var(--color-error) !important;
        box-shadow: 0 0 0 3px rgba(var(--color-red-500-rgb), 0.1) !important;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;

// Add styles to document
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

console.log('Portfolio JavaScript loaded and initialized');