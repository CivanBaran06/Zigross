// -------------------------
// GLOBAL
// -------------------------
let balance = 0;
let cart = [];
let history = [];

// Ürün listesi (örnek, 30 ürün)
const products = [
  {id:1, name:'Doritos Peynirli', price:85, stock:5},
  {id:2, name:'Pringles', price:130, stock:5},
  {id:3, name:'Lays Baharatlı', price:85, stock:5},
  {id:4, name:'Ruffels Ketçaplı', price:85, stock:5},
  {id:5, name:'Ruffels Peynirli', price:85, stock:5},
  {id:6, name:'Coca Cola', price:80, stock:10},
  {id:7, name:'Halley Bisküvi', price:50, stock:15},
  {id:8, name:'5 li Noodle', price:150, stock:8},
  {id:9, name:'Noodle', price:35, stock:7},
  {id:10, name:'0.5 Su', price:30, stock:20},
  {id:11, name:'Ekmek', price:15, stock:18},
  {id:12, name:'10 Lt. Su', price:120, stock:6},
  {id:13, name:'Gofret', price:20, stock:25},
  {id:14, name:'Soda', price:30, stock:12},
  {id:15, name:'Ice Tea Şeftali', price:50, stock:3},
  {id:16, name:'Çikolatalı Kek', price:25, stock:10},
  {id:17, name:'Limonlu Kek', price:25, stock:5},
  {id:18, name:'Çilekli Kek', price:25, stock:7},
  {id:19, name:'Mayonez', price:60, stock:9},
  {id:20, name:'Ketçap', price:40, stock:15},
  {id:21, name:'Ranch Sos', price:70, stock:12},
  {id:22, name:'Barbekü Sos', price:70, stock:6},
  {id:23, name:'Fanta', price:75, stock:5},
  {id:24, name:'Pepsi', price:90, stock:10},
  {id:25, name:'M&M', price:85, stock:8},
  {id:26, name:'KitKat', price:50, stock:14},
  {id:27, name:'Haribo', price:60, stock:12},
  {id:28, name:'Milka Sade', price:100, stock:2},
  {id:29, name:'Milka Oreolu', price:120, stock:10},
  {id:30, name:'Red Bull', price:100, stock:20},
  {id:31, name:'Cappy Portakal Suyu', price:65, stock:30},
  {id:32, name:'Monster Enerji İçeceği', price:75, stock:25},
  {id:33, name:'Schweppes', price:150, stock:7},
  {id:34, name:'Ice Tea Limonlu', price:50, stock:22},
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
// MESAJ ALANI
// -------------------------
const messageEl = document.createElement('div');
messageEl.className = 'alert alert-warning position-fixed top-0 start-50 translate-middle-x mt-3';
messageEl.style.display = 'none';
messageEl.style.zIndex = 9999;
document.body.appendChild(messageEl);

function showMessage(msg, type='warning') {
  messageEl.textContent = msg;
  messageEl.className = `alert alert-${type} position-fixed top-0 start-50 translate-middle-x mt-3`;
  messageEl.style.display = 'block';
  setTimeout(() => {
    messageEl.style.display = 'none';
  }, 2000);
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
