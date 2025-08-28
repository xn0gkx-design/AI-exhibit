/**
 * AI Exhibition 2025 - Main JavaScript
 * Handles navigation, interactive elements, and core functionality
 */

// DOM Elements
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navLinks = document.querySelectorAll('.nav__link');
const sections = document.querySelectorAll('.section[id]');
const scrollUpButton = document.getElementById('scroll-up');
const contactForm = document.getElementById('contact-form');
const projectFilters = document.querySelectorAll('.projects__filter');
const projectCards = document.querySelectorAll('.projects__card');
const eventsTabs = document.querySelectorAll('.events__tab');
const scheduleDays = document.querySelectorAll('.schedule__day');
const projectModalButtons = document.querySelectorAll('[data-modal]');
const modals = document.querySelectorAll('.modal');
const statsNumbers = document.querySelectorAll('.home__stat-number');

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeScrollEffects();
    initializeProjectFilters();
    initializeEventTabs();
    initializeModals();
    initializeContactForm();
    initializeStatsAnimation();
    initializeScrollReveal();
});

/**
 * Navigation Functions
 */
function initializeNavigation() {
    // Show/Hide mobile menu
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.add('show-menu');
        });
    }
    
    if (navClose) {
        navClose.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    }
    
    // Close menu when clicking on nav links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    });
    
    // Active link highlighting
    window.addEventListener('scroll', () => {
        highlightActiveNavLink();
        toggleScrollUpButton();
        updateHeaderBackground();
    });
}

function highlightActiveNavLink() {
    const current = getCurrentSection();
    
    navLinks.forEach(link => {
        link.classList.remove('active-link');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active-link');
        }
    });
}

function getCurrentSection() {
    let current = 'home';
    
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const sectionHeight = section.offsetHeight;
        
        if (sectionTop <= 80 && sectionTop + sectionHeight > 80) {
            current = section.getAttribute('id');
        }
    });
    
    return current;
}

function updateHeaderBackground() {
    const header = document.getElementById('header');
    const scrollY = window.pageYOffset;
    
    if (scrollY >= 50) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = 'var(--shadow-md)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = 'var(--shadow-sm)';
    }
}

/**
 * Scroll Effects
 */
function initializeScrollEffects() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function toggleScrollUpButton() {
    const scrollY = window.pageYOffset;
    
    if (scrollY >= 560) {
        scrollUpButton.classList.add('show-scroll');
    } else {
        scrollUpButton.classList.remove('show-scroll');
    }
}

/**
 * Project Filters
 */
function initializeProjectFilters() {
    projectFilters.forEach(filter => {
        filter.addEventListener('click', () => {
            const filterValue = filter.getAttribute('data-filter');
            
            // Update active filter
            projectFilters.forEach(f => f.classList.remove('active'));
            filter.classList.add('active');
            
            // Filter projects
            filterProjects(filterValue);
        });
    });
}

function filterProjects(category) {
    projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        if (category === 'all' || cardCategory === category) {
            card.classList.remove('filter-hidden');
            card.classList.add('filter-visible');
            setTimeout(() => {
                card.style.display = 'block';
            }, 50);
        } else {
            card.classList.add('filter-hidden');
            card.classList.remove('filter-visible');
            setTimeout(() => {
                card.style.display = 'none';
            }, 300);
        }
    });
}

/**
 * Events Tabs
 */
function initializeEventTabs() {
    eventsTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetDay = tab.getAttribute('data-target');
            
            // Update active tab
            eventsTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Show corresponding schedule
            showScheduleDay(targetDay);
        });
    });
}

function showScheduleDay(dayId) {
    scheduleDays.forEach(day => {
        day.classList.remove('active');
        if (day.getAttribute('data-day') === dayId) {
            day.classList.add('active');
        }
    });
}

/**
 * Modal Functions
 */
function initializeModals() {
    // Open modals
    projectModalButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modalId = button.getAttribute('data-modal');
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    // Close modals
    modals.forEach(modal => {
        const closeButton = modal.querySelector('.modal__close');
        
        if (closeButton) {
            closeButton.addEventListener('click', () => {
                closeModal(modal);
            });
        }
        
        // Close on outside click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal);
            }
        });
    });
    
    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            modals.forEach(modal => {
                if (modal.style.display === 'block') {
                    closeModal(modal);
                }
            });
        }
    });
}

function closeModal(modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

/**
 * Contact Form
 */
function initializeContactForm() {
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
        
        // Real-time validation
        const inputs = contactForm.querySelectorAll('.contact__form-input');
        inputs.forEach(input => {
            input.addEventListener('blur', () => validateField(input));
            input.addEventListener('input', () => clearFieldError(input));
        });
    }
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // Validate all fields
    const isValid = validateForm(data);
    
    if (isValid) {
        // Show loading state
        const submitButton = contactForm.querySelector('.contact__form-submit');
        const originalText = submitButton.innerHTML;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitButton.disabled = true;
        
        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            showFormSuccess();
            contactForm.reset();
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
        }, 2000);
    }
}

