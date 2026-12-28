export type StorefrontLanguage = "en" | "ar"

export const getStorefrontLanguage = (
  locale?: string | null
): StorefrontLanguage => {
  return locale?.toLowerCase().startsWith("ar") ? "ar" : "en"
}

export const isArabicLocale = (locale?: string | null) =>
  getStorefrontLanguage(locale) === "ar"

export const getIntlLocale = (locale?: string | null) =>
  isArabicLocale(locale) ? "ar-EG" : "en-US"

type DeepString<T> = {
  [K in keyof T]: T[K] extends string ? string : DeepString<T[K]>
}

const EN = {
  header: {
    sellNow: "Sell now",
    allProducts: "All products",
    shippingTo: "Shipping to",
    searchProduct: "Search product",
    languageLabel: "Language",
  },
  footer: {
    customerServices: "Customer services",
    customerServicesNav: "Customer services navigation",
    about: "About",
    aboutNav: "About navigation",
    connect: "Connect",
    connectNav: "Social media navigation",
    goToPage: "Go to {label} page",
    faqs: "FAQs",
    trackOrder: "Track Order",
    returns: "Returns",
    delivery: "Delivery",
    payment: "Payment",
    aboutUs: "About us",
    blog: "Blog",
    privacyPolicy: "Privacy Policy",
    terms: "Terms & Conditions",
    poweredBy: "Powered by Griffin",
  },
  categories: {
    phones: "Phones",
    apple: "Apple",
    iphone: "iPhone",
    samsung: "Samsung",
    xiaomi: "Xiaomi",
    google: "Google",
    pixel: "Pixel",
  },
  productCard: {
    view: "View {name}",
    viewMore: "See more about {name}",
    goToPage: "Go to {name} page",
    imageAlt: "{name} image",
    imagePlaceholder: "{name} image placeholder",
    productFallback: "Product",
    seeMore: "See more",
    notAvailable: "Not available",
  },
  listing: {
    listingsOne: "{count} listing",
    listingsMany: "{count} listings",
    allProducts: "All products",
    resultsFor: "Results for “{query}”",
    noResultsTitle: "No products found",
    noResultsBody: "We couldn't find any products matching your search. Try a different keyword.",
    clearSearch: "Clear search",
    sortNewest: "Newest",
    sortPriceAsc: "Price: Low to High",
    sortPriceDesc: "Price: High to Low",
  },
  product: {
    notAvailableInRegion: "Not available in your region",
    addToCart: "Add to cart",
    outOfStock: "Out of stock",
    errorAddingToCart: "Error adding to cart",
    errorAddingToCartDescription: "Some variant does not have the required inventory",
    deliveryReturns: "Delivery & Returns",
    deliveryReturnsBullets: [
      "Delivery across Egypt is arranged by the seller after order confirmation. Shipping fees and estimated delivery timelines vary by governorate and courier.",
      "Returns and buyer protection follow BidRoom platform policy. Items must match the listed condition, battery health, and included accessories described by the seller.",
    ],
    productDetails: "Product details",
    additionalAttributes: "Additional attributes",
    moreFromSeller: "More from this seller",
    productDetailsHeading: "Product details",
    posted: "Posted {time}",
    reviewsOne: "{count} review",
    reviewsMany: "{count} reviews",
    reportListing: "Report listing",
    reportReason: "Reason",
    reportReasonCopyright: "Trademark, Copyright or DMCA Violation",
    reportComment: "Comment",
    reportSelectReason: "Please select reason",
    reportAddComment: "Please add comment",
    reportSubmit: "Report Listing",
    reportThanksTitle: "Thank you!",
    reportThanksBody:
      "We'll check the listing to see if it violates our guidelines and take the necessary action to ensure a safe shopping experience for everyone. Thank you for helping us maintain a trusted community.",
    reportGotIt: "Got it",
  },
  country: {
    cartUpdated: "Cart updated",
    itemIs: "is",
    itemAre: "are",
    notAvailableIn: "not available in",
    itemWas: "was",
    itemWere: "were",
    removedFromCart: "removed from your cart.",
    errorSwitchingRegion: "Error switching region",
    failedUpdateRegion: "Failed to update region. Please try again.",
  },
  meta: {
    homeTitle: "New & Used Phone Auctions in Egypt",
    homeDescription:
      "New and used phone auctions in Egypt. Buy and sell verified smartphones from trusted sellers on BidRoom.",
    categoriesTitle: "Used & New Phones in Egypt",
    categoriesDescription:
      "Browse new and pre-owned phones from verified sellers across Egypt — iPhone, Samsung, Xiaomi and more, priced in EGP on BidRoom.",
    categoryTitlePhone: "{name} in Egypt",
    categoryTitleOther: "{name} Phones in Egypt",
    categoryDescription:
      "Browse {name} listings from verified sellers in Egypt. EGP prices, condition and battery health on every listing — only on BidRoom.",
  },
  auth: {
    login: {
      title: "Log in to your account",
      emailLabel: "E-mail",
      emailPlaceholder: "Your e-mail address",
      passwordLabel: "Password",
      passwordPlaceholder: "Your password",
      submit: "Log in",
      noAccount: "Don't have an account yet?",
      signUpLink: "Sign up!",
      emailRequired: "Please enter email",
      emailInvalid: "Invalid email",
      passwordRequired: "Please enter password",
    },
    register: {
      title: "Create account",
      firstNameLabel: "First name",
      firstNamePlaceholder: "Your first name",
      lastNameLabel: "Last name",
      lastNamePlaceholder: "Your last name",
      emailLabel: "E-mail",
      emailPlaceholder: "Your e-mail address",
      phoneLabel: "Phone",
      phonePlaceholder: "Your phone number",
      passwordLabel: "Password",
      passwordPlaceholder: "Your password",
      submit: "Create account",
      haveAccount: "Already have an account?",
      loginLink: "Log in",
      firstNameRequired: "Please enter first name",
      lastNameRequired: "Please enter last name",
      emailRequired: "Please enter email",
      emailInvalid: "Invalid email",
      phoneRequired: "Please enter phone number",
      phoneInvalid: "Mobile phone must contain digits only",
      passwordRequired: "Please enter password",
      passwordMin: "Password must be at least 8 characters long",
      passwordPattern:
        "Password must contain at least one uppercase letter and one special character",
    },
    password: {
      atLeast8: "At least 8 characters",
      lowercase: "One lowercase letter",
      uppercase: "One uppercase letter",
      symbolOrDigit: "One number or symbol",
      mismatch: "New password and old password cannot be identical",
      updatedTitle: "Password updated",
      updatedBody:
        "Your password has been updated. You can now login with your new password.",
      goToUser: "Go to user page",
      currentLabel: "Current password",
      newLabel: "New password",
      confirmLabel: "Confirm new password",
      submit: "Change password",
      successToast: "Password updated",
      errorToast: "Something went wrong",
    },
  },
} as const

