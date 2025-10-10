// -------------------------
// GLOBAL / INIT
// -------------------------
const DEFAULT_PRODUCTS = [
  {id:1, name:'Doritos Peynirli', price:85, stock:5, category:'Atıştırmalık', image:''},
  {id:2, name:'Pringles', price:130, stock:5, category:'Atıştırmalık', image:''},
  {id:3, name:'Lays Baharatlı', price:85, stock:5, category:'Atıştırmalık', image:''},
  {id:4, name:'Ruffels Ketçaplı', price:85, stock:5, category:'Atıştırmalık', image:''},
  {id:5, name:'Ruffels Peynirli', price:85, stock:5, category:'Atıştırmalık', image:''},
  {id:6, name:'Coca Cola', price:80, stock:10, category:'İçecek', image:''},
  {id:7, name:'Halley Bisküvi', price:50, stock:15, category:'Atıştırmalık', image:''},
  {id:8, name:'5 li Noodle', price:150, stock:8, category:'Gıda', image:''},
  {id:9, name:'Noodle', price:35, stock:7, category:'Gıda', image:''},
  {id:10, name:'0.5 Su', price:30, stock:20, category:'İçecek', image:''},
  {id:11, name:'Ekmek', price:15, stock:18, category:'Unlu Mamul', image:''},
  {id:12, name:'10 Lt. Su', price:120, stock:6, category:'İçecek', image:''},
  {id:13, name:'Gofret', price:20, stock:25, category:'Atıştırmalık', image:''},
  {id:14, name:'Soda', price:30, stock:12, category:'İçecek', image:''},
  {id:15, name:'Ice Tea Şeftali', price:50, stock:3, category:'İçecek', image:''},
  {id:16, name:'Çikolatalı Kek', price:25, stock:10, category:'Tatlı', image:''},
  {id:17, name:'Limonlu Kek', price:25, stock:5, category:'Tatlı', image:''},
  {id:18, name:'Çilekli Kek', price:25, stock:7, category:'Tatlı', image:''},
  {id:19, name:'Mayonez', price:60, stock:9, category:'Sos', image:''},
  {id:20, name:'Ketçap', price:40, stock:15, category:'Sos', image:''},
  {id:21, name:'Ranch Sos', price:70, stock:12, category:'Sos', image:''},
  {id:22, name:'Barbekü Sos', price:70, stock:6, category:'Sos', image:''},
  {id:23, name:'Fanta', price:75, stock:5, category:'İçecek', image:''},
  {id:24, name:'Pepsi', price:90, stock:10, category:'İçecek', image:''},
  {id:25, name:'M&M', price:85, stock:8, category:'Atıştırmalık', image:''},
  {id:26, name:'KitKat', price:50, stock:14, category:'Atıştırmalık', image:''},
  {id:27, name:'Haribo', price:60, stock:12, category:'Atıştırmalık', image:''},
  {id:28, name:'Milka Sade', price:100, stock:2, category:'Çikolata', image:''},
  {id:29, name:'Milka Oreolu', price:120, stock:10, category:'Çikolata', image:''},
  {id:30, name:'Red Bull', price:100, stock:20, category:'İçecek', image:''},
  {id:31, name:'Cappy Portakal Suyu', price:65, stock:30, category:'İçecek', image:''},
  {id:32, name:'Monster Enerji İçeceği', price:75, stock:25, category:'İçecek', image:''},
  {id:33, name:'Schweppes', price:150, stock:7, category:'İçecek', image:''},
  {id:34, name:'Ice Tea Limonlu', price:50, stock:22, category:'İçecek', image:''},
];

let products = loadFromStorage('products') || DEFAULT_PRODUCTS.slice();
let users = loadFromStorage('users') || [];
let currentUser = loadFromStorage('currentUser') || null;

let cart = [];
let history = [];
let favorites = new Set();

let coupon = null;
const COUPONS = { 'IND10': 10, 'FREEDEL': 0 }; // %10 indirim, FREEDEL örneği (ikinci kod demosal)

let historyPage = 1;
const historyPerPage = 5;
const historyPaginationEl = document.getElementById('history-pagination');

