import { formatEgp } from "@/lib/auction-format"
import { COOKIE_NAMES } from "./cookie-names"

export type ContentLanguage = "en" | "ar"

export const CONTENT_PAGE_SLUGS = [
  "how-it-works",
  "fees",
  "payment",
  "delivery",
  "returns-disputes",
  "faq",
  "sell",
  "about",
  "contact",
  "terms",
  "privacy",
] as const

export type ContentPageSlug = (typeof CONTENT_PAGE_SLUGS)[number]

export const DRAFT_CONTENT_PAGE_SLUGS = ["terms", "privacy"] as const

export type DraftContentPageSlug = (typeof DRAFT_CONTENT_PAGE_SLUGS)[number]

export const isDraftContentPage = (
  slug: ContentPageSlug
): slug is DraftContentPageSlug => slug === "terms" || slug === "privacy"

export const INDEXABLE_CONTENT_PAGE_SLUGS = CONTENT_PAGE_SLUGS.filter(
  (slug) => !isDraftContentPage(slug)
)

export const CONTACT_PLACEHOLDER = "FILL: contact email/phone"

export const CANONICAL_MONEY_SENTENCE: Record<ContentLanguage, string> = {
  en: "BidRoom collects entry fees and paid Featured-tier fees. It does not hold the sale price or shipping money; those move directly between buyer and vendor.",
  ar: "تحصّل BidRoom رسوم الدخول ورسوم الباقات المميزة المدفوعة، ولا تحتفظ بسعر البيع أو مبلغ الشحن؛ إذ ينتقل هذان المبلغان مباشرةً بين المشتري والبائع.",
}

export const CONTENT_DRAFT_NOTICE: Record<ContentLanguage, string> = {
  en: "Draft — pending client approval",
  ar: "مسودة — بانتظار اعتماد العميل",
}

export type ContentSection = {
  heading: string
  paragraphs?: readonly string[]
  bullets?: readonly string[]
  contactPlaceholder?: boolean
}

export type ContentPageCopy = {
  slug: ContentPageSlug
  title: string
  metaDescription: string
  intro: readonly string[]
  sections: readonly ContentSection[]
  draftNotice?: string
  showFaq?: boolean
  showSellCta?: boolean
}

export type FaqItem = {
  question: string
  answer: string
}

export const getContentLanguage = (locale?: string | null): ContentLanguage =>
  locale?.toLowerCase().startsWith("ar") ? "ar" : "en"

const createFaqItems = (lang: ContentLanguage): FaqItem[] => {
  const egp = (amount: number) => formatEgp(amount, lang)
  const paymentRails = "FILL: payment-rails"

  if (lang === "ar") {
    return [
      {
        question: "كيف أزايد على مزاد؟",
        answer:
          "اختر المزاد، وادفع رسوم الدخول وأكّدها، ثم قدم مزايدة تساوي أو تتجاوز أقل مزايدة تالية ظاهرة. يلزم تأكيد رسوم الدخول قبل المزايدة.",
      },
      {
        question: "هل رسوم الدخول قابلة للاسترداد؟",
        answer:
          "تُسترد رسوم الدخول تلقائيًا إذا ألغى البائع أو المنصة المزاد، أو إذا تم تأييد النزاع. وفي غير ذلك تكون غير قابلة للاسترداد سواء فزت أو خسرت.",
      },
      {
        question: "كيف تُحسب رسوم الدخول؟",
        answer: `يحدد البائع رسوم الدخول لكل مزاد ضمن الحدود التي يضعها صاحب المنصة. تتراوح الرسوم حاليًا بين ${egp(20)} و${egp(200)} والقيمة الافتراضية ${egp(50)}، وتشمل 14% ضريبة قيمة مضافة. تظهر الرسوم الدقيقة في الإعلان.`,
      },
      {
        question: "ما طرق الدفع المتاحة؟",
        answer: `يُضبط كل إعلان على التحويل المسبق أو الدفع عند الاستلام أو كليهما ويختار المشتري أحدهما. إنستاباي وفودافون كاش مثالان على التحويل المسبق؛ وقائمة قنوات التحويل المقبولة النهائية بانتظار اعتماد العميل: ${paymentRails}.`,
      },
      {
        question: "كيف يعمل الشحن؟",
        answer:
          "يشحن البائع المنتج، ويدفع المشتري رسوم الشحن الموضحة في الإعلان مباشرةً إلى البائع.",
      },
      {
        question: "ماذا يحدث إذا فزت ولم أدفع؟",
        answer:
          "بعد انتهاء مهلة الـ 48 ساعة المخصصة للفائز، يقدم BidRoom عرض فرصة ثانية للمزايد التالي في الترتيب. إذا لم يكتمل العرض، ينتهي المزاد دون بيع، ويجوز للبائع إعادة إدراج المنتج في مزاد جديد.",
      },
      {
        question: "هل يمكنني التراجع عن المزايدة؟",
        answer: "لا يمكن التراجع عن المزايدات إلا إذا ألغى صاحب المنصة المزاد.",
      },
      {
        question: "ما قاعدة تمديد المزاد في اللحظات الأخيرة؟",
        answer:
          "إذا قُدمت مزايدة في آخر 5 دقائق، يُمدد المزاد 5 دقائق إضافية بحد أقصى 30 دقيقة إجمالًا.",
      },
      {
        question: "ماذا يحدث إذا كان المنتج غير مطابق للوصف أو لم يصل؟",
        answer:
          "يمكن للفائز أو البائع فتح نزاع، ويتولى صاحب المنصة وفريق BidRoom التحكيم فيه. إذا تم تأييد النزاع، يجب على البائع رد المبلغ للمشتري خلال المدة التي يحددها صاحب المنصة، وهي حاليًا 7 أيام، وتُسترد رسوم دخول الفائز تلقائيًا.",
      },
      {
        question: "كيف أبدأ البيع؟",
        answer:
          "تُعتمد حسابات البائعين يدويًا من صاحب المنصة قبل البيع. بعد الاعتماد، يمكنك إنشاء الإعلانات من لوحة البائع، ويخضع النشر لمسار الموافقة المعتمد.",
      },
      {
        question: "ما الباقات المميزة؟",
        answer:
          "تضع الباقات المميزة المدفوعة الإعلانات في مواضع أكثر ظهورًا: المستوى 1 المميز في الصفحة الرئيسية، والمستوى 2 أعلى التصنيف مع شارة، والمستوى 3 تعزيز البحث مع شارة. عدد الأماكن محدود، وتُمنح الأولوية حسب الدفع أولًا والظهور أولًا، مع قائمة انتظار عند الامتلاء.",
      },
    ]
  }

  return [
    {
      question: "How do I bid on an auction?",
      answer:
        "Choose an auction, pay and confirm its entry fee, then place a bid at or above the minimum next bid shown. A confirmed entry fee is required before bidding.",
    },
    {
      question: "Are entry fees refundable?",
      answer:
        "Entry fees are refunded automatically if the vendor or platform cancels the auction, or if a dispute is upheld. Otherwise they are non-refundable, win or lose.",
    },
    {
      question: "How is the entry fee calculated?",
      answer: `The vendor sets the entry fee for each auction within limits set by the platform owner. Fees are currently between ${egp(20)} and ${egp(200)}, with a default of ${egp(50)}, and 14% VAT is included in the gross fee. The exact fee is shown on the listing.`,
    },
    {
      question: "What payment methods can I use?",
      answer: `Each listing is set to prepaid transfer, cash on delivery, or either option chosen by the buyer. InstaPay and Vodafone Cash are examples of prepaid transfer; the confirmed list of accepted prepaid rails is pending client confirmation: ${paymentRails}.`,
    },
    {
      question: "How does shipping work?",
      answer:
        "The vendor ships the item, and the buyer pays the shipping fee shown on the listing directly to the vendor.",
    },
    {
      question: "What happens if I win and do not pay?",
      answer:
        "After the 48-hour winner window ends, BidRoom makes a second-chance offer to the runner-up. If that offer is not completed, the auction ends with no sale, and the vendor may relist the item as a new auction.",
    },
    {
      question: "Can I retract a bid?",
      answer:
        "Bids cannot be retracted except when the platform owner cancels the auction.",
    },
    {
      question: "What is the anti-sniping rule?",
      answer:
        "A bid placed in the last 5 minutes extends the auction by 5 minutes, up to a maximum of 30 minutes in total.",
    },
    {
      question: "What happens if an item is not as described or does not arrive?",
      answer:
        "The winner or the vendor can open a dispute, and the platform owner and BidRoom team arbitrate it. If a dispute is upheld, the vendor must refund the buyer within the window set by the platform owner, currently 7 days, and the winner's entry fee is refunded automatically.",
    },
    {
      question: "How do I start selling?",
      answer:
        "Vendor accounts are approved manually by the platform owner before selling. Once approved, you can create listings through the vendor panel, and publishing follows the shipped approval flow.",
    },
    {
      question: "What are Featured tiers?",
      answer:
        "Paid Featured tiers place listings in more visible positions: Tier 1 is Homepage Featured, Tier 2 is Category top with a badge, and Tier 3 is Search boost with a badge. Slots are capped and assigned first-paid, first-shown, with a queue when full.",
    },
  ]
}

