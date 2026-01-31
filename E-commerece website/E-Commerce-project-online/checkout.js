// Checkout (demo only)
function buildSummary() {
  const cart = JSON.parse(localStorage.getItem("mystore_cart") || "[]");
  if (!cart.length) return "<p>No items in cart.</p>";
  const items = cart.map(it => {
    const p = products.find(x => x.id === it.id);
    return `<li>${p.name} × ${it.qty} — ${formatINR(p.price * it.qty)}</li>`;
  }).join("");
  const total = cart.reduce((s,it)=>{
    const p = products.find(x => x.id === it.id);
    return s + (p ? p.price * it.qty : 0);
  },0);
  return `<ul>${items}</ul><p><strong>Total: ${formatINR(total)}</strong></p>`;
}

document.addEventListener("DOMContentLoaded", () => {
  const sum = document.getElementById("order-summary");
  sum.innerHTML = "<h3>Order Summary</h3>" + buildSummary();

  document.getElementById("checkout-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    if (!name || !email) return alert("Please enter name and email.");
    localStorage.removeItem("mystore_cart");
    updateCartBadge();
    document.querySelector("main.container").innerHTML = `
      <h1>Thank you, ${name}!</h1>
      <p>Your demo order has been placed. A confirmation would be sent to <strong>${email}</strong> in a real app.</p>
      <p><a class="btn" href="products.html">Continue shopping</a></p>
    `;
  });
});
