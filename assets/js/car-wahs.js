const isMobile = $(window).width() < 768;
const lottieCommonSetting = {
    renderer: "svg", // svg 為最常用（清晰、較輕）
    loop: true,
    autoplay: true,
};

const car_wash_kv_object_pc = lottie.loadAnimation({
    ...lottieCommonSetting,
    container: $(".car-wash-kv-object-pc")[0],
    path: "assets/json/lottie/carwash/carwash_kv-lg.json", // 你的 JSON 檔路徑
});
const car_wash_kv_object_mb = lottie.loadAnimation({
    ...lottieCommonSetting,
    container: $(".car-wash-kv-object-mb")[0],
    path: "assets/json/lottie/carwash/carwash_kv-xs.json",
});
const section_5_car_wash_kv_object = lottie.loadAnimation({
    ...lottieCommonSetting,
    container: $(".car-wash-section-5 .car-wash-kv-object")[0],
    path: "assets/json/lottie/carwash/carwash_kv-lg.json",
});
const car_wash_section_3_swiper = new Swiper(".car-wash-section-3 .swiper", {
    loop: true,
    loopAddBlankSlides: true,
    slidesPerView: 1,
    spaceBetween: 0,
    breakpoints: {
        768: {
            slidesPerView: 3,
            spaceBetween: 20,
        },
        1200: {
            slidesPerView: 3,
            spaceBetween: 40,
        },
    },

    // If we need pagination
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },

    // Navigation arrows
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
});

const car_wash_section_4_marquee = new Swiper(".car-wash-section-4 .marquee", {
    slidesPerView: "auto",
    allowTouchMove: false,
    spaceBetween: 10,
    breakpoints: {
        768: {
            spaceBetween: 20,
        },
    },
    autoplay: {
        delay: 0,
        disableOnInteraction: false,
    },
    loop: true,
    speed: 5000,
});
