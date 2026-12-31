const links = {
  customerServices: [
    { label: "How It Works", path: "/how-it-works" },
    { label: "Fees", path: "/fees" },
    { label: "Payment", path: "/payment" },
    { label: "Delivery", path: "/delivery" },
    { label: "Returns & Disputes", path: "/returns-disputes" },
    { label: "FAQs", path: "/faq" },
    { label: "Track Order", path: "/user/orders" },
  ],
  about: [
    { label: "Sell on BidRoom", path: "/sell" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" },
    { label: "Terms", path: "/terms" },
    { label: "Privacy", path: "/privacy" },
  ],
} as const

export type FooterLinkLabel =
  | (typeof links.customerServices)[number]["label"]
  | (typeof links.about)[number]["label"]

export default links
