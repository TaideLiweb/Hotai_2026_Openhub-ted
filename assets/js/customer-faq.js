(function () {
    // ── Switch ─────────────────────────────────────────────────
    const $indicator = $(".faq-switch-indicator");

    function moveIndicator(btn) {
        $indicator.css({
            width: btn.offsetWidth + "px",
            transform: "translateX(" + btn.offsetLeft + "px)",
        });
    }

    // 初始化 indicator 位置
    $(window).on("load", function () {
        const activeBtn = $(".faq-switch-btn.active")[0];
        if (activeBtn) moveIndicator(activeBtn);
    });
    $(window).on("resize", function () {
        const activeBtn = $(".faq-switch-btn.active")[0];
        if (activeBtn) moveIndicator(activeBtn);
    });

    $(".faq-switch-btn").on("click", function () {
        $(".faq-switch-btn").removeClass("active");
        $(this).addClass("active");
        moveIndicator(this);

        // 切換 panel
        const target = $(this).data("target");
        $(".faq-panel").each(function () {
            $(this).toggleClass("is-hidden", $(this).data("panel") !== target);
        });
    });

    // ── Accordion ──────────────────────────────────────────────
    // 預設開啟第一題
    const $firstItem = $(".faq-item").first();
    if ($firstItem.length) $firstItem.addClass("is-open");

    $(".faq-question").on("click", function () {
        $(this).closest(".faq-item").toggleClass("is-open");
    });
})();