let productPage = 1;
const productsPerPage = 10;
const productPaginationEl = document.getElementById('product-pagination');

let salesData = loadFromStorage('salesData') || []; // basit satış kayıtları

// DOM
const balanceEl = document.getElementById('balance');
const productList = document.getElementById('product-list');
const cartList = document.getElementById('cart-list');
const cartTotalEl = document.getElementById('cart-total');
const historyList = document.getElementById('history-list');
const checkoutBtn = document.getElementById('checkout-btn');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const openBalanceBtn = document.getElementById('open-balance-btn');
const balanceModalEl = document.getElementById('balanceModal');
const balanceModal = new bootstrap.Modal(balanceModalEl, {keyboard:true});
const addBalanceForm = document.getElementById('add-balance-form');
const cardNumber = document.getElementById('card-number');
const cardExpiry = document.getElementById('card-expiry');
const cardCVV = document.getElementById('card-cvv');
const balanceAdd = document.getElementById('balance-add');

const openLoginBtn = document.getElementById('open-login-btn');
const loginModalEl = document.getElementById('loginModal');
const loginModal = new bootstrap.Modal(loginModalEl, {});

const openAdminBtn = document.getElementById('open-admin-btn');
const adminModalEl = document.getElementById('adminModal');
const adminModal = new bootstrap.Modal(adminModalEl, {});
const adminAddForm = document.getElementById('admin-add-form');

const categorySelect = document.getElementById('category-select');
const priceRange = document.getElementById('price-range');
const priceRangeVal = document.getElementById('price-range-val');
const sortSelect = document.getElementById('sort-select');
const showFavoritesBtn = document.getElementById('show-favorites-btn');
const clearFiltersBtn = document.getElementById('clear-filters-btn');
const couponInput = document.getElementById('coupon-input');
const applyCouponBtn = document.getElementById('apply-coupon-btn');
const generateInvoiceBtn = document.getElementById('generate-invoice-btn');
const messageToast = document.getElementById('message-toast');
const themeToggle = document.getElementById('theme-toggle');
const themeToggleLabel = document.getElementById('theme-toggle-label');
const productPageIndicator = document.getElementById('product-page-indicator');

// Auth forms
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');

// Admin table
const adminProductsTableBody = document.querySelector('#admin-products-table tbody');

// Chart
let salesChart = null;

// -------------------------
// UTILS
// -------------------------
function saveToStorage(k, v){ localStorage.setItem(k, JSON.stringify(v)); }
function loadFromStorage(k){ const s = localStorage.getItem(k); return s ? JSON.parse(s) : null; }
function showMessage(msg, type='warning'){ messageToast.innerHTML = `<div class="alert alert-${type}">${msg}</div>`; messageToast.style.display='block'; setTimeout(()=>messageToast.style.display='none',2000); }

// -------------------------
// AUTH / USER
// -------------------------
function registerUser(name, email, password){
  if(users.find(u=>u.email===email)) { showMessage('Bu e-posta kayıtlı','danger'); return false; }
  const newUser = { id: Date.now(), name, email, password, balance:0, history:[], cart:[], favorites:[] };
  users.push(newUser);
  saveToStorage('users', users);
  loginUser(email, password);
  showMessage('Kayıt başarılı','success');
  return true;
}
function loginUser(email, password){
  const u = users.find(x=>x.email===email && x.password===password);
  if(!u){ showMessage('Giriş başarısız','danger'); return false; }
  currentUser = u;
  saveToStorage('currentUser', currentUser);
  loadUserDataToUI();
  loginModal.hide();
  showMessage(`Hoş geldin, ${u.name}`,'success');
  return true;
}
function logoutUser(){
  currentUser = null;
  localStorage.removeItem('currentUser');
  cart = [];
  favorites = new Set();
  renderProducts();
  renderCart();
  updateBalance();
  renderHistory();
  showMessage('Oturum kapandı');
}
function loadUserDataToUI(){
  if(!currentUser) return;
  // yükle bakiye, sepet, history, favorites
  cart = currentUser.cart || [];
  history = currentUser.history || [];
  favorites = new Set(currentUser.favorites || []);
  updateBalance();
  renderProducts();
  renderCart();
  renderHistory();
}