export const getFaqItems = (locale?: string | null): FaqItem[] =>
  createFaqItems(getContentLanguage(locale))

export const buildFaqJsonLd = (locale?: string | null) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: getFaqItems(locale).map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
})

const createPages = (
  lang: ContentLanguage
): Record<ContentPageSlug, ContentPageCopy> => {
  const egp = (amount: number) => formatEgp(amount, lang)
  const money = CANONICAL_MONEY_SENTENCE[lang]
  const draftNotice = CONTENT_DRAFT_NOTICE[lang]

  if (lang === "ar") {
    return {
      "how-it-works": {
        slug: "how-it-works",
        title: "كيف يعمل BidRoom",
        metaDescription:
          "تعرّف على كيفية عمل مزادات BidRoom: رسوم الدخول والمزايدة وتواصل الفائز والدفع والتوصيل والنزاعات.",
        intro: [
          "BidRoom سوق مزادات للهواتف الجديدة والمستعملة في مصر. ينشر البائعون المعتمدون المزادات، ويتنافس المشترون عليها بالمزايدة.",
        ],
        sections: [
          {
            heading: "المزايدة على المزاد",
            bullets: [
              "يحدد البائع رسوم الدخول لكل مزاد ضمن الحدود التي يضعها صاحب المنصة. يجب تأكيد رسوم الدخول قبل أن تتمكن من المزايدة، ويعرض الإعلان الرسوم المطبقة.",
              "تكون الزيادات في المزايدة متدرجة حسب السعر أو يحددها البائع. تظهر أقل مزايدة تالية دائمًا قبل التأكيد.",
              "لا يمكن التراجع عن المزايدات إلا إذا ألغى صاحب المنصة المزاد.",
              "لا يمكن للبائع المزايدة على إعلاناته.",
            ],
          },
          {
            heading: "السعر الأدنى و«اشترِ الآن» وتوقيت المزاد",
            bullets: [
              "السعر الأدنى اختياري ولا يُكشف أبدًا. إذا لم يتم الوصول إلى السعر الأدنى، ينتهي المزاد دون بيع.",
              "خيار «اشترِ الآن» اختياري ويختفي بعد أول مزايدة.",
              "إذا قُدمت مزايدة في آخر 5 دقائق، يُمدد المزاد 5 دقائق إضافية بحد أقصى 30 دقيقة إجمالًا.",
            ],
          },
          {
            heading: "بعد انتهاء المزاد",
            bullets: [
              "لدى الفائز 48 ساعة من انتهاء المزاد لإكمال الخطوة التالية.",
              "بعد الفوز، تُكشف بيانات التواصل للفائز والبائع معًا.",
              "إذا لم يدفع الفائز، يقدم BidRoom عرض فرصة ثانية للمزايد التالي في الترتيب. إذا لم يكتمل هذا العرض، ينتهي المزاد دون بيع، ويجوز للبائع إعادة إدراج المنتج في مزاد جديد. لا تتم إعادة الإدراج تلقائيًا.",
            ],
          },
          {
            heading: "الدفع والتوصيل",
            paragraphs: [money],
            bullets: [
              "تُحدد طريقة الدفع لكل إعلان: تحويل مسبق، أو الدفع عند الاستلام، أو كلا الخيارين ويختار المشتري أحدهما.",
              "في التحويل المسبق، يحوّل المشتري المبلغ إلى البائع، ويؤكد البائع استلام المبلغ من لوحة التحكم، ثم يشحن المنتج.",
              "في الدفع عند الاستلام، يشحن البائع المنتج ويدفع المشتري عند الاستلام.",
              "يشحن البائع المنتج، ويدفع المشتري رسوم الشحن الموضحة في الإعلان مباشرةً إلى البائع.",
              "بعد التوصيل، يؤكد المشتري الاستلام ويكتمل المزاد.",
            ],
          },
          {
            heading: "النزاعات",
            paragraphs: [
              "إذا كان المنتج غير مطابق للوصف أو لم يصل، يمكن للفائز أو البائع فتح نزاع. يتولى صاحب المنصة وفريق BidRoom التحكيم في النزاعات، وتوضح صفحة الإرجاع والنزاعات التفاصيل.",
            ],
          },
        ],
      },
      fees: {
        slug: "fees",
        title: "رسوم BidRoom",
        metaDescription:
          "شرح رسوم BidRoom: رسوم الدخول وضريبة القيمة المضافة والاسترداد ورسوم الباقات المميزة.",
        intro: [
          "تفرض BidRoom نوعين من الرسوم: رسوم الدخول التي يدفعها المزايدون، ورسوم الباقات المميزة المدفوعة التي يدفعها البائعون. وقد يتاح الإعلان الأساسي مجانًا عندما يفعّل صاحب المنصة ذلك لبائع معين.",
          money,
        ],
        sections: [
          {
            heading: "رسوم الدخول",
            bullets: [
              `يحدد البائع رسوم الدخول لكل مزاد ضمن الحدود التي يضعها صاحب المنصة. تتراوح رسوم الدخول حاليًا بين ${egp(20)} و${egp(200)}، والقيمة الافتراضية ${egp(50)}. وتظهر الرسوم الدقيقة في الإعلان.`,
              "يلزم تأكيد رسوم الدخول قبل أن يتمكن المشتري من المزايدة على المزاد.",
              "ضريبة القيمة المضافة بنسبة 14% مشمولة في إجمالي رسوم الدخول. ويُحسب نصيب الضريبة على النحو التالي: الرسوم × 14 ÷ 114.",
              "تحتفظ المنصة بنسبة 100% من رسوم الدخول، ولا توجد مشاركة في الإيراد مع البائع.",
            ],
          },
          {
            heading: "متى تُسترد رسوم الدخول",
            bullets: [
              "تُسترد رسوم الدخول تلقائيًا إذا ألغى البائع أو المنصة المزاد، أو إذا تم تأييد النزاع.",
              "في غير هذه الحالات، تكون رسوم الدخول غير قابلة للاسترداد سواء فاز المزايد أو خسر.",
            ],
          },
          {
            heading: "الباقات المميزة",
            bullets: [
              "يكون الإعلان الأساسي للبائع مجانيًا عندما يفعّل صاحب المنصة ذلك الخيار للبائع.",
              "تضع الباقات المميزة المدفوعة الإعلان في مواضع أكثر ظهورًا: المستوى 1 هو المميز في الصفحة الرئيسية، والمستوى 2 هو أعلى التصنيف مع شارة، والمستوى 3 هو تعزيز البحث مع شارة.",
              "عدد أماكن الباقات المميزة محدود. تُمنح الأولوية حسب الدفع أولًا والظهور أولًا، وتنتظر الطلبات في قائمة انتظار عند امتلاء الأماكن.",
            ],
            paragraphs: [
              "يحدد صاحب المنصة أسعار الباقات المميزة ومددها، وتظهر قبل أن يشتري البائع الباقة.",
              "لا تفرض BidRoom حصة من سعر البيع؛ تقتصر رسومها على رسوم الدخول ورسوم الباقات المميزة المدفوعة.",
            ],
          },
        ],
      },
      payment: {
        slug: "payment",
        title: "الدفع على BidRoom",
        metaDescription:
          "كيفية الدفع على BidRoom: التحويل المسبق والدفع عند الاستلام ورسوم الدخول والدفع المباشر بين المشتري والبائع.",
        intro: [money],
        sections: [
          {
            heading: "دفع ثمن المنتج",
            bullets: [
              "تُحدد طريقة الدفع لكل إعلان: تحويل مسبق، أو الدفع عند الاستلام، أو كلا الخيارين ويختار المشتري أحدهما.",
              "في التحويل المسبق، يحوّل المشتري سعر البيع إلى البائع، ويؤكد البائع استلام المبلغ من لوحة التحكم، ثم يشحن المنتج.",
              "في الدفع عند الاستلام، يشحن البائع المنتج ويدفع المشتري إلى البائع عند الاستلام.",
              "يدفع المشتري رسوم الشحن الموضحة في الإعلان مباشرةً إلى البائع.",
              "بعد التوصيل، يؤكد المشتري الاستلام لإكمال المزاد.",
            ],
          },
          {
            heading: "قنوات التحويل المسبق",
            paragraphs: [
              "إنستاباي وفودافون كاش مثالان على طرق التحويل المسبق. قائمة قنوات التحويل المقبولة النهائية بانتظار اعتماد العميل: FILL: payment-rails.",
            ],
          },
          {
            heading: "دفع رسوم الدخول",
            bullets: [
              "تُدفع رسوم الدخول إلى BidRoom قبل المزايدة، وليس إلى البائع.",
              "بعد تحويل رسوم الدخول، يرسل المشتري رقم العملية حتى يتمكن صاحب المنصة من تأكيد الدفع. تُفتح المزايدة بعد تأكيد الرسوم.",
              "لا تشارك الرقم السري أو رمز التحقق مع أي شخص.",
            ],
          },
          {
            heading: "ما لا تتولاه BidRoom",
            paragraphs: [
              "لا تحتفظ BidRoom بسعر البيع أو مبلغ الشحن؛ إذ يُدفعان مباشرةً بين المشتري والبائع على النحو الموضح أعلاه.",
            ],
          },
        ],
      },
      delivery: {
        slug: "delivery",
        title: "التوصيل على BidRoom",
        metaDescription:
          "كيفية التوصيل على BidRoom: يشحن البائع بعد التأكيد، ويدفع المشتري رسوم الشحن الموضحة في الإعلان.",
        intro: [
          "يُرتَّب التوصيل مباشرةً بين البائع والمشتري. يشحن البائع المنتج، ويدفع المشتري رسوم الشحن الموضحة في الإعلان مباشرةً إلى البائع.",
        ],
        sections: [
          {
            heading: "متى يشحن البائع",
            bullets: [
              "في التحويل المسبق، يشحن البائع بعد تأكيد استلام الدفع في لوحة التحكم.",
              "في الدفع عند الاستلام، يشحن البائع المنتج ويدفع المشتري إلى البائع عند الاستلام.",
              "يدفع المشتري رسوم الشحن الموضحة في الإعلان مباشرةً إلى البائع.",
            ],
          },
          {
            heading: "تأكيد الاستلام",
            bullets: [
              "بعد وصول المنتج، يؤكد المشتري الاستلام على BidRoom، ويكتمل المزاد بعد تأكيد الاستلام.",
              "إذا لم يصل المنتج أو كان غير مطابق للوصف، يمكن للفائز أو البائع فتح نزاع. راجع صفحة الإرجاع والنزاعات لمعرفة إجراءات النزاع.",
            ],
          },
        ],
      },
      "returns-disputes": {
        slug: "returns-disputes",
        title: "الإرجاع والنزاعات",
        metaDescription:
          "كيفية تعامل BidRoom مع نزاعات المنتجات والإرجاع: أسباب النزاع والتحكيم والمبالغ المستردة ورسوم الدخول.",
        intro: [
          "لا تقدم BidRoom سياسة إرجاع شاملة. إذا كان المنتج غير مطابق للوصف أو لم يصل، يمكن للفائز أو البائع فتح نزاع للمراجعة.",
        ],
        sections: [
          {
            heading: "فتح نزاع",
            bullets: [
              "يمكن للفائز أو البائع فتح نزاع بشأن مزاد.",
              "تشمل أسباب النزاع: المنتج غير مطابق للوصف، أو لم يتم استلام المنتج، أو أسباب أخرى.",
              "أضف وصفًا واضحًا للمشكلة وأي أدلة أو مراجع مفيدة.",
            ],
          },
          {
            heading: "كيفية البت في النزاعات",
            bullets: [
              "يراجع صاحب المنصة وفريق BidRoom النزاع ويتوليان التحكيم فيه.",
              "إذا تم تأييد النزاع، يجب على البائع رد المبلغ للمشتري خلال المدة التي يحددها صاحب المنصة، وهي حاليًا 7 أيام.",
              "عند تأييد النزاع، تُسترد رسوم دخول الفائز تلقائيًا.",
              "إذا لم يتم تأييد النزاع، تنطبق قواعد رسوم الدخول المعتادة.",
            ],
          },
          {
            heading: "عدم دفع الفائز",
            bullets: [
              "إذا لم يدفع الفائز، يتلقى المزايد التالي في الترتيب عرض فرصة ثانية. إذا لم يكتمل هذا العرض، ينتهي المزاد دون بيع، ويجوز للبائع إعادة إدراج المنتج في مزاد جديد.",
              "يُمنع من يتكرر عدم دفعهم من المزايدة بعد بلوغ الحد الذي يضعه صاحب المنصة، وهو حاليًا 2. يقتصر هذا الإجراء على منع المزايدة.",
            ],
          },
          {
            heading: "رسوم الدخول والإرجاع",
            bullets: [
              "تُسترد رسوم الدخول تلقائيًا عند إلغاء البائع أو المنصة للمزاد أو عند تأييد النزاع؛ وفي غير ذلك تكون غير قابلة للاسترداد سواء فاز المزايد أو خسر.",
              "لا يوجد وعد عام بالإرجاع خارج مراجعة النزاع.",
            ],
          },
        ],
      },
      faq: {
        slug: "faq",
        title: "الأسئلة الشائعة",
        metaDescription:
          "إجابات عن الأسئلة المتكررة حول مزادات BidRoom ورسوم الدخول والدفع والتوصيل والنزاعات والبيع.",
        intro: ["أسئلة شائعة حول الشراء والبيع على BidRoom."],
        sections: [],
        showFaq: true,
      },
      sell: {
        slug: "sell",
        title: "البيع على BidRoom",
        metaDescription:
          "كيفية بيع الهواتف على BidRoom: اعتماد البائع وإعداد الإعلان ورسوم الدخول والباقات المميزة والشحن والدفع.",
        intro: [
          "تتيح BidRoom للبائعين المعتمدين بيع الهواتف الجديدة والمستعملة عبر المزادات للمشترين في جميع أنحاء مصر.",
        ],
        sections: [
          {
            heading: "الحصول على الاعتماد",
            bullets: [
              "تُعتمد حسابات البائعين يدويًا من صاحب منصة BidRoom قبل البيع.",
              "يخضع نشر المنتجات والمزادات لمسار الموافقة المعتمد. لا تُنشر الإعلانات تلقائيًا.",
            ],
          },
          {
            heading: "إعداد المزاد",
            bullets: [
              `يحدد البائع رسوم الدخول لكل مزاد ضمن الحدود التي يضعها صاحب المنصة. تتراوح رسوم الدخول حاليًا بين ${egp(20)} و${egp(200)}، والقيمة الافتراضية ${egp(50)}، وتشمل 14% ضريبة قيمة مضافة. تظهر الرسوم الدقيقة في الإعلان.`,
              "السعر الأدنى اختياري ولا يُكشف أبدًا.",
              "خيار «اشترِ الآن» اختياري ويختفي بعد أول مزايدة.",
              `تكون الزيادات متدرجة حسب السعر أو يحدد البائع زيادة مخصصة. الزيادات المتدرجة حاليًا: ${egp(50)} لأقل من ${egp(5000)}، و${egp(100)} من ${egp(5000)} إلى أقل من ${egp(15000)}، و${egp(250)} من ${egp(15000)} إلى أقل من ${egp(30000)}، و${egp(500)} لما يبلغ ${egp(30000)} أو أكثر.`,
              "إذا قُدمت مزايدة في آخر 5 دقائق، يُمدد المزاد 5 دقائق إضافية بحد أقصى 30 دقيقة إجمالًا.",
            ],
          },
          {
            heading: "الرسوم والظهور المميز",
            bullets: [
              "يتاح إعلان أساسي مجاني عندما يفعّل صاحب المنصة ذلك الخيار لحساب البائع.",
              "تتوفر باقات مميزة مدفوعة: المستوى 1 المميز في الصفحة الرئيسية، والمستوى 2 أعلى التصنيف مع شارة، والمستوى 3 تعزيز البحث مع شارة.",
              "عدد أماكن الباقات المميزة محدود، وتُمنح الأولوية حسب الدفع أولًا والظهور أولًا، مع قائمة انتظار عند امتلاء الأماكن.",
              "يحدد صاحب المنصة أسعار الباقات المميزة ومددها، وتظهر قبل الشراء.",
            ],
          },
          {
            heading: "الدفع والشحن والنزاعات",
            paragraphs: [money],
            bullets: [
              "في التحويل المسبق، أكّد استلام المبلغ من لوحة التحكم قبل الشحن. في الدفع عند الاستلام، اشحن المنتج ويدفع المشتري عند الاستلام.",
              "تشحن المنتج، ويدفع المشتري رسوم الشحن الموضحة في الإعلان مباشرةً إليك.",
              "إذا لم يدفع المشتري، يقدم BidRoom عرض فرصة ثانية للمزايد التالي في الترتيب. إذا لم يكتمل العرض، ينتهي المزاد دون بيع، ويجوز لك إعادة الإدراج في مزاد جديد.",
              "يتولى صاحب المنصة وفريق BidRoom التحكيم في النزاعات. إذا تم تأييد النزاع، يجب عليك رد المبلغ للمشتري خلال المدة التي يحددها صاحب المنصة، وهي حاليًا 7 أيام، وتُسترد رسوم دخول الفائز تلقائيًا.",
              "يُمنع من يتكرر عدم دفعهم من المزايدة بعد بلوغ الحد الذي يضعه صاحب المنصة، وهو حاليًا 2.",
            ],
          },
        ],
        showSellCta: true,
      },
      about: {
        slug: "about",
        title: "عن BidRoom",
        metaDescription:
          "عن BidRoom، سوق مزادات للهواتف الجديدة والمستعملة في مصر تديره شركة Griffin.",
        intro: [
          "BidRoom سوق مزادات للهواتف الجديدة والمستعملة في مصر. ينشر البائعون المعتمدون المزادات، ويتنافس المشترون عليها عبر مزايدة مؤقتة.",
        ],
        sections: [
          {
            heading: "ماذا تقدم BidRoom",
            bullets: [
              "تربط المشترين بالبائعين المعتمدين عبر مزادات مباشرة للهواتف.",
              "تحصّل رسوم الدخول ورسوم الباقات المميزة المدفوعة، ولا تحتفظ بسعر البيع أو مبلغ الشحن.",
              "تتيح اعتماد البائعين يدويًا، وتأكيد المدفوعات يدويًا، والتحكيم في النزاعات من خلال صاحب المنصة وفريقه.",
              "لا تأخذ حصة من سعر البيع.",
            ],
          },
          {
            heading: "من يدير BidRoom",
            paragraphs: [
              "تدير BidRoom شركة Griffin، الشركة التي بنت المنصة.",
              "بيانات الكيان القانوني والتسجيل والعنوان التجاري: FILL: legal-entity.",
            ],
          },
          {
            heading: "أين تجدنا",
            paragraphs: [
              "روابط التواصل الاجتماعي الرسمية: FILL: social-urls.",
              "للحصول على بيانات التواصل، راجع صفحة التواصل. بيانات التواصل غير منشورة بعد: FILL: contact.",
            ],
          },
        ],
      },
      contact: {
        slug: "contact",
        title: "تواصل مع BidRoom",
        metaDescription:
          "كيفية التواصل مع BidRoom. بيانات التواصل قيد الانتظار وستُنشر هنا بعد تأكيدها.",
        intro: [
          "ستعرض هذه الصفحة طرق التواصل الرسمية مع BidRoom للدعم بشأن المزادات ورسوم الدخول والطلبات والنزاعات وحسابات البائعين.",
        ],
        sections: [
          {
            heading: "بيانات التواصل",
            paragraphs: [
              "لم يتم تزويد بيانات التواصل الرسمية بعد. سيتم استبدال النص البديل أدناه بعد أن يؤكد صاحب المنصة البريد الإلكتروني ورقم الهاتف.",
            ],
            contactPlaceholder: true,
          },
          {
            heading: "ماذا تتضمن رسالتك",
            bullets: [
              "في أسئلة رسوم الدخول، أرفق رقم عملية التحويل ورابط المزاد.",
              "في أسئلة الطلب أو التوصيل، أرفق تفاصيل الطلب أو المزاد.",
              "في النزاعات، افتح النزاع من صفحة المزاد أو الطلب وأرفق أي أدلة ذات صلة.",
            ],
          },
        ],
      },
      terms: {
        slug: "terms",
        title: "الشروط والأحكام",
        metaDescription: "مسودة شروط استخدام BidRoom، بانتظار اعتماد العميل.",
        draftNotice,
        intro: [
          "توضح هذه الشروط كيفية عمل BidRoom إلى حين إعداد الصياغة القانونية النهائية للمنصة.",
        ],
        sections: [
          {
            heading: "حالة المسودة",
            paragraphs: [
              "هذه الصفحة مسودة وبانتظار اعتماد العميل. لم تخضع بعد للمراجعة القانونية النهائية.",
              "بيانات الكيان القانوني والتسجيل والعنوان التجاري: FILL: legal-entity.",
            ],
          },
          {
            heading: "استخدام BidRoom",
            bullets: [
              "BidRoom سوق مزادات للهواتف الجديدة والمستعملة في مصر. صاحب المنصة هو Griffin، الشركة التي بنت BidRoom.",
              "يجب تقديم بيانات حساب صحيحة والحفاظ على سرية بيانات الدخول.",
              "يجب عدم تقديم مزايدات لا تنوي دفعها أو استخدام المنصة في أي نشاط غير قانوني.",
            ],
          },
          {
            heading: "المزادات والمزايدات",
            bullets: [
              "يحدد البائع رسوم الدخول ضمن حدود صاحب المنصة، ويختار طريقة الدفع لكل إعلان: تحويل مسبق، أو الدفع عند الاستلام، أو كليهما.",
              "يلزم تأكيد رسوم الدخول قبل المزايدة. رسوم الدخول غير قابلة للاسترداد إلا عندما تُسترد تلقائيًا عند إلغاء البائع أو المنصة للمزاد أو عند تأييد النزاع.",
              "لا يمكن التراجع عن المزايدات إلا إذا ألغى صاحب المنصة المزاد. لا يمكن للبائع المزايدة على إعلاناته.",
              "إذا قُدمت مزايدة في آخر 5 دقائق، يُمدد المزاد 5 دقائق إضافية بحد أقصى 30 دقيقة إجمالًا.",
              "السعر الأدنى اختياري ولا يُكشف أبدًا. خيار «اشترِ الآن» اختياري ويختفي بعد أول مزايدة.",
              "لدى الفائز 48 ساعة من انتهاء المزاد لإكمال الخطوة التالية. إذا لم يدفع الفائز، يُعرض على المزايد التالي في الترتيب عرض فرصة ثانية؛ وإذا لم يكتمل، ينتهي المزاد دون بيع ويجوز للبائع إعادة الإدراج في مزاد جديد.",
            ],
          },
          {
            heading: "الرسوم والباقات المميزة",
            bullets: [
              "تحصّل BidRoom رسوم الدخول ورسوم الباقات المميزة المدفوعة. يحدد البائع رسوم الدخول ضمن حدود صاحب المنصة، وتشمل 14% ضريبة قيمة مضافة.",
              "عدد أماكن الباقات المميزة محدود، وتُمنح الأولوية حسب الدفع أولًا والظهور أولًا، مع قائمة انتظار عند امتلاء الأماكن.",
            ],
          },
          {
            heading: "الدفع والشحن والنزاعات",
            bullets: [
              "ينتقل سعر البيع ومبلغ الشحن مباشرةً بين المشتري والبائع، ولا تحتفظ بهما BidRoom.",
              "يشحن البائع المنتج، ويدفع المشتري رسوم الشحن الموضحة في الإعلان مباشرةً إلى البائع.",
              "يتولى صاحب المنصة وفريق BidRoom التحكيم في النزاعات. إذا تم تأييد النزاع، يجب على البائع رد المبلغ للمشتري خلال المدة التي يحددها صاحب المنصة، وهي حاليًا 7 أيام، وتُسترد رسوم دخول الفائز تلقائيًا.",
              "يُمنع من يتكرر عدم دفعهم من المزايدة بعد بلوغ الحد الذي يضعه صاحب المنصة، وهو حاليًا 2.",
            ],
          },
          {
            heading: "التغييرات",
            paragraphs: [
              "قد تحدّث BidRoom هذه الشروط مع تقدم المنصة والمراجعة القانونية. ستحل الصياغة المحدثة محل هذه المسودة بعد اعتمادها.",
            ],
          },
        ],
      },
      privacy: {
        slug: "privacy",
        title: "سياسة الخصوصية",
        metaDescription:
          "مسودة سياسة الخصوصية الخاصة بـ BidRoom، بانتظار اعتماد العميل.",
        draftNotice,
        intro: [
          "تصف هذه المسودة البيانات الشخصية التي تتعامل معها BidRoom وملفات تعريف الارتباط التي يستخدمها المتجر. الصياغة النهائية بانتظار المراجعة القانونية.",
        ],
        sections: [
          {
            heading: "حالة المسودة",
            paragraphs: [
              "هذه الصفحة مسودة وبانتظار اعتماد العميل. الصياغة النهائية بانتظار المراجعة القانونية.",
              "لا تدّعي هذه المسودة أن البيانات الشخصية تُباع.",
              "بيانات الكيان القانوني وبيانات التواصل لطلبات الخصوصية: FILL: legal-entity.",
            ],
          },
          {
            heading: "البيانات التي نتعامل معها",
            bullets: [
              "بيانات الحساب: الاسم والبريد الإلكتروني ورقم الهاتف وبيانات تسجيل الدخول.",
              "العناوين المستخدمة في الطلبات والتوصيل.",
              "الطلبات ومحتويات السلة، بما في ذلك المنتجات المضافة إلى السلة وسجل الطلبات.",
              "المزايدات وسجلات رسوم الدخول وأرقام عمليات التحويل.",
              "تفاصيل النزاعات والأدلة التي يقدمها المشترون أو البائعون.",
              "بيانات التواصل التي تُكشف للفائز والبائع بعد الفوز بالمزاد.",
            ],
          },
          {
            heading: "ملفات تعريف الارتباط التي نستخدمها",
            bullets: [
              `${COOKIE_NAMES.auth}: ملف تعريف ارتباط للمصادقة يبقيك مسجلًا للدخول. وهو خاص بخادم الموقع (HttpOnly)، وبنية SameSite=Lax، ومدته 7 أيام ما لم تسجل الخروج.`,
              `${COOKIE_NAMES.cart}: معرّف السلة الذي يربط سلتك بجلستك. وهو خاص بخادم الموقع (HttpOnly)، وبنية SameSite=Strict، ومدته 7 أيام.`,
              `${COOKIE_NAMES.cache}: معرّف سياق التخزين المؤقت يستخدمه المتجر لفصل بيانات الكتالوج والمنطقة المخزنة مؤقتًا. يُضبط في المسارات الديناميكية ولا يُضبط في صفحات المحتوى العامة.`,
            ],
          },
          {
            heading: "كيف نستخدم البيانات",
            bullets: [
              "لإنشاء الحسابات وإدارتها، ومعالجة المزايدات ورسوم الدخول، وتنسيق الطلبات والتوصيل، ومراجعة النزاعات.",
              "لكشف بيانات التواصل للفائز والبائع بعد الفوز، على النحو الموضح في قواعد المزاد.",
              "للحفاظ على حالة السلة وتخزين محتوى المتجر مؤقتًا.",
            ],
          },
          {
            heading: "خياراتك",
            bullets: [
              "يمكنك تسجيل الخروج لمسح ملف تعريف الارتباط الخاص بالمصادقة، وإدارة ملفات تعريف الارتباط الخاصة بالسلة أو مسحها من متصفحك.",
              "بيانات التواصل لطلبات الخصوصية غير منشورة بعد: FILL: contact.",
              "لا تصف هذه المسودة كل الحقوق القانونية التي قد تنطبق؛ وتنتظر تلك التفاصيل المراجعة القانونية.",
            ],
          },
        ],
      },
    }
  }

  return {
    "how-it-works": {
      slug: "how-it-works",
      title: "How BidRoom Works",
      metaDescription:
        "How BidRoom auctions work: entry fees, bidding, winner contact, payment, delivery and disputes.",
      intro: [
        "BidRoom is an auction marketplace for new and used phones in Egypt. Approved vendors list auctions, and buyers bid on them.",
      ],
      sections: [
        {
          heading: "Bidding on an auction",
          bullets: [
            "Vendors set the entry fee for each auction within the platform owner's limits. A confirmed entry fee is required before you can bid, and the listing shows the fee that applies.",
            "Bid increments are tiered by price or set by the vendor. The minimum next bid is always shown before you confirm.",
            "Bids cannot be retracted except when the platform owner cancels the auction.",
            "Vendors cannot bid on their own listings.",
          ],
        },
        {
          heading: "Reserve price, Buy Now and auction timing",
          bullets: [
            "A reserve price is optional and is never disclosed. If the reserve is not met, the auction ends without a sale.",
            "Buy Now is optional and disappears after the first bid.",
            "If a bid is placed in the last 5 minutes, the auction is extended by 5 minutes, up to a maximum of 30 minutes in total.",
          ],
        },
        {
          heading: "After the auction ends",
          bullets: [
            "The winner has 48 hours from the auction end to complete the next step.",
            "After a win, contact details are revealed to both the winner and the vendor.",
            "If the winner does not pay, BidRoom makes a second-chance offer to the runner-up. If that offer is not completed, the auction ends with no sale, and the vendor may relist the item as a new auction. There is no automatic relisting.",
          ],
        },
        {
          heading: "Payment and delivery",
          paragraphs: [money],
          bullets: [
            "The payment arrangement is set per listing: prepaid transfer, cash on delivery, or either option chosen by the buyer.",
            "For prepaid transfer, the buyer transfers the money to the vendor, the vendor confirms receipt in their panel, and then ships the item.",
            "For cash on delivery, the vendor ships the item and the buyer pays on delivery.",
            "The vendor ships the item, and the buyer pays the shipping fee shown on the listing directly to the vendor.",
            "After delivery, the buyer confirms receipt and the auction is completed.",
          ],
        },
        {
          heading: "Disputes",
          paragraphs: [
            "If the item is not as described or does not arrive, the winner or the vendor can open a dispute. The platform owner and BidRoom team arbitrate disputes, and the Returns & Disputes page explains the process.",
          ],
        },
      ],
    },
    fees: {
      slug: "fees",
      title: "BidRoom Fees",
      metaDescription:
        "BidRoom fees explained: entry fees, VAT, refunds and Featured-tier listing fees.",
      intro: [
        "BidRoom charges two kinds of fees: entry fees paid by bidders and paid Featured-tier fees paid by vendors. A free base listing may be available when the platform owner enables it for a vendor.",
        money,
      ],
      sections: [
        {
          heading: "Entry fee",
          bullets: [
            `The entry fee is set by the vendor for each auction within limits set by the platform owner. Entry fees are currently between ${egp(20)} and ${egp(200)}, with a default of ${egp(50)}. The exact fee is shown on the listing.`,
            "A confirmed entry fee is required before a buyer can bid on an auction.",
            "VAT at 14% is included in the gross entry fee. The VAT portion is calculated as fee × 14 ÷ 114.",
            "The platform retains 100% of the entry fee. There is no revenue split with the vendor.",
          ],
        },
        {
          heading: "When entry fees are refunded",
          bullets: [
            "The entry fee is refunded automatically if the vendor or the platform cancels the auction, or if a dispute is upheld.",
            "Otherwise, the entry fee is non-refundable, whether the bidder wins or loses.",
          ],
        },
        {
          heading: "Featured tiers",
          paragraphs: [
            "Featured-tier prices and durations are configured by the platform owner and are shown before a vendor purchases a tier.",
            "BidRoom does not charge a share of the sale price; its fees are entry fees and paid Featured-tier fees.",
          ],
          bullets: [
            "A vendor's base listing is free when the platform owner enables that option for the vendor.",
            "Paid Featured tiers place a listing in more visible positions: Tier 1 is Homepage Featured, Tier 2 is Category top with a badge, and Tier 3 is Search boost with a badge.",
            "Featured slots are capped. Slots are assigned first-paid, first-shown, and placements wait in a queue when slots are full.",
          ],
        },
      ],
    },
    payment: {
      slug: "payment",
      title: "Payment on BidRoom",
      metaDescription:
        "How payment works on BidRoom: prepaid transfer, cash on delivery, entry fees and direct payment between buyer and vendor.",
      intro: [money],
      sections: [
        {
          heading: "Paying for an item",
          bullets: [
            "The payment arrangement is set per listing: prepaid transfer, cash on delivery, or either option selected by the buyer.",
            "For prepaid transfer, the buyer transfers the sale price to the vendor, the vendor confirms receipt in their panel, and then ships the item.",
            "For cash on delivery, the vendor ships the item and the buyer pays the vendor on delivery.",
            "The buyer pays the shipping fee shown on the listing directly to the vendor.",
            "After delivery, the buyer confirms receipt to complete the auction.",
          ],
        },
        {
          heading: "Prepaid transfer rails",
          paragraphs: [
            "InstaPay and Vodafone Cash are examples of prepaid transfer. The confirmed list of accepted prepaid rails is pending client confirmation: FILL: payment-rails.",
          ],
        },
        {
          heading: "Paying the entry fee",
          bullets: [
            "Entry fees are paid to BidRoom before bidding, not to the vendor.",
            "After transferring the entry fee, the buyer submits the transfer reference so the platform owner can confirm the payment. Bidding unlocks once the fee is confirmed.",
            "Never share your PIN or OTP with anyone.",
          ],
        },
        {
          heading: "What BidRoom does not handle",
          paragraphs: [
            "BidRoom does not hold the sale price or shipping money. Those are paid directly between the buyer and the vendor as described above.",
          ],
        },
      ],
    },
    delivery: {
      slug: "delivery",
      title: "Delivery on BidRoom",
      metaDescription:
        "How delivery works on BidRoom: the vendor ships after confirmation, and the buyer pays the shipping fee shown on the listing.",
      intro: [
        "Delivery is arranged directly between the vendor and the buyer. The vendor ships the item, and the buyer pays the shipping fee shown on the listing directly to the vendor.",
      ],
      sections: [
        {
          heading: "When the vendor ships",
          bullets: [
            "For prepaid transfer, the vendor ships after confirming receipt of payment in their panel.",
            "For cash on delivery, the vendor ships the item and the buyer pays the vendor on delivery.",
            "The buyer pays the shipping fee shown on the listing directly to the vendor.",
          ],
        },
        {
          heading: "Confirming receipt",
          bullets: [
            "After the item arrives, the buyer confirms receipt on BidRoom. The auction is completed once receipt is confirmed.",
            "If the item does not arrive or is not as described, the winner or the vendor can open a dispute. See the Returns & Disputes page for the dispute process.",
          ],
        },
      ],
    },
    "returns-disputes": {
      slug: "returns-disputes",
      title: "Returns & Disputes",
      metaDescription:
        "How BidRoom handles item disputes and returns: dispute reasons, arbitration, refunds and entry-fee refunds.",
      intro: [
        "BidRoom does not offer a blanket return window. If an item is not as described or does not arrive, the winner or the vendor can open a dispute for review.",
      ],
      sections: [
        {
          heading: "Opening a dispute",
          bullets: [
            "The winner or the vendor can open a dispute for an auction.",
            "Dispute reasons include item not as described, item not received, and other issues.",
            "Include a clear description of the problem and any useful evidence or reference details.",
          ],
        },
        {
          heading: "How disputes are decided",
          bullets: [
            "The platform owner and the BidRoom team review the dispute and arbitrate it.",
            "If the dispute is upheld, the vendor must refund the buyer within the window set by the platform owner. That window is currently 7 days.",
            "When a dispute is upheld, the winner's entry fee is refunded automatically.",
            "If the dispute is not upheld, the standard entry-fee rules apply.",
          ],
        },
        {
          heading: "Non-payment by a winner",
          bullets: [
            "If a winner does not pay, the runner-up receives a second-chance offer. If that offer is not completed, the auction ends with no sale and the vendor may relist the item as a new auction.",
            "Bidders who repeatedly fail to pay have bidding blocked after a threshold set by the platform owner, currently 2. This restricts bidding only.",
          ],
        },
        {
          heading: "Entry fees and returns",
          bullets: [
            "Entry fees are refunded automatically on vendor or platform auction cancellation or when a dispute is upheld; otherwise they are non-refundable, win or lose.",
            "There is no blanket returns promise beyond dispute review.",
          ],
        },
      ],
    },
    faq: {
      slug: "faq",
      title: "Frequently Asked Questions",
      metaDescription:
        "Answers to common questions about BidRoom auctions, entry fees, payment, delivery, disputes and selling.",
      intro: ["Common questions about buying and selling on BidRoom."],
      sections: [],
      showFaq: true,
    },
    sell: {
      slug: "sell",
      title: "Sell on BidRoom",
      metaDescription:
        "How to sell phones on BidRoom: vendor approval, listing setup, entry fees, Featured tiers, shipping and payment.",
      intro: [
        "BidRoom lets approved vendors sell new and used phones through auctions to buyers across Egypt.",
      ],
      sections: [
        {
          heading: "Getting approved",
          bullets: [
            "Vendor accounts are approved manually by the BidRoom platform owner before selling.",
            "Publishing a product or auction follows the shipped approval flow. Listings do not auto-publish.",
          ],
        },
        {
          heading: "Setting up an auction",
          bullets: [
            `Vendors set the entry fee for each auction within limits set by the platform owner. Entry fees are currently between ${egp(20)} and ${egp(200)}, with a default of ${egp(50)}, and include 14% VAT. The exact fee is shown on the listing.`,
            "A reserve price is optional and is never disclosed.",
            "Buy Now is optional and disappears after the first bid.",
            `Bid increments are tiered by price or set as a custom increment. Tiered increments are currently ${egp(50)} under ${egp(5000)}, ${egp(100)} from ${egp(5000)} to under ${egp(15000)}, ${egp(250)} from ${egp(15000)} to under ${egp(30000)}, and ${egp(500)} at ${egp(30000)} and over.`,
            "A bid in the last 5 minutes extends the auction by 5 minutes, up to 30 minutes total.",
          ],
        },
        {
          heading: "Fees and Featured placement",
          bullets: [
            "A free base listing is available when the platform owner enables that option for your vendor account.",
            "Paid Featured tiers are available: Tier 1 is Homepage Featured, Tier 2 is Category top with a badge, and Tier 3 is Search boost with a badge.",
            "Featured slots are capped and assigned first-paid, first-shown, with a queue when slots are full.",
            "Featured-tier prices and durations are configured by the platform owner and shown before purchase.",
          ],
        },
        {
          heading: "Payment, shipping and disputes",
          paragraphs: [money],
          bullets: [
            "For prepaid transfer, confirm receipt in your panel before shipping. For cash on delivery, ship the item and the buyer pays on delivery.",
            "You ship the item, and the buyer pays the shipping fee shown on the listing directly to you.",
            "If the buyer does not pay, BidRoom makes a second-chance offer to the runner-up. If that is not completed, the auction ends with no sale and you may relist the item as a new auction.",
            "The platform owner and BidRoom team arbitrate disputes. If a dispute is upheld, you must refund the buyer within the owner-set window, currently 7 days, and the winner's entry fee is refunded automatically.",
            "Bidders who repeatedly fail to pay have bidding blocked after a threshold set by the platform owner, currently 2.",
          ],
        },
      ],
      showSellCta: true,
    },
    about: {
      slug: "about",
      title: "About BidRoom",
      metaDescription:
        "About BidRoom, an auction marketplace for new and used phones in Egypt operated by Griffin.",
      intro: [
        "BidRoom is an auction marketplace for new and used phones in Egypt. Approved vendors list auctions, and buyers compete for them through timed bidding.",
      ],
      sections: [
        {
          heading: "What BidRoom does",
          bullets: [
            "Connects buyers and approved vendors through live phone auctions.",
            "Collects entry fees and paid Featured-tier fees, and does not hold the sale price or shipping money.",
            "Provides manual vendor approval, manual payment confirmation, and dispute arbitration by the platform owner and team.",
            "Does not take a share of the sale price.",
          ],
        },
        {
          heading: "Who runs BidRoom",
          paragraphs: [
            "BidRoom is operated by Griffin, the company that built the platform.",
            "Legal entity, registration details and business address: FILL: legal-entity.",
          ],
        },
        {
          heading: "Where to find us",
          paragraphs: [
            "Official social media links: FILL: social-urls.",
            "For contact details, see the Contact page. Contact details are not yet published: FILL: contact.",
          ],
        },
      ],
    },
    contact: {
      slug: "contact",
      title: "Contact BidRoom",
      metaDescription:
        "How to contact BidRoom. Contact details are pending and will be published here once confirmed.",
      intro: [
        "This page will list the official ways to reach BidRoom for support with auctions, entry fees, orders, disputes and vendor accounts.",
      ],
      sections: [
        {
          heading: "Contact details",
          paragraphs: [
            "Official contact details have not been supplied yet. The placeholder below will be replaced once the owner confirms the email address and phone number.",
          ],
          contactPlaceholder: true,
        },
        {
          heading: "What to include",
          bullets: [
            "For entry-fee questions, include the transfer reference and the auction link.",
            "For order or delivery questions, include the order or auction details.",
            "For disputes, open the dispute from the auction or order page and include any relevant evidence.",
          ],
        },
      ],
    },
    terms: {
      slug: "terms",
      title: "Terms & Conditions",
      metaDescription: "BidRoom terms of use draft, pending client approval.",
      draftNotice,
      intro: [
        "These terms describe how BidRoom works while the platform's final legal wording is being prepared.",
      ],
      sections: [
        {
          heading: "Draft status",
          paragraphs: [
            "This page is a draft and is pending client approval. It has not yet had final legal review.",
            "Legal entity, registration details and business address: FILL: legal-entity.",
          ],
        },
        {
          heading: "Using BidRoom",
          bullets: [
            "BidRoom is an auction marketplace for new and used phones in Egypt. The platform owner is Griffin, the company that built BidRoom.",
            "You must provide accurate account information and keep your login details secure.",
            "You must not place bids you do not intend to pay or use the platform for unlawful activity.",
          ],
        },
        {
          heading: "Auctions and bids",
          bullets: [
            "Vendors set entry fees within platform owner limits and choose a payment arrangement per listing: prepaid transfer, cash on delivery, or either.",
            "A confirmed entry fee is required before bidding. Entry fees are non-refundable except when refunded automatically on vendor or platform cancellation or an upheld dispute.",
            "Bids cannot be retracted except when the platform owner cancels the auction. Vendors cannot bid on their own listings.",
            "A bid in the last 5 minutes extends the auction by 5 minutes, up to 30 minutes total.",
            "A reserve price is optional and is never disclosed. Buy Now is optional and disappears after the first bid.",
            "The winner has 48 hours from the auction end to complete the next step. If the winner does not pay, a second-chance offer goes to the runner-up; if that is not completed, the auction ends with no sale and the vendor may relist the item as a new auction.",
          ],
        },
        {
          heading: "Fees and Featured tiers",
          bullets: [
            "BidRoom collects entry fees and paid Featured-tier fees. Vendors set entry fees within platform owner limits, and 14% VAT is included.",
            "Featured slots are capped and assigned first-paid, first-shown, with a queue when slots are full.",
          ],
        },
        {
          heading: "Payment, shipping and disputes",
          bullets: [
            "The sale price and shipping money move directly between the buyer and the vendor, and BidRoom does not hold them.",
            "The vendor ships the item, and the buyer pays the shipping fee shown on the listing directly to the vendor.",
            "The platform owner and BidRoom team arbitrate disputes. If a dispute is upheld, the vendor must refund the buyer within the owner-set window, currently 7 days, and the winner's entry fee is refunded automatically.",
            "Bidders who repeatedly fail to pay have bidding blocked after the owner-set threshold, currently 2.",
          ],
        },
        {
          heading: "Changes",
          paragraphs: [
            "BidRoom may update these terms as the platform and legal review progress. Updated wording will replace this draft once approved.",
          ],
        },
      ],
    },
    privacy: {
      slug: "privacy",
      title: "Privacy Policy",
      metaDescription: "BidRoom privacy policy draft, pending client approval.",
      draftNotice,
      intro: [
        "This draft describes the personal data BidRoom handles and the cookies the storefront uses. Final wording is pending legal review.",
      ],
      sections: [
        {
          heading: "Draft status",
          paragraphs: [
            "This page is a draft and is pending client approval. Final wording is pending legal review.",
            "This draft does not claim that personal data is sold.",
            "Legal entity details and contact details for privacy requests: FILL: legal-entity.",
          ],
        },
        {
          heading: "Data we handle",
          bullets: [
            "Account details: name, email address, phone number and login credentials.",
            "Addresses used for orders and delivery.",
            "Orders and cart contents, including items added to the cart and order history.",
            "Bids, entry-fee records and payment transfer references.",
            "Dispute details and evidence submitted by buyers or vendors.",
            "Contact details revealed to the winner and vendor after an auction win.",
          ],
        },
        {
          heading: "Cookies we use",
          bullets: [
            `${COOKIE_NAMES.auth}: authentication cookie that keeps you signed in. It is HTTP-only, has SameSite=Lax, and lasts 7 days unless you sign out.`,
            `${COOKIE_NAMES.cart}: cart identifier that keeps your cart linked to your session. It is HTTP-only, has SameSite=Strict, and lasts 7 days.`,
            `${COOKIE_NAMES.cache}: cache-context identifier used by the storefront to separate cached catalogue and region data. It is set on dynamic routes and is not set on public content pages.`,
          ],
        },
        {
          heading: "How data is used",
          bullets: [
            "To create and manage accounts, process bids and entry fees, coordinate orders and delivery, and review disputes.",
            "To reveal contact details to the winner and vendor after a win, as described in the auction rules.",
            "To maintain cart state and cache storefront content.",
          ],
        },
        {
          heading: "Your choices",
          bullets: [
            "You can sign out to clear the authentication cookie, and manage or clear cart cookies in your browser.",
            "Contact details for privacy requests are not yet published: FILL: contact.",
            "This draft does not describe every legal right that may apply; those details await legal review.",
          ],
        },
      ],
    },
  }
}

const PAGES: Record<ContentLanguage, Record<ContentPageSlug, ContentPageCopy>> = {
  en: createPages("en"),
  ar: createPages("ar"),
}

export const getContentPage = (
  slug: ContentPageSlug,
  locale?: string | null
): ContentPageCopy => PAGES[getContentLanguage(locale)][slug]

export const getContentPageMetadata = (
  slug: ContentPageSlug,
  locale?: string | null
) => {
  const copy = getContentPage(slug, locale)
  const language = getContentLanguage(locale)
  return {
    title: copy.title,
    description: copy.metaDescription,
    isDraft: isDraftContentPage(slug),
    draftNotice:
      language === "ar" ? CONTENT_DRAFT_NOTICE.ar : CONTENT_DRAFT_NOTICE.en,
  }
}
