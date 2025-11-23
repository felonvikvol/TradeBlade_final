const swiper = new Swiper(".mySwiper", {
  direction: "horizontal",
  loop: true,
  spaceBetween: 20,
  slidesPerView: 4,
  slidesPerColumn: 2,
  grabCursor: true,

  pagination: {
    el: ".swiper-pagination",
    dynamicBullets: true,
    type: "progressbar",
    type: "fraction",
    clickable: true,
  },

  scrollbar: {
    el: ".swiper-scrollbar",
  },
});
