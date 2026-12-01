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
}

export const homePageManager = (data) => {
  renderCollectionsSlides(data[0].collections);
}