// register & login events
document.getElementById('register-form').addEventListener('submit', e=>{
  e.preventDefault();
  const name = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const pw = document.getElementById('reg-password').value.trim();
  if(!name||!email||!pw){ showMessage('Bilgileri doldur','warning'); return; }
  registerUser(name,email,pw);
});
document.getElementById('login-form').addEventListener('submit', e=>{
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim();
  const pw = document.getElementById('login-password').value.trim();
  loginUser(email,pw);
});

// open login modal
openLoginBtn.addEventListener('click', ()=> loginModal.show());

// -------------------------
// THEME
// -------------------------
function applyTheme(pref){
  if(pref === 'dark'){ document.body.classList.add('dark'); themeToggle.checked = true; themeToggleLabel.textContent='Dark'; }
  else { document.body.classList.remove('dark'); themeToggle.checked = false; themeToggleLabel.textContent='Light'; }
}
const savedTheme = loadFromStorage('theme') || 'light';
applyTheme(savedTheme);
themeToggle.addEventListener('change', ()=>{
  const t = themeToggle.checked ? 'dark' : 'light';
  saveToStorage('theme', t);
  applyTheme(t);
});

// -------------------------
// BALANCE
// -------------------------
function updateBalance(){
  const bal = currentUser ? (currentUser.balance || 0) : 0;
  balanceEl.textContent = bal + '₺';
}
openBalanceBtn.addEventListener('click', ()=> balanceModal.show());
addBalanceForm.addEventListener('submit', e=>{
  e.preventDefault();
  const add = Number(balanceAdd.value || 0);
  if(add <= 0) { showMessage('Geçerli bakiye gir','warning'); return; }
  if(!currentUser){ showMessage('Önce giriş yap','warning'); return; }
  currentUser.balance = (currentUser.balance || 0) + add;
  // persist users list
  users = users.map(u => u.email===currentUser.email ? currentUser : u);
  saveToStorage('users', users);
  saveToStorage('currentUser', currentUser);
  balanceAdd.value = '';
  updateBalance();
  balanceModal.hide();
  showMessage('Bakiye eklendi','success');
});

// -------------------------
// PRODUCTS + FILTERS + PAGINATION
// -------------------------
function refreshCategories(){
  const cats = Array.from(new Set(products.map(p=>p.category))).filter(Boolean);
  categorySelect.innerHTML = `<option value="">Tümü</option>`;
  cats.forEach(c=> categorySelect.innerHTML += `<option value="${c}">${c}</option>`);
}
refreshCategories();

function getFilteredProducts(){
  const q = searchInput.value.trim().toLowerCase();
  const cat = categorySelect.value;
  const maxPrice = Number(priceRange.value);
  const sort = sortSelect.value;
  let filtered = products.filter(p=>{
    if(q && !p.name.toLowerCase().includes(q)) return false;
    if(cat && p.category !== cat) return false;
    if(p.price > maxPrice) return false;
    return true;
  });

  // favorites filter toggle
  if(showFavoritesBtn.dataset.active === 'true'){
    filtered = filtered.filter(p => favorites.has(p.id));
  }

  if(sort === 'price-asc') filtered.sort((a,b)=>a.price-b.price);
  else if(sort === 'price-desc') filtered.sort((a,b)=>b.price-a.price);
  else if(sort === 'stock-desc') filtered.sort((a,b)=>b.stock-b.stock);

  return filtered;
}

