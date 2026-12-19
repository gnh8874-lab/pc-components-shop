const products = [
  {
    id: 1,
    category: "pc",
    categoryName: "Готовий ПК",
    name: "VOID X1 — RTX 5070",
    price: 62999,
    badge: "Хіт",
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 2,
    category: "gpu",
    categoryName: "Відеокарта",
    name: "ASUS Prime GeForce RTX 5070",
    price: 32999,
    badge: "Новинка",
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 3,
    category: "cpu",
    categoryName: "Процесор",
    name: "AMD Ryzen 7 9800X3D",
    price: 18999,
    badge: "-8%",
    image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 4,
    category: "pc",
    categoryName: "Готовий ПК",
    name: "VOID AERO — RTX 4060",
    price: 38999,
    badge: "",
    image: "https://images.unsplash.com/photo-1593640495253-23196b27a87f?auto=format&fit=crop&w=700&q=85"
  }
];

const grid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartTitleCount = document.getElementById("cartTitleCount");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const searchPanel = document.getElementById("searchPanel");
const searchInput = document.getElementById("searchInput");
let cart = [];

function formatPrice(price) {
  return new Intl.NumberFormat("uk-UA").format(price) + " ₴";
}

function renderProducts(items = products) {
  grid.innerHTML = items.map(product => `
    <article class="product-card" data-category="${product.category}">
      <div class="product-image">
        ${product.badge ? `<span class="badge">${product.badge}</span>` : ""}
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
      </div>
      <div class="product-info">
        <div class="product-category">${product.categoryName}</div>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-bottom">
          <span class="product-price">${formatPrice(product.price)}</span>
          <button class="add-button" data-id="${product.id}" aria-label="Додати ${product.name} до кошика">+</button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderCart() {
  cartCount.textContent = cart.length;
  cartTitleCount.textContent = `(${cart.length})`;
  if (!cart.length) {
    cartItems.innerHTML = `<div class="cart-empty">Кошик порожній</div>`;
  } else {
    cartItems.innerHTML = cart.map((product, index) => `
      <div class="cart-item">
        <img src="${product.image}" alt="" />
        <div>
          <div class="cart-item-name">${product.name}</div>
          <div class="cart-item-price">${formatPrice(product.price)}</div>
        </div>
        <button class="remove-item" data-index="${index}" aria-label="Видалити товар">×</button>
      </div>
    `).join("");
  }
  cartTotal.textContent = formatPrice(cart.reduce((sum, product) => sum + product.price, 0));
}

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  overlay.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  overlay.classList.remove("open");
}

renderProducts();

grid.addEventListener("click", event => {
  const button = event.target.closest(".add-button");
  if (!button) return;
  const product = products.find(item => item.id === Number(button.dataset.id));
  cart.push(product);
  renderCart();
  openCart();
});

cartItems.addEventListener("click", event => {
  const button = event.target.closest(".remove-item");
  if (!button) return;
  cart.splice(Number(button.dataset.index), 1);
  renderCart();
});

document.querySelectorAll(".filter-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".filter-tab").forEach(item => item.classList.remove("active"));
    tab.classList.add("active");
    const filter = tab.dataset.filter;
    renderProducts(filter === "all" ? products : products.filter(product => product.category === filter));
  });
});

document.querySelectorAll(".category-card").forEach(card => {
  card.addEventListener("click", () => {
    const filter = card.dataset.filter;
    document.querySelectorAll(".filter-tab").forEach(tab => {
      tab.classList.toggle("active", tab.dataset.filter === filter);
    });
    renderProducts(products.filter(product => product.category === filter));
  });
});

document.getElementById("cartToggle").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

document.querySelector(".announcement-close").addEventListener("click", event => {
  event.currentTarget.closest(".announcement").remove();
  searchPanel.style.top = "0";
});

document.getElementById("searchToggle").addEventListener("click", () => {
  searchPanel.classList.add("open");
  setTimeout(() => searchInput.focus(), 300);
});
document.getElementById("searchClose").addEventListener("click", () => searchPanel.classList.remove("open"));

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();
  renderProducts(products.filter(product =>
    product.name.toLowerCase().includes(query) ||
    product.categoryName.toLowerCase().includes(query) ||
    product.category.includes(query)
  ));
});
