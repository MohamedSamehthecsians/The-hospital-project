interface Product {
    id: number;
    nameAr: string;
    nameEn: string;
    price: number;
    image: string;
}

interface CartItem {
    product: Product;
    quantity: number;
}

interface Translation {
    navTitle: string;
    navHome: string;
    navServices: string;
    navContact: string;
    navStore: string;
    navBooking: string;
    checkoutSuccessMsg: string;
    emptyCartWarning: string;
    cartBtnText: string;
    heroTitle: string;
    heroSubtitle: string;
    storeTitle: string;
    cartTitle: string;
    totalLabel: string;
    currencyLabel: string;
    checkoutBtn: string;
    addToCartBtn: string;
    emptyCartMsg: string;
    pricePrefix: string;
    footerText: string;
    themeBtnDark: string;
    themeBtnLight: string;
}

const ar: Translation = {
    navTitle: "مستشفى الحديدي",
    navHome: "الرئيسية",
    navServices: "الخدمات",
    navContact: "نبذة عنا",
    navStore: "المتجر الطبي",
    navBooking: "احجز موعد",
    checkoutSuccessMsg: "تم تأكيد طلبك بنجاح! شكراً لتسوقك معنا.",
    emptyCartWarning: "السلة فارغة! يرجى إضافة أجهزة أو مستلزمات أولاً.",
    cartBtnText: "🛒 السلة",
    heroTitle: "المستلزمات والأجهزة الطبية المعتمدة",
    heroSubtitle: "احصل على أجهزتك الطبية بأعلى جودة وتوصيل سريع",
    storeTitle: "الأجهزة والمستلزمات المتاحة",
    cartTitle: "محتويات السلة",
    totalLabel: "الإجمالي:",
    currencyLabel: "ج.م",
    checkoutBtn: "تأكيد الطلب",
    addToCartBtn: "إضافة للسلة 🛒",
    emptyCartMsg: "السلة فارغة حالياً",
    pricePrefix: "السعر: ",
    footerText: "© 2026 مستشفى الحديدي - جميع الحقوق محفوظة",
    themeBtnDark: "الوضع الداكن",
    themeBtnLight: "الوضع الفاتح"
};

const en: Translation = {
    navTitle: "El Hadedee Hospital",
    navHome: "Home",
    navServices: "Services",
    navContact: "About Us",
    navStore: "Medical Store",
    navBooking: "Book Appointment",
    checkoutSuccessMsg: "Your order has been placed successfully! Thank you for shopping with us.",
    emptyCartWarning: "Your cart is empty! Please add items first.",
    cartBtnText: "🛒 Cart",
    heroTitle: "Certified Medical Supplies & Devices",
    heroSubtitle: "Get high-quality medical equipment with fast delivery",
    storeTitle: "Available Medical Equipment",
    cartTitle: "Shopping Cart",
    totalLabel: "Total:",
    currencyLabel: "EGP",
    checkoutBtn: "Checkout",
    addToCartBtn: "Add to Cart 🛒",
    emptyCartMsg: "Your cart is currently empty",
    pricePrefix: "Price: ",
    footerText: "© 2026 El Hadedee Hospital - All Rights Reserved",
    themeBtnDark: "Dark Mode",
    themeBtnLight: "Light Mode"
};