function renderProducts(){
  productList.innerHTML = '';
  const filtered = getFilteredProducts();
  const totalPages = Math.ceil(filtered.length / productsPerPage) || 1;
  if(productPage > totalPages) productPage = totalPages;
  const start = (productPage - 1) * productsPerPage;
  const pageItems = filtered.slice(start, start + productsPerPage);

  pageItems.forEach(product => {
    const col = document.createElement('div');
    col.className = 'col-md-3 col-sm-6 position-relative';
    const favActive = favorites.has(product.id);

    col.innerHTML = `
      <div class="card product-card h-100 position-relative">
        <button class="favorite-btn" data-id="${product.id}" title="Favori">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="${favActive ? 'red' : 'none'}" stroke="${favActive ? 'white' : 'currentColor'}" stroke-width="1.5" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 21s-6.716-4.686-9.23-7.038C-1.23 10.43 2.2 6 6.5 6c2.03 0 2.99 1.06 3.5 2 .51-.94 1.47-2 3.5-2 4.3 0 7.73 4.43 3.73 7.962C18.714 16.314 12 21 12 21z" />
          </svg>
        </button>

        <div class="card-body d-flex flex-column">
          <h6 class="mb-2">${product.name}</h6>
          <p class="mb-1">Fiyat: <strong>${product.price}₺</strong></p>
          <p class="mb-2 text-muted">Stok: <span class="product-stock" data-id="${product.id}">${product.stock}</span></p>
          <div class="mt-auto d-flex gap-2">
            <button class="btn btn-buy btn-sm" data-id="${product.id}" ${product.stock===0 ? 'disabled' : ''}>Sepete Ekle</button>
            <button class="btn btn-outline-secondary btn-sm btn-view" data-id="${product.id}">Detay</button>
          </div>
        </div>
      </div>
    `;

    if(product.stock === 0){
      const badge = document.createElement('span');
      badge.className = 'stock-badge';
      badge.textContent = 'Stokta Yok';
      col.appendChild(badge);
    }

    productList.appendChild(col);
  });

  attachProductEvents();
  renderCart();
  renderProductPagination(Math.ceil(filtered.length / productsPerPage));
  productPageIndicator.textContent = productPage;
}

function renderProductPagination(totalPages){
  productPaginationEl.innerHTML = '';
  if(totalPages <= 1) return;
  for(let i=1;i<=totalPages;i++){
    const btn = document.createElement('button');
    btn.className = 'btn btn-sm ' + (i===productPage ? 'btn-primary' : 'btn-outline-primary');
    btn.textContent = i;
    btn.addEventListener('click', ()=> { productPage = i; renderProducts(); });
    productPaginationEl.appendChild(btn);
  }
}

// product events
function attachProductEvents(){
  document.querySelectorAll('.btn-buy').forEach(btn=>{
    btn.onclick = ()=> {
      if(!currentUser){ showMessage('Önce giriş yap','warning'); return; }
      const id = Number(btn.dataset.id);
      const product = products.find(p=>p.id===id);
      if(!product || product.stock <=0){ showMessage('Stok yok','danger'); return; }
      product.stock -= 1;

      let item = cart.find(i=>i.id===id);
      if(item) item.quantity++;
      else cart.push({ id:product.id, name:product.name, price:product.price, quantity:1 });

      // persist in user
      currentUser.cart = cart;
      users = users.map(u=>u.email===currentUser.email? currentUser : u);
      saveToStorage('users', users);
      saveToStorage('products', products);

      renderProducts();
      renderCart();
    };
  });

  document.querySelectorAll('.favorite-btn').forEach(btn=>{
    btn.onclick = (e)=>{
      const id = Number(btn.dataset.id);
      if(favorites.has(id)) favorites.delete(id);
      else favorites.add(id);
      if(currentUser){
        currentUser.favorites = Array.from(favorites);
        users = users.map(u=>u.email===currentUser.email ? currentUser : u);
        saveToStorage('users', users);
        saveToStorage('currentUser', currentUser);
      }
      renderProducts();
    }
  });
}

