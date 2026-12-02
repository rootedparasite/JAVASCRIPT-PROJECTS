import { toggleToast } from "../utilities/functions.js";


//~ Cart storage key used to save and retrieve cart products.
const CART_STORAGE_KEY = "cartProducts";

//~ Fixed standard delivery charge.
const DELIVERY_CHARGE = 2;

//~ Loads existing cart products from localStorage.
const cartProducts = (() => {
  try {
    const storedCart = window.localStorage.getItem(CART_STORAGE_KEY);

    if(!storedCart) return [];

    const parsedCart = JSON.parse(storedCart);

    return Array.isArray(parsedCart) ? parsedCart : [];
  } catch(error) {
    console.error("Failed to load cart:", error);
    return [];
  }
})();


//~ Saves the current cart state to localStorage.
const saveCart = () => {
  window.localStorage.setItem(
    CART_STORAGE_KEY,
    JSON.stringify(cartProducts)
  );
};


//~ Formats a number into USD currency format.
const formatPrice = (price) => {
  return `$${Number(price).toFixed(2)}`;
};


//~ Calculates the total price of all products based on their quantity.
const calculateProductsTotal = () => {
  return cartProducts.reduce((total, currentProduct) => {
    const price = Number(currentProduct.price) || 0;
    const quantity = Number(currentProduct.quantity) || 1;

    return total + (price * quantity);
  }, 0);
};


//~ Updates products total, delivery charge and final cart total.
const renderCartSummary = () => {
  const productsTotalEl = document.querySelector(
    ".cart-summary__row:first-child strong"
  );

  const deliveryEl = document.querySelector(
    ".cart-summary__row:nth-child(2) strong"
  );

  const totalEl = document.querySelector(
    ".cart-summary__total strong"
  );

  const deliveryPriceEl = document.querySelector(
    ".cart-delivery > strong"
  );

  if(
    !productsTotalEl ||
    !deliveryEl ||
    !totalEl ||
    !deliveryPriceEl
  ) return;

  const productsTotal = calculateProductsTotal();
  const grandTotal = productsTotal + DELIVERY_CHARGE;

  productsTotalEl.textContent = formatPrice(productsTotal);
  deliveryEl.textContent = formatPrice(DELIVERY_CHARGE);
  deliveryPriceEl.textContent = formatPrice(DELIVERY_CHARGE);
  totalEl.textContent = formatPrice(grandTotal);
};


//~ Removes a specific product completely from the cart.
const removeCartItem = (productId) => {
  const productIndex = cartProducts.findIndex(
    currentProduct =>
      String(currentProduct.id) === String(productId)
  );

  if(productIndex === -1) return;

  cartProducts.splice(productIndex, 1);

  saveCart();
  renderCartProducts();

  toggleToast("Product removed from your cart.");
};


//~ Increases product quantity while respecting available stock.
const increaseProductQuantity = (productId) => {
  const product = cartProducts.find(
    currentProduct =>
      String(currentProduct.id) === String(productId)
  );

  if(!product) return;

  const currentQuantity = Number(product.quantity) || 1;
  const stock = Number(product.stock) || 0;

  if(stock > 0 && currentQuantity >= stock) {
    toggleToast("Maximum available stock reached.");
    return;
  }

  product.quantity = currentQuantity + 1;

  saveCart();
  renderCartProducts();
};


//~ Decreases product quantity without allowing it to go below one.
const decreaseProductQuantity = (productId) => {
  const product = cartProducts.find(
    currentProduct =>
      String(currentProduct.id) === String(productId)
  );

  if(!product) return;

  const currentQuantity = Number(product.quantity) || 1;

  if(currentQuantity <= 1) {
    toggleToast("Minimum quantity is 1.");
    return;
  }

  product.quantity = currentQuantity - 1;

  saveCart();
  renderCartProducts();
};


