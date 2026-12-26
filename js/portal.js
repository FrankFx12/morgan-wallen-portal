// ============================================
// PORTAL LOGIC — WHATSAPP ONLY
// ============================================

const WHATSAPP_NUMBER = "15393593770"; // +1 (539) 359-3770

// Close toast notification
function closeToast() {
  const toast = document.getElementById('fanToast');
  if (toast) {
    toast.classList.add('hidden');
    setTimeout(() => toast.remove(), 400);
  }
}

// Theme Toggle
function toggleTheme() {
  const html = document.documentElement;
  const btn = document.getElementById('themeBtn');
  const current = html.getAttribute('data-theme');

  if (current === 'dark') {
    html.setAttribute('data-theme', 'light');
    if (btn) btn.textContent = '🌙';
    localStorage.setItem('theme', 'light');
  } else {
    html.setAttribute('data-theme', 'dark');
    if (btn) btn.textContent = '☀️';
    localStorage.setItem('theme', 'dark');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('theme');
  const btn = document.getElementById('themeBtn');

  if (saved === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (btn) btn.textContent = '☀️';
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
    if (btn) btn.textContent = '🌙';
  }

  // Set footer WhatsApp link
  const wa = document.getElementById('whatsappLink');
  if (wa) wa.href = `https://wa.me/${WHATSAPP_NUMBER}`;
});

// Hamburger Menu
function toggleMenu() {
  const menu = document.getElementById('navMenu');
  if (menu) {
    menu.classList.toggle('open');
  }
}

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  const menu = document.getElementById('navMenu');
  const hamburger = document.querySelector('.hamburger');
  if (!menu || !hamburger) return;

  if (!menu.contains(e.target) && !hamburger.contains(e.target)) {
    menu.classList.remove('open');
  }
});

// Booking — WhatsApp with pre-filled message
function book(item, price) {
  const message = encodeURIComponent(
    `Hello! I'm interested in booking: ${item} ($${price}). Please provide more details.`
  );
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
  window.open(whatsappUrl, '_blank');
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});