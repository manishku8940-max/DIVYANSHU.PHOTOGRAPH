/* ══════════════════════════════════════════
   DIVYANSHU GAUR — Portfolio JS
══════════════════════════════════════════ */

// ── CUSTOM CURSOR ──────────────────────────
const cursor      = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursorTrail');
let mx = 0, my = 0, tx = 0, ty = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
});

(function trailLoop() {
  tx += (mx - tx) * 0.12;
  ty += (my - ty) * 0.12;
  cursorTrail.style.left = tx + 'px';
  cursorTrail.style.top  = ty + 'px';
  requestAnimationFrame(trailLoop);
})();

document.querySelectorAll('a, button, .gallery-item, .tilt-card, input, select, textarea').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});


// ── STAR CANVAS ────────────────────────────
const canvas = document.getElementById('starsCanvas');
const ctx    = canvas.getContext('2d');
let stars = [];

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', () => { resizeCanvas(); initStars(); });

function initStars() {
  stars = [];
  const count = Math.floor((canvas.width * canvas.height) / 4000);
  for (let i = 0; i < count; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + 0.2,
      o: Math.random() * 0.8 + 0.2,
      speed: Math.random() * 0.3 + 0.05,
      angle: Math.random() * Math.PI * 2
    });
  }
}
initStars();

function animateStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  stars.forEach(s => {
    s.x += Math.cos(s.angle) * s.speed * 0.3;
    s.y += Math.sin(s.angle) * s.speed * 0.3;
    if (s.x < 0) s.x = canvas.width;
    if (s.x > canvas.width) s.x = 0;
    if (s.y < 0) s.y = canvas.height;
    if (s.y > canvas.height) s.y = 0;
    // Twinkle
    s.o += Math.sin(Date.now() * 0.001 + s.angle) * 0.003;
    s.o = Math.max(0.1, Math.min(1, s.o));

    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(201,169,110,${s.o})`;
    ctx.fill();
  });
  requestAnimationFrame(animateStars);
}
animateStars();


// ── NAV SCROLL ─────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});


// ── HAMBURGER MENU ─────────────────────────
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}


// ── 3D TILT EFFECT ─────────────────────────
document.querySelectorAll('.tilt-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect   = card.getBoundingClientRect();
    const centerX = rect.left + rect.width  / 2;
    const centerY = rect.top  + rect.height / 2;
    const rotX   = ((e.clientY - centerY) / (rect.height / 2)) * -10;
    const rotY   = ((e.clientX - centerX) / (rect.width  / 2)) *  10;
    card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.03)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
  });
});


// ── PARALLAX ORBS & HERO CONTENT ───────────
document.addEventListener('mousemove', e => {
  const fx = (e.clientX / window.innerWidth  - 0.5) * 2;
  const fy = (e.clientY / window.innerHeight - 0.5) * 2;

  document.querySelector('.orb1').style.transform = `translate(${fx * 20}px, ${fy * 20}px)`;
  document.querySelector('.orb2').style.transform = `translate(${fx * -15}px, ${fy * -15}px)`;
  document.querySelector('.orb3').style.transform = `translate(${fx * 10}px, ${fy * 10}px)`;

  // Hero card parallax
  const cards = document.querySelectorAll('.hero-card');
  cards.forEach((c, i) => {
    const depth = (i + 1) * 5;
    c.style.transform += ` translate(${fx * depth}px, ${fy * depth}px)`;
  });
});


// ── SCROLL REVEAL ──────────────────────────
const revealEls = document.querySelectorAll(
  '.section-header, .gallery-item, .reel-card, .about-img-wrap, .about-text, .contact-info, .reg-box, .info-item'
);
revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 60);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

revealEls.forEach(el => revealObserver.observe(el));


// ── COUNTER ANIMATION ──────────────────────
const counters = document.querySelectorAll('.stat-n');
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el  = entry.target;
      const end = parseInt(el.getAttribute('data-count'));
      let   cur = 0;
      const step = Math.ceil(end / 60);
      const timer = setInterval(() => {
        cur = Math.min(cur + step, end);
        el.textContent = cur;
        if (cur >= end) clearInterval(timer);
      }, 25);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));


// ── FORM SUBMISSION ────────────────────────
function submitForm(e) {
  e.preventDefault();
  const form    = document.getElementById('regForm');
  const success = document.getElementById('formSuccess');

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const fields = form.querySelectorAll('input, select, textarea');
  const booking = Array.from(fields).reduce((data, field) => {
    const label = form.querySelector(`label[for="${field.id}"]`) || field.closest('.form-group')?.querySelector('label');
    const key = label ? label.textContent.trim() : field.name || field.id || field.type;
    data[key] = field.value.trim() || 'Not provided';
    return data;
  }, {});

  const lines = [
    'New booking request from Divyanshu Gaur Photography website',
    '',
    `Full Name: ${booking['Full Name']}`,
    `Email Address: ${booking['Email Address']}`,
    `Phone Number: ${booking['Phone Number']}`,
    `Session Type: ${booking['Session Type']}`,
    `Preferred Date: ${booking['Preferred Date']}`,
    `Vision: ${booking['Tell me about your vision']}`
  ];

  const message = lines.join('\n');
  const whatsappUrl = `https://wa.me/918429873449?text=${encodeURIComponent(message)}`;
  const emailUrl = `mailto:divyanshukumar069@gmail.com?subject=${encodeURIComponent('New booking request')}&body=${encodeURIComponent(message)}`;

  const opened = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  if (!opened) {
    window.location.href = emailUrl;
  }

  form.style.opacity    = '0';
  form.style.transition = 'opacity 0.4s';
  setTimeout(() => {
    form.style.display = 'none';
    success.classList.add('visible');
  }, 400);
}


// ── MODAL ──────────────────────────────────
function openModal() {
  document.getElementById('modalOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });


// ── FLOATING NAME LETTER SHIMMER ───────────
const nameSpans = document.querySelectorAll('.floating-name span:not(.fn-last)');
nameSpans.forEach((span, i) => {
  span.addEventListener('mouseenter', () => {
    span.style.color       = '#c9a96e';
    span.style.textShadow  = '0 0 60px rgba(201,169,110,0.8)';
    span.style.transform   = 'translateY(-16px) scale(1.1)';
    span.style.transition  = 'all 0.3s cubic-bezier(0.34,1.56,0.64,1)';
    span.style.webkitTextStroke = '0px';
  });
  span.addEventListener('mouseleave', () => {
    span.style.color       = 'transparent';
    span.style.textShadow  = '';
    span.style.transform   = '';
    span.style.webkitTextStroke = '1px #c9a96e';
  });
});


// ── GALLERY ITEMS STAGGER ON LOAD ─────────
window.addEventListener('load', () => {
  document.querySelectorAll('.gallery-item').forEach((item, i) => {
    item.style.transitionDelay = `${i * 0.07}s`;
  });
});


// ── REG BOX GLOW FOLLOW MOUSE ─────────────
const regBox = document.getElementById('regBox');
if (regBox) {
  regBox.addEventListener('mousemove', e => {
    const rect = regBox.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    regBox.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(201,169,110,0.06), var(--surface) 60%)`;
  });
  regBox.addEventListener('mouseleave', () => {
    regBox.style.background = '';
  });
}


// ── SMOOTH ANCHOR SCROLL ──────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