//~ Renders all cart products or the empty cart state.
const renderCartProducts = () => {
  const renderContainerEl = document.querySelector(".cart-products");

  if(!renderContainerEl) return;

  if(cartProducts.length === 0) {
    renderContainerEl.innerHTML = `
      <div class="cart-empty active">
        <div class="cart-empty__icon">
          <i class="ti ti-shopping-cart"></i>
        </div>
        <h3>Your Cart Is Empty</h3>
        <p>Looks like you haven't added anything to your cart yet.</p>
      </div>
    `;

    renderCartSummary();
    return;
  }

  renderContainerEl.innerHTML = "";

  cartProducts.forEach(currentProd => {
    let {
      id,
      slug,
      title,
      category,
      price,
      thumbnail,
      quantity
    } = currentProd;

    quantity = Number(quantity) || 1;

    //~ Shortens long product titles for the cart layout.
    if(title.length > 20) {
      title = title.slice(0, 20) + "...";
    }

    const productContainerEl = document.createElement("div");

    productContainerEl.id = slug;
    productContainerEl.className = "cart-product";

    productContainerEl.innerHTML = `
      <div class="cart-product__image">
        <img src="${thumbnail}" alt="${title}">
      </div>

      <div class="cart-product__content">

        <div class="cart-product__info">
          <h3>${title}</h3>
          <span>${category}</span>
          <strong>${formatPrice(price)}</strong>
        </div>

        <div class="cart-product__actions">

          <div class="cart-product__quantity">

            <button
              class="cart-product__quantity-btn cart-product__decrease"
              data-product-id="${id}"
              aria-label="Decrease quantity"
            >
              <i class="ti ti-minus"></i>
            </button>

            <span>${quantity}</span>

            <button
              class="cart-product__quantity-btn cart-product__increase"
              data-product-id="${id}"
              aria-label="Increase quantity"
            >
              <i class="ti ti-plus"></i>
            </button>

          </div>

          <button
            class="cart-product__remove"
            data-product-id="${id}"
            aria-label="Remove product"
          >
            <i class="ti ti-trash"></i>
          </button>

        </div>

      </div>
    `;

    renderContainerEl.appendChild(productContainerEl);
  });

  //~ Updates cart totals after products are rendered.
  renderCartSummary();
};


//~ Adds a new product to the cart with an initial quantity of one.
const pushProduct = (product) => {
  const productToAdd = {
    ...product,
    quantity: 1
  };

  cartProducts.push(productToAdd);

  saveCart();
  renderCartProducts();

  toggleToast("Product added to your cart successfully.");
};


//~ Checks whether a product already exists before adding it to the cart.
const checkProductExistence = (product) => {
  const isFound = cartProducts.some(
    currentProduct => currentProduct.id === product.id
  );

  if(isFound) {
    toggleToast("This product is already in your cart.");
    return;
  }

  pushProduct(product);
};


//~ Handles remove, increase and decrease button clicks through event delegation.
const handleCartActions = (event) => {
  const targetBtn = event.target.closest("button");

  if(!targetBtn) return;

  const productId = targetBtn.dataset.productId;

  if(!productId) return;

  if(targetBtn.classList.contains("cart-product__remove")) {
    removeCartItem(productId);
    return;
  }

  if(targetBtn.classList.contains("cart-product__increase")) {
    increaseProductQuantity(productId);
    return;
  }

  if(targetBtn.classList.contains("cart-product__decrease")) {
    decreaseProductQuantity(productId);
  }
};


//~ Attaches Add to Cart functionality to a product button.
export const addToCartFunc = (btnEl, product) => {
  if(!btnEl) return;

  btnEl.addEventListener("click", () => {
    checkProductExistence(product);
  });
};


//~ Initializes cart button event delegation.
const initializeCartActions = () => {
  const renderContainerEl = document.querySelector(".cart-products");

  if(!renderContainerEl) return;

  renderContainerEl.addEventListener(
    "click",
    handleCartActions
  );
};


//~ Initializes and renders the complete cart system.
export const cartManager = () => {
  renderCartProducts();
  initializeCartActions();
};
