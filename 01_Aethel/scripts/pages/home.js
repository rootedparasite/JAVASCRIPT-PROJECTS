import { addToCartFunc } from "../components/cart.js";

//~ Renders all collection items as Swiper slides inside the collections wrapper.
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


//~ Renders product data into product cards and appends them to the provided container.
const renderProduct = (renderContainerEl, products) => {
  products.forEach(currentProduct => {
    let { id, title, slug, brand, category, price, discountedPrice, shortDescription, rating, sold, thumbnail} = currentProduct;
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
    addToCartFunc(productSlide.querySelector(".product-card__quick-add"), currentProduct);
    renderContainerEl.appendChild(productSlide);
  });
}


//~ Finds all product sections, slices the required products according to their data attributes, and renders them.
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


//~ Renders the first 10 blog posts as Swiper slides inside the blogs slider wrapper.
const renderBlogs = (blogs) => {
  const renderContainerEl = document.querySelector(".blogs-slider__wrapper");
  if(!renderContainerEl) return;

  const renderTheseBlogs = blogs.slice(0, 10);
  renderTheseBlogs.forEach(currentBlog => {
    let {title, slug, excerpt, content, author, date, tags, image} = currentBlog;
    const blogEl = document.createElement("div");
    if(title.length > 30) title = title.slice(0, 30) + "...";
    if(excerpt.length > 90) excerpt = excerpt.slice(0, 90) + "...";
    blogEl.className = "swiper-slide";
    blogEl.id = slug;
    blogEl.innerHTML = `
    <article class="blog-card">
      <a href="#" class="blog-card__link">
        <div class="blog-card__image">
          <img src="${image}" alt="Web development workspace" />
          <span class="blog-card__category">AETHER</span>
          <span class="blog-card__image-overlay"></span>
        </div>
        <div class="blog-card__content">
          <div class="blog-card__meta">
            <span>${date}</span>
            <span class="blog-card__dot"></span>
            <span>${author}</span>
          </div>
          <h3 class="blog-card__title">${title}</h3>
          <p class="blog-card__description">${excerpt}</p>
          <div class="blog-card__footer">
            <span class="blog-card__read">Read article</span>
            <span class="blog-card__arrow">
              <i class="ti ti-arrow-up-right"></i>
            </span>
          </div>
        </div>
      </a>
    </article>
    `;
    renderContainerEl.appendChild(blogEl);
  })
}


//~ Main homepage manager that triggers all homepage rendering functions using the provided data.
export const homePageManager = (data) => {
  renderCollectionsSlides(data[0].collections);
  renderProductsSection(data[0].products);
  renderBlogs(data[0].blogs);
}