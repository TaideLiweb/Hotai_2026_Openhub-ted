// 自訂下拉選單
$(".map-toolbar-select .custom-select").each(function () {
    const $sel = $(this);
    const $trigger = $sel.find(".custom-select-trigger");
    const $opts = $sel.find(".custom-select-option");
    const $valueEl = $sel.find(".custom-select-value");

    $trigger.on("click", function (e) {
        e.stopPropagation();
        $(".custom-select.is-open").not($sel[0]).removeClass("is-open");
        $sel.toggleClass("is-open");
    });

    $opts.on("click", function () {
        $valueEl.text($(this).text().trim());
        $valueEl.removeClass("is-placeholder");
        $opts.removeClass("is-selected");
        $(this).addClass("is-selected");
        $sel.removeClass("is-open");
    });
});

$(document).on("click", function () {
    $(".custom-select.is-open").removeClass("is-open");
});

const $indicator = $(".map-switch-indicator");
// 滑塊 track 的左側 padding（px），讓 indicator 對齊 track 內側
const trackPadding = 6;

function moveIndicator(btn) {
    $indicator.css({
        width: btn.offsetWidth + "px",
        transform: "translateX(" + (btn.offsetLeft - trackPadding) + "px)",
    });
}

// 初始化滑塊位置
$(window).on("load", function () {
    const activeBtn = $(".map-switch-btn.active")[0];
    if (activeBtn) moveIndicator(activeBtn);
});

// RWD resize 時重新對齊色塊
$(window).on("resize", function () {
    const activeBtn = $(".map-switch-btn.active")[0];
    if (activeBtn) moveIndicator(activeBtn);
});

// 切換地圖
$(".map-switch-btn").on("click", function () {
    $(".map-switch-btn").removeClass("active");
    $(this).addClass("active");
    moveIndicator(this);

    const target = $(this).data("target");
    $(".map-content").addClass("hidden");
    $("#map-" + target).removeClass("hidden");
});

// 手機版：浮動按鈕開啟列表 drawer
$(".map-list-float-btn").on("click", function () {
    const drawerId = $(this).data("drawer");
    $("#" + drawerId).addClass("open");
    $("body").css("overflow", "hidden");
});

// 手機版：關閉按鈕收起 drawer
$(".map-list-close").on("click", function () {
    $(this).closest(".map-list").removeClass("open");
    $("body").css("overflow", "");
});
