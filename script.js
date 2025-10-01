// -------------------------
// GLOBAL
// -------------------------
let balance = 0;
let cart = [];
let history = [];

// Ürün listesi (örnek, 30 ürün)
const products = [
  {id:1, name:'Laptop', price:500, stock:5},
  {id:2, name:'Telefon', price:300, stock:10},
  {id:3, name:'Kulaklık', price:50, stock:15},
  {id:4, name:'Saat', price:150, stock:8},
  {id:5, name:'Tablet', price:250, stock:7},
  {id:6, name:'Mouse', price:30, stock:20},
  {id:7, name:'Keyboard', price:45, stock:18},
  {id:8, name:'Monitör', price:400, stock:6},
  {id:9, name:'USB Bellek', price:20, stock:25},
  {id:10, name:'Hard Disk', price:80, stock:12},
  {id:11, name:'Grafik Kartı', price:700, stock:3},
  {id:12, name:'RAM', price:90, stock:10},
  {id:13, name:'Anakart', price:350, stock:5},
  {id:14, name:'Power Supply', price:120, stock:7},
  {id:15, name:'Soğutucu', price:60, stock:9},
  {id:16, name:'Webcam', price:40, stock:15},
  {id:17, name:'Hoparlör', price:70, stock:12},
  {id:18, name:'Printer', price:200, stock:6},
  {id:19, name:'Scanner', price:180, stock:5},
  {id:20, name:'Router', price:90, stock:10},
  {id:21, name:'Modem', price:85, stock:8},
  {id:22, name:'Joystick', price:50, stock:14},
  {id:23, name:'Gamepad', price:60, stock:12},
  {id:24, name:'VR Set', price:800, stock:2},
  {id:25, name:'SSD', price:120, stock:10},
  {id:26, name:'MicroSD', price:25, stock:20},
  {id:27, name:'Ethernet Kablo', price:10, stock:30},
  {id:28, name:'HDMI Kablo', price:15, stock:25},
  {id:29, name:'Docking Station', price:150, stock:7},
  {id:30, name:'Lightning Kablo', price:20, stock:22},
];

// -------------------------
// DOM
// -------------------------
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
const balanceModal = new bootstrap.Modal(balanceModalEl, {keyboard: true});

const addBalanceForm = document.getElementById('add-balance-form');
const cardNumber = document.getElementById('card-number');
const cardExpiry = document.getElementById('card-expiry');
const cardCVV = document.getElementById('card-cvv');
const balanceAdd = document.getElementById('balance-add');

// -------------------------
// Fonksiyonlar
// -------------------------
function updateBalance() {
  balanceEl.textContent = balance + '₺';
}

function renderProducts(filter = "") {
  productList.innerHTML = '';
  products
    .filter(p => p.name.toLowerCase().includes(filter.toLowerCase()))
    .forEach(product => {
      const col = document.createElement('div');
      col.className = 'col-md-3 col-sm-6';

      col.innerHTML = `
        <div class="card product-card h-100">
          <div class="card-body d-flex flex-column">
            <h6 class="mb-2">${product.name}</h6>
            <p class="mb-1">Fiyat: <strong>${product.price}₺</strong></p>
            <p class="mb-2 text-muted">Stok: ${product.stock}</p>
            <div class="mt-auto">
              <button class="btn btn-buy" data-id="${product.id}">Sepete Ekle</button>
            </div>
          </div>
        </div>
      `;
      productList.appendChild(col);
    });
  attachProductEvents();
  renderCart();
}

function attachProductEvents() {
  document.querySelectorAll('.btn-buy').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id);
      const product = products.find(p => p.id === id);
      if(product && product.stock > 0) {
        let cartItem = cart.find(p => p.id === id);
        if(cartItem) cartItem.quantity++;
        else cart.push({id: product.id, name: product.name, price: product.price, quantity:1});
        renderCart();
      } else {
        showMessage("Stokta ürün kalmadı!");
      }
    });
  });
}

function renderCart() {
  cartList.innerHTML = '';
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.quantity;
    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between align-items-center';
    li.innerHTML = `
      <div>
        <strong>${item.name}</strong> <small class="text-muted">x${item.quantity}</small>
      </div>
      <div class="d-flex align-items-center">
        <span class="me-3">${item.price * item.quantity}₺</span>
        <div class="btn-group" role="group" aria-label="Adet kontrolü">
          <button class="btn btn-sm btn-outline-secondary btn-minus" data-id="${item.id}">-</button>
          <button class="btn btn-sm btn-outline-secondary btn-plus" data-id="${item.id}">+</button>
          <button class="btn btn-sm btn-danger btn-remove ms-2" data-id="${item.id}">Sil</button>
        </div>
      </div>
    `;
    cartList.appendChild(li);
  });
  cartTotalEl.textContent = total + '₺';

  // Buton eventleri
  document.querySelectorAll('.btn-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id);
      cart = cart.filter(item => item.id !== id);
      renderCart();
    });
  });
  document.querySelectorAll('.btn-plus').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id);
      const item = cart.find(p => p.id === id);
      if(item) item.quantity++;
      renderCart();
    });
  });
  document.querySelectorAll('.btn-minus').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id);
      const item = cart.find(p => p.id === id);
      if(item && item.quantity > 1) item.quantity--;
      else cart = cart.filter(p => p.id !== id);
      renderCart();
    });
  });
}

