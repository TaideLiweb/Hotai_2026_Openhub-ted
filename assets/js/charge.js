const lottieCommonSetting = {
    renderer: "svg", // svg 為最常用（清晰、較輕）
    loop: true,
    autoplay: true,
};

const charge_kv_object = lottie.loadAnimation({
    ...lottieCommonSetting,
    container: $(".charge-kv-object")[0],
    path: "assets/json/lottie/charge/charge_kv-lg.json",
});
