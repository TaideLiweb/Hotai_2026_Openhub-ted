(function () {
    $(".custom-select").each(function () {
        const $sel = $(this);
        const $trigger = $sel.find(".custom-select-trigger");
        const $opts = $sel.find(".custom-select-option");
        const $valueEl = $sel.find(".custom-select-value");
        const $hiddenInput = $sel.find("input[type='hidden']");

        $trigger.on("click", function (e) {
            e.stopPropagation();
            $(".custom-select.is-open").not($sel[0]).removeClass("is-open");
            $sel.toggleClass("is-open");
        });

        $opts.on("click", function () {
            $valueEl.text($(this).text().trim());
            $valueEl.removeClass("is-placeholder");
            if ($hiddenInput.length) $hiddenInput.val($(this).data("value"));
            $opts.removeClass("is-selected");
            $(this).addClass("is-selected");
            $sel.removeClass("is-open");
        });
    });

    $(document).on("click", function () {
        $(".custom-select.is-open").removeClass("is-open");
    });

    // 表單送出 → 顯示成功畫面
    const $form = $(".contact-form");
    const $successEl = $(".contact-form-success");
    if ($form.length && $successEl.length) {
        $form.on("submit", function (e) {
            e.preventDefault();
            // 清空所有輸入欄位
            $form[0].reset();
            $form.find(".custom-select-value").text("請選擇諮詢類型").addClass("is-placeholder");
            $form.find(".custom-select-option").removeClass("is-selected");
            $form.find("input[type='hidden']").val("");
            $form.addClass("is-hidden");
            $successEl.addClass("is-visible");
        });

        // 回到上一頁 → 恢復表單、隱藏成功畫面
        $successEl.on("click", ".contact-form-success-btn", function () {
            $successEl.removeClass("is-visible");
            $form.removeClass("is-hidden");
        });
    }
})();
