/* ════════════════════════════════════════════════
   POSITIVUS — script.js
════════════════════════════════════════════════ */

// ── HAMBURGER MENU ──
function toggleMenu() {
  const btn = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');
  if (btn) btn.classList.toggle('open');
  if (menu) menu.classList.toggle('open');
}

// ── TESTIMONIAL SLIDER ──
const testiStates = {};

function getState(trackId) {
  if (!testiStates[trackId]) {
    const track = document.getElementById(trackId);
    const count = track ? track.children.length : 0;
    testiStates[trackId] = { index: 0, count };
  }
  return testiStates[trackId];
}

function updateTesti(trackId, dotsId) {
  const state = getState(trackId);
  const track = document.getElementById(trackId);
  const dots = document.querySelectorAll('#' + dotsId + ' .tdot');
  if (track) track.style.transform = `translateX(-${state.index * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === state.index));
}

function slideTesti(trackId, dotsId, dir) {
  const state = getState(trackId);
  state.index = (state.index + dir + state.count) % state.count;
  updateTesti(trackId, dotsId);
}

function goTesti(trackId, dotsId, idx) {
  const state = getState(trackId);
  state.index = idx;
  updateTesti(trackId, dotsId);
}

// Auto-advance testimonials
setInterval(() => {
  if (document.getElementById('homeTrack')) slideTesti('homeTrack', 'homeDots', 1);
}, 5000);

setInterval(() => {
  if (document.getElementById('ucTrack')) slideTesti('ucTrack', 'ucDots', 1);
}, 5500);

// ── PROCESS ACCORDION ──
function toggleProc(head) {
  const item = head.closest('.proc-item');
  const btn = head.querySelector('.proc-toggle');
  const isOpen = item.classList.contains('open');
  item.classList.toggle('open', !isOpen);
  btn.textContent = isOpen ? '+' : '−';
}

// ── FAQ ACCORDION ──
function toggleFaq(el) {
  const item = el.closest('.faq-item');
  const btn = item.querySelector('.faq-toggle');
  const isOpen = item.classList.contains('open');
  item.classList.toggle('open', !isOpen);
  btn.textContent = isOpen ? '+' : '−';
}

// ── SCROLL REVEAL ──
function initReveal() {
  requestAnimationFrame(() => {
    const els = document.querySelectorAll('.reveal:not(.visible)');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => observer.observe(el));
  });
}

// Init on load
document.addEventListener('DOMContentLoaded', initReveal);
