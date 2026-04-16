
/* ─── STICKY NAV ───────────────────────────────────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ─── HAMBURGER MENU ───────────────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      const spans = hamburger.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    });
  });

  document.addEventListener('click', (e) => {
    if (navbar && !navbar.contains(e.target)) {
      navLinks.classList.remove('open');
      const spans = hamburger.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });
}

/* ─── ACTIVE NAV LINK ──────────────────────────────────────────── */
const page = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a => {
  if (a.getAttribute('href') === page) a.classList.add('active');
  else a.classList.remove('active');
});

/* ─── SCROLL REVEAL ────────────────────────────────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ─── SKILL BAR ANIMATION ─────────────────────────────────────── */
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const fill = e.target;
      const w = fill.getAttribute('data-width');
      setTimeout(() => {
        fill.style.width = w + '%';
        fill.classList.add('animated');
      }, 200);
      skillObserver.unobserve(fill);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-fill').forEach(f => skillObserver.observe(f));

/* ─── CONTACT FORM VALIDATION ──────────────────────────────────── */
const form = document.getElementById('contact-form');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    document.querySelectorAll('.form-error').forEach(el => el.classList.remove('show'));
    document.querySelectorAll('.form-group input, .form-group textarea').forEach(el => el.classList.remove('error'));

    const name = document.getElementById('name');
    if (name && !name.value.trim()) {
      showErr(name, 'nameError', 'Please enter your name.');
      valid = false;
    } else if (name && name.value.trim().length < 2) {
      showErr(name, 'nameError', 'Name must be at least 2 characters.');
      valid = false;
    }

    const email = document.getElementById('email');
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && !email.value.trim()) {
      showErr(email, 'emailError', 'Please enter your email.');
      valid = false;
    } else if (email && !emailRe.test(email.value)) {
      showErr(email, 'emailError', 'Please enter a valid email.');
      valid = false;
    }

    const msg = document.getElementById('message');
    if (msg && !msg.value.trim()) {
      showErr(msg, 'messageError', 'Please write a message.');
      valid = false;
    } else if (msg && msg.value.trim().length < 10) {
      showErr(msg, 'messageError', 'Message must be at least 10 characters.');
      valid = false;
    }

    if (valid) {
      const fields = form.querySelector('.form-fields');
      const success = document.getElementById('formSuccess');
      if (fields) fields.style.display = 'none';
      if (success) success.classList.add('show');
    }
  });
}

function showErr(input, errId, msg) {
  input.classList.add('error');
  const el = document.getElementById(errId);
  if (el) { el.textContent = msg; el.classList.add('show'); }
}

/* ─── SMOOTH SCROLL ────────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const href = a.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ─── PAGE FADE IN ─────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.45s ease';
  requestAnimationFrame(() => { document.body.style.opacity = '1'; });
});

/* ─── CURSOR GLOW EFFECT ───────────────────────────────────────── */
(function () {
  // Skip on touch devices
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

  // Create glow element (large soft circle)
  const glow = document.createElement('div');
  glow.className = 'cursor-glow';
  document.body.appendChild(glow);

  // Create dot element (small precise dot)
  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  document.body.appendChild(dot);

  let mouseX = -100, mouseY = -100;
  let glowX = -100, glowY = -100;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    // Dot follows instantly
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  }, { passive: true });

  // Smooth lerp for the glow
  function animate() {
    glowX += (mouseX - glowX) * 0.12;
    glowY += (mouseY - glowY) * 0.12;
    glow.style.left = glowX + 'px';
    glow.style.top = glowY + 'px';
    requestAnimationFrame(animate);
  }
  animate();

  // Scale up glow on interactive elements
  const interactiveSelectors = 'a, button, .btn, .service-card, .project-block, .tech-item, .contact-item, .timeline-card, .info-card, .nav-links a';

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactiveSelectors)) {
      glow.classList.add('active');
      dot.classList.add('active');
    }
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactiveSelectors)) {
      glow.classList.remove('active');
      dot.classList.remove('active');
    }
  });

  // Hide when mouse leaves viewport
  document.addEventListener('mouseleave', () => {
    glow.style.opacity = '0';
    dot.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    glow.style.opacity = '';
    dot.style.opacity = '';
  });
})();
