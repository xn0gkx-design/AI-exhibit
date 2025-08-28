/**
 * AI Exhibition 2025 - Animations and Visual Effects
 * Advanced animations, particle effects, and interactive visual elements
 */

// Animation configuration
const ANIMATION_CONFIG = {
    duration: {
        fast: 200,
        normal: 300,
        slow: 500,
        verySlow: 1000
    },
    easing: {
        linear: 'linear',
        easeIn: 'ease-in',
        easeOut: 'ease-out',
        easeInOut: 'ease-in-out',
        bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)'
    }
};

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeParticleBackground();
    initializeTypingAnimation();
    initializeCountUpAnimations();
    initializeParallaxEffects();
    initializeHoverAnimations();
    initializeLoadingAnimations();
    initializeProgressBars();
    initializeFloatingElements();
});

/**
 * Particle Background Animation
 */
function initializeParticleBackground() {
    const canvas = createParticleCanvas();
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const particles = [];
    const particleCount = 50;
    
    // Create particles
    for (let i = 0; i < particleCount; i++) {
        particles.push(createParticle(canvas));
    }
    
    function createParticle(canvas) {
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 1,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5,
            opacity: Math.random() * 0.5 + 0.2,
            color: `hsl(${220 + Math.random() * 60}, 70%, 60%)`
        };
    }
    
    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            // Update position
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            // Wrap around edges
            if (particle.x > canvas.width) particle.x = 0;
            if (particle.x < 0) particle.x = canvas.width;
            if (particle.y > canvas.height) particle.y = 0;
            if (particle.y < 0) particle.y = canvas.height;
            
            // Draw particle
            ctx.globalAlpha = particle.opacity;
            ctx.fillStyle = particle.color;
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fill();
        });
        
        // Draw connections
        drawConnections(ctx, particles);
        
        requestAnimationFrame(animateParticles);
    }
    
    function drawConnections(ctx, particles) {
        particles.forEach((particle, i) => {
            particles.slice(i + 1).forEach(otherParticle => {
                const distance = Math.sqrt(
                    Math.pow(particle.x - otherParticle.x, 2) +
                    Math.pow(particle.y - otherParticle.y, 2)
                );
                
                if (distance < 100) {
                    ctx.globalAlpha = (100 - distance) / 100 * 0.1;
                    ctx.strokeStyle = particle.color;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(particle.x, particle.y);
                    ctx.lineTo(otherParticle.x, otherParticle.y);
                    ctx.stroke();
                }
            });
        });
    }
    
    // Start animation
    animateParticles();
    
    // Handle resize
    window.addEventListener('resize', () => {
        resizeCanvas(canvas);
    });
}

function createParticleCanvas() {
    const homeSection = document.querySelector('.home');
    if (!homeSection) return null;
    
    const canvas = document.createElement('canvas');
    canvas.style.position = 'absolute';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.opacity = '0.6';
    canvas.style.zIndex = '1';
    
    homeSection.style.position = 'relative';
    homeSection.insertBefore(canvas, homeSection.firstChild);
    
    resizeCanvas(canvas);
    
    return canvas;
}

function resizeCanvas(canvas) {
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
}

/**
 * Typing Animation
 */
function initializeTypingAnimation() {
    const titleElement = document.querySelector('.home__title-accent');
    if (!titleElement) return;
    
    const text = titleElement.textContent;
    const typingSpeed = 100;
    const erasingSpeed = 50;
    const pauseDuration = 2000;
    
    let currentIndex = 0;
    let isTyping = true;
    
    titleElement.innerHTML = '';
    
    function typeText() {
        if (isTyping) {
            if (currentIndex < text.length) {
                titleElement.innerHTML += text.charAt(currentIndex);
                currentIndex++;
                setTimeout(typeText, typingSpeed);
            } else {
                setTimeout(() => {
                    isTyping = false;
                    typeText();
                }, pauseDuration);
            }
        } else {
            if (currentIndex > 0) {
                titleElement.innerHTML = text.substring(0, currentIndex - 1);
                currentIndex--;
                setTimeout(typeText, erasingSpeed);
            } else {
                isTyping = true;
                setTimeout(typeText, pauseDuration / 2);
            }
        }
    }
    
    // Start typing animation after a delay
    setTimeout(typeText, 1000);
}

/**
 * Count Up Animations
 */
function initializeCountUpAnimations() {
    const animateOnView = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCountUp(entry.target);
                observer.unobserve(entry.target);
            }
        });
    };
    
    const observer = new IntersectionObserver(animateOnView, {
        threshold: 0.5
    });
    
    document.querySelectorAll('[data-count]').forEach(element => {
        observer.observe(element);
    });
}

function animateCountUp(element) {
    const target = parseInt(element.getAttribute('data-count') || element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

/**
 * Parallax Effects
 */
function initializeParallaxEffects() {
    const parallaxElements = document.querySelectorAll('.floating-element, .home__center-piece');
    
    if (parallaxElements.length === 0) return;
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        parallaxElements.forEach((element, index) => {
            const speed = (index + 1) * 0.2;
            element.style.transform = `translate3d(0, ${rate * speed}px, 0)`;
        });
    }
    
    // Throttled scroll handler
    let ticking = false;
    function handleScroll() {
        if (!ticking) {
            requestAnimationFrame(() => {
                updateParallax();
                ticking = false;
            });
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', handleScroll);
}

/**
 * Hover Animations
 */
function initializeHoverAnimations() {
    // Card hover effects
    const cards = document.querySelectorAll('.about__card, .projects__card, .contact__detail');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
            this.style.transition = 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Button ripple effect
    const buttons = document.querySelectorAll('.button');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            createRippleEffect(e, this);
        });
    });
}