// -------------------------
// CART
// -------------------------
function renderCart(){
  cartList.innerHTML = '';
  let total = 0;
  cart.forEach(item=>{
    total += item.price * item.quantity;
    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between align-items-center';
    li.innerHTML = `
      <div><strong>${item.name}</strong> <small class="text-muted">x${item.quantity}</small></div>
      <div class="d-flex align-items-center">
        <span class="me-3">${item.price * item.quantity}₺</span>
        <div class="btn-group">
          <button class="btn btn-sm btn-outline-secondary btn-minus" data-id="${item.id}">-</button>
          <button class="btn btn-sm btn-outline-secondary btn-plus" data-id="${item.id}">+</button>
          <button class="btn btn-sm btn-danger btn-remove ms-2" data-id="${item.id}">Sil</button>
        </div>
      </div>
    `;
    cartList.appendChild(li);
  });

  // coupon
  const discount = coupon ? (COUPONS[coupon] || 0) : 0;
  const discountedTotal = discount > 0 ? Math.round((total * (100 - discount))/100) : total;
  cartTotalEl.textContent = (discount > 0 ? `${discountedTotal}₺ ( %${discount} uygulandı )` : `${total}₺`);

  // events
  document.querySelectorAll('.btn-remove').forEach(b=>{
    b.onclick = ()=>{
      const id = Number(b.dataset.id);
      const item = cart.find(i=>i.id===id);
      if(item){
        const prod = products.find(p=>p.id===id);
        if(prod) prod.stock += item.quantity;
      }
      cart = cart.filter(i=>i.id!==id);
      persistUserCart();
      renderProducts();
      renderCart();
    };
  });

  document.querySelectorAll('.btn-plus').forEach(b=>{
    b.onclick = ()=>{
      const id = Number(b.dataset.id);
      const item = cart.find(i=>i.id===id);
      const prod = products.find(p=>p.id===id);
      if(prod && prod.stock > 0){
        item.quantity++;
        prod.stock--;
        persistUserCart();
        renderProducts();
        renderCart();
      } else showMessage('Stok yetersiz','warning');
    };
  });

  document.querySelectorAll('.btn-minus').forEach(b=>{
    b.onclick = ()=>{
      const id = Number(b.dataset.id);
      const item = cart.find(i=>i.id===id);
      const prod = products.find(p=>p.id===id);
      if(!item) return;
      if(item.quantity > 1){
        item.quantity--;
        if(prod) prod.stock++;
      } else {
        if(prod) prod.stock += item.quantity;
        cart = cart.filter(i=>i.id!==id);
      }
      persistUserCart();
      renderProducts();
      renderCart();
    };
  });
}

function persistUserCart(){
  if(!currentUser) return;
  currentUser.cart = cart;
  users = users.map(u=>u.email===currentUser.email ? currentUser : u);
  saveToStorage('users', users);
  saveToStorage('products', products);
}

// -------------------------
// HISTORY (PAGINATION: 5 per page)
// -------------------------
function renderHistory(){
  historyList.innerHTML = '';
  const totalPages = Math.ceil(history.length / historyPerPage) || 1;
  if(historyPage > totalPages) historyPage = totalPages;
  const start = (historyPage - 1) * historyPerPage;
  const toShow = history.slice().reverse().slice(start, start + historyPerPage);
  toShow.forEach(h=>{
    const li = document.createElement('li');
    li.className = 'list-group-item';
    li.textContent = h;
    historyList.appendChild(li);
  });
  renderHistoryPagination(totalPages);
}
function renderHistoryPagination(totalPages){
  historyPaginationEl.innerHTML = '';
  if(totalPages <= 1) return;
  for(let i=1;i<=totalPages;i++){
    const btn = document.createElement('button');
    btn.className = 'btn btn-sm ' + (i===historyPage ? 'btn-primary' : 'btn-outline-primary');
    btn.textContent = i;
    btn.addEventListener('click', ()=> { historyPage = i; renderHistory(); });
    historyPaginationEl.appendChild(btn);
  }
}

// -------------------------
// CHECKOUT / COUPON / INVOICE
// -------------------------
applyCouponBtn.addEventListener('click', ()=>{
  const code = couponInput.value.trim().toUpperCase();
  if(!code){ showMessage('Kupon gir','warning'); return; }
  if(!COUPONS[code]) { showMessage('Geçersiz kupon','danger'); return; }
  coupon = code;
  showMessage(`${code} uygulandı`,'success');
  renderCart();
});

