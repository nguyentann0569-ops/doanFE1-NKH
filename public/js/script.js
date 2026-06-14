/* =====================
   CART SYSTEM
======================== */
let cart = [];

const cartDrawer    = document.getElementById('cart-drawer');
const cartOverlay   = document.getElementById('cart-overlay');
const cartCountEls  = document.querySelectorAll('.cart-count');
const cartCountDraw = document.getElementById('cart-count-drawer');
const cartItemsEl   = document.getElementById('cart-items');
const cartTotalEl   = document.getElementById('cart-total');
const closeCartBtn  = document.getElementById('close-cart');

function openCart() {
  cartDrawer.classList.add('open');
  cartOverlay.classList.add('open');
}

function closeCart() {
  cartDrawer.classList.remove('open');
  cartOverlay.classList.remove('open');
}

function updateCartUI() {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);

  cartCountEls.forEach(el => el.textContent = count);
  cartCountDraw.textContent = count;
  cartTotalEl.textContent = '$' + total.toFixed(2);

  cartItemsEl.innerHTML = '';
  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p style="text-align:center;color:#888;padding:40px 0;font-size:13px;">Your bag is empty.</p>';
    return;
  }
  cart.forEach((item, idx) => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <div>
        <p class="cart-item__name">${item.name}</p>
        <p class="cart-item__price">$${item.price.toFixed(2)} × ${item.qty}</p>
      </div>
      <button class="cart-item__remove" data-idx="${idx}"><i class="fas fa-times"></i></button>
    `;
    cartItemsEl.appendChild(div);
  });

  document.querySelectorAll('.cart-item__remove').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = +btn.dataset.idx;
      cart.splice(i, 1);
      updateCartUI();
    });
  });
}

document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', e => {
    e.stopPropagation();
    const name  = btn.dataset.name;
    const price = parseFloat(btn.dataset.price);
    const existing = cart.find(i => i.name === name);
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ name, price, qty: 1 });
    }
    updateCartUI();
    openCart();
  });
});

document.querySelector('.cart-icon').addEventListener('click', e => {
  e.preventDefault();
  openCart();
});

closeCartBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

updateCartUI();

/* =====================
   TRENDING SLIDER
======================== */
(function() {
  const items = document.querySelectorAll('.trending-item');
  let current = 0;

  function showSlide(n) {
    current = (n + items.length) % items.length;
    items.forEach((item, i) => {
      item.style.display = i === current ? 'flex' : 'none';
    });
  }

  showSlide(0);

  document.getElementById('trending-prev').addEventListener('click', () => showSlide(current - 1));
  document.getElementById('trending-next').addEventListener('click', () => showSlide(current + 1));

  // Auto-play
  setInterval(() => showSlide(current + 1), 4000);
})();

/* =====================
   TESTIMONIAL DOTS
======================== */
document.querySelectorAll('.dot').forEach((dot, i) => {
  dot.addEventListener('click', () => {
    document.querySelectorAll('.dot').forEach(d => d.classList.remove('active'));
    dot.classList.add('active');
  });
});

/* =====================
   SCROLL REVEAL
======================== */
(function() {
  const targets = document.querySelectorAll(
    '.product-card, .blog-card, .testimonial-card, .outfit-feature__item, .feature-item'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
})();

/* =====================
   NEWSLETTER FORM
======================== */
document.querySelector('.newsletter-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const input = this.querySelector('input');
  if (input.value.trim()) {
    input.value = '';
    const btn = this.querySelector('button');
    btn.textContent = 'Subscribed!';
    setTimeout(() => btn.textContent = 'Subscribe', 3000);
  }
});