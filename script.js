// -------------------------
// GLOBAL
// -------------------------
let balance = 0;
let cart = [];
let history = [];
let historyExpanded = false;

// Ürün listesi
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
const historyToggleBtn = document.getElementById('history-toggle-btn');

const openBalanceBtn = document.getElementById('open-balance-btn');
const balanceModalEl = document.getElementById('balanceModal');
const balanceModal = new bootstrap.Modal(balanceModalEl, {keyboard: true});

const addBalanceForm = document.getElementById('add-balance-form');
const cardNumber = document.getElementById('card-number');
const cardExpiry = document.getElementById('card-expiry');
const cardCVV = document.getElementById('card-cvv');
const balanceAdd = document.getElementById('balance-add');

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
  setTimeout(() => { messageEl.style.display = 'none'; }, 2000);
}

// -------------------------
// FONKSİYONLAR
// -------------------------
function updateBalance() {
  balanceEl.textContent = balance + '₺';
}

function renderProducts(filter = "") {
  productList.innerHTML = '';

  // Eğer filter boş değilse: "startsWith" kuralı (örnek: "B" ile başlayan)
  const f = filter.trim().toLowerCase();
  const filtered = products.filter(p => {
    if (!f) return true;
    return p.name.toLowerCase().startsWith(f);
  });

  if(filtered.length === 0){
    productList.innerHTML = `<p class="text-center fw-bold">Ürün bulunamadı.</p>`;
    return;
  }

  filtered.forEach(product => {
    const col = document.createElement('div');
    col.className = 'col-md-3 col-sm-6 position-relative';

    // Buton disable durumu: stock === 0
    const disabledAttr = product.stock === 0 ? 'disabled' : '';

    col.innerHTML = `
      <div class="card product-card h-100">
        <div class="card-body d-flex flex-column">
          <h6 class="mb-2">${product.name}</h6>
          <p class="mb-1">Fiyat: <strong>${product.price}₺</strong></p>
          <p class="mb-2 text-muted">Stok: <span class="product-stock" data-id="${product.id}">${product.stock}</span></p>
          <div class="mt-auto">
            <button class="btn btn-buy" data-id="${product.id}" ${disabledAttr}>Sepete Ekle</button>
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
}

function attachProductEvents() {
  document.querySelectorAll('.btn-buy').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id);
      const product = products.find(p => p.id === id);
      if(product && product.stock > 0) {
        // stoktan düş (rezervasyon)
        product.stock -= 1;

        let cartItem = cart.find(p => p.id === id);
        if(cartItem) cartItem.quantity++;
        else cart.push({id: product.id, name: product.name, price: product.price, quantity:1});

        renderProducts(searchInput.value);
      } else {
        showMessage("Ürün stokta kalmadı!");
        renderProducts(searchInput.value);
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
  document.querySelectorAll('.btn-remove').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const id = Number(btn.dataset.id);
      const item = cart.find(i=>i.id===id);
      if(item){
        // Silerken stoğu geri ver
        const product = products.find(p=>p.id===id);
        if(product) product.stock += item.quantity;
      }
      cart = cart.filter(i=>i.id!==id);
      renderProducts(searchInput.value);
    });
  });

  document.querySelectorAll('.btn-plus').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const id = Number(btn.dataset.id);
      const item = cart.find(i=>i.id===id);
      const product = products.find(p=>p.id===id);
      if(!item || !product) return;
      if(product.stock > 0){
        item.quantity++;
        product.stock -= 1;
        renderProducts(searchInput.value);
      } else {
        showMessage('Stok yetersiz!');
      }
    });
  });

  document.querySelectorAll('.btn-minus').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const id = Number(btn.dataset.id);
      const item = cart.find(i=>i.id===id);
      const product = products.find(p=>p.id===id);
      if(!item) return;
      if(item.quantity > 1){
        item.quantity--;
        if(product) product.stock += 1;
      } else {
        // quantity 1 ise sil ve stoğu geri ver
        if(product) product.stock += item.quantity;
        cart = cart.filter(i=>i.id!==id);
      }
      renderProducts(searchInput.value);
    });
  });
}

function renderHistory() {
  historyList.innerHTML = '';

  const toShow = historyExpanded ? history : history.slice(-5).reverse(); // son 5 kaydı göster (en son en üstte)
  // Eğer expanded değilse, ters sırayla gösterip son 5'i alıyoruz; expanded ise tümünü ters sırada göster
  toShow.forEach(h=>{
    const li = document.createElement('li');
    li.className='list-group-item';
    li.textContent=h;
    historyList.appendChild(li);
  });

  // History toggle butonu görünürlüğü
  if(history.length > 5){
    historyToggleBtn.style.display = 'inline-block';
    historyToggleBtn.textContent = historyExpanded ? 'Daha az' : 'Daha fazla';
  } else {
    historyToggleBtn.style.display = 'none';
  }
}

// -------------------------
// EVENTLER
// -------------------------
checkoutBtn.addEventListener('click', ()=>{
  const total = cart.reduce((acc,i)=>acc+i.price*i.quantity,0);
  if(total===0){ showMessage('Sepet boş!'); return; }
  if(total>balance){ showMessage('Bakiye yetersiz!'); return; }

  // Satın alma: stok zaten sepete eklerken düşürüldü (rezervasyon), burada sadece geçmiş ve bakiye işle
  cart.forEach(item=>{
    history.push(`Satın alındı: ${item.name} x${item.quantity} - ${item.price*item.quantity}₺`);
  });
  balance -= total;
  cart = [];
  updateBalance();
  renderProducts(searchInput.value);
  renderCart();
  renderHistory();
  showMessage('Satın alma başarılı ✅','success');
});

// Arama: dinamik, startsWith davranışı
searchInput.addEventListener('input', ()=> {
  renderProducts(searchInput.value);
});
searchBtn.addEventListener('click', ()=> renderProducts(searchInput.value));
searchInput.addEventListener('keyup',(e)=>{ if(e.key==="Enter") renderProducts(searchInput.value); });

// History toggle
historyToggleBtn.addEventListener('click', ()=>{
  historyExpanded = !historyExpanded;
  renderHistory();
});

// Modal açma (bakiye)
openBalanceBtn.addEventListener('click', ()=>{ balanceModal.show(); setTimeout(()=>cardNumber.focus(),200); });

// Bakiye ekleme
addBalanceForm.addEventListener('submit', e=>{
  e.preventDefault();
  const cnum = cardNumber.value.replace(/\s/g,'');
  const exp = cardExpiry.value.trim();
  const cvv = cardCVV.value.trim();
  const add = balanceAdd.value;

  if(!/^\d{16}$/.test(cnum)){ showMessage('Kart numarası 16 haneli olmalı'); return; }
  if(!/^\d{2}\/\d{2}$/.test(exp)){ showMessage('Tarih MM/YY olmalı'); return; }
  if(!/^\d{3}$/.test(cvv)){ showMessage('CVV 3 haneli olmalı'); return; }
  if(!/^\d+$/.test(String(add)) || Number(add)<=0){ showMessage('Geçerli bakiye gir'); return; }

  balance+=Number(add);
  updateBalance();

  cardNumber.value=''; cardExpiry.value=''; cardCVV.value=''; balanceAdd.value='';
  balanceModal.hide();
  showMessage('Bakiye eklendi ✅','success');
});

// Kart inputları
cardNumber.addEventListener('input', e=>{ e.target.value=e.target.value.replace(/\D/g,'').slice(0,16); });
cardCVV.addEventListener('input', e=>{ e.target.value=e.target.value.replace(/\D/g,'').slice(0,3); });
cardExpiry.addEventListener('input', e=>{
  let v = e.target.value.replace(/\D/g,'').slice(0,4);
  if(v.length>=3) v=v.slice(0,2)+'/'+v.slice(2);
  e.target.value=v;
});
['card-number','card-cvv','card-expiry','balance-add'].forEach(id=>{
  const el=document.getElementById(id);
  if(!el) return;
  el.addEventListener('keypress',ev=>{
    if(ev.key.length>1) return;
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
