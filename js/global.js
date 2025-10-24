// global.js — Smooth scroll, nav toggle, tooltips
document.addEventListener('DOMContentLoaded', () => {
  // Smooth scrolling
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Equipment tooltips
  const equips = document.querySelectorAll('.equip');
  equips.forEach(equip => {
    equip.addEventListener('mouseenter', () => {
      const tip = equip.dataset.tip;
      if (tip) {
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = tip;
        document.body.appendChild(tooltip);
        const rect = equip.getBoundingClientRect();
        tooltip.style.left = rect.left + 'px';
        tooltip.style.top = rect.bottom + 'px';
        equip._tooltip = tooltip;
      }
    });
    equip.addEventListener('mouseleave', () => {
      if (equip._tooltip) {
        equip._tooltip.remove();
        equip._tooltip = null;
      }
    });
  });

  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const nav = document.querySelector('nav ul');
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
  }
});
