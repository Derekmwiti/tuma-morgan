/* ============================================================
main.js — Tuma Morgan Errands & Delivery
Author:Mwiti Derek | BSE-01-0027/2024
Shared JavaScript file linked on all pages.
   ============================================================ */


/* ===== HAMBURGER MENU TOGGLE ===== */
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('open');
}

document.querySelectorAll('.nav-links a').forEach(function(link) {
    link.addEventListener('click', function() {
    document.getElementById('navLinks').classList.remove('open');
    });
});


/* ===== NAVBAR SCROLL SHADOW ===== */
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    navbar.style.boxShadow = window.scrollY > 20
    ? '0 2px 20px rgba(0,0,0,0.5)'
    : 'none';
});


/* ===== DYNAMIC GREETING (homepage only) ===== */
function setDynamicGreeting() {
    const badge = document.querySelector('.hero-badge');
    if (!badge) return;

    const hour = new Date().getHours();
    let greeting;

    if (hour >= 5 && hour < 12) {
        greeting = '🌅 Good Morning, Nairobi!';
    } else if (hour >= 12 && hour < 17) {
        greeting = '☀️ Good Afternoon, Nairobi!';
    } else if (hour >= 17 && hour < 21) {
        greeting = '🌆 Good Evening, Nairobi!';
    } else {
        greeting = '🌙 Good Night, Nairobi!';
    }

    badge.textContent = greeting + ' — We Run Your Errands';
}

setDynamicGreeting();


/* ===== SCROLL REVEAL ANIMATION ===== */
document.querySelectorAll('.card').forEach(function(card) {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});

const revealObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
    if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        revealObserver.unobserve(entry.target);
    }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.card').forEach(function(card) {
    revealObserver.observe(card);
});


/* ===== FORM VALIDATION (contact.html) ===== */
function validateForm(event) {
    event.preventDefault();

    document.querySelectorAll('.error-msg').forEach(function(msg) {
    msg.style.display = 'none';
    });

    document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(function(field) {
    field.style.borderColor = '';
    });

    let isValid = true;

    function showError(fieldId, message) {
        const field   = document.getElementById(fieldId);
        const errorEl = document.getElementById(fieldId + '-error');
        if (field)   field.style.borderColor = 'var(--danger)';
        if (errorEl) { errorEl.textContent = message; errorEl.style.display = 'block'; }
        isValid = false; 
    }

    const name = document.getElementById('fullName');
    if (name && name.value.trim() === '') {
        showError('fullName', 'Please enter your full name.');
        }

    const phone = document.getElementById('phone');
    if (phone && !/^\d{10}$/.test(phone.value.trim())) {
        showError('phone', 'Enter a valid 10-digit phone number.');
        }

    const service = document.getElementById('serviceType');
    if (service && service.value === '') {
        showError('serviceType', 'Please select a service type.');
        }

    const location = document.getElementById('location');
    if (location && location.value.trim() === '') {
        showError('location', 'Please enter your location or pickup point.');
        }

    const dateField = document.getElementById('errandDate');
    if (dateField) {
        if (dateField.value === '') {
        showError('errandDate', 'Please select a date.');
        } else {
            const selectedDate = new Date(dateField.value);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            if (selectedDate < today) {
                showError('errandDate', 'Please select today or a future date.');
            }
        }
}

if (isValid) {
    const successAlert = document.getElementById('successAlert');
    const form         = document.getElementById('bookingForm');
    if (successAlert) successAlert.style.display = 'block';
    if (form)         form.reset();
    setTimeout(function() {
        if (successAlert) successAlert.style.display = 'none';
    }, 5000);
} else {
    const formSection = document.getElementById('booking-section');
    if (formSection) formSection.scrollIntoView({ behavior: 'smooth' });
    }
}


/* ===== PRICE CALCULATOR (services.html) ===== */
function calculatePrice() {
    const serviceSelect = document.getElementById('calcService');
    const resultEl      = document.getElementById('calcResult');
    if (!serviceSelect || !resultEl) return;

    const prices = {
        'cbd-check':     'Ksh 150',
        'outside-cbd':   'Ksh 250+',
        'cbd-pickup':    'Ksh 100',
        'consolidate':   'Ksh 150',
        'personal-shop': 'Ksh 500 – 2,000',
        'gift-shop':     'Ksh 200+',
        'grocery':       'Ksh 500+',
        'meal-pickup':   'Ksh 300+',
        'bank-run':      'Ksh 300+',
        'govt-office':   'Ksh 300+',
        'locate-item':   'Ksh 150 per item',
        'delivery':      'Ksh 300+'
    };

    const selected = serviceSelect.value;

    if (selected === '') {
        resultEl.textContent = 'Select a service to see the estimated price.';
        resultEl.style.color = 'var(--text-muted)';
    } else {
        resultEl.textContent = 'Estimated Cost: ' + prices[selected];
        resultEl.style.color = 'var(--primary)';
    }
}

/* ===== GALLERY FILTER (gallery.html) ===== */
function filterGallery(category) {
    const items = document.querySelectorAll('.gallery-item');
    const buttons = document.querySelectorAll('[id^="btn-"]');

  // Reset all buttons to outline style
    buttons.forEach(function(btn) {
    btn.className = 'btn btn-outline';
    });

  // Highlight the active filter button
    const activeBtn = document.getElementById('btn-' + category);
    if (activeBtn) activeBtn.className = 'btn btn-primary';

  // Show or hide items based on category
    items.forEach(function(item) {
    if (category === 'all' || item.dataset.category === category) {
        item.classList.remove('hidden');
    } else {
        item.classList.add('hidden');
    }
    });
}

/* ===== FEATHER ICONS ===== */
if (typeof feather !== 'undefined') feather.replace();