//~ Import Swiper
import Swiper from "https://cdn.jsdelivr.net/npm/swiper@14.0.1/swiper-bundle.min.mjs";

//~ Collections Slider
 var swiper = new Swiper('.collections-swiper', {
        slidesPerView: 3,
        spaceBetween: 30,
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
        },
      });