async function loadProducts() {
  const response = await fetch('data/products.json');
  const products = await response.json();
  const list = document.getElementById('product-list');
  list.innerHTML = '';
  products.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <h3>${p.name}</h3>
      <img src="${p.image}" alt="${p.name}" width="200">
      <p>${p.description}</p>
      <a href="${p.link}" target="_blank">
        <button>View on Amazon</button>
      </a>
    `;
    list.appendChild(card);
  });
}
loadProducts();
