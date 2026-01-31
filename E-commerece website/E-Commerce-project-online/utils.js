// Utilities for cart & common UI
const CART_KEY = "mystore_cart";

function readCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch (e) { return []; }
}
function writeCart(cart) { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }

function getCartCount() { return readCart().reduce((sum, item) => sum + item.qty, 0); }

function setYear() {
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
}

function updateCartBadge() {
  const el = document.getElementById("cart-count");
  if (el) el.textContent = getCartCount();
}

function formatINR(n) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
}

document.addEventListener("DOMContentLoaded", () => {
  setYear();
  updateCartBadge();
});
