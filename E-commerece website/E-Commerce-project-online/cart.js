// Cart page
function enrich(cart) {
  return cart.map(item => {
    const p = products.find(x => x.id === item.id);
    return { ...item, ...p, line: item.qty * p.price };
  });
}
function renderCart() {
  const container = document.getElementById("cart-container");
  const cart = enrich(readCart());
  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty.</p>";
    return;
  }
  container.innerHTML = "";
  cart.forEach(item => {
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div>
        <h3>${item.name}</h3>
        <div class="meta">${item.category} • ${item.rating} ★</div>
        <div class="price">${formatINR(item.line)}</div>
        <div class="qty">
          <button data-action="dec" data-id="${item.id}">-</button>
          <span>${item.qty}</span>
          <button data-action="inc" data-id="${item.id}">+</button>
          <button data-action="remove" data-id="${item.id}" style="margin-left:8px">Remove</button>
        </div>
      </div>
      <div>${formatINR(item.price)}</div>
    `;
    container.appendChild(row);
  });

  const total = cart.reduce((s,i)=>s+i.line,0);
  const totalEl = document.createElement("div");
  totalEl.style.textAlign = "right";
  totalEl.style.marginTop = "8px";
  totalEl.innerHTML = `<strong>Total: ${formatINR(total)}</strong>`;
  container.appendChild(totalEl);
}

document.addEventListener("DOMContentLoaded", () => {
  renderCart();

  document.getElementById("cart-container").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const action = btn.getAttribute("data-action");
    const id = Number(btn.getAttribute("data-id"));
    const cart = readCart();
    const idx = cart.findIndex(i => i.id === id);
    if (idx < 0) return;
    if (action === "inc") cart[idx].qty += 1;
    if (action === "dec") cart[idx].qty = Math.max(1, cart[idx].qty - 1);
    if (action === "remove") cart.splice(idx, 1);
    writeCart(cart);
    updateCartBadge();
    renderCart();
  });
});
