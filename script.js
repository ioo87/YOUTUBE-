// ========================================
// Cyberpunk 2077 Interactive Effects
// ========================================

// 1. Glitch Effect for Hero Title
const titleLine1 = document.querySelector('.title-line-1');
const titleLine2 = document.querySelector('.title-line-2');

function randomGlitch() {
    const glitchChance = Math.random();
    if (glitchChance < 0.1) {
        const glitchAmount = Math.random() * 4;
        titleLine1.style.transform = `translate(${glitchAmount}px, ${glitchAmount}px)`;
        titleLine2.style.transform = `translate(-${glitchAmount}px, -${glitchAmount}px)`;
        
        setTimeout(() => {
            titleLine1.style.transform = 'translate(0)';
            titleLine2.style.transform = 'translate(0)';
        }, 50);
    }
}

setInterval(randomGlitch, 300);

// 2. Smooth Scroll Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// 3. Navbar Glow Effect on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 0 30px rgba(0, 240, 255, 0.4), 0 0 50px rgba(252, 238, 10, 0.1)';
    } else {
        navbar.style.boxShadow = '0 0 20px rgba(0, 240, 255, 0.2)';
    }
});

// 4. Animate Elements on Scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.profile-card, .stat-box, .contact-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// 5. Button Click Effects
document.querySelectorAll('.cyber-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple effect CSS dynamically
const style = document.createElement('style');
style.textContent = `
    .cyber-btn {
        position: relative;
        overflow: hidden;
    }
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// 6. Contact Form Handler
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = this.querySelector('input[placeholder="NAME_HERE"]').value;
        const email = this.querySelector('input[placeholder="EMAIL_HERE"]').value;
        const message = this.querySelector('textarea[placeholder="MESSAGE_HERE"]').value;

        // Simple validation
        if (name && email && message) {
            // Create success message
            const successMsg = document.createElement('div');
            successMsg.style.cssText = `
                background: linear-gradient(135deg, rgba(0, 240, 255, 0.2), rgba(252, 238, 10, 0.1));
                border: 2px solid #00F0FF;
                color: #FCEE0A;
                padding: 1.5rem;
                margin-top: 1rem;
                font-family: 'Orbitron', sans-serif;
                text-align: center;
                letter-spacing: 1px;
                box-shadow: 0 0 20px rgba(0, 240, 255, 0.3);
                animation: successSlide 0.5s ease;
            `;
            successMsg.textContent = '✓ MESSAGE RECEIVED - TRANSMISSION COMPLETE';
            
            // Clear form
            this.reset();
            
            // Remove existing success message if any
            const existingMsg = this.querySelector('div[style*="successSlide"]');
            if (existingMsg) existingMsg.remove();
            
            // Add new success message
            this.appendChild(successMsg);
            
            // Remove after 3 seconds
            setTimeout(() => successMsg.remove(), 3000);
        } else {
            alert('⚠ ERROR: All fields required for transmission');
        }
    });
}

// 7. Cursor Glow Effect (Optional - Can be disabled for performance)
const cursorGlow = document.createElement('div');
cursorGlow.style.cssText = `
    position: fixed;
    width: 30px;
    height: 30px;
    border: 2px solid #00F0FF;
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    box-shadow: 0 0 15px rgba(0, 240, 255, 0.6);
    display: none;
`;
document.body.appendChild(cursorGlow);

document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = (e.clientX - 15) + 'px';
    cursorGlow.style.top = (e.clientY - 15) + 'px';
    cursorGlow.style.display = 'block';
});

document.addEventListener('mouseleave', () => {
    cursorGlow.style.display = 'none';
});

// 8. Dynamic Glow Animation for Stats
document.querySelectorAll('.stat-number').forEach(stat => {
    stat.addEventListener('mouseenter', function() {
        this.style.textShadow = '0 0 30px #FCEE0A';
    });
    stat.addEventListener('mouseleave', function() {
        this.style.textShadow = '0 0 20px #FCEE0A';
    });
});

// 9. Random Glitch Effect on Page Load
window.addEventListener('load', () => {
    const glitchOverlay = document.querySelector('.glitch-overlay');
    if (glitchOverlay) {
        glitchOverlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: repeating-linear-gradient(
                0deg,
                rgba(0, 240, 255, 0.1),
                rgba(0, 240, 255, 0.1) 2px,
                transparent 2px,
                transparent 4px
            );
            pointer-events: none;
            z-index: 9998;
            animation: glitch-overlay 3s ease-in-out;
        `;

        const overlayStyle = document.createElement('style');
        overlayStyle.textContent = `
            @keyframes glitch-overlay {
                0% {
                    opacity: 0.8;
                    transform: translateX(-2px);
                }
                25% {
                    opacity: 0.6;
                    transform: translateX(2px);
                }
                50% {
                    opacity: 0.4;
                    transform: translateX(0);
                }
                75% {
                    opacity: 0.6;
                    transform: translateX(-1px);
                }
                100% {
                    opacity: 0;
                    transform: translateX(0);
                }
            }
        `;
        document.head.appendChild(overlayStyle);
    }
});

// 10. Ambient Pulse Effect
const cardDots = document.querySelectorAll('.card-dot');
cardDots.forEach((dot, index) => {
    const delay = index * 0.2;
    dot.style.animationDelay = delay + 's';
});

// 11. Keyboard Shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === '/' || e.key === '?') {
        // Could add a help menu here
        console.log('Command Palette Ready');
    }
});

// 12. Mobile Touch Optimization
if (window.innerWidth <= 768) {
    document.querySelectorAll('.cyber-btn').forEach(btn => {
        btn.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        });
        btn.addEventListener('touchend', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// 13. Parallax Scroll Effect
window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;
    const cyberGrid = document.querySelector('.cyber-grid');
    if (cyberGrid) {
        cyberGrid.style.transform = `translateY(${scrollPos * 0.5}px)`;
    }
});

// 14. Add active navigation indicator
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 60) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = '#FCEE0A';
            link.style.textShadow = '0 0 20px #FCEE0A';
        } else {
            link.style.color = '#00F0FF';
            link.style.textShadow = '0 0 15px #00F0FF';
        }
    });
});

// 15. Console Easter Egg
console.log('%c╔═══════════════════════════════╗', 'color: #FCEE0A; font-weight: bold; font-size: 12px;');
console.log('%c║  KK NEURAL SYSTEM ONLINE      ║', 'color: #FCEE0A; font-weight: bold; font-size: 12px;');
console.log('%c║  Welcome to the future, choom ║', 'color: #00F0FF; font-size: 11px;');
console.log('%c╚═══════════════════════════════╝', 'color: #FCEE0A; font-weight: bold; font-size: 12px;');

console.log('%cSystem Status: OPERATIONAL', 'color: #39FF14; font-weight: bold;');
console.log('%cUser: KK | Location: Thailand | Role: Student', 'color: #00F0FF;');