checkoutBtn.addEventListener('click', ()=>{
  if(!currentUser){ showMessage('Önce giriş yap','warning'); return; }
  const total = cart.reduce((a,i)=>a + i.price * i.quantity, 0);
  const discount = coupon ? (COUPONS[coupon] || 0) : 0;
  const final = discount > 0 ? Math.round(total * (100 - discount)/100) : total;
  if(final === 0){ showMessage('Sepet boş','warning'); return; }
  if(currentUser.balance < final){ showMessage('Bakiye yetersiz','danger'); return; }

  // kaydet: satış verisi, history
  cart.forEach(item=>{
    const rec = `Satın alındı: ${item.name} x${item.quantity} - ${item.price * item.quantity}₺`;
    history.push(rec);
    if(currentUser) (currentUser.history = currentUser.history || []).push(rec);
    salesData.push({ productId: item.id, name: item.name, total: item.price * item.quantity, date: new Date().toISOString() });
  });

  // bakiye düş, sepeti temizle
  currentUser.balance -= final;
  balanceEl.textContent = currentUser.balance + '₺';
  cart = [];
  coupon = null;
  couponInput.value = '';

  // persist
  users = users.map(u=>u.email===currentUser.email ? currentUser : u);
  saveToStorage('users', users);
  saveToStorage('products', products);
  saveToStorage('salesData', salesData);
  saveToStorage('history', history);

  renderProducts();
  renderCart();
  renderHistory();
  renderAdminProductsTable();
  updateStatsChart();
  showMessage('Satın alma başarılı','success');
});

generateInvoiceBtn.addEventListener('click', async ()=>{
  if(!currentUser){ showMessage('Önce giriş yap','warning'); return; }
  // Basit örnek: kullanıcının son 5 geçmişini faturaya koy
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text('Fatura - ZİGROSS', 14, 20);
  doc.setFontSize(12);
  doc.text(`Kullanıcı: ${currentUser.name} - ${currentUser.email}`, 14, 30);
  let y = 40;
  const recent = (currentUser.history || []).slice(-10).reverse();
  recent.forEach(r => { doc.text('- ' + r, 14, y); y += 8; if(y > 270){ doc.addPage(); y = 20; }});
  doc.save(`fatura_${Date.now()}.pdf`);
});

