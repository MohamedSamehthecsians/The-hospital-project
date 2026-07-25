interface Doctor {
    id: string;
    nameAr: string;
    nameEn: string;
    durationMinutes: number;
}

interface SpecialtyDoctors {
    [key: string]: Doctor[];
}

interface Booking {
    id: number;
    patientName: string;
    specialtyAr: string;
    specialtyEn: string;
    doctorNameAr: string;
    doctorNameEn: string;
    expiryTime: number;
}

interface TranslationBooking {
    navTitle: string;
    navHome: string;
    navServices: string;
    navAbout: string;
    navBooking: string;
    navStore: string;
    viewBookingsBtn: string;
    heroTitle: string;
    heroSubtitle: string;
    labelName: string;
    labelSpecialty: string;
    labelDoctor: string;
    optSelectSpec: string;
    optCardio: string;
    optPedia: string;
    optOrtho: string;
    optSelectDoc: string;
    submitBtn: string;
    ticketSuccessTitle: string;
    ticketNumLabel: string;
    drawerTitle: string;
    footerText: string;
    themeBtnDark: string;
    themeBtnLight: string;
}

const arBooking: TranslationBooking = {
    navTitle: "مستشفى الحديدي",
    navHome: "الرئيسية",
    navServices: "الخدمات",
    navAbout: "نبذة عنا",
    navBooking: "احجز موعد",
    navStore: "المتجر الطبي",
    viewBookingsBtn: "عرض الحجوزات",
    heroTitle: "حجز موعد جديد",
    heroSubtitle: "اختر التخصص والدكتور المناسب واحصل على رقم حجزك فوراً",
    labelName: "اسم المريض",
    labelSpecialty: "التخصص",
    labelDoctor: "الدكتور",
    optSelectSpec: "اختر التخصص",
    optCardio: "القلب والأوعية الدموية",
    optPedia: "طب الأطفال",
    optOrtho: "جراحة العظام",
    optSelectDoc: "اختر الدكتور أولاً من التخصص",
    submitBtn: "تأكيد الحجز",
    ticketSuccessTitle: "تم الحجز بنجاح!",
    ticketNumLabel: "رقم حجزك هو:",
    drawerTitle: "قائمة الحجوزات الحالية",
    footerText: "© 2026 مستشفى الحديدي - جميع الحقوق محفوظة",
    themeBtnDark: "الوضع الداكن",
    themeBtnLight: "الوضع الفاتح"
};

const enBooking: TranslationBooking = {
    navTitle: "El Hadedee Hospital",
    navHome: "Home",
    navServices: "Services",
    navAbout: "About Us",
    navBooking: "Book Appointment",
    navStore: "Medical Store",
    viewBookingsBtn: "View Bookings",
    heroTitle: "Book a New Appointment",
    heroSubtitle: "Choose the specialty and doctor to get your booking number instantly",
    labelName: "Patient Name",
    labelSpecialty: "Specialty",
    labelDoctor: "Doctor",
    optSelectSpec: "Select Specialty",
    optCardio: "Cardiology",
    optPedia: "Pediatrics",
    optOrtho: "Orthopedics",
    optSelectDoc: "Select doctor after specialty",
    submitBtn: "Confirm Booking",
    ticketSuccessTitle: "Booking Successful!",
    ticketNumLabel: "Your booking number is:",
    drawerTitle: "Current Bookings List",
    footerText: "© 2026 El Hadedee Hospital - All Rights Reserved",
    themeBtnDark: "Dark Mode",
    themeBtnLight: "Light Mode"
};

const doctorsData: SpecialtyDoctors = {
    cardiology: [
        { id: "d1", nameAr: "د. أحمد سليمان", nameEn: "Dr. Ahmed Soliman", durationMinutes: 1 },
        { id: "d2", nameAr: "د. أسامة مصطفى", nameEn: "Dr. Osama Mostafa", durationMinutes: 30 }
    ],
    pediatrics: [
        { id: "d3", nameAr: "د. منى زكي", nameEn: "Dr. Mona Zaki", durationMinutes: 15 },
        { id: "d4", nameAr: "د. كريم سامي", nameEn: "Dr. Kareem Sami", durationMinutes: 20 }
    ],
    orthopedics: [
        { id: "d5", nameAr: "د. هاني عادل", nameEn: "Dr. Hany Adel", durationMinutes: 25 }
    ]
};

