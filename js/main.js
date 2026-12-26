// Landing page logic

function enterPortal() {
  // Add a smooth fade-out effect before navigating
  const container = document.querySelector('.landing-container');
  
  if (container) {
    container.style.transition = 'opacity 0.6s ease';
    container.style.opacity = '0';
    
    setTimeout(() => {
      window.location.href = 'portal.html';
    }, 600);
  } else {
    // Fallback: navigate immediately
    window.location.href = 'portal.html';
  }
}

// Optional: preload portal page for faster navigation
document.addEventListener('DOMContentLoaded', () => {
  const link = document.createElement('link');
  link.rel = 'prefetch';
  link.href = 'portal.html';
  document.head.appendChild(link);
});