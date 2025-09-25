// Sistemi her girişte sıfırla
let balance = 0;
let cart = [];
let history = [];

// 30+ ürün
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

// DOM elemanları
const balanceEl = document.getElementById('balance');
const productList = document.getElementById('product-list');
const cartList = document.getElementById('cart-list');
const cartTotalEl = document.getElementById('cart-total');
const historyList = document.getElementById('history-list');
const checkoutBtn = document.getElementById('checkout-btn');

// Form elemanları
const addBalanceForm = document.getElementById('add-balance-form');
const cardNumber = document.getElementById('card-number');
const cardExpiry = document.getElementById('card-expiry');
const cardCVV = document.getElementById('card-cvv');
const balanceAdd = document.getElementById('balance-add');

// Güncelleme fonksiyonları
function updateBalance() {
  balanceEl.textContent = balance + '₺';
}

function renderProducts() {
  productList.innerHTML = '';
  products.forEach(product => {
    const col = document.createElement('div');
    col.className = 'col-md-3 mb-4';

    col.innerHTML = `
      <div class="card h-100 text-center">
        <div class="card-body">
          <h5 class="card-title">${product.name}</h5>
          <p class="card-text">Fiyat: ${product.price}₺</p>
          <p class="card-text">Stok: ${product.stock}</p>
          <button class="btn btn-success btn-buy" data-id="${product.id}">Sepete Ekle</button>
        </div>
      </div>
    `;
    productList.appendChild(col);
  });
  attachEvents();
  renderCart();
  renderHistory();
}

// Sepet ve butonlar
function attachEvents() {
  document.querySelectorAll('.btn-buy').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id);
      const product = products.find(p => p.id === id);
      if(product.stock > 0) {
        const cartItem = cart.find(p => p.id === id);
        if(cartItem) cartItem.quantity++;
        else cart.push({id: product.id, name: product.name, price: product.price, quantity:1});
        renderCart();
      } else {
        alert('Stokta ürün kalmadı!');
      }
    });
  });
}

// Sepeti render
function renderCart() {
  cartList.innerHTML = '';
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.quantity;
    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between align-items-center';
    li.innerHTML = `${item.name} x${item.quantity} <span>${item.price * item.quantity}₺</span> <button class="btn btn-danger btn-sm btn-remove" data-id="${item.id}">Sil</button>`;
    cartList.appendChild(li);
  });
  cartTotalEl.textContent = total + '₺';

  document.querySelectorAll('.btn-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id);
      cart = cart.filter(item => item.id !== id);
      renderCart();
    });
  });
}

// İşlem geçmişini render
function renderHistory() {
  historyList.innerHTML = '';
  history.forEach(h => {
    const li = document.createElement('li');
    li.className = 'list-group-item';
    li.textContent = h;
    historyList.appendChild(li);
  });
}

// Satın alma
checkoutBtn.addEventListener('click', () => {
  let total = 0;
  cart.forEach(item => total += item.price * item.quantity);
  if(total > balance) { alert('Bakiye yetersiz!'); return; }

  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);
    product.stock -= item.quantity;
    history.push(`Satın alındı: ${item.name} x${item.quantity} - Toplam: ${item.price * item.quantity}₺`);
  });
  balance -= total;
  cart = [];
  renderProducts();
});

// Bakiye ekleme
addBalanceForm.addEventListener('submit', (e) => {
  e.preventDefault();
  // Validasyon
  if(!/^\d{16}$/.test(cardNumber.value)) { alert('Kart numarası 16 haneli sayı olmalı!'); return; }
  if(!/^\d{2}\/\d{2}$/.test(cardExpiry.value)) { alert('Tarih MM/YY formatında olmalı!'); return; }
  if(!/^\d{3}$/.test(cardCVV.value)) { alert('CVV 3 haneli sayı olmalı!'); return; }
  if(!/^\d+$/.test(balanceAdd.value)) { alert('Bakiye sadece sayı olmalı!'); return; }

  balance += Number(balanceAdd.value);
  updateBalance();
  cardNumber.value = cardExpiry.value = cardCVV.value = balanceAdd.value = '';
});

renderProducts();
updateBalance();

// Otomatik tarih formatı MM/YY
cardExpiry.addEventListener('input', () => {
  let val = cardExpiry.value.replace(/\D/g,'');
  if(val.length > 2) val = val.slice(0,2) + '/' + val.slice(2,4);
  cardExpiry.value = val;
});