let currentLang: string = localStorage.getItem("hospital_lang") || "ar";
let currentTheme: string = localStorage.getItem("hospital_theme") || "light";

let bookings: Booking[] = JSON.parse(localStorage.getItem("hospital_bookings") || "[]");
let bookingCounter: number = Number(localStorage.getItem("hospital_booking_counter") || "1");
let firstBookingTime: number = Number(localStorage.getItem("hospital_first_booking_time") || "0");

const langBtn = document.getElementById("lang-btn") as HTMLButtonElement;
const themeBtn = document.getElementById("theme-btn") as HTMLButtonElement;
const specialtySelect = document.getElementById("specialty-select") as HTMLSelectElement;
const doctorSelect = document.getElementById("doctor-select") as HTMLSelectElement;
const bookingForm = document.getElementById("booking-form") as HTMLFormElement;
const bookingsList = document.getElementById("bookings-list") as HTMLElement;

function checkExpirations(): void {
    const now = Date.now();

    if (firstBookingTime > 0 && now - firstBookingTime >= 24 * 60 * 60 * 1000) {
        bookings = [];
        bookingCounter = 1;
        firstBookingTime = 0;
        localStorage.removeItem("hospital_first_booking_time");
    } else {
        bookings = bookings.filter(b => b.expiryTime > now);
    }

    localStorage.setItem("hospital_bookings", JSON.stringify(bookings));
    localStorage.setItem("hospital_booking_counter", bookingCounter.toString());
    renderBookings();
}

function renderBookings(): void {
    if (!bookingsList) return;
    bookingsList.innerHTML = "";

    if (bookings.length === 0) {
        bookingsList.innerHTML = `<p class="text-center text-muted">${currentLang === "ar" ? "لا توجد حجوزات حالية" : "No active bookings"}</p>`;
        return;
    }

    bookings.forEach(b => {
        const item = document.createElement("div");
        item.className = "card p-3 shadow-sm border-start border-4 border-primary";
        
        const spec = currentLang === "ar" ? b.specialtyAr : b.specialtyEn;
        const doc = currentLang === "ar" ? b.doctorNameAr : b.doctorNameEn;

        item.innerHTML = `
            <div class="d-flex justify-content-between align-items-center">
                <span class="badge bg-primary fs-6">#${b.id}</span>
                <small class="text-muted">${b.patientName}</small>
            </div>
            <hr class="my-2">
            <p class="mb-1"><strong>${currentLang === "ar" ? "التخصص:" : "Specialty:"}</strong> ${spec}</p>
            <p class="mb-0"><strong>${currentLang === "ar" ? "الدكتور:" : "Doctor:"}</strong> ${doc}</p>
        `;
        bookingsList.appendChild(item);
    });
}

function updateThemeBtnText(): void {
    const data = currentLang === "ar" ? arBooking : enBooking;
    if (themeBtn) {
        themeBtn.innerText = currentTheme === "dark" ? data.themeBtnLight : data.themeBtnDark;
    }
}

function applyTheme(theme: string): void {
    if (theme === "dark") {
        document.body.classList.add("dark-mode");
    } else {
        document.body.classList.remove("dark-mode");
    }
    localStorage.setItem("hospital_theme", theme);
    updateThemeBtnText();
}

function updateDoctorOptions(): void {
    if (!specialtySelect || !doctorSelect) return;
    const selectedSpec = specialtySelect.value;
    if (!selectedSpec) return;

    const docs = doctorsData[selectedSpec] || [];
    const savedDocValue = doctorSelect.value;

    doctorSelect.innerHTML = `<option value="" disabled ${!savedDocValue ? "selected" : ""}>${currentLang === "ar" ? "اختر الدكتور" : "Select Doctor"}</option>`;
    
    docs.forEach(doc => {
        const opt = document.createElement("option");
        opt.value = doc.id;
        opt.textContent = currentLang === "ar" ? doc.nameAr : doc.nameEn;
        if (doc.id === savedDocValue) {
            opt.selected = true;
        }
        doctorSelect.appendChild(opt);
    });
}