function createRippleEffect(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
    `;
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// CSS for ripple animation
const rippleStyles = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;

const style = document.createElement('style');
style.textContent = rippleStyles;
document.head.appendChild(style);

/**
 * Loading Animations
 */
function initializeLoadingAnimations() {
    // Fade in elements on page load
    const elementsToAnimate = [
        '.nav',
        '.home__content',
        '.home__visual'
    ];
    
    elementsToAnimate.forEach(selector => {
        const element = document.querySelector(selector);
        if (element) {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        }
    });
    
    // Animate on load
    window.addEventListener('load', () => {
        elementsToAnimate.forEach((selector, index) => {
            const element = document.querySelector(selector);
            if (element) {
                setTimeout(() => {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, index * 200);
            }
        });
    });
}

/**
 * Progress Bars Animation
 */
function initializeProgressBars() {
    // Create skill progress bars (can be extended for project completion, etc.)
    const progressBars = document.querySelectorAll('[data-progress]');
    
    const animateProgress = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const targetWidth = progressBar.getAttribute('data-progress') + '%';
                
                progressBar.style.width = '0%';
                progressBar.style.transition = 'width 1.5s ease-in-out';
                
                setTimeout(() => {
                    progressBar.style.width = targetWidth;
                }, 100);
                
                observer.unobserve(progressBar);
            }
        });
    };
    
    const observer = new IntersectionObserver(animateProgress, {
        threshold: 0.5
    });
    
    progressBars.forEach(bar => {
        observer.observe(bar);
    });
}

/**
 * Floating Elements Animation
 */
function initializeFloatingElements() {
    const floatingElements = document.querySelectorAll('.floating-element');
    
    floatingElements.forEach((element, index) => {
        // Add unique floating animation
        element.style.animation = `float 3s ease-in-out infinite ${index * 0.5}s`;
        
        // Add hover interaction
        element.addEventListener('mouseenter', function() {
            this.style.animationPlayState = 'paused';
            this.style.transform = 'scale(1.1)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.animationPlayState = 'running';
            this.style.transform = 'scale(1)';
        });
    });
}

/**
 * Intersection Observer for Animations
 */
function createIntersectionObserver(callback, options = {}) {
    const defaultOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    return new IntersectionObserver(callback, { ...defaultOptions, ...options });
}

/**
 * Advanced Scroll Animations
 */
function initializeAdvancedScrollAnimations() {
    // Stagger animation for project cards
    const projectCards = document.querySelectorAll('.projects__card');
    
    const staggerAnimation = (entries, observer) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    };
    
    const staggerObserver = createIntersectionObserver(staggerAnimation);
    
    projectCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px) scale(0.9)';
        card.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        staggerObserver.observe(card);
    });
}

// Initialize advanced animations
document.addEventListener('DOMContentLoaded', () => {
    initializeAdvancedScrollAnimations();
});

/**
 * Performance Optimization for Animations
 */

// Use passive event listeners for better performance
window.addEventListener('scroll', function() {
    // Scroll-based animations handled here
}, { passive: true });

// Reduce animations on low-end devices
function detectPerformance() {
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const isLowEnd = connection && (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g');
    
    if (isLowEnd) {
        document.body.classList.add('reduced-animations');
    }
}

detectPerformance();

// CSS for reduced animations
const reducedAnimationStyles = `
    .reduced-animations * {
        animation-duration: 0.1s !important;
        transition-duration: 0.1s !important;
    }
`;

const reducedStyle = document.createElement('style');
reducedStyle.textContent = reducedAnimationStyles;
document.head.appendChild(reducedStyle);

/**
 * Animation Utility Functions
 */

// Easing functions
const easing = {
    linear: t => t,
    easeInQuad: t => t * t,
    easeOutQuad: t => t * (2 - t),
    easeInOutQuad: t => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t,
    easeInCubic: t => t * t * t,
    easeOutCubic: t => (--t) * t * t + 1,
    easeInOutCubic: t => t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1
};

// Custom animation function
function animate(element, properties, duration = 300, easingFunc = easing.easeInOutQuad) {
    const startTime = performance.now();
    const startValues = {};
    
    // Get initial values
    Object.keys(properties).forEach(prop => {
        const computedStyle = window.getComputedStyle(element);
        startValues[prop] = parseFloat(computedStyle[prop]) || 0;
    });
    
    function frame(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = easingFunc(progress);
        
        Object.keys(properties).forEach(prop => {
            const startValue = startValues[prop];
            const endValue = properties[prop];
            const currentValue = startValue + (endValue - startValue) * easedProgress;
            
            element.style[prop] = currentValue + (prop === 'opacity' ? '' : 'px');
        });
        
        if (progress < 1) {
            requestAnimationFrame(frame);
        }
    }
    
    requestAnimationFrame(frame);
}

// Export animation utilities for use in other scripts
window.AnimationUtils = {
    animate,
    easing,
    createIntersectionObserver,
    createRippleEffect
};
