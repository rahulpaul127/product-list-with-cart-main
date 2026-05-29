# Frontend Mentor - Product list with cart solution

This is a solution to the [Product list with cart challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/product-list-with-cart-5MmqLVAp_d). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Add items to the cart and remove them
- Increase/decrease the number of items in the cart
- See an order confirmation modal when they click "Confirm Order"
- Reset their selections when they click "Start New Order"
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

| ![Desktop design](./design/desktop-design-selected.jpg) | ![Mobile design](./design/mobile-design-selected.jpg) |
| :--: | :--: |
| Desktop | Mobile |

### Links

- Solution URL: [Frontend Mentor Solution](https://www.frontendmentor.io/solutions/product-list-with-cart-87NAppg_wX)
- Live Site URL: [GitHub Pages](https://rahulpaul127.github.io/product-list-with-cart-main/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties (design tokens)
- CSS Flexbox & CSS Grid
- Mobile-first responsive workflow
- Vanilla JavaScript
- The HTML `<dialog>` element for the native modal

### What I learned

During this project, I significantly improved my vanilla JavaScript skills by implementing dynamic rendering and state management:

- **State Management:** I created a centralized state for the `cart` using an array of objects, which made it easy to calculate totals, update item quantities, and keep the UI in sync with the data.

```js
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
```

- **Native HTML Modal:** I utilized the native HTML5 `<dialog>` element to handle the order confirmation modal. Utilizing `showModal()` automatically manages focus, background backdrop, and prevents interactions with the main page, which is highly accessible and requires less CSS/JS overhead than custom modal implementations.

```js
confirmOrderBtn.addEventListener('click', () => {
  // Populate modal with order items...
  orderModal.showModal();
  document.body.style.overflow = 'hidden'; // Prevent background scrolling
});
```

- **Dynamic Data Rendering:** I successfully fetched product data asynchronously from a local `data.json` file and rendered the product cards dynamically using DOM manipulation and template literals.

### Continued development

- **Local Storage Integration:** In future iterations, I'd like to implement `localStorage` so that the user's cart state persists even if they accidentally refresh or navigate away from the page.

## Author

- Frontend Mentor - [@rahulpaul127](https://www.frontendmentor.io/profile/rahulpaul127)
- Twitter - [@rahulpaul127](https://x.com/rahulpaul127)
