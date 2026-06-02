const whatsappNumber = "5575981210040";
const productsKey = "autoprime_products";
const onlineOrdersKey = "autoprime_online_orders";

const starterProducts = [
  { id: 1, name: "Roda Volcano Strong Aro 17", category: "Rodas", price: 1899.9, cost: 1350, quantity: 6, stock: "Jogo com 4", description: "Acabamento diamantado, furacao 4x100 e visual esportivo.", image: "https://images.unsplash.com/photo-1600661653561-629509216228?auto=format&fit=crop&w=900&q=80" },
  { id: 2, name: "Roda Esportiva Black Aro 18", category: "Rodas", price: 2499.9, cost: 1780, quantity: 4, stock: "Jogo com 4", description: "Modelo preto fosco para sedans, hatchs e carros rebaixados.", image: "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&w=900&q=80" },
  { id: 3, name: "Pneu 195/55 R15 Touring", category: "Pneus", price: 389.9, cost: 265, quantity: 18, stock: "Unidade", description: "Boa durabilidade para uso urbano e rodoviario.", image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=900&q=80" },
  { id: 4, name: "Pneu 225/45 R17 Sport", category: "Pneus", price: 579.9, cost: 405, quantity: 12, stock: "Unidade", description: "Maior aderencia, estabilidade e resposta em curvas.", image: "https://images.unsplash.com/photo-1625047509168-a7026f36de04?auto=format&fit=crop&w=900&q=80" },
  { id: 5, name: "Shampoo Automotivo Neutro 1L", category: "Limpeza", price: 34.9, cost: 18, quantity: 30, stock: "Pronto uso", description: "Limpeza segura para pintura, rodas e partes externas.", image: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=900&q=80" },
  { id: 6, name: "Cera Liquida Alto Brilho", category: "Limpeza", price: 49.9, cost: 26, quantity: 21, stock: "500 ml", description: "Realce de brilho e protecao rapida para a pintura.", image: "https://images.unsplash.com/photo-1600320254374-ce2d293c324e?auto=format&fit=crop&w=900&q=80" },
  { id: 7, name: "Pretinho para Pneus Premium", category: "Limpeza", price: 29.9, cost: 14, quantity: 24, stock: "500 ml", description: "Acabamento escuro, limpo e uniforme nos pneus.", image: "https://images.unsplash.com/photo-1600661653561-629509216228?auto=format&fit=crop&w=900&q=80" },
  { id: 8, name: "Kit Microfibra Detalhamento", category: "Acessorios", price: 44.9, cost: 22, quantity: 40, stock: "5 panos", description: "Panos macios para secagem, acabamento e limpeza interna.", image: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=900&q=80" },
  { id: 9, name: "Calibrador Digital Portatil", category: "Acessorios", price: 89.9, cost: 48, quantity: 9, stock: "Bateria inclusa", description: "Mede a pressao dos pneus com leitura digital precisa.", image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80" },
  { id: 10, name: "Bico Cromado Antifurto", category: "Acessorios", price: 24.9, cost: 9, quantity: 35, stock: "Jogo com 4", description: "Detalhe cromado para rodas com chave de seguranca.", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80" },
  { id: 11, name: "Roda Concava Aro 20", category: "Rodas", price: 3899.9, cost: 2860, quantity: 2, stock: "Jogo com 4", description: "Design concavo para SUVs e projetos de alto impacto.", image: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=900&q=80" },
  { id: 12, name: "Pneu 265/60 R18 SUV", category: "Pneus", price: 799.9, cost: 560, quantity: 8, stock: "Unidade", description: "Estrutura reforcada para caminhonetes e SUVs.", image: "https://images.unsplash.com/photo-1591293835940-934a7c4f2d9b?auto=format&fit=crop&w=900&q=80" }
];

function readStorage(key, fallback) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return Array.isArray(data) ? data : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function loadProducts() {
  const saved = readStorage(productsKey, null);
  if (saved) return saved;
  writeStorage(productsKey, starterProducts);
  return starterProducts;
}

let products = loadProducts();
const state = { category: "todos", search: "", cart: [] };

const productGrid = document.querySelector("#productGrid");
const emptyState = document.querySelector("#emptyState");
const searchInput = document.querySelector("#searchInput");
const categoryButtons = document.querySelectorAll(".category-card");
const cartPanel = document.querySelector("#cartPanel");
const cartItems = document.querySelector("#cartItems");
const cartCount = document.querySelector("#cartCount");
const cartTotal = document.querySelector("#cartTotal");
const openCartButton = document.querySelector("#openCart");
const closeCartButton = document.querySelector("#closeCart");
const closeCartOverlay = document.querySelector("#closeCartOverlay");
const checkoutButton = document.querySelector("#checkoutButton");
const checkoutShortcut = document.querySelector("#checkoutShortcut");
const totalProductsLabel = document.querySelector("#totalProductsLabel");

const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

function normalizeText(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function availableProducts() {
  return products.filter((product) => Number(product.quantity) > 0);
}

function filteredProducts() {
  const search = normalizeText(state.search);
  return availableProducts().filter((product) => {
    const matchesCategory = state.category === "todos" || product.category === state.category;
    const matchesSearch = normalizeText(`${product.name} ${product.category} ${product.description}`).includes(search);
    return matchesCategory && matchesSearch;
  });
}

function renderProducts() {
  const items = filteredProducts();
  totalProductsLabel.textContent = `${availableProducts().length} produtos`;
  productGrid.innerHTML = items.map((product) => `
    <article class="product-card">
      <img class="product-image" src="${product.image}" alt="${product.name}">
      <div class="product-info">
        <div class="product-meta">
          <span class="badge">${product.category}</span>
          <span class="stock">${product.stock || `${product.quantity} em estoque`}</span>
        </div>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="price-row">
          <strong class="price">${money.format(Number(product.price))}</strong>
          <button class="button primary add-button" type="button" data-add="${product.id}">Adicionar</button>
        </div>
      </div>
    </article>
  `).join("");
  emptyState.style.display = items.length ? "none" : "block";
}

function cartQuantity() {
  return state.cart.reduce((sum, item) => sum + item.quantity, 0);
}

function cartSubtotal() {
  return state.cart.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
}

function renderCart() {
  cartCount.textContent = cartQuantity();
  cartTotal.textContent = money.format(cartSubtotal());
  if (!state.cart.length) {
    cartItems.innerHTML = '<p class="cart-empty">Seu carrinho esta vazio. Adicione produtos da vitrine para montar o pedido.</p>';
    return;
  }

  cartItems.innerHTML = state.cart.map((item) => `
    <article class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div>
        <h3>${item.name}</h3>
        <p>${money.format(Number(item.price))} cada</p>
        <div class="quantity-row">
          <div class="quantity-controls" aria-label="Quantidade de ${item.name}">
            <button class="quantity-button" type="button" data-decrease="${item.id}">-</button>
            <span>${item.quantity}</span>
            <button class="quantity-button" type="button" data-increase="${item.id}">+</button>
          </div>
          <button class="remove-button" type="button" data-remove="${item.id}">Remover</button>
        </div>
      </div>
    </article>
  `).join("");
}

function addToCart(productId) {
  const product = products.find((item) => Number(item.id) === productId);
  if (!product || Number(product.quantity) <= 0) return;

  const existingItem = state.cart.find((item) => Number(item.id) === productId);
  const currentQuantity = existingItem ? existingItem.quantity : 0;
  if (currentQuantity >= Number(product.quantity)) {
    openCart();
    return;
  }

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    state.cart.push({ ...product, quantity: 1 });
  }

  renderCart();
  openCart();
}

function changeQuantity(productId, amount) {
  const item = state.cart.find((cartItem) => Number(cartItem.id) === productId);
  const product = products.find((productItem) => Number(productItem.id) === productId);
  if (!item || !product) return;

  const nextQuantity = item.quantity + amount;
  if (nextQuantity > Number(product.quantity)) return;
  item.quantity = nextQuantity;

  if (item.quantity <= 0) {
    state.cart = state.cart.filter((cartItem) => Number(cartItem.id) !== productId);
  }

  renderCart();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter((item) => Number(item.id) !== productId);
  renderCart();
}

function openCart() {
  cartPanel.classList.add("open");
  cartPanel.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartPanel.classList.remove("open");
  cartPanel.setAttribute("aria-hidden", "true");
}

function saveOnlineOrder() {
  const orders = readStorage(onlineOrdersKey, []);
  const order = {
    id: Date.now(),
    date: new Date().toISOString(),
    status: "Novo",
    channel: "Loja online",
    customer: "Cliente online",
    payment: "A combinar",
    items: state.cart.map((item) => ({ id: item.id, name: item.name, price: Number(item.price), quantity: item.quantity })),
    total: cartSubtotal()
  };
  writeStorage(onlineOrdersKey, [order, ...orders]);
}

function checkout() {
  if (!state.cart.length) {
    openCart();
    return;
  }

  saveOnlineOrder();
  const lines = state.cart.map((item) => {
    const subtotal = money.format(Number(item.price) * item.quantity);
    return `- ${item.quantity}x ${item.name}: ${subtotal}`;
  });
  const message = ["Ola! Quero fazer um pedido:", "", ...lines, "", `Total: ${money.format(cartSubtotal())}`].join("\n");
  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    categoryButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    state.category = button.dataset.category;
    renderProducts();
  });
});

searchInput.addEventListener("input", (event) => {
  state.search = event.target.value;
  renderProducts();
});

productGrid.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  if (!addButton) return;
  addToCart(Number(addButton.dataset.add));
});

cartItems.addEventListener("click", (event) => {
  const increaseButton = event.target.closest("[data-increase]");
  const decreaseButton = event.target.closest("[data-decrease]");
  const removeButton = event.target.closest("[data-remove]");
  if (increaseButton) changeQuantity(Number(increaseButton.dataset.increase), 1);
  if (decreaseButton) changeQuantity(Number(decreaseButton.dataset.decrease), -1);
  if (removeButton) removeFromCart(Number(removeButton.dataset.remove));
});

openCartButton.addEventListener("click", openCart);
closeCartButton.addEventListener("click", closeCart);
closeCartOverlay.addEventListener("click", closeCart);
checkoutButton.addEventListener("click", checkout);
checkoutShortcut.addEventListener("click", checkout);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeCart();
});

window.addEventListener("storage", () => {
  products = loadProducts();
  renderProducts();
  renderCart();
});

renderProducts();
renderCart();
