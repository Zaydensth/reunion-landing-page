/* ============================================
   CLASS REUNION — JAVASCRIPT
   Countdown, Form, Animations, Navigation
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initCountdown();
    initParticles();
    initScrollAnimations();
    initForm();
    initMobileNav();
});

/* --- Navbar scroll effect --- */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    });
}

/* --- Mobile Navigation --- */
function initMobileNav() {
    const toggle = document.getElementById('navToggle');
    const links = document.querySelector('.nav-links');

    toggle.addEventListener('click', () => {
        links.classList.toggle('open');
        toggle.classList.toggle('active');
    });

    // Close menu on link click
    links.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            links.classList.remove('open');
            toggle.classList.remove('active');
        });
    });
}

/* --- Countdown Timer --- */
function initCountdown() {
    const reunionDate = new Date('2025-08-16T18:00:00').getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const diff = reunionDate - now;

        if (diff <= 0) {
            document.getElementById('countdownTimer').innerHTML = `
                <div class="countdown-item" style="min-width: auto; padding: 32px 48px;">
                    <div class="countdown-value" style="font-size:2rem;">🎉</div>
                    <div class="countdown-label" style="font-size:1.1rem; letter-spacing:1px;">It's Reunion Day!</div>
                </div>
            `;
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        animateValue('days', days.toString().padStart(3, '0'));
        animateValue('hours', hours.toString().padStart(2, '0'));
        animateValue('minutes', minutes.toString().padStart(2, '0'));
        animateValue('seconds', seconds.toString().padStart(2, '0'));
    }

    function animateValue(id, newValue) {
        const el = document.getElementById(id);
        if (el && el.textContent !== newValue) {
            el.style.transform = 'translateY(-4px)';
            el.style.opacity = '0.7';
            setTimeout(() => {
                el.textContent = newValue;
                el.style.transform = 'translateY(0)';
                el.style.opacity = '1';
            }, 150);
        }
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

/* --- Floating Particles --- */
function initParticles() {
    const container = document.getElementById('particles');
    const count = 30;

    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = (6 + Math.random() * 6) + 's';
        particle.style.width = (2 + Math.random() * 3) + 'px';
        particle.style.height = particle.style.width;
        container.appendChild(particle);
    }
}

/* --- Scroll Animations --- */
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('[data-animate]').forEach(el => {
        observer.observe(el);
    });

    // Also observe timeline items
    document.querySelectorAll('.timeline-item').forEach(el => {
        observer.observe(el);
    });
}

/* --- RSVP Form --- */
function initForm() {
    const form = document.getElementById('rsvpForm');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    const formSuccess = document.getElementById('formSuccess');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Show loading state
        btnText.style.display = 'none';
        btnLoading.style.display = 'inline';
        submitBtn.disabled = true;

        const formData = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            graduatingClass: document.getElementById('graduatingClass').value,
            timestamp: new Date().toISOString()
        };

        try {
            // Google Apps Script Web App URL (replace with actual deployed URL)
            const SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL';
            
            if (SCRIPT_URL === 'YOUR_GOOGLE_APPS_SCRIPT_URL') {
                // Demo mode — simulate success
                await new Promise(resolve => setTimeout(resolve, 1500));
            } else {
                await fetch(SCRIPT_URL, {
                    method: 'POST',
                    mode: 'no-cors',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });
            }

            // Show success
            form.style.display = 'none';
            formSuccess.style.display = 'block';

        } catch (error) {
            console.error('Submission error:', error);
            alert('Something went wrong. Please try again.');
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';
            submitBtn.disabled = false;
        }
    });

    // Add input animations
    form.querySelectorAll('input, select').forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });
        input.addEventListener('blur', () => {
            input.parentElement.classList.remove('focused');
        });
    });
}

/* --- Smooth scroll for anchor links --- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});
