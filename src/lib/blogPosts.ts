import { siteConfig } from "@/lib/data";

export type BlogPost = {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  publishedAt: string;
  updatedAt: string;
  author: { name: string; url?: string };
  image: string;
  imageAlt: string;
  readingTime: string;
  excerpt: string;
  tags: string[];
  content: BlogSection[];
  faqs?: { question: string; answer: string }[];
};

export type BlogTable = {
  headers: string[];
  rows: string[][];
};

export type BlogSection = {
  heading: string;
  body: string[];
  table?: BlogTable;
  /** Related pages (start with "/") or external sources, shown as a list under the section. */
  links?: { label: string; href: string }[];
};

export const blogConfig = {
  title: "Blog",
  seoTitle: "Blog – Software Development Insights",
  description: `Articles on software development, mobile apps, web development and technology for businesses in the UAE, Saudi Arabia and Pakistan, by the ${siteConfig.name} team.`,
};

export const blogPosts: BlogPost[] = [
  {
    slug: "zatca-e-invoicing-pos-billing-software",
    title: "ZATCA E-Invoicing: What Your POS or Billing Software Must Support",
    seoTitle: "ZATCA E-Invoicing: POS Software Rules",
    metaDescription:
      "What ZATCA e-invoicing requires from POS and billing software in Saudi Arabia: XML invoices, QR codes, clearance, 24-hour reporting and the Wave 25 deadline.",
    publishedAt: "2026-12-29",
    updatedAt: "2026-12-29",
    author: { name: "Muhammad Subhan" },
    image: "/assets/illustrations/software-development.png",
    imageAlt: "Software development illustration",
    readingTime: "9 min read",
    excerpt:
      "If your shop or company charges VAT in Saudi Arabia, your POS or billing software has to follow ZATCA's e-invoicing rules. This guide explains, in plain language, what the software must do, what it must never allow, and what to ask a supplier before you pay.",
    tags: ["zatca", "saudi arabia", "e-invoicing", "pos software", "billing software"],
    content: [
      {
        heading: "What must POS or billing software support for ZATCA e-invoicing?",
        body: [
          "For ZATCA's integration phase, POS or billing software must create each invoice as structured XML, add a unique ID, a counter, a hash and a QR code, and connect to the Fatoora platform by API. Business invoices are cleared before the buyer gets them. Consumer invoices are reported within 24 hours. Issued invoices can't be edited or deleted.",
          "A scanned paper invoice does not count as an electronic invoice, and neither does a photo. The data itself has to be created and stored in a structured format by software that meets the rules.",
          "We wrote this guide from ZATCA's published resolution and guidelines, which are linked at the end. It is general information for business owners, not tax advice. Your accountant or ZATCA should confirm what applies to you.",
        ],
      },
      {
        heading: "Who has to comply, and by when?",
        body: [
          "The rules apply to taxable persons resident in Saudi Arabia, and to anyone who issues tax invoices on their behalf. Phase 1 has applied since 4 December 2021. Phase 2 began on 1 January 2023 and reaches businesses in waves. Wave 25 covers VAT-liable revenue above SAR 187,500 and must integrate by 1 February 2027.",
          "ZATCA announced Wave 25 on 24 July 2026. It includes taxpayers whose revenue subject to VAT was above SAR 187,500 in 2022, 2023, 2024 or 2025. That is a low threshold, so many small shops, salons, workshops and restaurants are now included.",
          "ZATCA says it notifies taxpayers directly, at least six months before their integration date, through the email and mobile number registered with it. Check that those contact details are current. If you think you are in a wave but have no notice, ask ZATCA or your accountant instead of waiting.",
          "Until your own integration date arrives, you still have to follow the Phase 1 rules. You can also move to Phase 2 early if you want to.",
        ],
      },
      {
        heading: "What is the difference between Phase 1 and Phase 2?",
        body: [
          "Phase 1, the generation phase, is about creating and keeping invoices electronically with the right fields. Phase 2, the integration phase, connects your software to ZATCA's Fatoora platform, so invoices are checked or reported as you trade. Phase 2 also adds technical security such as unique IDs, hashes and cryptographic stamps.",
        ],
        table: {
          headers: ["Requirement", "Phase 1 (generation)", "Phase 2 (integration)"],
          rows: [
            ["Started", "4 December 2021", "1 January 2023, in waves"],
            ["Invoice format", "Created and stored electronically", "XML, or PDF/A-3 with the XML embedded"],
            ["QR code on consumer invoices", "Yes, 5 fields", "Yes, 9 fields"],
            ["Unique ID (UUID), counter and hash", "Not required", "Required on every invoice and note"],
            ["Cryptographic stamp", "Not required", "Required"],
            ["Connection to Fatoora", "Not required", "Required, by API"],
          ],
        },
      },
      {
        heading: "What is the difference between clearance and reporting?",
        body: [
          "Clearance is for standard tax invoices, usually sold business to business. The software sends the invoice to ZATCA first, and the buyer receives it only after approval. Reporting is for simplified invoices, usually sold to consumers. The customer gets the invoice immediately, and the software sends it to ZATCA within 24 hours.",
          "This difference shapes how the software should be built. A shop till can't make a walk-in customer wait for a server, so it prints first and reports afterwards. A wholesaler's billing system has to send the invoice, wait for the answer, and only then share it with the buyer.",
          "Many businesses need both. A fabric shop may sell to walk-in customers all day and also invoice a hotel or a uniform supplier. If that sounds like you, make sure the software handles both invoice types, and that staff can pick the right one easily.",
        ],
        table: {
          headers: ["", "Standard tax invoice", "Simplified tax invoice"],
          rows: [
            ["Typical sale", "Business to business or government", "Business to consumer"],
            ["Process", "Clearance", "Reporting"],
            ["When ZATCA gets it", "Before the buyer does", "Within 24 hours of issue"],
            ["Who applies the stamp", "ZATCA", "Your software"],
            ["What the buyer receives", "XML, or PDF/A-3 with the XML embedded", "Printed copy, or electronic if both sides agree"],
          ],
        },
      },
      {
        heading: "What does the QR code need to contain?",
        body: [
          "In Phase 1, the QR code on a simplified invoice holds five fields: seller name, VAT registration number, date and time, total with VAT, and VAT amount. Phase 2 adds the invoice hash, the digital signature, the public key and, on simplified invoices, ZATCA's signature for the stamp. That makes nine fields in total.",
          "For standard invoices in Phase 2, ZATCA completes the QR code during clearance, and your software prints the version it gets back.",
          "This is a common trap with older systems. A receipt can show a QR code that scans correctly and still only meet Phase 1. The code alone doesn't prove that the software is ready for integration.",
        ],
      },
      {
        heading: "What must the software never allow?",
        body: [
          "ZATCA publishes a list of prohibited functions. The software must not allow anonymous access, default passwords, editing or deleting issued invoices, changing logs, resetting the invoice counter, running more than one invoice sequence on a unit at once, changing the time on invoices, or exporting the private stamping key. Having any of these enabled makes the software non-compliant.",
          "The rule that surprises shop owners most is the one on editing. If a cashier makes a mistake, nobody can open the invoice and fix it. The correct way is to issue a credit note that refers to the original invoice, then issue a new invoice. Returns and refunds work the same way, with a credit note against the original sale.",
          "So look closely at how a system handles refunds. If the demo shows a Delete invoice button, or an admin who can change yesterday's total, that is a serious warning sign.",
        ],
      },
      {
        heading: "What happens if the internet goes down?",
        body: [
          "The software has to keep working offline. It should save invoices locally, put them in a queue, and send them when the connection returns. For consumer sales you still have 24 hours to report. If you can't report in time, ZATCA's guidelines say to notify it through the form on its website, then report once you are back online.",
          "Business invoices are harder, because they need clearance first. In an outage, the guidelines describe notifying ZATCA, sharing the uncleared invoice, keeping records of the sale, and clearing the invoice as soon as the connection is back. An uncleared invoice can't be used by the buyer to deduct VAT, so this should be a rare exception.",
          "Ask for a log that shows every attempt to send an invoice. ZATCA's guidelines tell taxpayers to keep evidence that they tried.",
        ],
      },
      {
        heading: "How do you connect a POS to the Fatoora platform?",
        body: [
          "You log in to the Fatoora portal with your ZATCA taxpayer account, request a one-time code (OTP) for each device or system, and enter it in your software. The software then receives its own certificate, called a Cryptographic Stamp Identifier or CSID. After that, it can stamp invoices and send them to ZATCA.",
          "Every device that issues invoices under your VAT number has to be registered. A shop with three tills that each create their own invoices has three to set up. A system where all tills issue invoices through one central server may be arranged differently, so ask your supplier how many units you'll have.",
          "ZATCA also provides a sandbox and a validator for developers. Invoices should be tested there before the software goes live in your shop, including credit notes, discounts, zero-rated items and mixed baskets.",
        ],
      },
      {
        heading: "What should you ask a software supplier?",
        body: [
          "Ask the supplier to show you a real test, not just say \"ZATCA ready\". You want to see a simplified invoice reported, a standard invoice cleared, a refund made with a credit note, and a sale completed with the internet turned off. These four demos tell you more than any brochure.",
          "Then use this checklist when you compare systems.",
        ],
        table: {
          headers: ["Question to ask", "Good answer"],
          rows: [
            ["Is it Phase 1 or Phase 2 ready?", "Phase 2, with a test invoice accepted by ZATCA's sandbox"],
            ["Can it issue both invoice types?", "Yes, standard and simplified, with credit and debit notes for both"],
            ["Can anyone edit or delete an issued invoice?", "No, corrections are made with notes"],
            ["What happens offline?", "Sales continue, and invoices queue and send automatically"],
            ["How do I see rejected invoices?", "A clear list with the reason and what to fix"],
            ["Are invoices in Arabic?", "Yes, with English added if you want it"],
            ["Can I export my invoices?", "Yes, the XML files, for storage outside the system"],
            ["Who updates it if ZATCA changes the rules?", "A named party, with the cost written in the contract"],
          ],
        },
      },
      {
        heading: "Should you update your current system or replace it?",
        body: [
          "Update your current system if the supplier can show working Phase 2 integration and the software already suits how you sell. ZATCA allows you to keep the same solution from Phase 1, as long as it is updated. Replace it if the supplier has stopped updating it, or if it lets staff edit and delete invoices.",
          "There is also a middle option. If your own custom system runs the business well, an integration can be added that takes its sales data, creates the XML and talks to Fatoora. This works when the existing data is clean: correct VAT numbers, addresses, item prices and tax categories.",
          "If you only need a standard till and simple invoices, a ready-made product that already works with Fatoora is often quicker and cheaper than custom software. Custom work makes sense when your process is unusual, such as made-to-measure orders with deposits, or when several systems need to share the same data.",
        ],
        links: [
          { label: "Custom software development", href: "/services/custom-software-development" },
          { label: "POS software for tailors", href: "/solutions/pos-software-for-tailors" },
          { label: "Software for businesses in Saudi Arabia", href: "/saudi-arabia" },
          { label: "Pricing and budget guide", href: "/pricing" },
        ],
      },
      {
        heading: "Official ZATCA sources",
        body: [
          "The rules in this article come from the ZATCA pages below, checked on 29 December 2026. ZATCA can change its requirements, and the Arabic version of the resolution is the official one, so check the current documents before you make a decision.",
        ],
        links: [
          {
            label: "ZATCA: Wave 25 announcement",
            href: "https://zatca.gov.sa/en/MediaCenter/News/Pages/Wave25-E-invoicing.aspx",
          },
          {
            label: "ZATCA: E-Invoicing Implementation Resolution (PDF)",
            href: "https://zatca.gov.sa/en/E-Invoicing/Introduction/LawsAndRegulations/Documents/E-Invoicing%20Implementation%20Resolution_EN.pdf",
          },
          {
            label: "ZATCA: Detailed Guidelines for E-Invoicing (PDF)",
            href: "https://zatca.gov.sa/en/E-Invoicing/Introduction/Guidelines/Documents/E-Invoicing_Detailed__Guideline.pdf",
          },
          {
            label: "ZATCA: Roll-out phases",
            href: "https://zatca.gov.sa/en/E-Invoicing/Introduction/Pages/Roll-out-phases.aspx",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Does ZATCA e-invoicing apply to small shops?",
        answer:
          "Yes, if the shop is a taxable person resident in Saudi Arabia that has to issue tax invoices. Phase 1 already applies. For Phase 2, Wave 25 covers businesses with VAT-liable revenue above SAR 187,500 in 2022, 2023, 2024 or 2025, with integration due by 1 February 2027.",
      },
      {
        question: "Is a PDF invoice enough for ZATCA?",
        answer:
          "A normal PDF is not enough in Phase 2. The invoice must be XML, or a PDF/A-3 file with the XML embedded inside it. Invoices are always sent to ZATCA as XML.",
      },
      {
        question: "Do invoices have to be in Arabic?",
        answer:
          "Yes. The information people can read on the invoice must be in Arabic. You can add English or another language next to it.",
      },
      {
        question: "Can I cancel an invoice after it is issued?",
        answer:
          "No. An issued invoice can't be cancelled, edited or deleted. You correct it with a credit note that refers to the original invoice, then issue a new invoice if one is needed.",
      },
      {
        question: "Does every cash register need to be registered with ZATCA?",
        answer:
          "Every device that issues invoices under your VAT number should be registered on the Fatoora portal. If your tills send sales to one central system that issues the invoices, ask your supplier how that setup should be registered.",
      },
      {
        question: "Can CoreSolutionLabz build POS or billing software for a Saudi business?",
        answer:
          "Yes. We build custom POS and billing software and plan for ZATCA requirements from the start. Connecting to the Fatoora platform is separate work that we scope, test and quote with you in writing before anything begins.",
      },
    ],
  },
  {
    slug: "mobile-app-cost-uae",
    title: "How Much Does a Mobile App Cost in the UAE?",
    seoTitle: "How Much Does a Mobile App Cost in the UAE? (2027)",
    metaDescription:
      "Mobile app development costs in the UAE range from under USD 1,500 for a simple app to above USD 4,000 for complex platforms. See a full breakdown by app type, what changes the price, and how to get a realistic quote.",
    publishedAt: "2026-12-26",
    updatedAt: "2026-12-26",
    author: { name: "Muhammad Subhan" },
    image: "/assets/illustrations/mobile-app.png",
    imageAlt: "Mobile app development illustration",
    readingTime: "7 min read",
    excerpt:
      "A mobile app for a UAE business typically costs USD 1,500 to 4,000 for an MVP. This guide breaks down costs by app type, explains what moves the price up or down, and covers Gulf-specific factors like Arabic RTL and local payment gateways.",
    tags: ["mobile apps", "uae", "cost guide", "flutter", "app development"],
    content: [
      {
        heading: "How much does a mobile app cost in the UAE?",
        body: [
          "A mobile app for a UAE business typically costs USD 1,500 to 4,000 for an MVP (minimum viable product) with an admin panel, when built by an experienced team based in Pakistan. Simple apps with fewer screens can cost less. Apps with payments, real-time tracking, maps and several user types are quoted separately, usually above USD 4,000. These are starting ranges, not fixed prices, and every quote is open to discussion.",
          "Those figures cover design, development, testing, app store publishing and a web-based admin panel. They are well below the rates charged by agencies in Dubai or Abu Dhabi, because the development work happens in Pakistan while project management and communication happen in your time zone.",
          "The rest of this article explains what determines where your app falls in that range, how Gulf-specific requirements affect the price, and what to expect when you ask for a quote.",
        ],
      },
      {
        heading: "Mobile app cost breakdown by type",
        body: [
          "The table below shows typical cost ranges for different kinds of mobile apps, based on the budget bands we quote for UAE, Saudi and Pakistani businesses. Every project is different, so treat these as a starting point for your own conversation with a development team.",
        ],
        table: {
          headers: ["App type", "Typical cost (USD)", "Timeline", "Examples"],
          rows: [
            [
              "Simple app (3–5 screens)",
              "Under 1,500",
              "4–6 weeks",
              "Business directory, event listing, company info app",
            ],
            [
              "MVP app with admin panel",
              "1,500–4,000",
              "8–14 weeks",
              "Customer ordering app, booking system, loyalty programme",
            ],
            [
              "Feature-rich app",
              "Above 4,000 (custom quote)",
              "14–20+ weeks",
              "App with payments, maps, chat, multiple user types, real-time tracking",
            ],
          ],
        },
      },
      {
        heading: "What makes a mobile app cost more or less",
        body: [
          "Several factors move a mobile app quote between the budget bands above. Understanding them helps you make trade-offs early and avoid surprises later.",
          "Number of screens and features: A 5-screen app costs less than a 20-screen platform. Every screen needs design, development, testing and integration with the backend. If you can launch with fewer screens and add features after launch, you reduce the upfront cost.",
          "User types and permissions: An app with one user type (the customer) is simpler than one with admin, manager, delivery driver and customer roles, each with different dashboards and permissions. More roles means more screens, more business logic and more testing.",
          "Third-party integrations: Connecting to payment gateways, accounting tools, WhatsApp, courier APIs, government systems or mapping services adds development and testing time. Each integration has its own documentation, rate limits and edge cases.",
          "Design complexity: A standard mobile UI with common patterns costs less than a heavily custom design with animations, transitions and brand-specific components. If you have an existing brand guide, it speeds up design; if design needs to be created from scratch, it takes longer.",
          "Backend complexity: Some apps need a simple content management backend. Others need real-time data sync, push notifications with segmentation, analytics dashboards, file storage or machine learning features. The more the backend does, the more it costs.",
        ],
      },
      {
        heading: "Gulf-specific features that affect the price",
        body: [
          "Building an app for the UAE, Saudi Arabia or Qatar involves requirements you would not have in a Western market. These are common and our team handles them regularly, but they do affect the scope and cost.",
          "Arabic and English bilingual support: If your users expect Arabic, the app needs right-to-left (RTL) layouts with mirrored navigation, bilingual content management and Arabic typography. This effectively means every screen is designed and built twice. Expect this to add 20 to 40 percent to the design and front-end development cost.",
          "Local payment gateways: UAE users expect to pay with Apple Pay, credit cards through local acquirers, and increasingly with buy-now-pay-later services. Integrating a payment provider that supports AED transactions and complies with UAE regulations takes more work than a simple Stripe setup.",
          "Gulf phone number login: Many Gulf users prefer logging in with their phone number and an OTP rather than email and password. This requires SMS gateway integration and handles country codes for the UAE (+971), Saudi Arabia (+966) and other GCC countries.",
          "These features are well understood by teams experienced in the Gulf market. When you ask for a quote, mention your target countries and languages upfront so the team can scope them from the start rather than adding them later.",
        ],
      },
      {
        heading: "How cross-platform development keeps costs down",
        body: [
          "Most business apps today are built with a cross-platform framework like Flutter or React Native, which means one codebase runs on both iOS and Android. This is significantly cheaper than building two separate native apps.",
          "Flutter is what we usually recommend for business apps in the Gulf. It produces consistent designs on both platforms, performs well, and supports Arabic RTL layouts out of the box. React Native is a good choice when your team already uses React on the web and wants to share code between the app and a web dashboard.",
          "Cross-platform development typically costs 30 to 40 percent less than building two native apps separately, and maintenance is simpler because updates only need to be made once. The trade-off is that some very hardware-specific features (like advanced camera processing or AR) may need native code, but this applies to very few business apps.",
        ],
      },
      {
        heading: "What is included in a mobile app quote",
        body: [
          "A complete mobile app quote should cover more than just coding. Here is what our quotes include so you know what to expect and can compare like-for-like across agencies.",
          "Discovery and planning: A free discovery call where we understand your business, users and goals, followed by a written feature list and user flows agreed before any design work starts.",
          "UI/UX design: Clickable prototypes you can test on your phone before development begins. If the app needs bilingual Arabic and English layouts, both are designed.",
          "Development: The app itself (iOS and Android from one codebase), the backend APIs and database, and a web-based admin panel to manage users, content and orders.",
          "Testing: Testing on real devices, plus test builds sent to your phone every sprint so you can try features as they are built.",
          "App store publishing: Setting up developer accounts, preparing store listings and screenshots, filling in privacy forms, and submitting to the App Store and Google Play under your own business accounts.",
          "Handover: Source code, documentation and store account access handed to you. You own everything.",
          "Post-launch support: 30 days of bug fixes included. After that, optional monthly support plans or pay-as-you-go changes.",
        ],
      },
      {
        heading: "Ongoing costs after launch",
        body: [
          "The development cost is not the only expense. Plan for these ongoing costs after your app goes live.",
          "Hosting and infrastructure: Cloud hosting for the backend and database, usually USD 20 to 200 per month depending on traffic and storage. This is listed separately in the quote.",
          "App store fees: Apple charges USD 99 per year for a developer account. Google charges a one-time USD 25. Both take a commission on in-app purchases.",
          "Maintenance and updates: Plan for roughly 15 to 20 percent of the original build cost per year for OS compatibility updates, security patches, small improvements and new features. We offer monthly support plans or pay-as-you-go changes.",
          "Third-party services: Payment gateway fees, SMS costs for OTP login, push notification services and any other APIs your app uses. These vary by provider and usage.",
        ],
      },
      {
        heading: "How to get a realistic quote for your app",
        body: [
          "The more clearly you describe what your app needs to do, the more accurate the quote will be. You do not need a detailed specification, but it helps to have answers to these questions before your discovery call.",
          "Who will use the app? Customers, staff, or both? How many different user types will there be?",
          "What are the three to five most important things users need to do in the app?",
          "Does the app need to work in Arabic and English, or English only?",
          "Does the app need to accept payments? If so, in which currencies?",
          "Does the app need to integrate with any existing systems (accounting software, a website, a CRM)?",
          "What is your target launch date and budget range?",
          "With these answers, a development team can give you a written quote with a scope, milestone plan and timeline. The price is agreed before any work starts, and changes to scope during the project are quoted separately.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is it cheaper to build a mobile app in Pakistan than in Dubai?",
        answer:
          "Yes. Senior developers in Pakistan charge significantly less than agencies in Dubai or Abu Dhabi, which is why an MVP that might cost USD 15,000 to 30,000 with a UAE agency typically costs USD 1,500 to 4,000 with an experienced Pakistani team. The quality of code and design is comparable because the same frameworks, tools and processes are used. Communication happens in your time zone and you get the same deliverables: source code, store accounts and documentation.",
      },
      {
        question: "How long does it take to build a mobile app?",
        answer:
          "A simple app with 3 to 5 screens typically takes 4 to 6 weeks. An MVP with an admin panel takes 8 to 14 weeks. Feature-rich apps with payments, tracking and multiple user types take longer and are scoped individually. The quote includes a milestone plan with a timeline so you know what to expect.",
      },
      {
        question: "Should I build for iOS, Android, or both?",
        answer:
          "In the UAE, both platforms have significant market share, so most businesses build for both. Using a cross-platform framework like Flutter means one development effort covers iOS and Android, which keeps the cost close to building for one platform alone.",
      },
      {
        question: "Can I add Arabic language support later?",
        answer:
          "You can, but it is cheaper and cleaner to include Arabic from the start. Retrofitting right-to-left layouts after the app is built often means redesigning every screen, which can cost nearly as much as building them bilingual in the first place. If Arabic is in your plans, tell the team at the start.",
      },
      {
        question: "What payment gateways work in the UAE?",
        answer:
          "Common payment gateways for UAE apps include providers that support AED transactions, Apple Pay, credit and debit cards, and buy-now-pay-later services. The right choice depends on your business type, transaction volume and whether you sell physical goods or services. Your development team can recommend options during the discovery call.",
      },
      {
        question: "Do I own the source code after the project?",
        answer:
          "Yes. At handover you receive the full source code, app store accounts, documentation and everything else needed to run, update or hand the app to another team. You own it all.",
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
