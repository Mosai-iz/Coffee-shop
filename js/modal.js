// modal.js — First-visit welcome popup
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('welcomeModal');
  if (!modal) return;

  const closeBtns = modal.querySelectorAll('.modal-close');
  const signupForm = modal.querySelector('#modalSignup');

  function openModal() {
    modal.style.display = 'block';
    modal.setAttribute('aria-hidden', 'false');
  }
  function closeModal() {
    modal.style.display = 'none';
    modal.setAttribute('aria-hidden', 'true');
  }

  // Show only once per user
  if (!localStorage.getItem('bean_firstVisit')) {
    openModal();
    localStorage.setItem('bean_firstVisit', 'seen');
  }

  closeBtns.forEach(btn => btn.addEventListener('click', closeModal));

  signupForm.addEventListener('submit', e => {
    e.preventDefault();
    const email = modal.querySelector('#modalEmail').value.trim();
    if (email && email.includes('@')) {
      localStorage.setItem('bean_subscriber', email);
      alert('Thanks for subscribing! 10% discount applied.');
      closeModal();
    } else {
      alert('Please enter a valid email address.');
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
});
