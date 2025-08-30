
async function loadProducts(){
  const res = await fetch('./data/products.json', {cache:'no-store'});
  const data = await res.json();
  return data.products || [];
}

function makeAffiliate(url){
  try{
    const u = new URL(url);
    if(!u.searchParams.get('tag') && window.AMAZON_ASSOC_TAG){
      u.searchParams.set('tag', window.AMAZON_ASSOC_TAG);
    }
    return u.toString();
  }catch(e){
    return url;
  }
}

function cardHTML(p){
  const img = p.image || '';
  const title = p.title || 'Product';
  const desc = p.description || '';
  const price = p.price || '';
  const href = makeAffiliate(p.amazon_url || '#');
  return `
  <article class="card">
    <div class="image">${img ? `<img src="${img}" alt="${title}">` : '<span style="color:#98a2b3">No image set</span>'}</div>
    <h3>${title}</h3>
    ${desc ? `<p>${desc}</p>` : ''}
    ${price ? `<p class="price"><strong>${price}</strong></p>` : ''}
    <a class="btn" target="_blank" rel="nofollow sponsored noopener" href="${href}">View on Amazon</a>
  </article>`;
}

function render(products){
  const q = document.getElementById('q').value.trim().toLowerCase();
  const grid = document.getElementById('grid');
  const list = q ? products.filter(p => (p.title||'').toLowerCase().includes(q) || (p.tags||'').toLowerCase().includes(q)) : products;
  grid.innerHTML = list.map(cardHTML).join('') || '<p style="opacity:.8">No products yet.</p>';
}

(async function(){
  const products = await loadProducts();
  render(products);
  document.getElementById('go').addEventListener('click', ()=>render(products));
  document.getElementById('q').addEventListener('keydown', (e)=>{ if(e.key==='Enter') render(products); });
})();
