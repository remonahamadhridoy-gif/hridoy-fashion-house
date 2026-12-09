// Shared Hridoy Fashion House functionality.
const WHATSAPP_NUMBER = '8801316695452';
const CART_KEY = 'hridoy-fashion-cart';

function getCart() { return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); }
function saveCart(cart) { localStorage.setItem(CART_KEY, JSON.stringify(cart)); updateCartCount(); }
function updateCartCount() {
  const count = getCart().reduce((total, item) => total + item.quantity, 0);
  document.querySelectorAll('[data-cart-count]').forEach(el => el.textContent = count);
}
function addToCart(id) {
  const cart = getCart(); const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity += 1; else cart.push({ id, quantity: 1 });
  saveCart(cart); showToast('Added to your cart');
}
function removeFromCart(id) { saveCart(getCart().filter(item => item.id !== id)); renderCart(); }
function changeQuantity(id, change) {
  const cart = getCart(); const item = cart.find(item => item.id === id);
  if (item) item.quantity += change;
  saveCart(cart.filter(item => item.quantity > 0)); renderCart();
}
function showToast(message) { const toast = document.querySelector('.toast'); if (!toast) return; toast.textContent = message; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2200); }

function productCard(product) {
  return `<article class="product-card"><a href="product.html?id=${product.id}" class="product-image-wrap"><img src="${product.image}" alt="${product.name}"><span class="badge">${product.badge}</span></a><div class="product-card-body"><p class="eyebrow">${product.category}</p><h3><a href="product.html?id=${product.id}">${product.name}</a></h3><div class="product-row"><strong>${formatPrice(product.price)}</strong><button class="icon-button" aria-label="Add ${product.name} to cart" onclick="addToCart(${product.id})">+</button></div></div></article>`;
}
function renderProducts(target, list = products) { const el = document.querySelector(target); if (el) el.innerHTML = list.map(productCard).join(''); }

function renderCart() {
  const list = document.querySelector('#cart-items'); if (!list) return;
  const cart = getCart();
  if (!cart.length) { list.innerHTML = '<div class="empty-state"><p class="eyebrow">Your cart is empty</p><h2>Find something you love.</h2><a class="button button-dark" href="shop.html">Continue shopping</a></div>'; document.querySelector('#cart-total').textContent = formatPrice(0); return; }
  let total = 0;
  list.innerHTML = cart.map(item => { const p = products.find(product => product.id === item.id); if (!p) return ''; total += p.price * item.quantity; return `<div class="cart-item"><img src="${p.image}" alt="${p.name}"><div class="cart-item-info"><p class="eyebrow">${p.category}</p><h3>${p.name}</h3><strong>${formatPrice(p.price)}</strong><div class="quantity"><button onclick="changeQuantity(${p.id}, -1)" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button onclick="changeQuantity(${p.id}, 1)" aria-label="Increase quantity">+</button></div></div><button class="text-button" onclick="removeFromCart(${p.id})">Remove</button></div>`; }).join('');
  document.querySelector('#cart-total').textContent = formatPrice(total);
}
function checkoutMessage(name, phone, address) {
  const cart = getCart(); let total = 0; const lines = cart.map(item => { const p = products.find(x => x.id === item.id); total += p.price * item.quantity; return `• ${p.name} x${item.quantity} — ${formatPrice(p.price * item.quantity)}`; }).join('\n');
  return `Hello Hridoy Fashion House! I would like to place an order.\n\nName: ${name}\nPhone: ${phone}\nAddress: ${address}\n\nOrder:\n${lines}\n\nTotal: ${formatPrice(total)}\nPayment: Cash on Delivery`;
}
function setupMenu() { const toggle = document.querySelector('.menu-toggle'); const nav = document.querySelector('.site-nav'); if (toggle) toggle.addEventListener('click', () => { nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', nav.classList.contains('open')); }); }
function setupCheckout() { const form = document.querySelector('#checkout-form'); if (!form) return; form.addEventListener('submit', e => { e.preventDefault(); const data = new FormData(form); window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(checkoutMessage(data.get('name'), data.get('phone'), data.get('address')))}`, '_blank'); }); }

document.addEventListener('DOMContentLoaded', () => { setupMenu(); updateCartCount(); renderCart(); setupCheckout(); });
