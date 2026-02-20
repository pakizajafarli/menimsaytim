var swiper = new Swiper(".mySwiper", {
    loop: true,
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
});


var swipersay = new Swiper(".mySwipersay", {
    spaceBetween: 30,
    freeMode: true,
    loop:true,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
     navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    breakpoints: {
    576: {        
      slidesPerView: 1,
    
    },
    760: {     
      slidesPerView: 3,
      
    },
  },
});

var swiperblog = new Swiper(".mySwiperblog", {
    spaceBetween: 30,
    freeMode: true,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
     navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    breakpoints: {
    320: {        
      slidesPerView: 1,
    },
    768: {      
      slidesPerView: 2,
    },
    992: {     
      slidesPerView: 3,
    },

  },
});