const lottieCommonSetting = {
    renderer: "svg", // svg 為最常用（清晰、較輕）
    loop: true,
    autoplay: true,
};

const index_kv = lottie.loadAnimation({
    ...lottieCommonSetting,
    container: $(".index-kv-bg-object")[0],
    path: "assets/json/lottie/index/index_kv-lg.json",
});
const charge_kv_object = lottie.loadAnimation({
    ...lottieCommonSetting,
    container: $(".charge-kv-object")[0],
    path: "assets/json/lottie/index/index_chrage-lg.json",
});
const carwash_kv_object = lottie.loadAnimation({
    ...lottieCommonSetting,
    container: $(".carwash-kv-object")[0],
    path: "assets/json/lottie/index/index_carwash-lg.json",
});

const swiper = new Swiper(".swiper", {
    loop: true,
    loopAddBlankSlides: true,
    slidesPerView: 1,
    spaceBetween: 20,
    breakpoints: {
        768: {
            slidesPerView: 3,
            spaceBetween: 20,
        },
        1800: {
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

gsap.registerPlugin(ScrollTrigger);

// 捲動進入時逐漸展開 section 的圓角（初始圓角由 SCSS 設定）
$(".index-section-3, .index-section-4").each(function () {
    gsap.to(this, {
        scrollTrigger: {
            trigger: this,
            start: "top center",
            end: "center center",
            scrub: true,
            // markers: true,
        },
        borderRadius: "0%",
        ease: "none",
    });
});
