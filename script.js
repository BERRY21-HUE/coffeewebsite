const navMenu = document.getElementById("nav-menu");
const closeBtn = document.getElementById("close-btn");
const toggleBtn = document.getElementById("toggle-btn");
const navList = document.querySelectorAll(".nav-list");

if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
        navMenu.classList.add("show-menu")
    })
}

if (closeBtn) {
    closeBtn.addEventListener("click", () => {
        navMenu.classList.remove("show-menu")
    })
}

navList.forEach(list => {
    list.addEventListener("click", () => {
        navMenu.classList.remove("show-menu")
    })
})

const swiper = new Swiper('.slider-wrapper', {
    loop: true, 
    spaceBetween: 25, 
    grabCursor: true,

    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },

    pagination: {
      el: '.swiper-pagination',
      clickable: true,
      dynamicBullets: true,
    },

    breakpoints: {
        0: {
            slidesPerView: 1
        },

        768: {
            slidesPerView: 2
        },

        1024: {
            slidesPerView: 3
        }
    }
  });