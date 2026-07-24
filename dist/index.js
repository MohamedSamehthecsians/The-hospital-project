const ar = {
    navTitle: "مستشفى الحديدي",
    navHome: "الرئيسية",
    navServices: "الخدمات",
    navContact: "نبذة عنا",
    navStore: "المتجر الطبي",
    navBook: "احجز موعد",
    heroTitle: "رعايتكم هي أولويتنا القصوى",
    heroSubtitle: "نقدم أفضل الخدمات الطبية برعاية فريق من كبار الأطباء المتخصصين",
    heroBtn: "احجز موعد الآن",
    servicesTitle: "خدماتنا الطبية",
    card1Title: "الطوارئ 24/7",
    card1Desc: "فريق طبي مستعد للاستجابة السريعة لكافة الحالات الحرج على مدار الساعة.",
    card2Title: "العيادات الخارجية",
    card2Desc: "تشخيص ودقة عالية مع أحدث الأجهزة في مختلف التخصصات الطبية.",
    card3Title: "العناية المركزة",
    card3Desc: "وحدات تجهيز متطورة ومتابعة دقيقة للحالات التي تتطلب رعاية خاصة.",
    footerText: "© 2026 مستشفى الحديدي - جميع الحقوق محفوظة",
    themeBtnDark: "الوضع الداكن",
    themeBtnLight: "الوضع الفاتح"
};
const en = {
    navTitle: "El Hadedee Hospital",
    navHome: "Home",
    navServices: "Services",
    navContact: "About Us",
    navStore: "Medical Store",
    navBook: "Book Appointment",
    heroTitle: "Your Health Is Our Top Priority",
    heroSubtitle: "Providing top-quality medical care with our expert team of doctors",
    heroBtn: "Book Appointment",
    servicesTitle: "Our Services",
    card1Title: "Emergency 24/7",
    card1Desc: "Medical team ready for fast response to critical cases around the clock.",
    card2Title: "Outpatient Clinics",
    card2Desc: "High diagnostic accuracy using modern devices across specialties.",
    card3Title: "Intensive Care",
    card3Desc: "Advanced units and precise tracking for critical patient care.",
    footerText: "© 2026 El Hadedee Hospital - All Rights Reserved",
    themeBtnDark: "Dark Mode",
    themeBtnLight: "Light Mode"
};
let currentLang = localStorage.getItem("hospital_lang") || "ar";
let currentTheme = localStorage.getItem("hospital_theme") || "light";
const langBtn = document.getElementById("lang-btn");
const themeBtn = document.getElementById("theme-btn");
function applyTheme(theme) {
    if (theme === "dark") {
        document.body.classList.add("dark-mode");
    }
    else {
        document.body.classList.remove("dark-mode");
    }
    localStorage.setItem("hospital_theme", theme);
    updateThemeBtnText();
}
function updateThemeBtnText() {
    const data = currentLang === "ar" ? ar : en;
    if (themeBtn) {
        themeBtn.innerText = currentTheme === "dark" ? data.themeBtnLight : data.themeBtnDark;
    }
}
function applyLanguage(lang) {
    const data = lang === "ar" ? ar : en;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.getElementById("nav-title").innerText = data.navTitle;
    document.getElementById("nav-home").innerText = data.navHome;
    document.getElementById("nav-services").innerText = data.navServices;
    document.getElementById("nav-contact").innerText = data.navContact;
    document.getElementById("nav-store").innerText = data.navStore;
    document.getElementById("nav-booking").innerText = data.navBook;
    document.getElementById("hero-title").innerText = data.heroTitle;
    document.getElementById("hero-subtitle").innerText = data.heroSubtitle;
    document.getElementById("hero-btn").innerText = data.heroBtn;
    document.getElementById("services-title").innerText = data.servicesTitle;
    document.getElementById("card1-title").innerText = data.card1Title;
    document.getElementById("card1-desc").innerText = data.card1Desc;
    document.getElementById("card2-title").innerText = data.card2Title;
    document.getElementById("card2-desc").innerText = data.card2Desc;
    document.getElementById("card3-title").innerText = data.card3Title;
    document.getElementById("card3-desc").innerText = data.card3Desc;
    document.getElementById("footer-text").innerText = data.footerText;
    if (langBtn)
        langBtn.innerText = lang === "ar" ? "English" : "عربي";
    localStorage.setItem("hospital_lang", lang);
    updateThemeBtnText();
}
if (langBtn) {
    langBtn.addEventListener("click", () => {
        currentLang = currentLang === "ar" ? "en" : "ar";
        applyLanguage(currentLang);
    });
}
if (themeBtn) {
    themeBtn.addEventListener("click", () => {
        currentTheme = currentTheme === "dark" ? "light" : "dark";
        applyTheme(currentTheme);
    });
}
applyTheme(currentTheme);
applyLanguage(currentLang);
export {};
//# sourceMappingURL=index.js.map