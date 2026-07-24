interface TranslationServices {
    navTitle: string;
    navHome: string;
    navServices: string;
    navAbout: string;
    navStore: string;
    navBook: string;
    heroTitle: string;
    heroSubtitle: string;
    s1Title: string;
    s1Desc: string;
    s2Title: string;
    s2Desc: string;
    s3Title: string;
    s3Desc: string;
    s4Title: string;
    s4Desc: string;
    s5Title: string;
    s5Desc: string;
    s6Title: string;
    s6Desc: string;
    footerText: string;
    themeBtnDark: string;
    themeBtnLight: string;
}

const arServices: TranslationServices = {
    navTitle: "مستشفى الحديدي",
    navHome: "الرئيسية",
    navServices: "الخدمات",
    navAbout: "نبذة عنا",
    navStore: "المتجر الطبي",
    navBook: "احجز موعد",
    heroTitle: "خدماتنا الطبية",
    heroSubtitle: "نقدم رعاية صحية متكاملة بأحدث الأجهزة الطبية وعلى أيدي أطباء متخصصين",
    s1Title: "قسم الطوارئ 24/7",
    s1Desc: "فريق طبي جاهز للتعامل مع كافة الحالات الحارجة والحرجة على مدار الساعة مع تجهيزات متكاملة.",
    s2Title: "العيادات الخارجية",
    s2Desc: "استشارات طبية في مختلف التخصصات (باطنة، أطفال، عظام، جراحة) بجدول مواعيد منتظم.",
    s3Title: "وحدة العناية المركزة",
    s3Desc: "متابعة دقيقة ومستمرة للحالات الحتاجة لرعاية فائقة بواسطة أحدث أجهزة التخطيط والمراقبة.",
    s4Title: "المختبر والتحاليل الطبية",
    s4Desc: "إجراء كافة التحاليل الطبية والشاملة بدقة عالية وسرعة في استلام النتائج أونلاين.",
    s5Title: "مركز الأشعة والتصوير الطبي",
    s5Desc: "أحدث أجهزة الأشعة المقطعية والرنين المغناطيسي والموجات الصوتية لتشخيص دقيق.",
    s6Title: "الصيدلية الداخلية",
    s6Desc: "توفير كافة الأدوية والمستلزمات الطبية الموصوفة على مدار 24 ساعة لخدمة المرضى.",
    footerText: "© 2026 مستشفى الحديدي - جميع الحقوق محفوظة",
    themeBtnDark: "الوضع الداكن",
    themeBtnLight: "الوضع الفاتح"
};

const enServices: TranslationServices = {
    navTitle: "El Hadedee Hospital",
    navHome: "Home",
    navServices: "Services",
    navAbout: "About Us",
    navStore: "Medical Store",
    navBook: "Book Appointment",
    heroTitle: "Our Medical Services",
    heroSubtitle: "Providing comprehensive healthcare with modern technology and expert doctors",
    s1Title: "24/7 Emergency",
    s1Desc: "Medical team ready around the clock to handle critical and emergency cases with full equipment.",
    s2Title: "Outpatient Clinics",
    s2Desc: "Medical consultations across specialties (Internal, Pediatrics, Orthopedics, Surgery) on regular schedules.",
    s3Title: "Intensive Care Unit (ICU)",
    s3Desc: "Continuous and precise tracking for patients needing intensive care with modern monitors.",
    s4Title: "Laboratory & Medical Labs",
    s4Desc: "Comprehensive medical lab tests with high accuracy and quick online result delivery.",
    s5Title: "Radiology Center",
    s5Desc: "Modern CT scans, MRI, and Ultrasound imaging for accurate diagnostic results.",
    s6Title: "In-House Pharmacy",
    s6Desc: "Providing all prescribed medical supplies and medications 24/7 for patient care.",
    footerText: "© 2026 El Hadedee Hospital - All Rights Reserved",
    themeBtnDark: "Dark Mode",
    themeBtnLight: "Light Mode"
};

let currentLang: string = localStorage.getItem("hospital_lang") || "ar";
let currentTheme: string = localStorage.getItem("hospital_theme") || "light";

const langBtn = document.getElementById("lang-btn") as HTMLButtonElement;
const themeBtn = document.getElementById("theme-btn") as HTMLButtonElement;

function applyTheme(theme: string): void {
    if (theme === "dark") {
        document.body.classList.add("dark-mode");
    } else {
        document.body.classList.remove("dark-mode");
    }
    localStorage.setItem("hospital_theme", theme);
    updateThemeBtnText();
}

function updateThemeBtnText(): void {
    const data = currentLang === "ar" ? arServices : enServices;
    if (themeBtn) {
        themeBtn.innerText = currentTheme === "dark" ? data.themeBtnLight : data.themeBtnDark;
    }
}

function applyLanguage(lang: string): void {
    const data = lang === "ar" ? arServices : enServices;

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    (document.getElementById("nav-title") as HTMLElement).innerText = data.navTitle;
    (document.getElementById("nav-home") as HTMLElement).innerText = data.navHome;
    (document.getElementById("nav-services") as HTMLElement).innerText = data.navServices;
    (document.getElementById("nav-about") as HTMLElement).innerText = data.navAbout;
    (document.getElementById("nav-store") as HTMLElement).innerText = data.navStore;
    (document.getElementById("nav-booking") as HTMLElement).innerText = data.navBook;
    
    (document.getElementById("services-hero-title") as HTMLElement).innerText = data.heroTitle;
    (document.getElementById("services-hero-subtitle") as HTMLElement).innerText = data.heroSubtitle;

    (document.getElementById("s1-title") as HTMLElement).innerText = data.s1Title;
    (document.getElementById("s1-desc") as HTMLElement).innerText = data.s1Desc;

    (document.getElementById("s2-title") as HTMLElement).innerText = data.s2Title;
    (document.getElementById("s2-desc") as HTMLElement).innerText = data.s2Desc;

    (document.getElementById("s3-title") as HTMLElement).innerText = data.s3Title;
    (document.getElementById("s3-desc") as HTMLElement).innerText = data.s3Desc;

    (document.getElementById("s4-title") as HTMLElement).innerText = data.s4Title;
    (document.getElementById("s4-desc") as HTMLElement).innerText = data.s4Desc;

    (document.getElementById("s5-title") as HTMLElement).innerText = data.s5Title;
    (document.getElementById("s5-desc") as HTMLElement).innerText = data.s5Desc;

    (document.getElementById("s6-title") as HTMLElement).innerText = data.s6Title;
    (document.getElementById("s6-desc") as HTMLElement).innerText = data.s6Desc;

    (document.getElementById("footer-text") as HTMLElement).innerText = data.footerText;

    if (langBtn) langBtn.innerText = lang === "ar" ? "English" : "عربي";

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