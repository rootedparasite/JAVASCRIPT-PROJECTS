const renderCollectionsSlides = (collections) => {
  const collectionsSliderWrapperEl = document.querySelector(".collections-wrapper");
  if(!collectionsSliderWrapperEl) return;

  collections.forEach(currentCollection => {
    const {id, name, img} = currentCollection;
    const slideContainerEl = document.createElement("div");
    slideContainerEl.className = "swiper-slide collection-slide";
    slideContainerEl.setAttribute("id", id);
    slideContainerEl.innerHTML = `
      <div class="collection-container">
        <div class="collection-img__container"><img src="${img}" alt=""></div>
        <h3 class="collection-name">${name}</h3>
        <a href="#" class="underline-transition collection-btn">Shop All <i class="ti ti-arrow-right transition-icon"></i></a>
      </div>
    `;
    collectionsSliderWrapperEl.appendChild(slideContainerEl);
  });
};

const renderProduct = (renderContainerEl, products) => {
  products.forEach(currentProduct => {
    let { id, title, slug, brand, category, subCategory, price, discountPercentage, discountedPrice, currency, shortDescription, description, rating, reviewCount, sold, stock, availabilityStatus, tags, sku, barcode, weight, colors, warrantyInformation, shippingInformation, returnPolicy, minimumOrderQuantity, images, thumbnail, reviews} = currentProduct;

    if(title.length > 25) title = title.slice(0, 25) + "...";
    if(shortDescription.length > 40) shortDescription = shortDescription.slice(0, 50) + "...";


    const productSlide = document.createElement("div");
    productSlide.className = "product-slide swiper-slide";
    productSlide.id = slug;
    productSlide.innerHTML = `
    <article class="product-card">
    <div class="product-card__media">
      <span class="product-card__badge">${brand}</span>
      <div class="product-card__actions">
        <button class="action-btn wishlist-btn" aria-label="Add to Wishlist" title="Add to Wishlist">
          <i class="ti ti-heart"></i>
        </button>
        <button class="action-btn" aria-label="Quick View" title="Quick View">
          <i class="ti ti-eye"></i>
        </button>
      </div>
      <div class="product-card__img-wrap">
        <img 
          src="${thumbnail}" 
          alt="${title}" 
          class="product-card__img"
        />
      </div>
      <button class="product-card__quick-add">
        <i class="ti ti-shopping-bag"></i>
        <span>Add to Cart</span>
      </button>
    </div>
    <div class="product-card__body">
      <div class="product-card__meta">
        <span class="product-card__category">${category}</span>
        <div class="product-card__rating">
          <i class="ti ti-star"></i>
          <span>${rating}</span>
          <small>(${sold})</small>
        </div>
      </div>
      <h3 class="product-card__title">
        <a href="#">${title}</a>
      </h3>
      <p class="product-card__desc">
        ${shortDescription}
      </p>
      <div class="product-card__footer">
        <div class="product-card__price">
          <span class="current-price">$${discountedPrice}</span>
          <span class="old-price">$${price}</span>
        </div>
      </div>
    </div>
  </article>
    `;
    renderContainerEl.appendChild(productSlide);
  });
}

const renderProductsSection = (products) => {
  const elements = document.querySelectorAll(".renderProductsSectionWithAsideBanner");
  if(!elements.length) return;

  elements.forEach(currentEl => {
    const startWith = parseInt(currentEl.getAttribute("data-startWith")) || 0;
    const endWtih = parseInt(currentEl.getAttribute("data-endWith")) || 30;
    const renderTheseProducts = products.slice(startWith, endWtih);
    renderProduct(currentEl, renderTheseProducts);
  });
}

export const homePageManager = (data) => {
  renderCollectionsSlides(data[0].collections);
   renderProductsSection(data[0].products)
}