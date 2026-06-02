const keys = {
  products: "autoprime_products",
  sellers: "autoprime_sellers",
  sales: "autoprime_sales",
  onlineOrders: "autoprime_online_orders"
};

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

const starterSellers = [
  { id: 1, name: "Balcao", goal: 8000 },
  { id: 2, name: "Vendedor 1", goal: 6000 }
];

const state = {
  products: [],
  sellers: [],
  sales: [],
  onlineOrders: [],
  saleCart: [],
  pdvSearch: ""
};

const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const dateTime = new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" });

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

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

function normalize(text) {
  return String(text).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function loadData() {
  state.products = readStorage(keys.products, null) || clone(starterProducts);
  state.sellers = readStorage(keys.sellers, null) || clone(starterSellers);
  state.sales = readStorage(keys.sales, []);
  state.onlineOrders = readStorage(keys.onlineOrders, []);

  writeStorage(keys.products, state.products);
  writeStorage(keys.sellers, state.sellers);
}

function persistProducts() {
  writeStorage(keys.products, state.products);
}

function persistSellers() {
  writeStorage(keys.sellers, state.sellers);
}

function persistSales() {
  writeStorage(keys.sales, state.sales);
}

function saleTotal() {
  return state.saleCart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function saleProfit() {
  return state.saleCart.reduce((sum, item) => sum + (item.price - item.cost) * item.quantity, 0);
}

function sellerName(id) {
  const seller = state.sellers.find((item) => Number(item.id) === Number(id));
  return seller ? seller.name : "Sem vendedor";
}

function renderDashboard() {
  const revenue = state.sales.reduce((sum, sale) => sum + Number(sale.total), 0);
  const profit = state.sales.reduce((sum, sale) => sum + Number(sale.profit), 0);
  const activeProducts = state.products.filter((product) => Number(product.quantity) > 0).length;

  $("#metricRevenue").textContent = money.format(revenue);
  $("#metricProfit").textContent = money.format(profit);
  $("#metricProducts").textContent = activeProducts;
  $("#metricOnlineOrders").textContent = state.onlineOrders.length;

  const lowStock = state.products
    .filter((product) => Number(product.quantity) <= 5)
    .sort((a, b) => Number(a.quantity) - Number(b.quantity));

  $("#lowStockTable").innerHTML = lowStock.length ? lowStock.map((product) => `
    <tr>
      <td>${product.name}</td>
      <td><span class="tag">${product.category}</span></td>
      <td><span class="tag warn">${product.quantity}</span></td>
    </tr>
  `).join("") : '<tr><td colspan="3" class="empty">Nenhum produto em estoque critico.</td></tr>';

  $("#recentSalesList").innerHTML = state.sales.slice(0, 5).map(renderSaleActivity).join("") || '<p class="empty">Nenhuma venda registrada ainda.</p>';
}

function renderSaleActivity(sale) {
  return `
    <article class="activity-item">
      <div class="activity-item-head">
        <h3>${sale.customer || "Cliente avulso"}</h3>
        <strong>${money.format(Number(sale.total))}</strong>
      </div>
      <p>${dateTime.format(new Date(sale.date))} - ${sellerName(sale.sellerId)} - ${sale.payment}</p>
    </article>
  `;
}

function renderProductsTable() {
  $("#productsCount").textContent = `${state.products.length} itens`;
  $("#productsTable").innerHTML = state.products.map((product) => `
    <tr>
      <td>
        <strong>${product.name}</strong>
        <br><small>${product.stock || "Sem unidade"}</small>
      </td>
      <td><span class="tag">${product.category}</span></td>
      <td>${money.format(Number(product.price))}</td>
      <td>${product.quantity}</td>
      <td>
        <div class="row-actions">
          <button class="button small ghost" type="button" data-edit-product="${product.id}">Editar</button>
          <button class="button small danger" type="button" data-delete-product="${product.id}">Excluir</button>
        </div>
      </td>
    </tr>
  `).join("") || '<tr><td colspan="5" class="empty">Nenhum produto cadastrado.</td></tr>';
}

function clearProductForm() {
  $("#productForm").reset();
  $("#productId").value = "";
  $("#productQuantity").value = 0;
  $("#productCost").value = 0;
  $("#productPrice").value = 0;
  $("#productFormTitle").textContent = "Cadastrar produto";
}

function fillProductForm(productId) {
  const product = state.products.find((item) => Number(item.id) === Number(productId));
  if (!product) return;

  $("#productId").value = product.id;
  $("#productName").value = product.name;
  $("#productCategory").value = product.category;
  $("#productQuantity").value = product.quantity;
  $("#productPrice").value = product.price;
  $("#productCost").value = product.cost;
  $("#productStock").value = product.stock || "";
  $("#productImage").value = product.image || "";
  $("#productDescription").value = product.description || "";
  $("#productFormTitle").textContent = "Editar produto";
  showView("products");
}

function saveProduct(event) {
  event.preventDefault();
  const id = $("#productId").value ? Number($("#productId").value) : Date.now();
  const product = {
    id,
    name: $("#productName").value.trim(),
    category: $("#productCategory").value,
    quantity: Number($("#productQuantity").value),
    price: Number($("#productPrice").value),
    cost: Number($("#productCost").value),
    stock: $("#productStock").value.trim(),
    image: $("#productImage").value.trim() || "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
    description: $("#productDescription").value.trim()
  };

  if (!product.name) return;

  const index = state.products.findIndex((item) => Number(item.id) === id);
  if (index >= 0) {
    state.products[index] = product;
  } else {
    state.products.unshift(product);
  }

  persistProducts();
  clearProductForm();
  renderAll();
  showToast("Produto salvo e vitrine atualizada.");
}

function deleteProduct(productId) {
  const product = state.products.find((item) => Number(item.id) === Number(productId));
  if (!product) return;

  const confirmed = window.confirm(`Excluir "${product.name}"?`);
  if (!confirmed) return;

  state.products = state.products.filter((item) => Number(item.id) !== Number(productId));
  state.saleCart = state.saleCart.filter((item) => Number(item.id) !== Number(productId));
  persistProducts();
  renderAll();
  showToast("Produto excluido.");
}

function renderSellers() {
  $("#sellersCount").textContent = `${state.sellers.length} vendedores`;
  $("#saleSeller").innerHTML = state.sellers.map((seller) => `<option value="${seller.id}">${seller.name}</option>`).join("");
  $("#sellersTable").innerHTML = state.sellers.map((seller) => {
    const sellerRevenue = state.sales
      .filter((sale) => Number(sale.sellerId) === Number(seller.id))
      .reduce((sum, sale) => sum + Number(sale.total), 0);

    return `
      <tr>
        <td><strong>${seller.name}</strong></td>
        <td>${money.format(Number(seller.goal))}</td>
        <td>${money.format(sellerRevenue)}</td>
        <td><button class="button small danger" type="button" data-delete-seller="${seller.id}">Excluir</button></td>
      </tr>
    `;
  }).join("") || '<tr><td colspan="4" class="empty">Nenhum vendedor cadastrado.</td></tr>';
}

function saveSeller(event) {
  event.preventDefault();
  const seller = {
    id: Date.now(),
    name: $("#sellerName").value.trim(),
    goal: Number($("#sellerGoal").value)
  };
  if (!seller.name) return;

  state.sellers.push(seller);
  persistSellers();
  $("#sellerForm").reset();
  $("#sellerGoal").value = 5000;
  renderAll();
  showToast("Vendedor cadastrado.");
}

function deleteSeller(sellerId) {
  if (state.sellers.length <= 1) {
    showToast("Mantenha pelo menos um vendedor cadastrado.");
    return;
  }

  state.sellers = state.sellers.filter((seller) => Number(seller.id) !== Number(sellerId));
  persistSellers();
  renderAll();
  showToast("Vendedor removido.");
}

function filteredPdvProducts() {
  const search = normalize(state.pdvSearch);
  return state.products.filter((product) => {
    const inStock = Number(product.quantity) > 0;
    const found = normalize(`${product.name} ${product.category} ${product.description}`).includes(search);
    return inStock && found;
  });
}

function renderPdvProducts() {
  $("#pdvProducts").innerHTML = filteredPdvProducts().map((product) => `
    <button class="pdv-product" type="button" data-add-sale="${product.id}">
      <strong>${product.name}</strong>
      <span>${product.category} - ${product.quantity} em estoque</span>
      <span class="price">${money.format(Number(product.price))}</span>
    </button>
  `).join("") || '<p class="empty">Nenhum produto disponivel para venda.</p>';
}

function renderSaleCart() {
  $("#saleItemsCount").textContent = `${state.saleCart.reduce((sum, item) => sum + item.quantity, 0)} itens`;
  $("#saleTotal").textContent = money.format(saleTotal());

  $("#saleCart").innerHTML = state.saleCart.map((item) => `
    <article class="sale-item">
      <div class="sale-item-head">
        <div>
          <h3>${item.name}</h3>
          <p>${money.format(item.price)} cada</p>
        </div>
        <strong>${money.format(item.price * item.quantity)}</strong>
      </div>
      <div class="quantity-controls">
        <button type="button" data-sale-decrease="${item.id}">-</button>
        <span>${item.quantity}</span>
        <button type="button" data-sale-increase="${item.id}">+</button>
      </div>
    </article>
  `).join("") || '<p class="empty">Adicione produtos para iniciar a venda.</p>';
}

function addSaleItem(productId) {
  const product = state.products.find((item) => Number(item.id) === Number(productId));
  if (!product || Number(product.quantity) <= 0) return;

  const existing = state.saleCart.find((item) => Number(item.id) === Number(productId));
  const currentQuantity = existing ? existing.quantity : 0;
  if (currentQuantity >= Number(product.quantity)) {
    showToast("Quantidade maxima em estoque atingida.");
    return;
  }

  if (existing) {
    existing.quantity += 1;
  } else {
    state.saleCart.push({
      id: product.id,
      name: product.name,
      price: Number(product.price),
      cost: Number(product.cost),
      quantity: 1
    });
  }

  renderSaleCart();
}

function changeSaleItem(productId, amount) {
  const item = state.saleCart.find((cartItem) => Number(cartItem.id) === Number(productId));
  const product = state.products.find((productItem) => Number(productItem.id) === Number(productId));
  if (!item || !product) return;

  const nextQuantity = item.quantity + amount;
  if (nextQuantity > Number(product.quantity)) {
    showToast("Quantidade maxima em estoque atingida.");
    return;
  }

  item.quantity = nextQuantity;
  if (item.quantity <= 0) {
    state.saleCart = state.saleCart.filter((cartItem) => Number(cartItem.id) !== Number(productId));
  }

  renderSaleCart();
}

function finishSale() {
  if (!state.saleCart.length) {
    showToast("Adicione produtos antes de finalizar.");
    return;
  }

  const sale = {
    id: Date.now(),
    date: new Date().toISOString(),
    customer: $("#saleCustomer").value.trim() || "Cliente avulso",
    sellerId: Number($("#saleSeller").value),
    payment: $("#salePayment").value,
    items: state.saleCart.map((item) => ({ ...item })),
    total: saleTotal(),
    profit: saleProfit()
  };

  sale.items.forEach((item) => {
    const product = state.products.find((productItem) => Number(productItem.id) === Number(item.id));
    if (product) product.quantity = Math.max(0, Number(product.quantity) - item.quantity);
  });

  state.sales.unshift(sale);
  state.saleCart = [];
  $("#saleCustomer").value = "";

  persistProducts();
  persistSales();
  renderAll();
  showToast("Venda finalizada e estoque atualizado.");
}

function renderOrders() {
  $("#salesCount").textContent = `${state.sales.length} vendas`;
  $("#salesHistory").innerHTML = state.sales.map(renderSaleActivity).join("") || '<p class="empty">Nenhuma venda no PDV ainda.</p>';

  $("#onlineOrdersCount").textContent = `${state.onlineOrders.length} pedidos`;
  $("#onlineOrdersList").innerHTML = state.onlineOrders.map((order) => `
    <article class="activity-item">
      <div class="activity-item-head">
        <h3>${order.customer}</h3>
        <strong>${money.format(Number(order.total))}</strong>
      </div>
      <p>${dateTime.format(new Date(order.date))} - ${order.status} - ${order.payment}</p>
      <p>${order.items.map((item) => `${item.quantity}x ${item.name}`).join(", ")}</p>
    </article>
  `).join("") || '<p class="empty">Nenhum pedido recebido pela vitrine neste navegador.</p>';
}

function renderAll() {
  renderDashboard();
  renderProductsTable();
  renderSellers();
  renderPdvProducts();
  renderSaleCart();
  renderOrders();
}

function showView(viewName) {
  $$(".nav-item").forEach((item) => item.classList.toggle("active", item.dataset.view === viewName));
  $$(".view").forEach((view) => view.classList.remove("active"));
  $(`#${viewName}View`).classList.add("active");
}

function exportData() {
  const data = {
    products: state.products,
    sellers: state.sellers,
    sales: state.sales,
    onlineOrders: state.onlineOrders,
    exportedAt: new Date().toISOString()
  };
  const content = JSON.stringify(data, null, 2);
  const blob = new Blob([content], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "autoprime-dados.json";
  link.click();
  URL.revokeObjectURL(url);
}

function resetDemo() {
  const confirmed = window.confirm("Reiniciar produtos, vendedores e vendas da demo?");
  if (!confirmed) return;

  state.products = clone(starterProducts);
  state.sellers = clone(starterSellers);
  state.sales = [];
  state.onlineOrders = [];
  state.saleCart = [];
  writeStorage(keys.products, state.products);
  writeStorage(keys.sellers, state.sellers);
  writeStorage(keys.sales, state.sales);
  writeStorage(keys.onlineOrders, state.onlineOrders);
  renderAll();
  showToast("Demo reiniciada.");
}

function bindEvents() {
  $$(".nav-item").forEach((button) => {
    button.addEventListener("click", () => showView(button.dataset.view));
  });

  $("#productForm").addEventListener("submit", saveProduct);
  $("#clearProductForm").addEventListener("click", clearProductForm);
  $("#sellerForm").addEventListener("submit", saveSeller);
  $("#finishSaleButton").addEventListener("click", finishSale);
  $("#backupButton").addEventListener("click", exportData);
  $("#resetDemoButton").addEventListener("click", resetDemo);

  $("#pdvSearch").addEventListener("input", (event) => {
    state.pdvSearch = event.target.value;
    renderPdvProducts();
  });

  $("#productsTable").addEventListener("click", (event) => {
    const editButton = event.target.closest("[data-edit-product]");
    const deleteButton = event.target.closest("[data-delete-product]");
    if (editButton) fillProductForm(editButton.dataset.editProduct);
    if (deleteButton) deleteProduct(deleteButton.dataset.deleteProduct);
  });

  $("#sellersTable").addEventListener("click", (event) => {
    const deleteButton = event.target.closest("[data-delete-seller]");
    if (deleteButton) deleteSeller(deleteButton.dataset.deleteSeller);
  });

  $("#pdvProducts").addEventListener("click", (event) => {
    const productButton = event.target.closest("[data-add-sale]");
    if (productButton) addSaleItem(productButton.dataset.addSale);
  });

  $("#saleCart").addEventListener("click", (event) => {
    const increaseButton = event.target.closest("[data-sale-increase]");
    const decreaseButton = event.target.closest("[data-sale-decrease]");
    if (increaseButton) changeSaleItem(increaseButton.dataset.saleIncrease, 1);
    if (decreaseButton) changeSaleItem(decreaseButton.dataset.saleDecrease, -1);
  });
}

loadData();
bindEvents();
clearProductForm();
renderAll();
