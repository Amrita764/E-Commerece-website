// Home page: render featured
document.addEventListener("DOMContentLoaded", () => {
  const cont = document.getElementById("featured-products");
  if (!cont) return;
  const featured = products.slice(0, 4);
  featured.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <div class="card-body">
        <h3>${p.name}</h3>
        <div class="meta">Rating: ${p.rating} ★</div>
        <div class="price">${formatINR(p.price)}</div>
        <div class="actions">
          <a class="btn" href="product.html?id=${p.id}">View</a>
          <button class="btn btn-primary" data-id="${p.id}">Add to Cart</button>
        </div>
      </div>`;
    cont.appendChild(card);
  });

  cont.addEventListener("click", (e) => {
    if (e.target.matches("button[data-id]")) {
      const id = Number(e.target.getAttribute("data-id"));
      const prod = products.find(x => x.id === id);
      const cart = readCart();
      const idx = cart.findIndex(i => i.id === id);
      if (idx >= 0) cart[idx].qty += 1;
      else cart.push({ id, qty: 1 });
      writeCart(cart);
      updateCartBadge();
    }
  });
});
