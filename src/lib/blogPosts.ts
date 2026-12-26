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
};

export const blogConfig = {
  title: "Blog",
  seoTitle: "Blog – Software Development Insights",
  description: `Articles on software development, mobile apps, web development and technology for businesses in the UAE, Saudi Arabia and Pakistan, by the ${siteConfig.name} team.`,
};

export const blogPosts: BlogPost[] = [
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