function validateForm(data) {
    let isValid = true;
    
    // Name validation
    if (!data.name || data.name.trim().length < 2) {
        showFieldError('name', 'Please enter a valid name (at least 2 characters)');
        isValid = false;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
        showFieldError('email', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Subject validation
    if (!data.subject) {
        showFieldError('subject', 'Please select a subject');
        isValid = false;
    }
    
    // Message validation
    if (!data.message || data.message.trim().length < 10) {
        showFieldError('message', 'Please enter a message (at least 10 characters)');
        isValid = false;
    }
    
    return isValid;
}

function validateField(input) {
    const value = input.value.trim();
    const name = input.name;
    
    switch (name) {
        case 'name':
            if (value.length < 2) {
                showFieldError(name, 'Name must be at least 2 characters');
                return false;
            }
            break;
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                showFieldError(name, 'Please enter a valid email address');
                return false;
            }
            break;
        case 'message':
            if (value.length < 10) {
                showFieldError(name, 'Message must be at least 10 characters');
                return false;
            }
            break;
    }
    
    clearFieldError(input);
    return true;
}

function showFieldError(fieldName, message) {
    const field = document.getElementById(fieldName);
    const errorElement = field.parentNode.querySelector('.field-error');
    
    field.style.borderColor = '#ef4444';
    
    if (!errorElement) {
        const error = document.createElement('span');
        error.className = 'field-error';
        error.style.color = '#ef4444';
        error.style.fontSize = 'var(--small-font-size)';
        error.style.marginTop = '0.25rem';
        error.style.display = 'block';
        error.textContent = message;
        field.parentNode.appendChild(error);
    } else {
        errorElement.textContent = message;
    }
}

function clearFieldError(input) {
    const errorElement = input.parentNode.querySelector('.field-error');
    input.style.borderColor = 'transparent';
    
    if (errorElement) {
        errorElement.remove();
    }
}

function showFormSuccess() {
    const successMessage = document.createElement('div');
    successMessage.className = 'form-success';
    successMessage.style.cssText = `
        background: #10b981;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: var(--border-radius-md);
        margin-bottom: 1rem;
        text-align: center;
        font-weight: 500;
    `;
    successMessage.innerHTML = '<i class="fas fa-check-circle"></i> Message sent successfully! We\'ll get back to you soon.';
    
    contactForm.insertBefore(successMessage, contactForm.firstChild);
    
    setTimeout(() => {
        successMessage.remove();
    }, 5000);
}

/**
 * Stats Animation
 */
function initializeStatsAnimation() {
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    const statsSection = document.querySelector('.home__stats');
    if (statsSection) {
        observer.observe(statsSection);
    }
}

function animateStats() {
    statsNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            stat.textContent = Math.floor(current);
        }, 16);
    });
}

/**
 * Scroll Reveal Animation
 */
function initializeScrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Elements to animate
    const elementsToAnimate = [
        '.about__card',
        '.projects__card',
        '.contact__detail',
        '.schedule__event'
    ];
    
    elementsToAnimate.forEach(selector => {
        document.querySelectorAll(selector).forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
            observer.observe(element);
        });
    });
}

/**
 * Registration Button Handler
 */
document.addEventListener('DOMContentLoaded', function() {
    const registerButton = document.querySelector('.events__register-btn');
    if (registerButton) {
        registerButton.addEventListener('click', function() {
            // Create a simple registration modal or redirect
            const confirmed = confirm('Redirect to registration page? (This would typically link to your school\'s registration system)');
            if (confirmed) {
                // Replace with actual registration URL
                window.open('mailto:ai.exhibition@school.edu?subject=AI Exhibition Registration&body=Hi, I would like to register for the AI Exhibition 2025.', '_blank');
            }
        });
    }
});

/**
 * Keyboard Navigation Support
 */
document.addEventListener('keydown', function(e) {
    // Tab navigation enhancement
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
    
    // Arrow key navigation for tabs
    if (e.target.classList.contains('events__tab')) {
        const tabs = Array.from(eventsTabs);
        const currentIndex = tabs.indexOf(e.target);
        
        if (e.key === 'ArrowLeft' && currentIndex > 0) {
            e.preventDefault();
            tabs[currentIndex - 1].focus();
            tabs[currentIndex - 1].click();
        } else if (e.key === 'ArrowRight' && currentIndex < tabs.length - 1) {
            e.preventDefault();
            tabs[currentIndex + 1].focus();
            tabs[currentIndex + 1].click();
        }
    }
    
    // Arrow key navigation for project filters
    if (e.target.classList.contains('projects__filter')) {
        const filters = Array.from(projectFilters);
        const currentIndex = filters.indexOf(e.target);
        
        if (e.key === 'ArrowLeft' && currentIndex > 0) {
            e.preventDefault();
            filters[currentIndex - 1].focus();
            filters[currentIndex - 1].click();
        } else if (e.key === 'ArrowRight' && currentIndex < filters.length - 1) {
            e.preventDefault();
            filters[currentIndex + 1].focus();
            filters[currentIndex + 1].click();
        }
    }
});

// Remove keyboard navigation class on mouse use
document.addEventListener('mousedown', function() {
    document.body.classList.remove('keyboard-navigation');
});

/**
 * Performance Optimization
 */

// Throttle scroll events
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

// Apply throttling to scroll events
window.addEventListener('scroll', throttle(() => {
    highlightActiveNavLink();
    toggleScrollUpButton();
    updateHeaderBackground();
}, 100));

/**
 * Error Handling
 */
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
    // You could send this to a logging service in production
});

window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled Promise Rejection:', e.reason);
    // You could send this to a logging service in production
});
