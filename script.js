const products = [
  {
    id: 1,
    name: 'هاتف ذكي',
    price: 2999,
    category: 'Electronics',
    description: 'هاتف قوي بسعر ممتاز',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    name: 'حذاء رياضي',
    price: 399,
    category: 'Fashion',
    description: 'مريح ومناسب للرياضة',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    name: 'مكتب منزلي',
    price: 799,
    category: 'Home',
    description: 'مصمم لتوفير الراحة والوظائف',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 4,
    name: 'سماعات لاسلكية',
    price: 599,
    category: 'Electronics',
    description: 'صوت واضح ووضوح ممتاز',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 5,
    name: 'قبعة رياضية',
    price: 149,
    category: 'Fashion',
    description: 'أنيقة ومناسبة يوميًا',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 6,
    name: 'مصباح LED',
    price: 199,
    category: 'Home',
    description: 'إضاءة جميلة وموفرة للطاقة',
    image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=800&q=80'
  }
];

let cart = JSON.parse(localStorage.getItem('maxshop-cart') || '[]');

function saveCart() {
  localStorage.setItem('maxshop-cart', JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  document.querySelectorAll('[data-cart-count]').forEach((el) => {
    el.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  });
}

function renderProducts(target, filter = 'all', limit = null) {
  const container = document.querySelector(`[data-product-grid="${target}"]`);
  if (!container) return;

  let visibleProducts = products;
  if (filter !== 'all') {
    visibleProducts = products.filter((product) => product.category === filter);
  }
  if (limit) visibleProducts = visibleProducts.slice(0, limit);

  container.innerHTML = visibleProducts.map((product) => `
    <article class="card product-card">
      <img src="${product.image}" alt="${product.name}" />
      <div class="product-meta">
        <h3>${product.name}</h3>
        <span class="price">${product.price} ريال</span>
      </div>
      <p>${product.description}</p>
      <button class="btn btn-primary" onclick="addToCart(${product.id})">إضافة للسلة</button>
    </article>
  `).join('');
}

function addToCart(productId) {
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: productId, qty: 1 });
  }
  saveCart();
  alert('تمت إضافة المنتج إلى السلة');
}

function renderCartPage() {
  const container = document.getElementById('cartPage');
  if (!container) return;

  if (!cart.length) {
    container.innerHTML = '<div class="card"><h3>السلة فارغة</h3><p>لا توجد منتجات في عربة التسوق.</p><a class="btn btn-primary" href="products.html">تسوق الآن</a></div>';
    return;
  }

  const items = cart.map((item) => {
    const product = products.find((p) => p.id === item.id);
    return `
      <div class="cart-item">
        <div>
          <strong>${product.name}</strong>
          <div>${product.price} ريال</div>
        </div>
        <div class="cart-actions">
          <span>${item.qty}x</span>
          <button onclick="removeFromCart(${item.id})">حذف</button>
        </div>
      </div>
    `;
  }).join('');

  const total = cart.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.id);
    return sum + product.price * item.qty;
  }, 0);

  container.innerHTML = `
    <div class="card">
      ${items}
      <div class="product-meta" style="margin-top:1rem">
        <strong>الإجمالي: ${total} ريال</strong>
        <a class="btn btn-primary" href="checkout.html">إتمام الطلب</a>
      </div>
    </div>
  `;
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
  renderCartPage();
}

function renderCheckoutSummary() {
  const container = document.getElementById('checkoutSummary');
  if (!container) return;
  if (!cart.length) {
    container.innerHTML = '<h3>السلة فارغة</h3>';
    return;
  }
  const total = cart.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.id);
    return sum + product.price * item.qty;
  }, 0);
  container.innerHTML = `
    <h3>ملخص الطلب</h3>
    ${cart.map((item) => {
      const product = products.find((p) => p.id === item.id);
      return `<p>${product.name} × ${item.qty}</p>`;
    }).join('')}
    <hr />
    <strong>الإجمالي: ${total} ريال</strong>
  `;
}

function initFilters() {
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts('all', btn.dataset.filter);
    });
  });
}

function initCheckoutForm() {
  const form = document.getElementById('checkoutForm');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    alert('تم تأكيد الطلب بنجاح!');
    cart = [];
    saveCart();
    renderCartPage();
    renderCheckoutSummary();
    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderProducts('featured', 'all', 3);
  renderProducts('all', 'all');
  initFilters();
  initCheckoutForm();
  renderCartPage();
  renderCheckoutSummary();
  updateCartCount();
});
