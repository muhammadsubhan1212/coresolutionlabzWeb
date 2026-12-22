export type MarketPage = {
  slug: string;
  country: string;
  countryCode: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  currency: string;
  budgetBands: { band: string; local: string; typical: string }[];
  sections: { heading: string; body: string[] }[];
  faqs: { question: string; answer: string }[];
  whatsappMessage: string;
};

export const marketPages: MarketPage[] = [
  {
    slug: "uae",
    country: "the UAE",
    countryCode: "AE",
    seoTitle: "Software Development Company for UAE Businesses",
    metaDescription:
      "Custom software, websites and mobile apps for businesses in Dubai, Abu Dhabi and across the UAE. AED budgets, VAT-ready invoicing, Arabic RTL builds.",
    h1: "Software, Website and App Development for UAE Businesses",
    intro:
      "CoreSolutionLabz builds custom software, websites, online stores and mobile apps for small and mid-sized businesses in Dubai, Abu Dhabi, Sharjah and the rest of the UAE. Our engineers work from Karachi, one hour ahead of UAE time, so you get a team on your working hours at a fraction of typical Dubai agency rates, with a written quote in AED before any work starts.",
    currency: "AED",
    budgetBands: [
      { band: "Under USD 500", local: "Under about AED 1,850", typical: "Landing page, small business website" },
      { band: "USD 500 to 1,500", local: "About AED 1,850 to 5,500", typical: "Business website, Shopify store, single automation" },
      { band: "USD 1,500 to 4,000", local: "About AED 5,500 to 14,700", typical: "Mobile app MVP, custom management system" },
      { band: "Above USD 4,000 (custom quote)", local: "Above about AED 14,700", typical: "Multi-user platforms, apps with payments and integrations" },
    ],
    sections: [
      {
        heading: "Working with a team on UAE hours",
        body: [
          "The UAE runs on Gulf Standard Time (UTC+4) and Pakistan on UTC+5, so our working day overlaps almost completely with yours. Calls, demos and WhatsApp replies happen during UAE business hours, Monday to Friday.",
          "Every project has a named lead engineer, a shared progress board and a weekly update, so you always know what was done and what comes next.",
        ],
      },
      {
        heading: "Built for how UAE customers buy",
        body: [
          "UAE customers expect a fast mobile experience, WhatsApp contact on every page and, for many audiences, an Arabic version. We build bilingual Arabic and English websites and apps with proper right-to-left layouts, not machine-flipped English pages.",
          "For online stores and booking systems we integrate the payment options UAE customers use, such as card payments through a local gateway, Apple Pay and buy-now-pay-later providers, and cash on delivery where it makes sense.",
        ],
      },
      {
        heading: "VAT and e-invoicing ready",
        body: [
          "UAE VAT is 5 percent, and invoices from VAT-registered businesses must show the correct TRN and tax breakdown. Billing, POS and e-commerce systems we build produce VAT-compliant invoices and reports your accountant can use directly.",
          "The UAE is rolling out mandatory e-invoicing in phases. If you are planning new billing software, we design it so it can connect to an accredited e-invoicing service provider when your business falls in scope.",
        ],
      },
      {
        heading: "Ownership and contracts",
        body: [
          "You own the source code, designs, domains and hosting accounts once the project is paid for. Contracts are written in plain English with milestones, acceptance criteria and payment linked to delivery, and we can invoice in AED or USD.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does a mobile app cost in the UAE?",
        answer:
          "A mobile app MVP with an admin panel usually costs USD 1,500 to 4,000, about AED 5,500 to 14,700, built by our team in Pakistan. Simpler apps can cost less, and apps with payments, live tracking or several user types get a custom quote. These are starting ranges, not fixed prices. Bigger or more complex work, like enterprise systems or projects with many integrations, is quoted separately, and every price is open to discussion.",
      },
      {
        question: "Is it cheaper to hire developers in Pakistan than in Dubai?",
        answer:
          "Usually yes. Senior developer rates in Pakistan are a fraction of Dubai rates, and the one-hour time difference keeps communication easy. What matters is that the team works with clear scope, weekly demos and code ownership, which is how we run every project.",
      },
      {
        question: "Can you build an Arabic version of my website or app?",
        answer:
          "Yes. We build Arabic and English versions with right-to-left layouts, Arabic fonts and hreflang tags so Google shows the right language to each visitor.",
      },
      {
        question: "Do you meet clients in the UAE?",
        answer:
          "Most of our UAE work runs over video calls and WhatsApp, which keeps costs down. Discovery calls, demos and handovers all happen online during UAE working hours.",
      },
    ],
    whatsappMessage: "Hi, I'm a business in the UAE and I'd like to discuss a software project.",
  },
  {
    slug: "saudi-arabia",
    country: "Saudi Arabia",
    countryCode: "SA",
    seoTitle: "Software Company for Saudi Arabia Businesses",
    metaDescription:
      "Custom software, POS, websites and mobile apps for businesses in Riyadh, Jeddah and across Saudi Arabia. SAR budgets, ZATCA-ready invoicing, Arabic-first.",
    h1: "Software, Website and App Development for Saudi Businesses",
    intro:
      "CoreSolutionLabz builds custom software, POS and billing systems, websites and mobile apps for small and mid-sized businesses in Riyadh, Jeddah, Dammam and across Saudi Arabia. We design Arabic-first interfaces, plan for ZATCA e-invoicing in any billing software, and give you a written quote in SAR before work starts.",
    currency: "SAR",
    budgetBands: [
      { band: "Under USD 500", local: "Under SAR 1,875", typical: "Landing page, small business website" },
      { band: "USD 500 to 1,500", local: "SAR 1,875 to 5,625", typical: "Business website, online store, single automation" },
      { band: "USD 1,500 to 4,000", local: "SAR 5,625 to 15,000", typical: "Mobile app MVP, POS or management system" },
      { band: "Above USD 4,000 (custom quote)", local: "Above SAR 15,000", typical: "Multi-user platforms, apps with payments and integrations" },
    ],
    sections: [
      {
        heading: "ZATCA e-invoicing in POS and billing software",
        body: [
          "Saudi Arabia's e-invoicing system, known as Fatoora and run by ZATCA, requires VAT-registered businesses to issue electronic invoices from compliant software. The integration phase is being rolled out to businesses in waves, and simplified invoices need a QR code.",
          "When we build POS, billing or ERP-style systems for Saudi clients, we plan for these requirements from the start: structured invoice data, QR codes on simplified invoices, VAT at 15 percent, and the integration path your business will need when its wave is announced.",
        ],
      },
      {
        heading: "Arabic-first, not translated",
        body: [
          "Many Saudi customers use apps and websites in Arabic first. We design right-to-left interfaces from the first wireframe, with Arabic typography, mirrored navigation and correct handling of mixed Arabic and English text.",
        ],
      },
      {
        heading: "Payments Saudi customers trust",
        body: [
          "Online stores and apps for Saudi Arabia need mada debit cards, Apple Pay and often buy-now-pay-later options. We integrate these through local payment gateways and set up SAR pricing, VAT-inclusive totals and Arabic receipts.",
        ],
      },
      {
        heading: "Time zones and communication",
        body: [
          "Saudi Arabia is on UTC+3 and Pakistan on UTC+5, so our day starts two hours before yours and overlaps with your full working day. The Saudi weekend is Friday and Saturday, and we schedule demos and releases around it.",
        ],
      },
    ],
    faqs: [
      {
        question: "What does ZATCA e-invoicing require from a POS or billing system?",
        answer:
          "The software must generate structured electronic invoices, include a QR code on simplified (B2C) invoices, store invoices securely and, in the integration phase, connect to ZATCA's Fatoora platform. Your accountant or ZATCA's official guidance should confirm which wave applies to your business.",
      },
      {
        question: "How much does a business website cost in Saudi Arabia?",
        answer:
          "A business website usually costs USD 300 to 1,200, about SAR 1,125 to 4,500, depending on pages and design. A bilingual Arabic and English site costs more because every page is built in both languages.",
      },
      {
        question: "Can you build a POS system for a retail or tailoring shop in Saudi Arabia?",
        answer:
          "Yes. We build POS and shop management software with Arabic receipts, VAT, customer records and, for tailoring shops, measurements and order tracking, designed with ZATCA e-invoicing in mind.",
      },
    ],
    whatsappMessage: "Hi, I'm a business in Saudi Arabia and I'd like to discuss a software project.",
  },
];

export function getMarketPage(slug: string) {
  return marketPages.find((m) => m.slug === slug);
}
