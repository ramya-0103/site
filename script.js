const accessKey = '-eQoERiwTIJyF04dXMeZl3veJqgEkcvFw8vP51mopKc'; // your Unsplash key

const products = [];

async function fetchImages(query = 'ikea decor') {
  const res = await fetch(`https://api.unsplash.com/search/photos?query=${query}&client_id=${accessKey}&per_page=8`);
  if (!res.ok) {
    console.error('API error', res.status, res.statusText);
    return;
  }
  const data = await res.json();
  return data.results;
}

async function init() {
  const images = await fetchImages();
  if (!images) return;

  // Featured image
  const featured = document.getElementById('featured');
  const imgItem = images[0];
  featured.innerHTML = `
    <img src="${imgItem.urls.small}" alt="${imgItem.alt_description}" />
    <h3>${imgItem.alt_description || 'Decorative Item'}</h3>
  `;

  // Products
  images.forEach((img, idx) => {
    const price = Math.floor(Math.random() * 500) + 50;
    products.push({
      id: idx,
      title: img.alt_description || 'Decor Item',
      photographer: img.user.name,
      image: img.urls.small,
      price
    });
  });

  renderProducts();
}

function renderProducts() {
  const container = document.getElementById('product-container');
  container.innerHTML = '';
  products.forEach(prod => {
    const div = document.createElement('div');
    div.className = 'product-card';
    div.innerHTML = `
      <img src="${prod.image}" alt="${prod.title}" />
      <h3>${prod.title}</h3>
      <p class="price">$${prod.price}</p>
      <p>By ${prod.photographer}</p>
      <button class="add-to-cart" onclick="addToCart(${prod.id})">Add to Cart</button>
    `;
    container.appendChild(div);
  });
}

// ---- CHANGED PART: Add to Cart via PHP ----
async function addToCart(id) {
  const product = products.find(p => p.id === id);

  const res = await fetch("cart.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product)
  });

  const data = await res.json();
  updateCartUI(data);
}

function updateCartUI(data) {
  document.getElementById("cart-count").textContent = data.cart.length;
  const itemsDiv = document.getElementById("cart-items");
  itemsDiv.innerHTML = "";
  data.cart.forEach(item => {
    const div = document.createElement("div");
    div.className = "cart-item";
    div.textContent = `${item.title} - $${item.price}`;
    itemsDiv.appendChild(div);
  });
  document.getElementById("cart-total").textContent = `Total: $${data.total}`;
}

function toggleCart() {
  document.getElementById('cart-sidebar').classList.toggle('open');
}

document.getElementById('searchBtn').addEventListener('click', async () => {
  const query = document.getElementById('search').value || 'ikea decor';
  const results = await fetchImages(query);
  if (results) {
    products.length = 0;
    await initSearchResults(results);
  }
});

function initSearchResults(images) {
  const featured = document.getElementById('featured');
  const imgItem = images[0];
  featured.innerHTML = `
    <img src="${imgItem.urls.small}" alt="${imgItem.alt_description}" />
    <h3>${imgItem.alt_description || 'Decor Item'}</h3>
  `;
  products.length = 0;
  images.forEach((img, idx) => {
    const price = Math.floor(Math.random() * 500) + 50;
    products.push({
      id: idx,
      title: img.alt_description || 'Decor Item',
      photographer: img.user.name,
      image: img.urls.small,
      price
    });
  });
  renderProducts();
}

document.getElementById('cartBtn').addEventListener('click', toggleCart);

// Initialize app
init();
