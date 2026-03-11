$(".news-article-swiper").each(function () {
    new Swiper(this, {
        loop: true,
        slidesPerView: 1,
        spaceBetween: 20,

        pagination: {
            el: $(this).find(".swiper-pagination")[0],
            clickable: true,
        },

        navigation: {
            nextEl: $(this).find(".swiper-button-next")[0],
            prevEl: $(this).find(".swiper-button-prev")[0],
        },
    });
});