// -------------------------
// ADMIN PANEL (ekle/guncelle/sil) - basit
// -------------------------
function renderAdminProductsTable(){
  adminProductsTableBody.innerHTML = '';
  products.forEach((p,i)=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${p.id}</td><td>${p.name}</td><td>${p.price}₺</td><td>${p.stock}</td><td>${p.category || ''}</td>
    <td>
      <button class="btn btn-sm btn-warning admin-edit" data-id="${p.id}">Düzenle</button>
      <button class="btn btn-sm btn-danger admin-delete ms-1" data-id="${p.id}">Sil</button>
    </td>`;
    adminProductsTableBody.appendChild(tr);
  });
  // events
  document.querySelectorAll('.admin-delete').forEach(b=>{
    b.onclick = ()=>{
      const id = Number(b.dataset.id);
      products = products.filter(p=>p.id!==id);
      saveToStorage('products', products);
      refreshCategories();
      renderProducts();
      renderAdminProductsTable();
    };
  });
  document.querySelectorAll('.admin-edit').forEach(b=>{
    b.onclick = ()=>{
      const id = Number(b.dataset.id);
      const p = products.find(x=>x.id===id);
      if(!p) return;
      // fill admin form
      document.getElementById('admin-name').value = p.name;
      document.getElementById('admin-price').value = p.price;
      document.getElementById('admin-stock').value = p.stock;
      document.getElementById('admin-category').value = p.category;
      document.getElementById('admin-image').value = p.image || '';
      // when submitted, update instead of adding
      adminAddForm.dataset.editing = id;
      adminModal.show();
    };
  });
}
adminAddForm.addEventListener('submit', e=>{
  e.preventDefault();
  const name = document.getElementById('admin-name').value.trim();
  const price = Number(document.getElementById('admin-price').value || 0);
  const stock = Number(document.getElementById('admin-stock').value || 0);
  const category = document.getElementById('admin-category').value.trim();
  const image = document.getElementById('admin-image').value.trim();
  if(!name || price <= 0){ showMessage('İsim ve fiyat gerekli','warning'); return; }

  const editing = adminAddForm.dataset.editing;
  if(editing){
    const id = Number(editing);
    const idx = products.findIndex(p=>p.id===id);
    if(idx>=0){
      products[idx] = { ...products[idx], name, price, stock, category, image };
      delete adminAddForm.dataset.editing;
      showMessage('Ürün güncellendi','success');
    }
  } else {
    const id = Date.now();
    products.push({ id, name, price, stock, category, image });
    showMessage('Ürün eklendi','success');
  }
  saveToStorage('products', products);
  refreshCategories();
  renderProducts();
  renderAdminProductsTable();
  adminModal.hide();
  adminAddForm.reset();
});

// open admin
openAdminBtn.addEventListener('click', ()=> {
  renderAdminProductsTable();
  adminModal.show();
});

// -------------------------
// FILTER EVENTS
// -------------------------
searchInput.addEventListener('input', ()=> { productPage = 1; renderProducts(); });
searchBtn.addEventListener('click', ()=> { productPage = 1; renderProducts(); });
categorySelect.addEventListener('change', ()=> { productPage = 1; renderProducts(); });
priceRange.addEventListener('input', ()=> { priceRangeVal.textContent = priceRange.value; productPage = 1; renderProducts(); });
sortSelect.addEventListener('change', ()=> { productPage = 1; renderProducts(); });
showFavoritesBtn.addEventListener('click', ()=>{
  const active = showFavoritesBtn.dataset.active === 'true';
  showFavoritesBtn.dataset.active = active ? 'false' : 'true';
  showFavoritesBtn.classList.toggle('btn-primary', !active);
  showFavoritesBtn.classList.toggle('btn-outline-secondary', active);
  productPage = 1; renderProducts();
});
clearFiltersBtn.addEventListener('click', ()=>{
  searchInput.value=''; categorySelect.value=''; priceRange.value = priceRange.max; priceRangeVal.textContent = priceRange.value; sortSelect.value=''; showFavoritesBtn.dataset.active='false';
  showFavoritesBtn.classList.remove('btn-primary'); showFavoritesBtn.classList.add('btn-outline-secondary');
  productPage = 1; renderProducts();
});

// -------------------------
// STARTUP: load persisted data
// -------------------------
function startup(){
  // if products in storage absent, seed
  if(!loadFromStorage('products')) saveToStorage('products', products);
  products = loadFromStorage('products') || products;
  users = loadFromStorage('users') || users;
  salesData = loadFromStorage('salesData') || salesData;
  history = loadFromStorage('history') || history;

  if(currentUser){
    // find fresh copy in users
    const fresh = users.find(u=>u.email===currentUser.email);
    if(fresh) currentUser = fresh;
    saveToStorage('currentUser', currentUser);
    loadUserDataToUI();
  }

  refreshCategories();
  renderProducts();
  renderCart();
  renderHistory();
  renderAdminProductsTable();
  updateStatsChart();
}
startup();

// persist on unload
window.addEventListener('beforeunload', ()=>{
  saveToStorage('products', products);
  saveToStorage('users', users);
  saveToStorage('salesData', salesData);
  if(currentUser) saveToStorage('currentUser', currentUser);
});

// -------------------------
// STATS / CHART
// -------------------------
function updateStatsChart(){
  const totals = {};
  salesData.forEach(s=>{
    totals[s.name] = (totals[s.name] || 0) + s.total;
  });
  const labels = Object.keys(totals).slice(-8);
  const data = labels.map(l => totals[l]);
  document.getElementById('stats-total-spend').textContent = (salesData.reduce((a,s)=>a+s.total,0)) + '₺';

  const ctx = document.getElementById('sales-chart').getContext('2d');
  if(salesChart) salesChart.destroy();
  salesChart = new Chart(ctx, {
    type: 'bar',
    data: { labels, datasets: [{ label: 'Ürün bazlı satış (₺)', data }]},
    options: { responsive:true, plugins:{legend:{display:false}}}
  });
}

// -------------------------
// HELPER: load initial currentUser if any and wire login modal buttons
// -------------------------
document.getElementById('open-balance-btn').addEventListener('click', ()=> {
  if(!currentUser){ showMessage('Önce giriş yap') }
});
document.getElementById('open-login-btn').addEventListener('click', ()=> loginModal.show());

// small helpers: if a user logs out from elsewhere
// Add logout to right-click on profile or sweet spot (not implemented UI). For now, save current user changes on any major action.
