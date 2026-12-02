//~ Import Swiper
import Swiper from "https://cdn.jsdelivr.net/npm/swiper@14.0.1/swiper-bundle.min.mjs";

//~ Collections Slider
//~ Collections Slider
var swiper = new Swiper(".collections-swiper", {
  slidesPerView: 4,
  spaceBetween: 10,

  loop: true,

  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },

  navigation: {
    nextEl: ".collections-swiper__next",
    prevEl: ".collections-swiper__prev",
  },

  breakpoints: {
    0: {
      slidesPerView: 2,
    },

    480: {
      slidesPerView: 3,
    },

    820: {
      slidesPerView: 4,
    },
  },
});

//~ Products Sliders
function initializeProductSlider(
  sliderSelector,
  nextButtonSelector,
  prevButtonSelector,
) {
  return new Swiper(sliderSelector, {
    slidesPerView: 4,
    spaceBetween: 5,

    loop: true,

    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },

    navigation: {
      nextEl: nextButtonSelector,
      prevEl: prevButtonSelector,
    },

    breakpoints: {
      0: {
        slidesPerView: 2,
      },

      480: {
        slidesPerView: 3,
      },

      768: {
        slidesPerView: 3,
      },

      1024: {
        slidesPerView: 4,
      },
    },
  });
}

//~ New Arrivals Slider
const newArrivalSlider = initializeProductSlider(
  ".products-sliding__newArrival",
  ".section-newArrival__next",
  ".section-newArrival__prev",
);

//~ Trending Products Slider
const trendingProductsSlider = initializeProductSlider(
  ".products-sliding__trendingProducts",
  ".section-trending__next",
  ".section-trending__prev",
);

//~ Best Sellers Slider
const bestSellersSlider = initializeProductSlider(
  ".products-sliding__bestSellersProducts",
  ".section-bestSellers__next",
  ".section-bestSellers__prev",
);

const mosePoularSlider = initializeProductSlider(
  ".products-sliding__mostPopularProducts",
  ".section-mostPopular__next",
  ".section-mostPopular__prev",
);

var swiper = new Swiper('.blogs-swiper__container', {
  slidesPerView: 3,
  spaceBetween: 15,

  navigation: {
    nextEl: ".section-blogs__next",
    prevEl: ".section-blogs__prev",
  },
  breakpoints: {
      0: {
        slidesPerView: 2,
        spaceBetween: 5,
      },
      576: {
        slidesPerView: 3,
      },
      890: {
        slidesPerView: 4,
      }

    },
});

console.clear();