function setText(id: string, text: string): void {
    const el = document.getElementById(id);
    if (el) {
        el.innerText = text;
    }
}

function applyLanguage(lang: string): void {
    const data = lang === "ar" ? arBooking : enBooking;

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    setText("nav-title", data.navTitle);
    setText("nav-home", data.navHome);
    setText("nav-services", data.navServices);
    setText("nav-about", data.navAbout);
    setText("nav-booking", data.navBooking);
    setText("nav-store", data.navStore);
    setText("view-bookings-btn", data.viewBookingsBtn);

    setText("booking-hero-title", data.heroTitle);
    setText("booking-hero-subtitle", data.heroSubtitle);

    setText("label-name", data.labelName);
    setText("label-specialty", data.labelSpecialty);
    setText("label-doctor", data.labelDoctor);

    setText("opt-select-spec", data.optSelectSpec);
    setText("opt-cardio", data.optCardio);
    setText("opt-pedia", data.optPedia);
    setText("opt-ortho", data.optOrtho);
    setText("opt-select-doc", data.optSelectDoc);

    setText("submit-btn", data.submitBtn);
    setText("ticket-success-title", data.ticketSuccessTitle);
    setText("ticket-num-label", data.ticketNumLabel);
    setText("drawer-title", data.drawerTitle);
    setText("footer-text", data.footerText);

    if (langBtn) langBtn.innerText = lang === "ar" ? "English" : "عربي";

    localStorage.setItem("hospital_lang", lang);
    updateThemeBtnText();
    updateDoctorOptions();
    renderBookings();
}

specialtySelect?.addEventListener("change", () => {
    doctorSelect.disabled = false;
    updateDoctorOptions();
});

bookingForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    checkExpirations();

    const patientName = (document.getElementById("patient-name") as HTMLInputElement).value;
    const specKey = specialtySelect.value;
    const docId = doctorSelect.value;

    const docObj = doctorsData[specKey]?.find(d => d.id === docId);
    if (!docObj) return;

    const now = Date.now();
    if (bookings.length === 0 && firstBookingTime === 0) {
        firstBookingTime = now;
        localStorage.setItem("hospital_first_booking_time", firstBookingTime.toString());
    }

    const expiryTime = now + (docObj.durationMinutes * 60 * 1000);
    const specOptionAr = arBooking[`opt${specKey.charAt(0).toUpperCase() + specKey.slice(1)}` as keyof TranslationBooking] || specKey;
    const specOptionEn = enBooking[`opt${specKey.charAt(0).toUpperCase() + specKey.slice(1)}` as keyof TranslationBooking] || specKey;

    const newBooking: Booking = {
        id: bookingCounter,
        patientName: patientName,
        specialtyAr: String(specOptionAr),
        specialtyEn: String(specOptionEn),
        doctorNameAr: docObj.nameAr,
        doctorNameEn: docObj.nameEn,
        expiryTime: expiryTime
    };

    bookings.push(newBooking);
    
    const ticketResult = document.getElementById("ticket-result");
    const ticketNumber = document.getElementById("ticket-number");
    if (ticketResult && ticketNumber) {
        ticketNumber.innerText = `#${bookingCounter}`;
        ticketResult.classList.remove("d-none");
    }

    bookingCounter++;
    localStorage.setItem("hospital_bookings", JSON.stringify(bookings));
    localStorage.setItem("hospital_booking_counter", bookingCounter.toString());

    bookingForm.reset();
    doctorSelect.disabled = true;
    renderBookings();
});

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

setInterval(checkExpirations, 5000);

applyTheme(currentTheme);
applyLanguage(currentLang);
checkExpirations();