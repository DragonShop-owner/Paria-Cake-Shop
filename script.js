
// شماره واتساپ کیک خانگی پریا
// شماره با کد کشور و بدون علامت + وارد شده است
const whatsappNumber = "989176655089";

// ثبت سفارش محصول
function orderProduct(productName) {

    if (!whatsappNumber || whatsappNumber === "989XXXXXXXXX") {
        alert("شماره واتساپ هنوز تنظیم نشده است.");
        return;
    }

    const message =
`سلام، وقت بخیر 🌸

برای محصول ${productName} از کیک خانگی پریا قصد ثبت سفارش دارم.

لطفاً درباره قیمت و نحوه سفارش راهنمایی کنید.

ممنونم ❤️`;

    const whatsappLink =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappLink, "_blank");
}
