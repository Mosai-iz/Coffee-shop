// plugins-init.js — Third-party placeholder initialization
document.addEventListener('DOMContentLoaded', () => {
  // Social feed placeholder
  const social = document.getElementById('plugin-social');
  if (social) {
    const feed = document.createElement('div');
    feed.className = 'twitter-feed';
    feed.innerHTML = '<p><strong>Latest Tweets</strong></p><p class="muted">[Twitter feed placeholder — configure in production]</p>';
    social.innerHTML = '';
    social.appendChild(feed);
  }

  // Stripe payment placeholder
  const payment = document.getElementById('plugin-payment');
  if (payment) {
    const box = document.createElement('div');
    box.className = 'stripe-placeholder';
    box.innerHTML = '<p><strong>Payment widget</strong></p><p class="muted">Stripe placeholder — replace with live integration.</p>';
    payment.innerHTML = '';
    payment.appendChild(box);
  }
});
