// ── NAVIGATION ────────────────────────────────────────────────
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + pageId);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-links button[data-page]').forEach(btn => {
    btn.classList.toggle('active-nav', btn.dataset.page === pageId);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
  closeMenu();
  triggerReveal();
}

// ── MOBILE MENU ───────────────────────────────────────────────
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  const btn  = document.getElementById('hamburger');
  const open = menu.classList.toggle('open');
  btn.classList.toggle('open', open);
}
function closeMenu() {
  document.getElementById('mobileMenu').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');
}

// ── NAVBAR SCROLL ─────────────────────────────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 60);
  triggerReveal();
});

// ── SCROLL REVEAL ─────────────────────────────────────────────
function triggerReveal() {
  const reveals = document.querySelectorAll('.reveal:not(.visible)');
  reveals.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) {
      el.classList.add('visible');
    }
  });
}
window.addEventListener('load', triggerReveal);
window.addEventListener('scroll', triggerReveal);

// ── ARTICLE FILTER ────────────────────────────────────────────
function filterArticles(btn, filter) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  const allCards = document.querySelectorAll('.feat-card, .article-card');
  allCards.forEach(card => {
    const cat = card.dataset.cat || '';
    if (filter === 'all' || cat === filter) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });
}

// ── CONTACT FORM ──────────────────────────────────────────────
function submitForm(e) {
  e.preventDefault();
  document.getElementById('contactForm').style.display = 'none';
  document.getElementById('formSuccess').style.display = 'block';
  setTimeout(() => {
    document.getElementById('formSuccess').style.display = 'none';
    document.getElementById('contactForm').style.display = 'block';
    document.getElementById('contactForm').reset();
  }, 5000);
}

// ── BUTTON RIPPLE EFFECT ──────────────────────────────────────
document.addEventListener('click', function (e) {
  const btn = e.target.closest('button, .quick-card');
  if (!btn) return;
  const ripple = document.createElement('span');
  const rect   = btn.getBoundingClientRect();
  const size   = Math.max(rect.width, rect.height);
  ripple.style.cssText = `
    position:absolute;
    width:${size}px; height:${size}px;
    left:${e.clientX - rect.left - size/2}px;
    top:${e.clientY - rect.top - size/2}px;
    background:rgba(255,255,255,0.3);
    border-radius:50%;
    transform:scale(0);
    animation:ripple .6s ease-out forwards;
    pointer-events:none;
  `;
  if (getComputedStyle(btn).position === 'static') btn.style.position = 'relative';
  btn.style.overflow = 'hidden';
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 700);
});

// Inject ripple keyframe
const style = document.createElement('style');
style.textContent = `@keyframes ripple{0%{transform:scale(0);opacity:1}100%{transform:scale(4);opacity:0}}`;
document.head.appendChild(style);

// ── INIT ──────────────────────────────────────────────────────
triggerReveal();