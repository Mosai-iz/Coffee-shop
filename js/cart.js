/* ---------- Bean Boutique Cart ---------- */
const BEAN_CART_KEY = 'beanboutique_cart';

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(BEAN_CART_KEY)) || [];
  } catch (e) {
    console.error('Failed to parse cart from localStorage', e);
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(BEAN_CART_KEY, JSON.stringify(cart));
    updateCartUI();
  } catch (e) {
    console.error('Failed to save cart to localStorage', e);
  }
}

function clearCart() {
  localStorage.removeItem(BEAN_CART_KEY);
  updateCartUI();
  renderCart(); 
}

/* add item: expects item to include id, name, price, type ('coffee'|'equipment'|'event'), optional image, optional date */
function addToCart(item) {
  if (!item || !item.id) {
    console.warn('addToCart called with invalid item', item);
    showToast && showToast('Unable to add item - invalid data');
    return;
  }

  const cart = getCart();
  // Prevent exact duplicate (id + type). If you want multiples, remove this check.
  const exists = cart.find(i => i.id === item.id && i.type === item.type);
  if (!exists) cart.push(item);
  saveCart(cart);

  // lightweight UX feedback
  if (typeof showToast === 'function') showToast(`${item.name} added to cart`);
}

/* remove specific item by id + type (type optional) */
function removeFromCart(id, type) {
  if (!id) return;
  let cart = getCart();
  cart = cart.filter(item => !(item.id === id && (!type || item.type === type)));
  saveCart(cart);
  renderCart();
  if (typeof showToast === 'function') showToast('Item removed from cart');
}

/* For event bookings API / friendly wrapper */
function bookEvent(eventDetails) {
  addToCart({
    id: eventDetails.id,
    name: eventDetails.name,
    price: eventDetails.price || 0,
    date: eventDetails.date || '',
    type: 'event',
    image: eventDetails.image || ''
  });
}

/* Update any cart badge/counts in header/nav */
function updateCartUI() {
  const cart = getCart();
  const count = cart.length;

  // badge by id
  const el = document.getElementById('cartCount');
  if (el) el.textContent = count;

  // also support elements with .cart-badge class (some pages may use it)
  const badges = document.querySelectorAll('.cart-badge');
  badges.forEach(b => b.textContent = count);

  // update any nav "Cart (N)" anchors if present
  const anchors = document.querySelectorAll('a[href*="shopping-cart"]');
  anchors.forEach(a => {
    // If anchor contains Cart (x), replace the number; otherwise skip
    a.innerHTML = a.innerHTML.replace(/Cart\s*\(\d+\)/i, `Cart (${count})`);
    // fallback: if anchor text equals 'Cart' or contains 'Cart', append count in a span
    if (!/Cart\s*\(\d+\)/i.test(a.innerHTML) && /Cart/i.test(a.innerText)) {
      a.innerHTML = `Cart (<span id="cartCount-inline">${count}</span>)`;
    }
  });
}

/* Render cart page: expects specific container sections */
function renderCart() {
  const cartItems = getCart();

  // find category containers
  const coffeeCart = document.querySelector("#coffeeCart .cart-items");
  const equipmentCart = document.querySelector("#equipmentCart .cart-items");
  const eventCart = document.querySelector("#eventCart .cart-items");
  const totalEl = document.getElementById("cartTotal");
  const cartCountEl = document.getElementById("cartCount");

  // if page doesn't have cart sections, bail gracefully after updating badge
  const isCartPage = !!(coffeeCart || equipmentCart || eventCart || totalEl);

  // clear containers when present
  if (coffeeCart) coffeeCart.innerHTML = '';
  if (equipmentCart) equipmentCart.innerHTML = '';
  if (eventCart) eventCart.innerHTML = '';

  let total = 0;
  let count = 0;

  cartItems.forEach(item => {
    // create structured cart item
    const card = document.createElement('div');
    card.className = 'cart-item';

    const thumbHtml = item.image ? `<img src="${item.image}" alt="${item.name}" class="cart-thumb">` : '';
    const dateHtml = item.date ? `<p class="event-date">${item.date}</p>` : '';

    const rightHtml = (item.price === 0 && item.type === 'event') 
      ? `<span class="registered">✅ Registered</span>`
      : `<p class="price">$${(item.price || 0).toFixed(2)}</p>`;

    card.innerHTML = `
      ${thumbHtml}
      <div class="cart-details">
        <h4>${item.name}</h4>
        ${dateHtml}
        ${rightHtml}
      </div>
      <button class="remove-btn" aria-label="Remove ${item.name}">✖</button>
    `;

    // remove button handler (delegated fallback)
    card.querySelector('.remove-btn').addEventListener('click', () => removeFromCart(item.id, item.type));

    // append to appropriate category
    if (item.type === 'coffee' && coffeeCart) coffeeCart.appendChild(card);
    else if (item.type === 'equipment' && equipmentCart) equipmentCart.appendChild(card);
    else if (item.type === 'event' && eventCart) eventCart.appendChild(card);

    total += (item.price && !isNaN(item.price)) ? item.price : 0;
    count++;
  });

  // update totals & counts on cart page
  if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
  if (cartCountEl) cartCountEl.textContent = count;

  // ensure header badges reflect latest
  updateCartUI();

  // if cart page but empty, show a friendly empty-state
  if (isCartPage && cartItems.length === 0) {
    const mainContainer = document.querySelector('.cart-items') || null;
    // developers can rely on present HTML to show empty states otherwise
  }
}

/* Sync across tabs/windows */
window.addEventListener('storage', (e) => {
  if (e.key === BEAN_CART_KEY) {
    // other tab changed cart — re-render UI
    updateCartUI();
    renderCart();
  }
});

/* On DOM ready: robustly initialize UI */
document.addEventListener('DOMContentLoaded', () => {
  // Clean up any legacy keys if you want (optional):
  // migrateLegacyKeys();

  updateCartUI();
  renderCart();
});

/* Optional: helper for migrating old storage keys (uncomment & adapt if needed)
function migrateLegacyKeys() {
  const legacy = localStorage.getItem('cart') || localStorage.getItem('cartItems');
  if (legacy) {
    try {
      const parsed = JSON.parse(legacy);
      if (Array.isArray(parsed)) {
        const current = getCart();
        // Merge without duplicates by id+type
        parsed.forEach(item => {
          if (!current.find(c => c.id === item.id && c.type === item.type)) current.push(item);
        });
        saveCart(current);
        // remove legacy keys
        localStorage.removeItem('cart');
        localStorage.removeItem('cartItems');
      }
    } catch (e) {
      console.warn('legacy migration failed', e);
    }
  }
}
*/

