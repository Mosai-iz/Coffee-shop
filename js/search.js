// search.js — Live search filter for coffee products
document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('pageSearch');
  const items = document.querySelectorAll('#catalog .product');
  if (!input || !items.length) return;

  input.addEventListener('input', e => {
    const q = e.target.value.toLowerCase();
    items.forEach(item => {
      const text = item.dataset.title.toLowerCase();
      const match = text.includes(q);
      item.style.display = match ? '' : 'none';
      if (match && q) {
        item.classList.add('highlight');
      } else {
        item.classList.remove('highlight');
      }
    });
  });
});
