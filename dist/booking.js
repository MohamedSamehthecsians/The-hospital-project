const arBooking = {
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
const enBooking = {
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
const doctorsData = {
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
let currentLang = localStorage.getItem("hospital_lang") || "ar";
let currentTheme = localStorage.getItem("hospital_theme") || "light";
let bookings = JSON.parse(localStorage.getItem("hospital_bookings") || "[]");
let bookingCounter = Number(localStorage.getItem("hospital_booking_counter") || "1");
let firstBookingTime = Number(localStorage.getItem("hospital_first_booking_time") || "0");
const langBtn = document.getElementById("lang-btn");
const themeBtn = document.getElementById("theme-btn");
const specialtySelect = document.getElementById("specialty-select");
const doctorSelect = document.getElementById("doctor-select");
const bookingForm = document.getElementById("booking-form");
const bookingsList = document.getElementById("bookings-list");
function checkExpirations() {
    const now = Date.now();
    if (firstBookingTime > 0 && now - firstBookingTime >= 24 * 60 * 60 * 1000) {
        bookings = [];
        bookingCounter = 1;
        firstBookingTime = 0;
        localStorage.removeItem("hospital_first_booking_time");
    }
    else {
        bookings = bookings.filter(b => b.expiryTime > now);
    }
    localStorage.setItem("hospital_bookings", JSON.stringify(bookings));
    localStorage.setItem("hospital_booking_counter", bookingCounter.toString());
    renderBookings();
}
function renderBookings() {
    if (!bookingsList)
        return;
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
function updateThemeBtnText() {
    const data = currentLang === "ar" ? arBooking : enBooking;
    if (themeBtn) {
        themeBtn.innerText = currentTheme === "dark" ? data.themeBtnLight : data.themeBtnDark;
    }
}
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
function applyLanguage(lang) {
    const data = lang === "ar" ? arBooking : enBooking;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.getElementById("nav-title").innerText = data.navTitle;
    document.getElementById("nav-home").innerText = data.navHome;
    document.getElementById("nav-services").innerText = data.navServices;
    document.getElementById("nav-about").innerText = data.navAbout;
    document.getElementById("nav-booking").innerText = data.navBooking;
    document.getElementById("nav-store").innerText = data.navStore;
    document.getElementById("view-bookings-btn").innerText = data.viewBookingsBtn;
    document.getElementById("booking-hero-title").innerText = data.heroTitle;
    document.getElementById("booking-hero-subtitle").innerText = data.heroSubtitle;
    document.getElementById("label-name").innerText = data.labelName;
    document.getElementById("label-specialty").innerText = data.labelSpecialty;
    document.getElementById("label-doctor").innerText = data.labelDoctor;
    document.getElementById("opt-select-spec").innerText = data.optSelectSpec;
    document.getElementById("opt-cardio").innerText = data.optCardio;
    document.getElementById("opt-pedia").innerText = data.optPedia;
    document.getElementById("opt-ortho").innerText = data.optOrtho;
    document.getElementById("opt-select-doc").innerText = data.optSelectDoc;
    document.getElementById("submit-btn").innerText = data.submitBtn;
    document.getElementById("ticket-success-title").innerText = data.ticketSuccessTitle;
    document.getElementById("ticket-num-label").innerText = data.ticketNumLabel;
    document.getElementById("drawer-title").innerText = data.drawerTitle;
    document.getElementById("footer-text").innerText = data.footerText;
    if (langBtn)
        langBtn.innerText = lang === "ar" ? "English" : "عربي";
    localStorage.setItem("hospital_lang", lang);
    updateThemeBtnText();
    renderBookings();
}
specialtySelect?.addEventListener("change", () => {
    const selectedSpec = specialtySelect.value;
    const docs = doctorsData[selectedSpec] || [];
    doctorSelect.innerHTML = `<option value="" selected disabled>${currentLang === "ar" ? "اختر الدكتور" : "Select Doctor"}</option>`;
    docs.forEach(doc => {
        const opt = document.createElement("option");
        opt.value = doc.id;
        opt.textContent = currentLang === "ar" ? doc.nameAr : doc.nameEn;
        doctorSelect.appendChild(opt);
    });
    doctorSelect.disabled = false;
});
bookingForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    checkExpirations();
    const patientName = document.getElementById("patient-name").value;
    const specKey = specialtySelect.value;
    const docId = doctorSelect.value;
    const docObj = doctorsData[specKey].find(d => d.id === docId);
    if (!docObj)
        return;
    const now = Date.now();
    if (bookings.length === 0 && firstBookingTime === 0) {
        firstBookingTime = now;
        localStorage.setItem("hospital_first_booking_time", firstBookingTime.toString());
    }
    const expiryTime = now + (docObj.durationMinutes * 60 * 1000);
    const specOption = specialtySelect.options[specialtySelect.selectedIndex];
    const newBooking = {
        id: bookingCounter,
        patientName: patientName,
        specialtyAr: currentLang === "ar" ? specOption.text : arBooking[specKey] || specOption.text,
        specialtyEn: currentLang === "en" ? specOption.text : enBooking[specKey] || specOption.text,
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
export {};
//# sourceMappingURL=booking.js.map