function renderHistory() {
  historyList.innerHTML = '';
  history.forEach(h => {
    const li = document.createElement('li');
    li.className = 'list-group-item';
    li.textContent = h;
    historyList.appendChild(li);
  });
}

function showMessage(msg) {
  // Basit uyarı; istersen Bootstrap toast veya modal yaparım
  alert(msg);
}

// -------------------------
// Eventler
// -------------------------
checkoutBtn.addEventListener('click', () => {
  let total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  if(total === 0) { showMessage('Sepet boş!'); return; }
  if(total > balance) { showMessage('Bakiye yetersiz!'); return; }

  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);
    product.stock -= item.quantity;
    history.push(`Satın alındı: ${item.name} x${item.quantity} - ${item.price * item.quantity}₺`);
  });
  balance -= total;
  cart = [];
  updateBalance();
  renderProducts();
  renderCart();
  renderHistory();
});

// Arama
searchBtn.addEventListener('click', () => renderProducts(searchInput.value));
searchInput.addEventListener('keyup', (e) => { if(e.key === "Enter") renderProducts(searchInput.value); });

// Modal açma (bakiye ekle)
openBalanceBtn.addEventListener('click', () => {
  balanceModal.show();
  // modal açıldığında kart numarasına fokus koy
  setTimeout(()=> cardNumber.focus(), 200);
});

// -------------------------
// Bakiye Ekleme Formu - Validasyon ve Kısıtlar
// -------------------------
addBalanceForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // Stringleri trimle
  const cardNumVal = cardNumber.value.replace(/\s/g, '');
  const expiryVal = cardExpiry.value.trim();
  const cvvVal = cardCVV.value.trim();
  const addVal = balanceAdd.value;

  // Validasyonlar
  if(!/^\d{16}$/.test(cardNumVal)) { showMessage('Kart numarası 16 rakam olmalı!'); return; }
  if(!/^\d{2}\/\d{2}$/.test(expiryVal)) { showMessage('Tarih MM/YY formatında olmalı!'); return; }
  if(!/^\d{3}$/.test(cvvVal)) { showMessage('CVV 3 rakam olmalı!'); return; }
  if(!/^\d+$/.test(String(addVal)) || Number(addVal) <= 0) { showMessage('Geçerli bir bakiye gir!'); return; }

  // Başarılıysa bakiye ekle
  balance += Number(addVal);
  updateBalance();

  // form temizle
  cardNumber.value = '';
  cardExpiry.value = '';
  cardCVV.value = '';
  balanceAdd.value = '';

  balanceModal.hide();
  showMessage('Bakiye eklendi ✅');
});

// Giriş kısıtlamaları — sadece rakam ve max uzunluklar & expiry otomatik format
cardNumber.addEventListener('input', (e) => {
  // Yalnız rakam al, 16 ile sınırla
  let v = e.target.value.replace(/\D/g, '').slice(0,16);
  // opsiyonel: 4-4-4-4 gruplayabilirsin: v = v.replace(/(.{4})/g, '$1 ').trim();
  e.target.value = v;
});

cardCVV.addEventListener('input', (e) => {
  let v = e.target.value.replace(/\D/g, '').slice(0,3);
  e.target.value = v;
});

cardExpiry.addEventListener('input', (e) => {
  let v = e.target.value.replace(/\D/g, '').slice(0,4); // maksimum 4 rakam -> "MMYY"
  if(v.length >= 3) {
    v = v.slice(0,2) + '/' + v.slice(2);
  }
  e.target.value = v;
});

// Prevent non-digit keys for these inputs at keypress (extra layer)
['card-number','card-cvv','card-expiry','balance-add'].forEach(id => {
  const el = document.getElementById(id);
  if(!el) return;
  el.addEventListener('keypress', (ev) => {
    // allow control keys
    if(ev.key.length > 1) return;
    // only digits and for expiry allow slash if present already (we handle slash automatically)
    if(!/[\d]/.test(ev.key)) ev.preventDefault();
  });
});

// -------------------------
// INIT
// -------------------------
renderProducts();
updateBalance();
renderHistory();
renderCart();
