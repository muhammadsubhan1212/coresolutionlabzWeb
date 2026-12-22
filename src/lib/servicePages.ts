export type ServiceFAQ = { question: string; answer: string };

export type ServicePage = {
  slug: string;
  name: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  forWho: string[];
  offerings: { title: string; text: string }[];
  deliverables: string[];
  timeline: string;
  tools: string[];
  gulfNote: string;
  faqs: ServiceFAQ[];
  related: string[];
  whatsappMessage: string;
};

export const servicePages: ServicePage[] = [
  {
    slug: "custom-software-development",
    name: "Custom Software Development",
    seoTitle: "Custom Software Development Services",
    metaDescription:
      "Custom software development for SMEs in the UAE, Saudi Arabia and Pakistan: management systems, POS, portals and integrations, with a fixed quote first.",
    h1: "Custom Software Development for Growing Businesses",
    intro:
      "CoreSolutionLabz builds custom software for small and mid-sized businesses that have outgrown spreadsheets, WhatsApp groups and off-the-shelf tools. We design and develop management systems, POS and billing software, customer portals and internal dashboards around the way your team already works, then hand over the source code to you.",
    forWho: [
      "Businesses running orders, stock or staff on spreadsheets and paper",
      "Shops and service businesses that need a POS or billing system built for their trade",
      "Companies whose current software does not fit their workflow or cannot be changed",
      "Founders who need a web platform or SaaS product built from scratch",
    ],
    offerings: [
      {
        title: "Business management systems",
        text: "Orders, customers, inventory, staff, invoices and reports in one system that your team can use from a browser or phone, with roles and permissions for each user.",
      },
      {
        title: "POS and billing software",
        text: "Point-of-sale and invoicing software for retail, tailoring, restaurants and service shops, with receipts, measurements or job cards, and reports the owner can read on a phone.",
      },
      {
        title: "Customer and supplier portals",
        text: "Secure portals where your customers track orders, download invoices and raise requests, so your team answers fewer status questions on the phone.",
      },
      {
        title: "Integrations and APIs",
        text: "Connecting your software to payment gateways, accounting tools, WhatsApp, email, courier services and other systems through APIs and webhooks.",
      },
    ],
    deliverables: [
      "Written scope, user roles and screens agreed before development",
      "Clickable design prototype for approval",
      "Working software released in milestones you can test",
      "Source code repository, admin access and documentation",
      "Training session for your team and 30 days of post-launch fixes",
    ],
    timeline:
      "A focused system with 5 to 10 screens usually takes 6 to 10 weeks. Larger platforms with several user types and integrations take 10 to 16 weeks. You get a timeline with milestones in the quote.",
    tools: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "MySQL", "REST APIs"],
    gulfNote:
      "For businesses in Saudi Arabia we plan for ZATCA e-invoicing requirements in billing and POS software, and for UAE businesses we build VAT-ready invoices. Interfaces can be bilingual Arabic and English with right-to-left layouts.",
    faqs: [
      {
        question: "Is custom software better than an off-the-shelf ERP for a small business?",
        answer:
          "Custom software is better when your workflow is specific to your trade and ready-made tools force your team into workarounds. An off-the-shelf ERP is better when your processes are standard and you need it running this month. We often recommend starting with a small custom system for the part of the business that hurts most.",
      },
      {
        question: "How much does custom software cost?",
        answer:
          "Most custom systems start from about USD 1,500, and smaller tools can cost less. The price depends on the number of screens, user roles and integrations, and larger systems get a custom quote. These are starting ranges, not fixed prices. Bigger or more complex work, like enterprise systems or projects with many integrations, is quoted separately, and every price is open to discussion.",
      },
      {
        question: "Can you move our data from spreadsheets into the new system?",
        answer:
          "Yes. We clean and import your existing spreadsheet or database data as part of the project, test it with your team, and keep the old files untouched until you are happy with the new system.",
      },
      {
        question: "Who owns the software after it is built?",
        answer:
          "Your business owns the source code, the database and all accounts once the project is paid for. We hand over the repository and documentation so you are never locked in to us.",
      },
    ],
    related: ["business-automation", "web-development", "ui-ux-design"],
    whatsappMessage: "Hi, I'm interested in custom software development for my business.",
  },
  {
    slug: "web-development",
    name: "Website Development",
    seoTitle: "Website Development Company for Businesses",
    metaDescription:
      "Fast, mobile-first business websites built with Next.js or WordPress for companies in the UAE, Saudi Arabia and Pakistan. SEO-ready from day one.",
    h1: "Website Development That Brings In Enquiries",
    intro:
      "CoreSolutionLabz designs and develops business websites that load fast on mobile, rank in Google and turn visitors into WhatsApp messages and form enquiries. We build on Next.js for speed and flexibility, or WordPress when your team wants to edit pages themselves, and every site ships with the technical SEO basics in place.",
    forWho: [
      "Businesses with no website, or one that looks outdated on mobile",
      "Companies whose website gets visitors but very few enquiries",
      "Gulf businesses that need a bilingual Arabic and English site",
      "Startups that need a landing page live quickly to test an idea",
    ],
    offerings: [
      {
        title: "Business and corporate websites",
        text: "A clear homepage, service pages, about, contact and case studies, written and structured so customers understand what you do in a few seconds.",
      },
      {
        title: "Landing pages",
        text: "Single pages built for an ad campaign or product launch, with one clear call to action, fast load times and conversion tracking.",
      },
      {
        title: "CMS websites",
        text: "WordPress or a headless CMS so your team can update text, images and blog posts without a developer.",
      },
      {
        title: "Website redesigns and speed fixes",
        text: "Rebuilding slow or outdated websites, keeping your existing Google rankings with proper redirects.",
      },
    ],
    deliverables: [
      "Sitemap and page plan agreed before design",
      "Mobile and desktop designs for approval",
      "Responsive website with contact form and WhatsApp button",
      "Titles, meta descriptions, schema markup, XML sitemap and Search Console setup",
      "Google Analytics 4 with form and WhatsApp click tracking",
    ],
    timeline:
      "A 5 to 8 page business website usually takes 2 to 4 weeks from approved content. Larger sites with many service or location pages take 4 to 6 weeks.",
    tools: ["Next.js", "React", "Tailwind CSS", "WordPress", "Vercel", "Cloudflare"],
    gulfNote:
      "For UAE, Saudi and Qatar clients we build Arabic and English versions with right-to-left layouts and hreflang tags, and connect local payment or booking tools where needed.",
    faqs: [
      {
        question: "How much does a business website cost?",
        answer:
          "A business website with 5 to 8 pages usually costs USD 300 to 1,200, depending on design, number of pages and integrations. A bilingual Arabic and English site costs a bit more because every page is built twice. These are starting ranges, not fixed prices. Bigger or more complex work, like enterprise systems or projects with many integrations, is quoted separately, and every price is open to discussion.",
      },
      {
        question: "Next.js or WordPress: which should I choose?",
        answer:
          "Choose Next.js if speed, security and custom features matter most. Choose WordPress if your team will publish content often and wants a familiar editor. We explain the trade-off for your case on the discovery call.",
      },
      {
        question: "Will my website be SEO-friendly?",
        answer:
          "Yes. Every site includes unique titles and descriptions, clean URLs, structured data, an XML sitemap, image optimisation and Search Console setup. Ongoing SEO content is a separate service.",
      },
      {
        question: "Can you redesign my current website without losing Google rankings?",
        answer:
          "Yes. We map every old URL to its new page with permanent redirects, keep the content that already ranks, and check Search Console after launch.",
      },
    ],
    related: ["ecommerce-development", "seo-digital-marketing", "ui-ux-design"],
    whatsappMessage: "Hi, I'm interested in a new website for my business.",
  },
  {
    slug: "mobile-app-development",
    name: "Mobile App Development",
    seoTitle: "Mobile App Development Company in UAE & Saudi",
    metaDescription:
      "iOS and Android app development with Flutter and React Native for businesses in the UAE, Saudi Arabia and Pakistan. Arabic RTL support and a fixed quote.",
    h1: "Mobile App Development for iOS and Android",
    intro:
      "CoreSolutionLabz builds iOS and Android apps for businesses and startups, mostly with Flutter so one codebase runs on both platforms. We handle design, development, the admin panel behind the app, and publishing to the App Store and Google Play, with Arabic right-to-left support for Gulf users.",
    forWho: [
      "Startups that need an MVP to test with real users",
      "Businesses that want a customer app for orders, bookings or loyalty",
      "Companies that need a staff app for field work, delivery or inspections",
      "Owners whose existing app is unstable or abandoned by the previous developer",
    ],
    offerings: [
      {
        title: "Cross-platform apps",
        text: "One Flutter or React Native codebase for iOS and Android, which keeps cost and maintenance lower than two native apps.",
      },
      {
        title: "Admin panel and backend",
        text: "A web dashboard to manage users, orders, content and notifications, with the APIs the app needs.",
      },
      {
        title: "App store publishing",
        text: "Developer accounts, store listings, screenshots, privacy forms and submission to the App Store and Google Play.",
      },
      {
        title: "App rescue and maintenance",
        text: "Taking over an existing app, fixing crashes, updating it for new OS versions and adding features.",
      },
    ],
    deliverables: [
      "Feature list and user flows agreed before design",
      "Clickable app prototype",
      "Test builds every sprint on your own phone",
      "Published iOS and Android apps plus admin panel",
      "Source code, store accounts and documentation handed to you",
    ],
    timeline:
      "An MVP with core features usually takes 8 to 14 weeks. Apps with payments, real-time tracking or several user types take longer; the quote includes a milestone plan.",
    tools: ["Flutter", "React Native", "Firebase", "Node.js", "PostgreSQL", "Push notifications"],
    gulfNote:
      "Apps for the UAE, Saudi Arabia and Qatar can launch in Arabic and English with mirrored right-to-left layouts, local payment gateways and Gulf phone number login.",
    faqs: [
      {
        question: "How much does a mobile app cost in the UAE or Saudi Arabia?",
        answer:
          "An MVP app with an admin panel usually costs USD 1,500 to 4,000 when built by our team in Pakistan, well below typical Dubai or Riyadh agency rates. Simple apps can cost less; apps with payments, maps and several user types get a custom quote. These are starting ranges, not fixed prices. Bigger or more complex work, like enterprise systems or projects with many integrations, is quoted separately, and every price is open to discussion.",
      },
      {
        question: "Flutter or React Native: which is better for a business app?",
        answer:
          "Both work well for most business apps. We usually recommend Flutter for consistent design and performance across iOS and Android, and React Native when your team already uses React on the web.",
      },
      {
        question: "Do you publish the app to the App Store and Google Play?",
        answer:
          "Yes. We prepare the listings and submit the app under your own developer accounts, so the app and its reviews belong to your business.",
      },
      {
        question: "What does app maintenance cost after launch?",
        answer:
          "Plan for roughly 15 to 20 percent of the build cost per year for updates, OS compatibility, hosting and small improvements. We offer monthly support plans or pay-as-you-go changes.",
      },
    ],
    related: ["ui-ux-design", "custom-software-development", "cloud-solutions"],
    whatsappMessage: "Hi, I'm interested in mobile app development.",
  },
  {
    slug: "ecommerce-development",
    name: "E-commerce Development",
    seoTitle: "E-commerce Website Development",
    metaDescription:
      "Shopify, WooCommerce and custom Next.js online stores for businesses in the UAE, Saudi Arabia and Pakistan, with local payments and delivery integrations.",
    h1: "E-commerce Website Development",
    intro:
      "CoreSolutionLabz builds online stores on Shopify, WooCommerce or a custom Next.js storefront, depending on your catalogue size and budget. Every store includes mobile-first product pages, a short checkout, local payment and cash-on-delivery options, delivery integrations and the tracking you need to see which products and ads actually sell.",
    forWho: [
      "Retailers selling on Instagram or WhatsApp who want a proper store",
      "Brands moving from a marketplace to their own website",
      "Stores that are slow, hard to update or losing customers at checkout",
      "Businesses that need a B2B ordering portal for wholesale clients",
    ],
    offerings: [
      {
        title: "Shopify stores",
        text: "Theme setup or a custom theme, apps, payment and shipping configuration, ready for your team to run day to day.",
      },
      {
        title: "WooCommerce stores",
        text: "WordPress-based stores when you want full control of hosting and plugins at a lower monthly cost.",
      },
      {
        title: "Custom Next.js storefronts",
        text: "Very fast headless storefronts for larger catalogues or custom buying flows, connected to Shopify or your own backend.",
      },
      {
        title: "Integrations",
        text: "Payment gateways, courier and delivery services, inventory sync, WhatsApp order notifications and accounting exports.",
      },
    ],
    deliverables: [
      "Store structure, categories and checkout flow agreed upfront",
      "Product import from your spreadsheet",
      "Payment, shipping, tax and email notification setup",
      "Product schema, sitemap and GA4 e-commerce tracking",
      "Training on adding products and processing orders",
    ],
    timeline:
      "A Shopify or WooCommerce store usually takes 3 to 6 weeks. A custom Next.js storefront takes 6 to 10 weeks.",
    tools: ["Shopify", "WooCommerce", "Next.js", "Stripe", "Payment gateways", "GA4"],
    gulfNote:
      "For Gulf stores we set up AED, SAR or QAR pricing, VAT on invoices, Arabic product pages and the payment gateways your customers already trust.",
    faqs: [
      {
        question: "Shopify or a custom Next.js store: which fits my business?",
        answer:
          "Shopify fits most stores with up to a few thousand products and standard checkout needs, and it is the fastest to launch. A custom Next.js store fits when you need unusual buying flows, very high speed or deep integration with your own systems.",
      },
      {
        question: "Can customers pay cash on delivery?",
        answer:
          "Yes. We set up cash on delivery alongside card payments, and can restrict it by city or order value.",
      },
      {
        question: "Can you move my products from Instagram or another platform?",
        answer:
          "Yes. Send us your product list as a spreadsheet or export, and we import titles, prices, variants and images into the new store.",
      },
    ],
    related: ["web-development", "seo-digital-marketing", "business-automation"],
    whatsappMessage: "Hi, I'm interested in building an online store.",
  },
  {
    slug: "business-automation",
    name: "Business Automation",
    seoTitle: "Business Process Automation Services",
    metaDescription:
      "Business process and WhatsApp automation for SMEs: connect your apps, remove copy-paste work and send automatic updates to customers and staff.",
    h1: "Business Process and WhatsApp Automation",
    intro:
      "CoreSolutionLabz automates the repetitive work that eats your team's day: copying orders between systems, sending the same WhatsApp updates, chasing invoices and building weekly reports. We connect the tools you already use, add small custom tools where needed, and measure the hours saved.",
    forWho: [
      "Teams copying data between spreadsheets, email and other apps",
      "Businesses sending order, booking or payment updates by hand on WhatsApp",
      "Owners who wait days for reports that could be automatic",
      "Companies with approval steps that get lost in chat groups",
    ],
    offerings: [
      {
        title: "WhatsApp Business automation",
        text: "Automatic order confirmations, appointment reminders, payment links and status updates through the WhatsApp Business API.",
      },
      {
        title: "Workflow automation",
        text: "Connecting forms, CRMs, spreadsheets, accounting and email so data moves on its own when something happens.",
      },
      {
        title: "Automatic reporting",
        text: "Daily or weekly sales, stock and staff reports built from your data and delivered by email or WhatsApp.",
      },
      {
        title: "Custom internal tools",
        text: "Small web tools for approvals, job tracking or data entry when no existing app fits.",
      },
    ],
    deliverables: [
      "Process map of the work to automate, with time spent today",
      "Automations built and tested with your real data",
      "Error alerts so failures never go unnoticed",
      "Documentation of every automation and how to switch it off",
    ],
    timeline:
      "Single automations take 1 to 2 weeks. A set of connected workflows across several tools usually takes 3 to 6 weeks.",
    tools: ["WhatsApp Business API", "Node.js", "Webhooks", "Google Workspace", "Zapier", "Make"],
    gulfNote:
      "WhatsApp is the main business channel in the Gulf and Pakistan, so most of our automation work starts there: confirmations, reminders and follow-ups in Arabic or English.",
    faqs: [
      {
        question: "Which WhatsApp Business automations save the most time?",
        answer:
          "Order and booking confirmations, appointment reminders, payment reminders with a link, delivery status updates and replies to common questions save the most time, because they are sent many times a day with the same content.",
      },
      {
        question: "Do I need the WhatsApp Business API or the free app?",
        answer:
          "The free WhatsApp Business app cannot be automated reliably. Automation needs the WhatsApp Business API through an approved provider, which we set up under your business name.",
      },
      {
        question: "Will automation replace my staff?",
        answer:
          "No. It removes copy-paste and reminder work so the same team can handle more customers and spend time on work that needs a person.",
      },
    ],
    related: ["custom-software-development", "cloud-solutions", "it-consulting"],
    whatsappMessage: "Hi, I'm interested in automating my business processes.",
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    seoTitle: "UI/UX Design for Web and Mobile Apps",
    metaDescription:
      "UI/UX design for websites, web apps and mobile apps: research, wireframes, prototypes and design systems, including Arabic right-to-left interfaces.",
    h1: "UI/UX Design for Websites and Apps",
    intro:
      "CoreSolutionLabz designs interfaces that customers understand without instructions. We start with how your users actually behave, test ideas with clickable prototypes before any code is written, and deliver design files and components your developers can build exactly, including bilingual Arabic and English layouts.",
    forWho: [
      "Startups that need an app or SaaS designed before development",
      "Businesses whose software works but confuses customers or staff",
      "Development teams that need a designer for a project",
      "Gulf companies that need a real right-to-left design, not a flipped English one",
    ],
    offerings: [
      {
        title: "UX research and flows",
        text: "Short user interviews, competitor review and user flows that remove unnecessary steps.",
      },
      {
        title: "Wireframes and prototypes",
        text: "Low-fidelity wireframes, then clickable prototypes you can test with customers on a phone.",
      },
      {
        title: "Visual UI design",
        text: "Final screens for web and mobile that follow your brand and accessibility basics.",
      },
      {
        title: "Design systems",
        text: "Reusable components, colours and type styles so every new screen stays consistent.",
      },
    ],
    deliverables: [
      "User flows and wireframes",
      "Clickable prototype",
      "Final UI screens for mobile and desktop",
      "Design system and developer handover",
    ],
    timeline:
      "A website design usually takes 1 to 3 weeks. App or SaaS design takes 3 to 6 weeks depending on the number of screens.",
    tools: ["Figma", "Prototyping", "Design systems", "Accessibility checks"],
    gulfNote:
      "Arabic interfaces need more than mirrored layouts: icon direction, number formats, line height for Arabic fonts and mixed Arabic-English text all need design decisions, which we make from the start.",
    faqs: [
      {
        question: "What changes when designing an Arabic right-to-left app?",
        answer:
          "Layouts, navigation, icons with direction, progress bars and swipe gestures are mirrored, Arabic fonts need more line height, and numbers, dates and mixed English words need consistent rules. Designing RTL from the start costs far less than fixing it later.",
      },
      {
        question: "Can you design only, without developing?",
        answer:
          "Yes. We can deliver design files and a developer handover for your own team, or design and build the product together.",
      },
    ],
    related: ["mobile-app-development", "web-development", "custom-software-development"],
    whatsappMessage: "Hi, I'm interested in UI/UX design for my product.",
  },
  {
    slug: "seo-digital-marketing",
    name: "SEO & Digital Marketing",
    seoTitle: "SEO & Digital Marketing Services",
    metaDescription:
      "Technical SEO, local SEO, Google Business Profile and content plans for small businesses in the UAE, Saudi Arabia and Pakistan. Measured in enquiries.",
    h1: "SEO and Digital Marketing for Small Businesses",
    intro:
      "CoreSolutionLabz helps small businesses get found on Google and in AI assistants such as ChatGPT and Gemini. We fix the technical problems that stop pages ranking, set up Search Console and Analytics so you can see what works, and build a content plan around the questions your customers actually search for.",
    forWho: [
      "Businesses with a website that gets almost no search traffic",
      "Local businesses that do not appear on Google Maps",
      "Companies that pay for ads and want organic leads too",
      "Owners who want to know which pages bring enquiries",
    ],
    offerings: [
      {
        title: "Technical SEO audit and fixes",
        text: "Indexing, sitemaps, canonicals, page speed, structured data and broken pages, fixed in the code rather than just reported.",
      },
      {
        title: "Local SEO",
        text: "Google Business Profile setup, consistent business listings and location pages with genuinely local content.",
      },
      {
        title: "Content planning",
        text: "Service pages and articles written around real questions, with clear answers that search engines and AI assistants can quote.",
      },
      {
        title: "Tracking and reporting",
        text: "Search Console, Bing Webmaster Tools and GA4 with form, WhatsApp and call tracking, plus a monthly report in plain language.",
      },
    ],
    deliverables: [
      "Written SEO audit with priorities",
      "Technical fixes implemented",
      "Search Console, Bing and GA4 setup",
      "Monthly report: impressions, clicks, rankings and enquiries",
    ],
    timeline:
      "Technical fixes are usually done in the first 2 to 3 weeks. Search results typically start moving in 2 to 4 months, depending on competition.",
    tools: ["Google Search Console", "Bing Webmaster Tools", "GA4", "Schema.org", "PageSpeed Insights"],
    gulfNote:
      "For Gulf businesses we plan Arabic and English keywords separately, because people search differently in each language.",
    faqs: [
      {
        question: "How long does SEO take to show results?",
        answer:
          "Technical fixes can show in Search Console within weeks, but new rankings usually take 2 to 4 months and competitive terms take longer. We report progress monthly so you can see the trend.",
      },
      {
        question: "Do you guarantee first position on Google?",
        answer:
          "No honest agency can guarantee rankings, because Google decides them. We commit to the work, the fixes and transparent reporting on impressions, clicks and enquiries.",
      },
    ],
    related: ["web-development", "ecommerce-development", "it-consulting"],
    whatsappMessage: "Hi, I'm interested in SEO for my website.",
  },
  {
    slug: "cloud-solutions",
    name: "Cloud Solutions",
    seoTitle: "Cloud Migration & DevOps Services",
    metaDescription:
      "Cloud migration, hosting setup, backups and DevOps for business applications on AWS, Vercel and Docker, with lower downtime and clear monthly costs.",
    h1: "Cloud Migration, Hosting and DevOps",
    intro:
      "CoreSolutionLabz moves business applications from shared hosting or office servers to reliable cloud infrastructure, and sets up the deployment, backup and monitoring that keep them running. We size the setup to your real traffic so you do not pay for capacity you never use.",
    forWho: [
      "Businesses whose website or app goes down or slows at busy times",
      "Companies still running software on an office server",
      "Teams deploying by hand and afraid of every release",
      "Owners with cloud bills they do not understand",
    ],
    offerings: [
      {
        title: "Cloud migration",
        text: "Moving applications and databases to AWS, Vercel or another provider with a tested plan and minimal downtime.",
      },
      {
        title: "CI/CD and deployments",
        text: "Automatic testing and deployment on every change, so releases are routine instead of risky.",
      },
      {
        title: "Backups and monitoring",
        text: "Daily backups, uptime monitoring and alerts so problems are caught before customers notice.",
      },
      {
        title: "Cost review",
        text: "A review of your current cloud bill with specific changes to reduce it.",
      },
    ],
    deliverables: [
      "Infrastructure plan and cost estimate",
      "Migrated and tested environment",
      "Deployment pipeline, backups and monitoring",
      "Runbook documenting how everything works",
    ],
    timeline:
      "Small migrations take 1 to 3 weeks. Larger systems with several services and databases take 3 to 8 weeks.",
    tools: ["AWS", "Vercel", "Docker", "GitHub Actions", "Cloudflare", "PostgreSQL"],
    gulfNote:
      "Where data residency matters, we can host in data centre regions in the UAE or Saudi Arabia offered by major cloud providers.",
    faqs: [
      {
        question: "Will my website or app go offline during migration?",
        answer:
          "We plan migrations so the switch happens in a short, scheduled window, usually outside business hours, after the new environment has been fully tested.",
      },
      {
        question: "Can you reduce my cloud costs?",
        answer:
          "Often, yes. Common savings come from right-sizing servers, removing unused resources and using managed services. We share the expected saving before making changes.",
      },
    ],
    related: ["cybersecurity", "custom-software-development", "it-consulting"],
    whatsappMessage: "Hi, I'm interested in cloud hosting or migration.",
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    seoTitle: "Security Assessment & Hardening",
    metaDescription:
      "Website and application security assessments, hardening and access control for small businesses. Clear findings, fixes and a plain-language report.",
    h1: "Security Assessment and Hardening",
    intro:
      "CoreSolutionLabz checks your websites, applications and cloud accounts for the security gaps attackers look for first, then fixes them. You get a plain-language report that ranks each issue by risk, the fixes applied, and simple rules your team can follow to stay secure.",
    forWho: [
      "Businesses that store customer data or take payments online",
      "Companies preparing for a client or partner security review",
      "Owners who are not sure who has access to which accounts",
      "Teams that had an incident and want to prevent the next one",
    ],
    offerings: [
      {
        title: "Website and app security assessment",
        text: "Checks for common vulnerabilities, outdated software, weak configuration and exposed data.",
      },
      {
        title: "Hardening",
        text: "Security headers, HTTPS, firewall rules, updates and secure configuration applied to your systems.",
      },
      {
        title: "Access control review",
        text: "Who can access your hosting, domains, email and admin panels, with two-factor authentication and least-privilege roles.",
      },
      {
        title: "Backup and recovery planning",
        text: "Tested backups and a simple plan for what to do if something goes wrong.",
      },
    ],
    deliverables: [
      "Risk-ranked findings report",
      "Fixes implemented and re-tested",
      "Access and password policy",
      "Backup and recovery checklist",
    ],
    timeline:
      "An assessment of one website or application usually takes 1 to 2 weeks, plus time for fixes.",
    tools: ["OWASP Top 10", "Security headers", "Cloudflare", "2FA", "Backups"],
    gulfNote:
      "We follow the data protection basics expected by Gulf clients and can document controls for UAE and Saudi partner reviews.",
    faqs: [
      {
        question: "What is the difference between a security assessment and a penetration test?",
        answer:
          "A security assessment reviews configuration, software and access broadly to find weaknesses. A penetration test actively tries to exploit them, within an agreed scope and with written permission. Most small businesses should start with an assessment.",
      },
      {
        question: "Do you need access to our systems?",
        answer:
          "Yes, with written permission and only the access needed for the agreed scope. Access is removed when the work is finished.",
      },
    ],
    related: ["cloud-solutions", "it-consulting", "web-development"],
    whatsappMessage: "Hi, I'm interested in a security assessment.",
  },
  {
    slug: "it-consulting",
    name: "IT Consulting",
    seoTitle: "IT Consulting & Technology Planning",
    metaDescription:
      "Independent IT consulting for SMEs: software choices, project planning, vendor review and technical due diligence, with a written recommendation.",
    h1: "IT Consulting and Technology Planning",
    intro:
      "CoreSolutionLabz gives business owners an honest technical opinion before they spend money. We help you choose between software options, plan a project with a realistic budget and timeline, review quotes from other vendors, and check whether an existing system is worth fixing or should be replaced.",
    forWho: [
      "Owners comparing quotes from several software companies",
      "Businesses planning a large software project for the first time",
      "Companies unsure whether to fix or replace their current system",
      "Investors and founders needing a technical review of a product",
    ],
    offerings: [
      {
        title: "Technology roadmap",
        text: "A one-page plan of which systems to build, buy or replace, in what order and at what cost.",
      },
      {
        title: "Project scoping",
        text: "Turning an idea into a written specification that any development company can quote against.",
      },
      {
        title: "Vendor and quote review",
        text: "Independent review of proposals from other agencies, with questions to ask before you sign.",
      },
      {
        title: "Code and architecture review",
        text: "An assessment of existing software quality, risks and the cost of continuing with it.",
      },
    ],
    deliverables: [
      "Written recommendation or specification",
      "Budget and timeline estimate",
      "Follow-up call to answer questions",
    ],
    timeline: "Most consulting engagements take 3 days to 3 weeks.",
    tools: ["Architecture review", "Project specification", "Cost estimation"],
    gulfNote:
      "Many of our Gulf clients use this service to plan a project before hiring an offshore team, so the scope, contract and ownership terms are clear from the start.",
    faqs: [
      {
        question: "What should a software development contract include?",
        answer:
          "A clear scope with screens and features, milestones and payment schedule, acceptance criteria, source code and IP ownership, confidentiality, support terms after launch and what happens if either side ends the project early.",
      },
      {
        question: "How do I check a software company's portfolio is real?",
        answer:
          "Ask for live links, the client's name or a reference you can contact, and the company's specific role in each project. Check their LinkedIn, directory reviews such as Clutch, and whether the founders are named people you can find.",
      },
    ],
    related: ["custom-software-development", "cloud-solutions", "cybersecurity"],
    whatsappMessage: "Hi, I'd like some IT consulting advice.",
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((s) => s.slug === slug);
}