const AR: DeepString<typeof EN> = {
  header: {
    sellNow: "ابدأ البيع",
    allProducts: "كل المنتجات",
    shippingTo: "الشحن إلى",
    searchProduct: "ابحث عن منتج",
    languageLabel: "اللغة",
  },
  footer: {
    customerServices: "خدمة العملاء",
    customerServicesNav: "روابط خدمة العملاء",
    about: "من نحن",
    aboutNav: "روابط من نحن",
    connect: "تواصل معنا",
    connectNav: "روابط وسائل التواصل الاجتماعي",
    goToPage: "الانتقال إلى صفحة {label}",
    faqs: "الأسئلة الشائعة",
    trackOrder: "تتبع الطلب",
    returns: "الإرجاع",
    delivery: "التوصيل",
    payment: "الدفع",
    aboutUs: "من نحن",
    blog: "المدونة",
    privacyPolicy: "سياسة الخصوصية",
    terms: "الشروط والأحكام",
    poweredBy: "مدعوم من Griffin",
  },
  categories: {
    phones: "الهواتف",
    apple: "آبل",
    iphone: "آيفون",
    samsung: "سامسونج",
    xiaomi: "شاومي",
    google: "جوجل",
    pixel: "بيكسل",
  },
  productCard: {
    view: "عرض {name}",
    viewMore: "المزيد عن {name}",
    goToPage: "الانتقال إلى صفحة {name}",
    imageAlt: "صورة {name}",
    imagePlaceholder: "صورة بديلة لـ {name}",
    productFallback: "منتج",
    seeMore: "عرض المزيد",
    notAvailable: "غير متاح",
  },
  listing: {
    listingsOne: "منتج واحد",
    listingsMany: "{count} منتج",
    allProducts: "كل المنتجات",
    resultsFor: "نتائج البحث عن «{query}»",
    noResultsTitle: "لا توجد منتجات",
    noResultsBody: "لم نجد أي منتجات تطابق بحثك. جرب كلمة بحث أخرى.",
    clearSearch: "مسح البحث",
    sortNewest: "الأحدث",
    sortPriceAsc: "السعر: من الأقل إلى الأعلى",
    sortPriceDesc: "السعر: من الأعلى إلى الأقل",
  },
  product: {
    notAvailableInRegion: "غير متاح في منطقتك",
    addToCart: "أضف إلى السلة",
    outOfStock: "غير متوفر",
    errorAddingToCart: "حدث خطأ أثناء الإضافة إلى السلة",
    errorAddingToCartDescription: "بعض الخيارات غير متوفرة في المخزون",
    deliveryReturns: "التوصيل والإرجاع",
    deliveryReturnsBullets: [
      "يتولى البائع ترتيب التوصيل داخل مصر بعد تأكيد الطلب. تختلف رسوم الشحن ومدة التوصيل المتوقعة حسب المحافظة وشركة الشحن.",
      "تخضع عمليات الإرجاع وحماية المشتري لسياسة منصة BidRoom. يجب أن تطابق المنتجات الحالة والبطارية والملحقات الموضحة من البائع.",
    ],
    productDetails: "تفاصيل المنتج",
    additionalAttributes: "خصائص إضافية",
    moreFromSeller: "المزيد من هذا البائع",
    productDetailsHeading: "تفاصيل المنتج",
    posted: "نُشر {time}",
    reviewsOne: "تقييم واحد",
    reviewsMany: "{count} تقييم",
    reportListing: "الإبلاغ عن الإعلان",
    reportReason: "السبب",
    reportReasonCopyright: "انتهاك العلامة التجارية أو حقوق النشر أو DMCA",
    reportComment: "تعليق",
    reportSelectReason: "يرجى اختيار السبب",
    reportAddComment: "يرجى إضافة تعليق",
    reportSubmit: "الإبلاغ عن الإعلان",
    reportThanksTitle: "شكرًا لك!",
    reportThanksBody:
      "سنراجع الإعلان للتأكد من عدم مخالفته لإرشاداتنا ونتخذ الإجراء اللازم لضمان تجربة تسوق آمنة للجميع. شكرًا لمساعدتك في الحفاظ على مجتمع موثوق.",
    reportGotIt: "حسنًا",
  },
  country: {
    cartUpdated: "تم تحديث السلة",
    itemIs: "غير متاح",
    itemAre: "غير متاحة",
    notAvailableIn: "في",
    itemWas: "وتمت إزالته",
    itemWere: "وتمت إزالتها",
    removedFromCart: "من سلتك.",
    errorSwitchingRegion: "خطأ في تغيير المنطقة",
    failedUpdateRegion: "فشل تحديث المنطقة. حاول مرة أخرى.",
  },
  meta: {
    homeTitle: "مزادات موبايلات جديدة ومستعملة في مصر",
    homeDescription:
      "مزادات موبايلات جديدة ومستعملة في مصر. اشترِ وبِع هواتف ذكية موثوقة من بائعين معتمدين على BidRoom.",
    categoriesTitle: "موبايلات جديدة ومستعملة في مصر",
    categoriesDescription:
      "تصفح موبايلات جديدة ومستعملة من بائعين معتمدين في جميع أنحاء مصر — آيفون وسامسونج وشاومي والمزيد، بأسعار بالجنيه المصري على BidRoom.",
    categoryTitlePhone: "{name} في مصر",
    categoryTitleOther: "موبايلات {name} في مصر",
    categoryDescription:
      "تصفح إعلانات {name} من بائعين معتمدين في مصر. أسعار بالجنيه المصري وحالة وبطارية موضحة في كل إعلان — على BidRoom فقط.",
  },
  auth: {
    login: {
      title: "تسجيل الدخول إلى حسابك",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "عنوان بريدك الإلكتروني",
      passwordLabel: "كلمة المرور",
      passwordPlaceholder: "كلمة المرور",
      submit: "تسجيل الدخول",
      noAccount: "ليس لديك حساب بعد؟",
      signUpLink: "أنشئ حسابًا!",
      emailRequired: "يرجى إدخال البريد الإلكتروني",
      emailInvalid: "البريد الإلكتروني غير صالح",
      passwordRequired: "يرجى إدخال كلمة المرور",
    },
    register: {
      title: "إنشاء حساب",
      firstNameLabel: "الاسم الأول",
      firstNamePlaceholder: "اسمك الأول",
      lastNameLabel: "اسم العائلة",
      lastNamePlaceholder: "اسم العائلة",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "عنوان بريدك الإلكتروني",
      phoneLabel: "رقم الهاتف",
      phonePlaceholder: "رقم هاتفك",
      passwordLabel: "كلمة المرور",
      passwordPlaceholder: "كلمة المرور",
      submit: "إنشاء حساب",
      haveAccount: "لديك حساب بالفعل؟",
      loginLink: "تسجيل الدخول",
      firstNameRequired: "يرجى إدخال الاسم الأول",
      lastNameRequired: "يرجى إدخال اسم العائلة",
      emailRequired: "يرجى إدخال البريد الإلكتروني",
      emailInvalid: "البريد الإلكتروني غير صالح",
      phoneRequired: "يرجى إدخال رقم الهاتف",
      phoneInvalid: "يجب أن يحتوي رقم الهاتف على أرقام فقط",
      passwordRequired: "يرجى إدخال كلمة المرور",
      passwordMin: "يجب أن تتكون كلمة المرور من 8 أحرف على الأقل",
      passwordPattern:
        "يجب أن تحتوي كلمة المرور على حرف كبير واحد على الأقل ورمز خاص واحد على الأقل",
    },
    password: {
      atLeast8: "8 أحرف على الأقل",
      lowercase: "حرف صغير واحد",
      uppercase: "حرف كبير واحد",
      symbolOrDigit: "رقم أو رمز واحد",
      mismatch: "لا يمكن أن تتطابق كلمة المرور الجديدة مع القديمة",
      updatedTitle: "تم تحديث كلمة المرور",
      updatedBody:
        "تم تحديث كلمة المرور. يمكنك الآن تسجيل الدخول بكلمة المرور الجديدة.",
      goToUser: "الانتقال إلى صفحة الحساب",
      currentLabel: "كلمة المرور الحالية",
      newLabel: "كلمة المرور الجديدة",
      confirmLabel: "تأكيد كلمة المرور الجديدة",
      submit: "تغيير كلمة المرور",
      successToast: "تم تحديث كلمة المرور",
      errorToast: "حدث خطأ ما",
    },
  },
}

export type StorefrontStrings = DeepString<typeof EN>

const STRINGS: Record<StorefrontLanguage, StorefrontStrings> = {
  en: EN,
  ar: AR,
}

export const getStorefrontStrings = (
  locale?: string | null
): StorefrontStrings => STRINGS[getStorefrontLanguage(locale)]

export const formatStorefrontString = (
  template: string,
  variables: Record<string, string | number> = {}
): string =>
  template.replace(/\{(\w+)\}/g, (match, key) => {
    const value = variables[key]
    return value === undefined || value === null ? match : String(value)
  })

export const localizeCategoryName = (
  name: string,
  handle: string | undefined,
  locale?: string | null
): string => {
  if (!isArabicLocale(locale)) return name
  const key = ((handle || name) || "").toLowerCase().trim()
  const categories = AR.categories as Record<string, string>
  return categories[key] || name
}
