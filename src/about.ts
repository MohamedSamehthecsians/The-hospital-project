interface TranslationAbout {
    navTitle: string;
    navHome: string;
    navServices: string;
    navAbout: string;
    navStore: string;
    navBook: string;
    heroTitle: string;
    heroSubtitle: string;
    storyTitle: string;
    storyDesc: string;
    val1Title: string;
    val1Desc: string;
    val2Title: string;
    val2Desc: string;
    val3Title: string;
    val3Desc: string;
    footerText: string;
    themeBtnDark: string;
    themeBtnLight: string;
}

const arAbout: TranslationAbout = {
    navTitle: "مستشفى الحديدي",
    navHome: "الرئيسية",
    navServices: "الخدمات",
    navAbout: "نبذة عنا",
    navStore: "المتجر الطبي",
    navBook: "احجز موعد",
    heroTitle: "من نحن",
    heroSubtitle: "تعرف على مسيرتنا ورؤيتنا في تقديم الرعاية الصحية المتميزة",
    storyTitle: "قصتنا ورؤيتنا",
    storyDesc: "تأسست مستشفى الحديدي بهدف تقديم أعلى مستويات الرعاية الطبية وفق المعايير العالمية. نحن نؤمن بأن صحة المريض هي مسؤوليتنا الأولى، ولذلك نجمع بين الخبرات الطبية والتكنولوجيا الحديثة لنضمن أفضل خدمة ممكنة لكل مريض.",
    val1Title: "الرؤية",
    val1Desc: "أن نكون المرجع الأول للرعاية الصحية والابتكار الطبي في المنطقة.",
    val2Title: "الرسالة",
    val2Desc: "تقديم خدمات طبية آمنة وشاملة بأسعار مناسبة وبأعلى جودة.",
    val3Title: "القيم",
    val3Desc: "الاحترافية، الرحمة، والاهتمام بالمسؤولية تجاه المرضى.",
    footerText: "© 2026 مستشفى الحديدي - جميع الحقوق محفوظة",
    themeBtnDark: "الوضع الداكن",
    themeBtnLight: "الوضع الفاتح"
};

const enAbout: TranslationAbout = {
    navTitle: "El Hadedee Hospital",
    navHome: "Home",
    navServices: "Services",
    navAbout: "About Us",
    navStore: "Medical Store",
    navBook: "Book Appointment",
    heroTitle: "About Us",
    heroSubtitle: "Learn about our journey and vision in providing top quality healthcare",
    storyTitle: "Our Story & Vision",
    storyDesc: "El Hadedee Hospital was established to provide the highest medical care standards. We believe patient health is our primary responsibility, combining expertise and modern technology.",
    val1Title: "Vision",
    val1Desc: "To be the leading healthcare and medical innovation reference in the region.",
    val2Title: "Mission",
    val2Desc: "Providing safe, comprehensive, and affordable high-quality healthcare services.",
    val3Title: "Values",
    val3Desc: "Professionalism, compassion, and dedicated responsibility towards patients.",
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
    const data = currentLang === "ar" ? arAbout : enAbout;
    if (themeBtn) {
        themeBtn.innerText = currentTheme === "dark" ? data.themeBtnLight : data.themeBtnDark;
    }
}

function applyLanguage(lang: string): void {
    const data = lang === "ar" ? arAbout : enAbout;
    
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    
    (document.getElementById("nav-title") as HTMLElement).innerText = data.navTitle;
    (document.getElementById("nav-home") as HTMLElement).innerText = data.navHome;
    (document.getElementById("nav-services") as HTMLElement).innerText = data.navServices;
    (document.getElementById("nav-about") as HTMLElement).innerText = data.navAbout;
    (document.getElementById("nav-store") as HTMLElement).innerText = data.navStore;
    (document.getElementById("nav-booking") as HTMLElement).innerText = data.navBook;
    
    (document.getElementById("about-hero-title") as HTMLElement).innerText = data.heroTitle;
    (document.getElementById("about-hero-subtitle") as HTMLElement).innerText = data.heroSubtitle;
    (document.getElementById("about-story-title") as HTMLElement).innerText = data.storyTitle;
    (document.getElementById("about-story-desc") as HTMLElement).innerText = data.storyDesc;
    
    (document.getElementById("value1-title") as HTMLElement).innerText = data.val1Title;
    (document.getElementById("value1-desc") as HTMLElement).innerText = data.val1Desc;
    (document.getElementById("value2-title") as HTMLElement).innerText = data.val2Title;
    (document.getElementById("value2-desc") as HTMLElement).innerText = data.val2Desc;
    (document.getElementById("value3-title") as HTMLElement).innerText = data.val3Title;
    (document.getElementById("value3-desc") as HTMLElement).innerText = data.val3Desc;
    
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