const products: Product[] = [
    { id: 1, nameAr: "جهاز قياس ضغط الدم", nameEn: "Blood Pressure Monitor", price: 850, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHElceVXBn5CPURh3j2eIybYwBkKg7iDo8B-jo7_0XGAAs0zJXm8uIpha2&s=10" },
    { id: 2, nameAr: "ترمومتر حرارة رقمي", nameEn: "Digital Thermometer", price: 120, image: "https://m.media-amazon.com/images/I/41R2gKMWu8L.jpg" },
    { id: 3, nameAr: "جهاز قياس نسبة الأكسجين", nameEn: "Pulse Oximeter", price: 450, image: "https://m.media-amazon.com/images/I/51VcpdtEKpL._AC_UF1000,1000_QL80_.jpg" },
    { id: 4, nameAr: "جهاز قياس السكر", nameEn: "Blood Glucose Meter", price: 350, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQK5SjXcUYBjwTZv0SllrbrVTZKp7LioEYFph0okSyum2R5tmvlMCil-PQ&s=10" },
    { id: 5, nameAr: "جهاز استنشاق (نيبولايزر)", nameEn: "Nebulizer Machine", price: 950, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTU24ueOliWhluoL1hAgkEFFwCHBx7ZzBzDbCtSvMR93LIF_HbFXOhlBUDY&s=10" },
    { id: 6, nameAr: "حقيبة إسعافات أولية", nameEn: "First Aid Kit", price: 280, image: "https://store.flymedacademy.com/cdn/shop/articles/48e980ad4a431562a488b31e1ec995d2_1200x.jpg?v=1600243741" }
];

let cart: CartItem[] = JSON.parse(localStorage.getItem("hospital_cart") || "[]");
let currentLang: string = localStorage.getItem("hospital_lang") || "ar";
let currentTheme: string = localStorage.getItem("hospital_theme") || "light";

const langBtn = document.getElementById("lang-btn") as HTMLButtonElement;
const themeBtn = document.getElementById("theme-btn") as HTMLButtonElement;
const productsGrid = document.getElementById("products-grid") as HTMLElement;
const cartItemsList = document.getElementById("cart-items-list") as HTMLElement;
const cartCountBadge = document.getElementById("cart-count") as HTMLElement;
const cartTotalPrice = document.getElementById("cart-total-price") as HTMLElement;
const checkoutBtn = document.getElementById("checkout-btn") as HTMLButtonElement;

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
    const data = currentLang === "ar" ? ar : en;
    if (document.body.classList.contains("dark-mode")) {
        themeBtn.innerText = data.themeBtnLight;
    } else {
        themeBtn.innerText = data.themeBtnDark;
    }
}

function applyLanguage(lang: string): void {
    const data = lang === "ar" ? ar : en;
    
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    
    (document.getElementById("nav-title") as HTMLElement).innerText = data.navTitle;
    (document.getElementById("nav-home") as HTMLElement).innerText = data.navHome;
    (document.getElementById("nav-services") as HTMLElement).innerText = data.navServices;
    (document.getElementById("nav-contact") as HTMLElement).innerText = data.navContact;
    (document.getElementById("nav-store") as HTMLElement).innerText = data.navStore;
    (document.getElementById("nav-booking") as HTMLElement).innerText = data.navBooking;
    (document.getElementById("cart-btn-text") as HTMLElement).innerText = data.cartBtnText;
    (document.getElementById("hero-title") as HTMLElement).innerText = data.heroTitle;
    (document.getElementById("hero-subtitle") as HTMLElement).innerText = data.heroSubtitle;
    (document.getElementById("store-title") as HTMLElement).innerText = data.storeTitle;
    (document.getElementById("cart-title") as HTMLElement).innerText = data.cartTitle;
    (document.getElementById("total-label") as HTMLElement).innerText = data.totalLabel;
    (document.getElementById("currency-label") as HTMLElement).innerText = data.currencyLabel;
    
    if (checkoutBtn) {
        checkoutBtn.innerText = data.checkoutBtn;
    }
    
    (document.getElementById("footer-text") as HTMLElement).innerText = data.footerText;
    
    langBtn.innerText = lang === "ar" ? "English" : "عربي";
    localStorage.setItem("hospital_lang", lang);
    updateThemeBtnText();

    renderProducts();
    renderCart();
}

function saveCart(): void {
    localStorage.setItem("hospital_cart", JSON.stringify(cart));
    renderCart();
}

function addToCart(productId: number): void {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.product.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ product, quantity: 1 });
    }
    saveCart();
}

function removeFromCart(productId: number): void {
    const existingItem = cart.find(item => item.product.id === productId);
    if (!existingItem) return;

    if (existingItem.quantity > 1) {
        existingItem.quantity -= 1;
    } else {
        cart = cart.filter(item => item.product.id !== productId);
    }
    saveCart();
}

