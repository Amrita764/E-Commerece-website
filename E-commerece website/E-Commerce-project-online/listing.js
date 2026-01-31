// Product listing with search/filter/sort
function populateCategories() {
  const select = document.getElementById("category");
  if (!select) return;
  const cats = ["", ...new Set(products.map(p => p.category))];
  select.innerHTML = cats.map(c => `<option value="${c}">${c || "All Categories"}</option>`).join("");
}

function renderProducts(list) {
  const grid = document.getElementById("products-grid");
  grid.innerHTML = "";
  list.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <div class="card-body">
        <h3>${p.name}</h3>
        <div class="meta">${p.category} • ${p.rating} ★</div>
        <div class="price">${formatINR(p.price)}</div>
        <div class="actions">
          <a class="btn" href="product.html?id=${p.id}">View</a>
          <button class="btn btn-primary" data-id="${p.id}">Add</button>
        </div>
      </div>`;
    grid.appendChild(card);
  });
}

function applyFilters() {
  const q = document.getElementById("search").value.toLowerCase();
  const cat = document.getElementById("category").value;
  const sort = document.getElementById("sort").value;

  let list = products.filter(p =>
    (!q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)) &&
    (!cat || p.category === cat)
  );

  if (sort === "price-asc") list.sort((a,b)=>a.price-b.price);
  if (sort === "price-desc") list.sort((a,b)=>b.price-a.price);
  if (sort === "name-asc") list.sort((a,b)=>a.name.localeCompare(b.name));
  if (sort === "name-desc") list.sort((a,b)=>b.name.localeCompare(a.name));

  renderProducts(list);
}

document.addEventListener("DOMContentLoaded", () => {
  populateCategories();
  renderProducts(products);

  document.getElementById("search").addEventListener("input", applyFilters);
  document.getElementById("category").addEventListener("change", applyFilters);
  document.getElementById("sort").addEventListener("change", applyFilters);

  document.getElementById("products-grid").addEventListener("click", (e) => {
    if (e.target.matches("button[data-id]")) {
      const id = Number(e.target.getAttribute("data-id"));
      const cart = readCart();
      const idx = cart.findIndex(i => i.id === id);
      if (idx >= 0) cart[idx].qty += 1;
      else cart.push({ id, qty: 1 });
      writeCart(cart);
      updateCartBadge();
    }
  });
});
