'use strict';

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

$('#year').textContent = new Date().getFullYear();

// Mobile menu
const nav = $('#nav');
const menuBtn = $('#menu-btn');
const setMenu = (open) => {
  nav.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
};
menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });

// Scroll progress bar
const bar = $('.progress span');
addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
}, { passive: true });

// Reveal on scroll
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    });
  }, { threshold: 0.08 });
  $$('.reveal').forEach((el) => io.observe(el));
}

// Care kit explorer: [icon, badge, title, description, impact]
const kit = {
  inhaler: ['wind', 'Emergency Relief Core', 'Salbutamol Reliever Inhaler',
    'A fast-acting bronchodilator that relaxes tightened airway muscles within minutes during an asthma attack or severe bronchitis episode, bridging the gap until medical care.',
    'Equips school health corners and low-income patients, helping prevent avoidable hospital visits and missed school days.'],
  spacer: ['spacer', 'Effective Medication Delivery', 'Inhalation Spacer Chamber',
    'A spacer holds the mist briefly so children and elders can breathe it in naturally, without having to time a breath with the inhaler.',
    'Improves delivery to the lower airways while reducing throat irritation.'],
  masks: ['shield', 'Daily Environmental Shield', 'Medical Protective Face Masks',
    'Protective masks give an immediate barrier against roadside dust, smoke, pollen and pollutants.',
    'Helps prevent flare-ups for students walking to school and elders in dusty neighbourhoods.'],
  medicine: ['pill', 'Partner-Guided Care', 'Essential Respiratory Medicines',
    'Curated with licensed healthcare partners and local dispensaries to help manage airway inflammation and symptoms under medical guidance.',
    'Eases the financial burden on families and dispensaries facing stockouts.'],
  hygiene: ['spark', 'Safe & Sterile Handling', 'Sterile Wipes & Hand Sanitizer',
    'Clean hands and sanitized mouthpieces help prevent secondary respiratory infections.',
    'Supports hygienic care where clean running water may not be available.'],
  booklet: ['book', 'Life-Saving Knowledge', 'RespireEasy Booklet',
    'An illustrated pocket guide to recognising distress, using an inhaler and spacer, and following the 4-step first-aid response.',
    'Empowers teachers, students, parents and neighbours to act calmly in an emergency.']
};

const buttons = $$('[data-kit]');
buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const [icon, badge, title, desc, impact] = kit[button.dataset.kit];
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    $('#kit-icon').setAttribute('href', `#i-${icon}`);
    $('#kit-badge').textContent = badge;
    $('#kit-title').textContent = title;
    $('#kit-desc').textContent = desc;
    $('#kit-impact').textContent = impact;
  });
});

// Partner form: hands the message to WhatsApp
$('#partner-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const value = (key) => String(data.get(key)).trim();
  const text = `Hello RespireEasy,\nName: ${value('name')}\nContact: ${value('contact')}\nArea: ${value('type')}\n\n${value('message')}`;
  const url = `https://wa.me/254796555439?text=${encodeURIComponent(text)}`;
  $('#wa-link').href = url;
  $('#form-status').hidden = false;
  window.open(url, '_blank', 'noopener,noreferrer');
});
