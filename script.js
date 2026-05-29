document.addEventListener('DOMContentLoaded', () => {
  let products = [];
  let cart = [];

  const productsGrid = document.getElementById('products-grid');
  const cartTotalQuantity = document.getElementById('cart-total-quantity');
  const emptyCart = document.getElementById('empty-cart');
  const filledCart = document.getElementById('filled-cart');
  const cartItemsList = document.getElementById('cart-items-list');
  const cartTotalPrice = document.getElementById('cart-total-price');
  const confirmOrderBtn = document.getElementById('confirm-order-btn');
  const orderModal = document.getElementById('order-modal');
  const modalOrderItems = document.getElementById('modal-order-items');
  const modalTotalPrice = document.getElementById('modal-total-price');
  const startNewOrderBtn = document.getElementById('start-new-order-btn');

  const AddToCartIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" fill="none" viewBox="0 0 21 20"><g fill="#C73B0F" clip-path="url(#a)"><path d="M6.583 18.75a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5ZM15.334 18.75a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5ZM3.446 1.752a.625.625 0 0 0-.613-.502h-2.5V2.5h1.988l2.4 11.998a.625.625 0 0 0 .612.502h11.25v-1.25H5.847l-.5-2.5h11.238a.625.625 0 0 0 .61-.49l1.417-6.385h-1.28L16.083 10H5.096l-1.65-8.248Z"/><path d="M11.584 3.75v-2.5h-1.25v2.5h-2.5V5h2.5v2.5h1.25V5h2.5V3.75h-2.5Z"/></g><defs><clipPath id="a"><path fill="#fff" d="M.333 0h20v20h-20z"/></clipPath></defs></svg>`;
  const IncrementIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="none" viewBox="0 0 10 10"><path fill="currentColor" d="M10 4.375H5.625V0h-1.25v4.375H0v1.25h4.375V10h1.25V5.625H10v-1.25Z"/></svg>`;
  const DecrementIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="2" fill="none" viewBox="0 0 10 2"><path fill="currentColor" d="M0 .375h10v1.25H0V.375Z"/></svg>`;
  const RemoveIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="none" viewBox="0 0 10 10"><path fill="currentColor" d="M8.375 9.375 5 6 1.625 9.375l-1-1L4 5 .625 1.625l1-1L5 4 8.375.625l1 1L6 5l3.375 3.375-1 1Z"/></svg>`;

  // Fetch data
  fetch('./data.json')
    .then(res => res.json())
    .then(data => {
      products = data;
      renderProducts();
    })
    .catch(err => console.error("Failed to load products:", err));

  function renderProducts() {
    productsGrid.innerHTML = '';
    
    products.forEach((product, index) => {
      // Find if item is in cart
      const cartItem = cart.find(item => item.name === product.name);
      const quantity = cartItem ? cartItem.quantity : 0;

      const productCard = document.createElement('article');
      productCard.classList.add('product-card');

      productCard.innerHTML = `
        <div class="product-image-container">
          <picture>
            <source media="(min-width: 1024px)" srcset="${product.image.desktop}">
            <source media="(min-width: 640px)" srcset="${product.image.tablet}">
            <img src="${product.image.mobile}" alt="${product.name}" class="product-image ${quantity > 0 ? 'selected' : ''}">
          </picture>
          <div class="add-to-cart-wrapper" data-index="${index}">
            ${quantity === 0 ? `
              <button class="btn-add-to-cart" onclick="addToCart(${index})">
                ${AddToCartIcon}
                <span>Add to Cart</span>
              </button>
            ` : `
              <div class="btn-quantity-control">
                <button class="icon-btn" onclick="updateQuantity(${index}, -1)" aria-label="Decrease quantity">
                  ${DecrementIcon}
                </button>
                <span>${quantity}</span>
                <button class="icon-btn" onclick="updateQuantity(${index}, 1)" aria-label="Increase quantity">
                  ${IncrementIcon}
                </button>
              </div>
            `}
          </div>
        </div>
        <div class="product-info">
          <span class="product-category">${product.category}</span>
          <h3 class="product-name">${product.name}</h3>
          <span class="product-price">$${product.price.toFixed(2)}</span>
        </div>
      `;
      productsGrid.appendChild(productCard);
    });
  }

  window.addToCart = (index) => {
    const product = products[index];
    cart.push({
      name: product.name,
      price: product.price,
      quantity: 1,
      thumbnail: product.image.thumbnail
    });
    renderProducts();
    renderCart();
  };

  window.updateQuantity = (index, change) => {
    const product = products[index];
    const cartItem = cart.find(item => item.name === product.name);
    
    if (cartItem) {
      cartItem.quantity += change;
      if (cartItem.quantity <= 0) {
        cart = cart.filter(item => item.name !== product.name);
      }
    }
    renderProducts();
    renderCart();
  };

  window.removeFromCart = (name) => {
    cart = cart.filter(item => item.name !== name);
    renderProducts();
    renderCart();
  };

  function renderCart() {
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartTotalQuantity.textContent = totalQty;

    if (cart.length === 0) {
      emptyCart.classList.remove('hidden');
      filledCart.classList.add('hidden');
    } else {
      emptyCart.classList.add('hidden');
      filledCart.classList.remove('hidden');
      
      cartItemsList.innerHTML = '';
      let totalPrice = 0;

      cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        totalPrice += itemTotal;

        const li = document.createElement('li');
        li.classList.add('cart-item');
        li.innerHTML = `
          <div class="cart-item-details">
            <span class="cart-item-name">${item.name}</span>
            <div class="cart-item-price-info">
              <span class="cart-item-qty">${item.quantity}x</span>
              <span class="cart-item-unit-price">@ $${item.price.toFixed(2)}</span>
              <span class="cart-item-total-price">$${itemTotal.toFixed(2)}</span>
            </div>
          </div>
          <button class="remove-item-btn" onclick="removeFromCart('${item.name.replace(/'/g, "\\'")}')" aria-label="Remove item">
            ${RemoveIcon}
          </button>
        `;
        cartItemsList.appendChild(li);
      });

      cartTotalPrice.textContent = `$${totalPrice.toFixed(2)}`;
    }
  }

  confirmOrderBtn.addEventListener('click', () => {
    modalOrderItems.innerHTML = '';
    let totalPrice = 0;

    cart.forEach(item => {
      const itemTotal = item.price * item.quantity;
      totalPrice += itemTotal;

      const li = document.createElement('li');
      li.classList.add('modal-item');
      li.innerHTML = `
        <div class="modal-item-left">
          <img src="${item.thumbnail}" alt="${item.name}" class="modal-item-img">
          <div class="modal-item-details">
            <span class="modal-item-name" title="${item.name}">${item.name}</span>
            <div class="modal-item-price-info">
              <span class="cart-item-qty">${item.quantity}x</span>
              <span class="cart-item-unit-price">@ $${item.price.toFixed(2)}</span>
            </div>
          </div>
        </div>
        <span class="modal-item-total">$${itemTotal.toFixed(2)}</span>
      `;
      modalOrderItems.appendChild(li);
    });

    modalTotalPrice.textContent = `$${totalPrice.toFixed(2)}`;
    orderModal.showModal();
    // Disable scroll on body
    document.body.style.overflow = 'hidden';
  });

  startNewOrderBtn.addEventListener('click', () => {
    cart = [];
    renderProducts();
    renderCart();
    orderModal.close();
    // Re-enable scroll
    document.body.style.overflow = '';
  });
});
