// Single product page
function getQueryId() {
  const u = new URL(window.location.href);
  return Number(u.searchParams.get("id"));
}
function renderProduct(p) {
  const root = document.getElementById("product-details");
  root.innerHTML = `
    <div class="box">
      <img src="${p.image}" alt="${p.name}">
    </div>
    <div class="box">
      <h2>${p.name}</h2>
      <div class="meta">${p.category} • ${p.rating} ★ • In stock: ${p.stock}</div>
      <div class="price">${formatINR(p.price)}</div>
      <p>${p.description}</p>
      <div class="actions" style="margin-top:12px">
        <button id="add" class="btn btn-primary">Add to Cart</button>
      </div>
    </div>`;
  document.getElementById("add").addEventListener("click", () => {
    const cart = readCart();
    const idx = cart.findIndex(i => i.id === p.id);
    if (idx >= 0) cart[idx].qty += 1;
    else cart.push({ id: p.id, qty: 1 });
    writeCart(cart);
    updateCartBadge();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const id = getQueryId();
  const p = products.find(x => x.id === id);
  if (!p) {
    document.getElementById("product-details").textContent = "Product not found.";
    return;
  }
  renderProduct(p);
});
