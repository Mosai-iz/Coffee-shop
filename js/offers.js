// offers.js — Special Offers subscription logic
function subscribe(level) {
  alert(`You have subscribed to the ${level} plan. Confirmation simulated.`);
}

document.addEventListener('DOMContentLoaded', () => {
  const inlineForm = document.getElementById('signupInline');
  if (inlineForm) {
    inlineForm.addEventListener('submit', e => {
      e.preventDefault();
      const email = inlineForm.querySelector('#signupEmail').value.trim();
      if (email && email.includes('@')) {
        localStorage.setItem('bean_subscriber', email);
        alert('Thanks for signing up! 10% discount applied.');
      } else {
        alert('Please enter a valid email.');
      }
    });
  }
});

/* ---------- Bean Boutique Offers Script ---------- */

document.addEventListener('DOMContentLoaded', () => {
  const signupForm = document.getElementById('signupInline');

  if (signupForm) {
    signupForm.addEventListener('submit', e => {
      e.preventDefault();
      const email = document.getElementById('signupEmail').value.trim();
      if (email) {
        showToast(`🎉 Thanks ${email}! Your 10% off code is on the way.`);
        e.target.reset();
      } else {
        showToast(`⚠ Please enter a valid email address.`);
      }
    });
  }
});

/* Simulate Subscription Confirmation */
function subscribe(plan) {
  showToast(`✅ You’ve subscribed to the ${plan} Plan!`);
}

// js/offers.js
function subscribe(plan) {
  const modal = document.getElementById('paymentModal');
  const planText = document.getElementById('selectedPlan');
  planText.textContent = `Plan: ${plan} Subscription`;
  modal.classList.remove('hidden');
}

function closePaymentModal() {
  const modal = document.getElementById('paymentModal');
  modal.classList.add('hidden');
}

// Payment Form Handler
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('paymentForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const name = document.getElementById('subName').value.trim();
    const email = document.getElementById('subEmail').value.trim();

    if (!name || !email) {
      alert('Please fill in all fields.');
      return;
    }

    // Simulated payment success
    alert(`✅ Thank you, ${name}! Your subscription has been confirmed. A receipt will be sent to ${email}.`);

    form.reset();
    closePaymentModal();
  });
});