function renderProducts(): void {
    if (!productsGrid) return;
    productsGrid.innerHTML = "";
    const data = currentLang === "ar" ? ar : en;
    
    products.forEach(product => {
        const name = currentLang === "ar" ? product.nameAr : product.nameEn;
        const col = document.createElement("div");
        col.className = "col-12 col-md-6 col-lg-4";
        col.innerHTML = `
            <div class="card h-100 p-3 sh border-0 text-center">
                <img src="${product.image}" class="mx-auto mb-3" style="max-width: 120px;" alt="${name}">
                <div class="card-body d-flex flex-column justify-content-between p-0">
                    <div>
                        <h3 class="card-title h6 text-primary fw-bold mb-2">${name}</h3>
                        <p class="text-primary fw-bold fs-5 mb-3">${product.price} ${data.currencyLabel}</p>
                    </div>
                    <button class="btn btn-outline-primary btn-add-cart w-100 fw-bold" data-id="${product.id}">
                        ${data.addToCartBtn}
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(col);
    });

    document.querySelectorAll(".btn-add-cart").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const id = Number((e.currentTarget as HTMLElement).getAttribute("data-id"));
            addToCart(id);
        });
    });
}

function renderCart(): void {
    if (!cartItemsList || !cartCountBadge || !cartTotalPrice) return;
    const data = currentLang === "ar" ? ar : en;
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountBadge.innerText = totalCount.toString();
    cartItemsList.innerHTML = "";
    
    if (cart.length === 0) {
        cartItemsList.innerHTML = `<p class="text-center text-muted py-4">${data.emptyCartMsg}</p>`;
        cartTotalPrice.innerText = "0";
        return;
    }
    
    let totalSum = 0;
    cart.forEach(item => {
        const itemTotal = item.product.price * item.quantity;
        totalSum += itemTotal;
        const name = currentLang === "ar" ? item.product.nameAr : item.product.nameEn;
        const row = document.createElement("div");
        row.className = "cart-item-row py-3 d-flex justify-content-between align-items-center";
        row.innerHTML = `
            <div>
                <h6 class="mb-1 fw-bold fs-6">${name}</h6>
                <small class="text-muted">${data.pricePrefix}${item.product.price} ${data.currencyLabel}</small>
            </div>
            <div class="d-flex align-items-center gap-2">
                <button class="btn btn-sm btn-outline-danger btn-qty btn-minus" data-id="${item.product.id}">-</button>
                <span class="fw-bold px-1">${item.quantity}</span>
                <button class="btn btn-sm btn-outline-success btn-qty btn-plus" data-id="${item.product.id}">+</button>
            </div>
        `;
        cartItemsList.appendChild(row);
    });
    
    cartTotalPrice.innerText = totalSum.toString();
    
    document.querySelectorAll(".btn-plus").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const id = Number((e.currentTarget as HTMLElement).getAttribute("data-id"));
            addToCart(id);
        });
    });
    
    document.querySelectorAll(".btn-minus").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const id = Number((e.currentTarget as HTMLElement).getAttribute("data-id"));
            removeFromCart(id);
        });
    });
}

// معالجة الضغط على زر تأكيد الطلب
if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
        const data = currentLang === "ar" ? ar : en;

        if (cart.length === 0) {
            alert(data.emptyCartWarning);
            return;
        }

        // 1. تفريغ السلة وحفظ الحادثة في LocalStorage
        cart = [];
        saveCart();

        // 2. إغلاق الـ Offcanvas التابع لـ Bootstrap إن وجد
        const cartOffcanvasEl = document.getElementById("cartOffcanvas");
        if (cartOffcanvasEl && (window as any).bootstrap) {
            const bsOffcanvas = (window as any).bootstrap.Offcanvas.getInstance(cartOffcanvasEl);
            if (bsOffcanvas) {
                bsOffcanvas.hide();
            }
        }

        // 3. إظهار رسالة النجاح
        alert(data.checkoutSuccessMsg);
    });
}

langBtn.addEventListener("click", () => {
    currentLang = currentLang === "ar" ? "en" : "ar";
    applyLanguage(currentLang);
});

themeBtn.addEventListener("click", () => {
    currentTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";
    applyTheme(currentTheme);
});

applyLanguage(currentLang);
applyTheme(currentTheme);