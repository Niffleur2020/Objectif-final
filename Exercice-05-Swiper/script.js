const swiper = new Swiper(".swiper", {
  effect: "fade",
  speed: 700,
  loop: true,
  pagination: { el: ".swiper-pagination", clickable: true },
  navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
  keyboard: { enabled: true }
});
