const marqueeSetting = {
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
};
const about_section_3_1_marquee = new Swiper(".about-section-3-1-marquee", marqueeSetting);
const about_section_3_2_1_marquee = new Swiper(".about-section-3-2-1-marquee", marqueeSetting);
// 第二排 marquee 反向跑動，製造視差層次感
const about_section_3_2_2_marquee = new Swiper(".about-section-3-2-2-marquee", {
    ...marqueeSetting,
    autoplay: {
        ...marqueeSetting.autoplay,
        reverseDirection: true,
    },
});
const about_section_3_3_marquee = new Swiper(".about-section-3-3-marquee", marqueeSetting);

gsap.registerPlugin(ScrollTrigger);

const list_process = $(".list-process");

$(".list-process-dot").each(function () {
    gsap.to(this, {
        scrollTrigger: {
            trigger: this,
            start: "top center",
            end: "bottom center",
            scrub: true,
            // markers: true,
            // toggleActions: "play none none reverse",
        },

        scale: 2,
        backgroundColor: "#006EDC",
        ease: "none",
    });
});

$(".list-process-line").each(function (index) {
    gsap.to(this, {
        scrollTrigger: {
            trigger: list_process[index],
            start: "top center",
            end: "bottom center",
            scrub: true,
            // markers: true,
        },
        height: "100%",
        ease: "none",
    });
});
