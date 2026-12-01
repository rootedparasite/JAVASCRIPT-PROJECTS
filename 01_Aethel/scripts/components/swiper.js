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