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
    slug: "whatsapp-business-api-automations",
    title: "WhatsApp Business API: Automations That Save SMEs Hours",
    seoTitle: "WhatsApp Business API Automations for SMEs",
    metaDescription:
      "When a small business needs the WhatsApp Business API, which messages can be automated, how opt-in and the 24-hour window work, and how Meta charges.",
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    author: { name: "Muhammad Subhan" },
    image: "/assets/photos/professionals-reviewing-automation.jpeg",
    imageAlt: "Team reviewing a business automation plan",
    readingTime: "8 min read",
    excerpt:
      "The WhatsApp Business app is enough for a person answering chats. The WhatsApp Business API is for messages that should go out without someone typing them: confirmations, reminders and status updates, sent only to people who opted in.",
    tags: ["whatsapp", "automation", "sme", "api"],
    content: [
      {
        heading: "When does a small business need the WhatsApp Business API?",
        body: [
          "Use the WhatsApp Business app if one or two people can still answer every chat. Use the WhatsApp Business API, which Meta also calls the WhatsApp Business Platform, when the same message has to go to many customers, or when a website, shop or booking system should send the message without a person copying it.",
          "WhatsApp’s own Business app page describes one-to-one chat, a business profile, a catalogue, greeting messages and away replies. That is useful. It is not a reliable way to connect WhatsApp to your orders, stock or calendar. Automation needs the platform APIs.",
          "We build these automations. A one-off automation is quoted for the work. As a showcase, automation can start from USD 150. The exact price is confirmed in writing before work starts. See our business automation service for what a project includes.",
        ],
        links: [
          { label: "Business automation", href: "/services/business-automation" },
          { label: "Pricing", href: "/pricing" },
          { label: "WhatsApp Business app", href: "https://business.whatsapp.com/products/business-app" },
        ],
      },
      {
        heading: "What is the difference between the Business app and the API?",
        body: [
          "The Business app is a phone app. A person opens it, reads the chat and types the reply. Greeting and away messages can go out automatically, but the app is built for a small team talking to customers.",
          "The WhatsApp Business Platform is for software. Meta’s overview says the Cloud API can send text, media and interactive messages, and that webhooks deliver incoming messages and delivery updates to your server. The Business Management API handles templates, phone numbers and billing. You need a business portfolio, a WhatsApp account, a messaging account and a business app.",
          "A number already used on the ordinary WhatsApp or WhatsApp Business app cannot be registered for Cloud API until that use is removed. Meta’s phone-number page says this directly. Plan the number before you promise customers a new automated line.",
        ],
        links: [
          { label: "About the WhatsApp Business Platform", href: "https://developers.facebook.com/docs/whatsapp/overview" },
          { label: "Business phone numbers", href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/business-phone-numbers/phone-numbers" },
        ],
      },
      {
        heading: "Which WhatsApp automations save a team the most time?",
        body: [
          "The messages that save time are the ones staff already send many times a day with almost the same words. The useful ones are confirmations, reminders and status updates, not a bot that tries to replace a salesperson.",
        ],
        table: {
          headers: ["Message", "When it should send", "What the customer gets"],
          rows: [
            ["Order or booking confirmation", "When the order or booking is saved", "What was booked, the time, and how to change it"],
            ["Appointment reminder", "The day before, or a few hours before", "Time, place or link, and a way to reschedule"],
            ["Payment reminder", "When an invoice is due or overdue", "Amount, due date and a payment link"],
            ["Delivery or job status", "When the status changes in your system", "Packed, out for delivery, or completed"],
            ["Answer to a common question", "When the customer asks, inside an open chat", "Hours, location, or the next step, with a person if needed"],
          ],
        },
        links: [
          { label: "Business automation FAQs", href: "/services/business-automation" },
        ],
      },
      {
        heading: "What is the 24-hour customer service window?",
        body: [
          "Meta’s pricing page says a 24-hour customer service window starts when a WhatsApp user messages or calls you. If they message again before it ends, the timer resets. Inside that window you can send ordinary replies: text, images and other non-template messages. Outside that window you can only reach the person with an approved template.",
          "That rule decides the design. A reminder sent the next morning is usually a template. A reply to “where is my order?” can be a normal message if the customer wrote first and the window is still open.",
          "Templates generally need Meta’s approval before you can send them. They have quality scores and messaging limits. A template that people block or report can be limited.",
        ],
        links: [
          { label: "WhatsApp Business Platform pricing", href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" },
        ],
      },
      {
        heading: "Do customers have to opt in before you message them?",
        body: [
          "Yes. Meta’s opt-in page says a business may contact someone on WhatsApp only if that person gave their mobile number and confirmed they want further messages or calls from that business. The opt-in must say that the person is agreeing to receive messages, and it must name the business. It can be collected on a website, by SMS, by phone, or on paper, if local law is also followed.",
          "You must honour an opt-out. Meta can rate-limit a number if quality stays low, for example if people block or report the messages. Buying a list of numbers and sending templates is not a shortcut. It is how a business number gets restricted.",
        ],
        links: [
          { label: "Get opt-in for WhatsApp", href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/getting-opt-in" },
          { label: "WhatsApp Business Messaging Policy", href: "https://whatsappbusiness.com/policy/" },
        ],
      },
      {
        heading: "How does Meta charge for WhatsApp Business API messages?",
        body: [
          "Since 1 July 2025 Meta charges per delivered message from the business to the user. It does not charge for messages the customer sends you. The rate depends on the message category and the recipient’s country calling code. Meta publishes rate cards. Those rates change, so check the live pricing page before you budget. Do not copy an old “per conversation” price from a 2024 article.",
          "Template messages are marketing, utility or authentication. Replies inside the 24-hour window can be service messages. Meta Business Agent messages are a separate category, charged from tokens.",
          "Meta does not charge in two cases named on the pricing page, read on 2 January 2027. First, each business phone number gets 1,000 free service messages a month. Unused messages do not roll over. Second, a free entry-point window can open after a customer messages from an ad that clicks to WhatsApp, if you reply in time. Meta Business Agent messages are still charged in that window.",
        ],
        table: {
          headers: ["Category", "Typical use", "Can it start a chat outside the 24-hour window?"],
          rows: [
            ["Marketing template", "An offer or a promotion", "Yes, if the template is approved and the person opted in"],
            ["Utility template", "Order update, reminder, receipt", "Yes, under the same conditions"],
            ["Authentication template", "A one-time code", "Yes, under the same conditions"],
            ["Service reply", "Answer after the customer wrote", "No. Only inside the open window"],
          ],
        },
      },
      {
        heading: "What should you prepare before an automation is built?",
        body: [
          "Write the messages first. Decide which events should send a WhatsApp message, which language each customer should get, and who on your team takes over when the customer asks something the template cannot answer.",
          "Collect opt-in at the point where you already take the phone number: checkout, booking form or invoice. Keep a record of when and how the person agreed. Give a clear way to stop the messages.",
          "Connect the automation to the system that already knows the truth. If the shop system says the order is packed, that is the moment to send “your order is packed”. A spreadsheet that someone updates at night will send late messages.",
          "Test with your own numbers before customers see it. Check Arabic and English separately if you serve both. A reminder that arrives in the wrong language, or after the appointment, costs more trust than sending nothing.",
        ],
      },
      {
        heading: "Sources",
        body: [
          "These pages were read on 2 January 2027. Meta can change prices, limits and account names. Check the live pages before you sign a contract or publish a rate.",
          "Meta, About the WhatsApp Business Platform. Meta, WhatsApp Business Platform pricing. Meta, Get opt-in for WhatsApp. Meta, Business phone numbers. WhatsApp, Business app. WhatsApp, Business Messaging Policy.",
        ],
        links: [
          { label: "About the WhatsApp Business Platform", href: "https://developers.facebook.com/docs/whatsapp/overview" },
          { label: "Pricing on the WhatsApp Business Platform", href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" },
          { label: "Get opt-in for WhatsApp", href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/getting-opt-in" },
        ],
      },
    ],
    faqs: [
      {
        question: "Is the WhatsApp Business app enough for automation?",
        answer:
          "No, not for messages that should come from your orders, bookings or invoices. The app is for a person answering chats. Automation needs the WhatsApp Business Platform.",
      },
      {
        question: "Can I keep my current WhatsApp number?",
        answer:
          "Only after that number is no longer used on the WhatsApp or WhatsApp Business app. Meta says a number already on WhatsApp cannot be registered for Cloud API until that use is deleted.",
      },
      {
        question: "Can I send a reminder if the customer has not written today?",
        answer:
          "Yes, with an approved template, and only if the customer opted in. A normal free-text reminder cannot be sent outside the 24-hour window.",
      },
      {
        question: "Does Meta charge for every WhatsApp message?",
        answer:
          "Meta charges for delivered messages from the business to the customer, by category and country. It does not charge for messages the customer sends you. Each business number also gets 1,000 free service messages a month. Check Meta’s live rate card for the current price.",
      },
      {
        question: "Will a WhatsApp bot replace my staff?",
        answer:
          "No. The useful automations send the repeated updates. A person still handles complaints, exceptions and any chat the template cannot finish.",
      },
    ],
  },
  {
    slug: "shopify-vs-custom-nextjs-store",
    title: "Shopify vs a Custom Next.js Store: How to Choose",
    seoTitle: "Shopify vs a Custom Next.js Store",
    metaDescription:
      "Shopify or a custom Next.js store? Compare launch speed, checkout, payments, Arabic pages, monthly fees and upkeep, with a table for UAE, Saudi and Pakistan stores.",
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    author: { name: "Muhammad Subhan" },
    image: "/assets/illustrations/website-development.png",
    imageAlt: "Website and online store illustration",
    readingTime: "8 min read",
    excerpt:
      "Shopify is usually the faster way to open a store. A custom Next.js store fits when the buying flow, speed or connections to your own systems cannot live inside a Shopify theme. This guide is for the person paying for the store.",
    tags: ["shopify", "next.js", "ecommerce", "online store", "comparison"],
    content: [
      {
        heading: "Should you choose Shopify or a custom Next.js store?",
        body: [
          "Choose Shopify if you want a working store quickly, with hosting, checkout, products and orders in one dashboard. Choose a custom Next.js store if the shopping experience, speed or links to your own systems cannot be done well with a Shopify theme and apps. Many Gulf and Pakistan stores start on Shopify. A custom build is the later step, not the first one.",
          "We build both. Our ecommerce work includes Shopify stores and custom Next.js storefronts. You should know that while reading. A custom store is quoted for the work. As a showcase, a store can start from USD 500. The exact price is confirmed in writing before work starts.",
          "The facts below come from Shopify's own pricing, payments and headless pages, and from the Next.js documentation, checked twice on 2 January 2027.",
        ],
        links: [
          { label: "E-commerce development", href: "/services/ecommerce-development" },
          { label: "Pricing and budget guide", href: "/pricing" },
        ],
      },
      {
        heading: "What is the difference between Shopify and a custom Next.js store?",
        body: [
          "Shopify is a hosted commerce platform. You add products, choose a theme, connect payments and shipping, and Shopify runs the checkout, hosting and SSL. Next.js is a React framework for building websites. A custom Next.js store is software your team owns: the pages, the cart rules and the connections to payments and stock.",
          "There is also a middle path. Shopify's own headless docs describe a storefront you design yourself, while Shopify still holds products, cart and checkout. That is useful when a theme cannot give you the look or speed you need, but you still want Shopify to take the payment.",
        ],
        table: {
          headers: ["", "Shopify theme store", "Custom Next.js store"],
          rows: [
            ["Who hosts it", "Shopify, included in the plan", "You, or a host such as Vercel"],
            ["Checkout", "Shopify checkout", "Shopify checkout, or a checkout you build"],
            ["Time to a first live store", "Usually shorter", "Usually longer"],
            ["Design freedom", "Theme and apps, with limits", "The pages can follow your own flow"],
            ["Monthly platform fee", "Shopify plan, plus paid apps", "Hosting and the tools you choose"],
            ["Who maintains it", "Shopify updates the platform; you still update apps and products", "Your developers update the code, packages and server"],
            ["Best fit", "Most catalogues with a standard checkout", "Unusual buying flows, high speed needs, or deep links to your own systems"],
          ],
        },
      },
      {
        heading: "How much does Shopify cost compared with a custom store?",
        body: [
          "Shopify publishes its plan prices. On 2 January 2027 the pricing page listed Basic at USD 39 a month, or USD 29 a month if paid yearly; Grow at USD 105 or USD 89; Advanced at USD 399 or USD 359; and Plus from USD 2,300 a month. Shopify also listed a 3-day trial, then USD 1 a month for 3 months on most plans. Card rates and extra apps sit on top of the plan. Check the live pricing page before you buy, because Shopify changes these figures.",
          "A custom Next.js store does not pay that Shopify plan fee unless you keep Shopify as the backend. You still pay for hosting, a domain, payment fees, and a developer when something breaks. Shopify's headless documentation says a headless storefront costs more to build and run than a theme, and that the merchant needs developers to maintain it after launch.",
          "The cheaper first year is often Shopify, if a theme can sell your products. The custom store earns its cost when the theme would force you to change how you sell.",
        ],
        links: [
          { label: "Shopify pricing", href: "https://www.shopify.com/pricing" },
          { label: "Shopify: about headless commerce", href: "https://shopify.dev/docs/storefronts/headless" },
        ],
      },
      {
        heading: "What about payments in the UAE, Saudi Arabia and Pakistan?",
        body: [
          "Shopify Payments is not available in every country. On 2 January 2027 Shopify's supported-country list included the United Arab Emirates. Saudi Arabia and Pakistan were not on that list. If your business is in a country that is not listed, Shopify says you need a third-party payment provider.",
          "That matters more than the theme. A store that cannot take the cards, wallets or cash-on-delivery your customers use will not sell, however fast the pages are. We set up the gateways your customers already trust, and cash on delivery where the business needs it.",
          "Ask any builder, including us, which payment company will actually settle money to your business bank account. A logo on a checkout page is not the same as a live merchant account.",
        ],
        links: [
          { label: "Shopify Payments supported countries", href: "https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries" },
        ],
      },
      {
        heading: "Which is better for Arabic and English stores?",
        body: [
          "Shopify plans include storefront translation, and local currency display when Shopify Payments is available. A custom Next.js store can also be built in Arabic and English, with right-to-left layout. The quality depends on the design and on someone who reads Arabic testing every screen, not on the platform name.",
          "The usual mistakes are the same on both: a back arrow that points the wrong way, mixed English product names in an Arabic sentence, and a checkout that still speaks only English. If Arabic is in your plans, say so before design starts.",
        ],
      },
      {
        heading: "When is a custom Next.js store the better choice?",
        body: [
          "Shopify's headless guide says to consider a custom storefront when themes and apps cannot support the experience, when your frontend is not Liquid, when you already have a website stack, or when a CMS has to sit inside the shop. Next.js itself is a React framework for full-stack web apps, with file-based pages and layouts.",
          "In practice we look at a custom Next.js store when you need a buying flow Shopify does not offer, a very large catalogue that must stay fast, a wholesale portal, or a tight link to stock, accounts or a mobile app you already run. If none of those is true, a Shopify theme is usually enough.",
          "A custom store is not automatically better for Google. Search depends on clear pages, speed, product information and links. A slow custom build can rank worse than a tidy Shopify store.",
        ],
        links: [
          { label: "Next.js documentation", href: "https://nextjs.org/docs" },
          { label: "Website development", href: "/services/web-development" },
        ],
      },
      {
        heading: "Which one should you pick for your type of store?",
        body: [
          "Start from how you sell, not from the technology. The table is our opinion from building stores, not a rule.",
        ],
        table: {
          headers: ["Your situation", "We'd look first at", "Why"],
          rows: [
            ["New brand with a normal catalogue and checkout", "Shopify", "Hosting, checkout and orders are already built"],
            ["You sell on Instagram or WhatsApp and need a first proper store", "Shopify", "Faster to launch and easier for staff to run"],
            ["Theme cannot show the buying flow you need", "Custom Next.js, often with Shopify behind it", "You design the pages; Shopify can still take payment"],
            ["Wholesale or B2B ordering with your own price rules", "Custom Next.js", "The rules often sit outside a standard theme"],
            ["You already have a Next.js site and want to add a shop", "Custom Next.js storefront", "The new pages can live in the site you already own"],
            ["No developer to look after the store later", "Shopify", "A custom store needs someone to maintain the code"],
          ],
        },
      },
      {
        heading: "What should you ask before you sign?",
        body: [
          "Ask why this platform fits your products, payments and staff, and what would make the other choice better. Ask who owns the domain, the store admin and the source code. Ask which payment company will pay out to your bank. Ask what happens if an app or package stops being updated.",
          "Then try a store they have built, on your own phone, in the language your customers use. If you are not sure, send us your product count, countries and payment needs. We will say which option we would use, even if the answer is that Shopify is enough.",
        ],
      },
      {
        heading: "Official sources",
        body: [
          "These pages were read twice on 2 January 2027. Shopify prices and country lists change, so check the live pages before you decide.",
        ],
        links: [
          { label: "Shopify pricing", href: "https://www.shopify.com/pricing" },
          { label: "Shopify Payments supported countries", href: "https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries" },
          { label: "Shopify: about headless commerce", href: "https://shopify.dev/docs/storefronts/headless" },
          { label: "Next.js documentation", href: "https://nextjs.org/docs" },
        ],
      },
    ],
    faqs: [
      {
        question: "Is Shopify better than a custom Next.js store?",
        answer:
          "Not in every case. Shopify is usually better for a first store with a standard checkout. A custom Next.js store is better when the theme cannot support the buying flow, speed or connections you need.",
      },
      {
        question: "Can a Next.js store still use Shopify checkout?",
        answer:
          "Yes. Shopify's headless setup lets you build the storefront yourself and still use Shopify for products, cart and checkout. That costs more to build and run than a theme.",
      },
      {
        question: "Does Shopify Payments work in Saudi Arabia or Pakistan?",
        answer:
          "On 2 January 2027 Shopify's supported-country list included the UAE and did not list Saudi Arabia or Pakistan. In a country that is not listed, Shopify says you need a third-party payment provider. Check the live list before you decide.",
      },
      {
        question: "Will a custom store rank better on Google?",
        answer:
          "Not by itself. Rankings depend on useful product pages, speed, clear information and links. A well-run Shopify store can outrank a slow custom store.",
      },
      {
        question: "Can customers pay cash on delivery?",
        answer:
          "Yes, if the store is set up for it. We can offer cash on delivery beside card payments, and limit it by city or order value.",
      },
      {
        question: "Which one does CoreSolutionLabz recommend first?",
        answer:
          "Shopify, unless the theme cannot do the job. We explain the choice in writing with the quote, before any work starts.",
      },
    ],
  },
  {
    slug: "flutter-vs-react-native-business-app",
    title: "Flutter vs React Native for a Business App: How to Choose",
    seoTitle: "Flutter vs React Native for a Business App",
    metaDescription:
      "Flutter or React Native for your business app? A plain comparison of design, speed, Arabic support, cost, updates and hiring, with a table to help you decide.",
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    author: { name: "Muhammad Subhan" },
    image: "/assets/illustrations/mobile-app.png",
    imageAlt: "Mobile app development illustration",
    readingTime: "8 min read",
    excerpt:
      "Both tools build iPhone and Android apps from one codebase, and both are good enough for most businesses. The right choice depends on your team, your design and what the app has to connect to. This guide is for the person paying for the app, not only for developers.",
    tags: ["flutter", "react native", "mobile apps", "app development", "comparison"],
    content: [
      {
        heading: "Should you choose Flutter or React Native for a business app?",
        body: [
          "Choose Flutter if you're starting fresh and want the app to look the same on iPhone and Android, with your own branding. Choose React Native if you already have a React website or React developers, or if the app should use each phone's own standard buttons and menus. For most booking, ordering and staff apps, either one works well.",
          "We build with both. We usually recommend Flutter for new business apps, and the mobile app of our own tailoring product, KHAYATI, is built in Flutter. So we have a preference, and you should know that while reading. We've tried to be just as clear about where React Native is the better choice.",
          "The technical facts below come from the official Flutter and React Native documentation, linked at the end and checked on 30 December 2026.",
        ],
      },
      {
        heading: "What is the difference between Flutter and React Native?",
        body: [
          "Flutter is Google's app toolkit. It uses the Dart language and draws every button, list and screen itself. React Native started at Meta. It uses JavaScript or TypeScript, and turns your code into the phone's own native buttons, text and images. That one difference explains most of the others.",
          "Because Flutter draws the screen itself, one design looks the same on both platforms. Because React Native uses the phone's own parts, an app can feel more like the other apps on that phone, but the two versions may need separate small adjustments.",
        ],
        table: {
          headers: ["", "Flutter", "React Native"],
          rows: [
            ["Language", "Dart", "JavaScript or TypeScript"],
            ["How screens are drawn", "Flutter's own widgets and graphics engine", "The phone's native interface parts"],
            ["Look on iPhone and Android", "The same by default", "Follows each platform more closely"],
            ["Usual starting point", "Flutter SDK", "A framework such as Expo, as the React Native team recommends"],
            ["Arabic right-to-left", "Supported", "Supported"],
            ["Adding it to an existing app", "Possible, screen by screen", "Possible, screen by screen"],
            ["Best fit", "New apps with their own branding", "Teams that already use React"],
          ],
        },
      },
      {
        heading: "Which one is faster for the people using the app?",
        body: [
          "For a normal business app, customers are unlikely to notice a difference. Lists, forms, bookings and checkouts run smoothly in both when the app is built well. A slow server, huge photos or too much work on one screen will hurt you far more than the choice of framework.",
          "Under the surface, both have improved. Flutter compiles release apps to machine code, and its Impeller graphics engine prepares its visual effects in advance, so they don't have to be compiled while someone is using the app. React Native's New Architecture removed the old asynchronous bridge between JavaScript and the phone, which was a known limit in older versions.",
          "The difference can matter if the app is full of custom animation, live drawing or heavy graphics. In that case, ask for a small test screen on a low-cost Android phone before you commit. One real test tells you more than a benchmark chart.",
        ],
      },
      {
        heading: "Which is better for Arabic and English apps?",
        body: [
          "Both support right-to-left layouts, so neither one rules out an Arabic app. Flutter lays out its screens left-to-right or right-to-left to match the language. React Native has built-in right-to-left tools and can swap left and right styles. The quality depends more on the design and testing than on the framework.",
          "The usual mistakes are the same in both: a back arrow that points the wrong way, a phone number that flips, an English product name in the middle of an Arabic sentence, or text that no longer fits its button. Someone who reads Arabic should test every screen.",
          "If Arabic is in your plans, say so before design starts. Adding it after launch often means going back over every screen, and that costs more in any framework.",
        ],
      },
      {
        heading: "Does the choice change the cost of the app?",
        body: [
          "Usually not by much. Both use one codebase for iPhone and Android, and that is where the saving comes from. The number of screens, user types, payment methods and connections to other systems changes the price far more. We quote each app for that work, in either framework.",
          "Your existing code can tip the balance. If you already have a React website with well-organised TypeScript, a React Native app may reuse some of the business logic, such as price rules and form checks. The screens themselves still have to be built for mobile.",
          "The cheapest framework is normally the one your team knows best. A developer who is learning on your project costs you time, whichever name is on the box.",
        ],
        links: [
          { label: "How much does a mobile app cost in the UAE?", href: "/blog/mobile-app-cost-uae" },
          { label: "Pricing and budget guide", href: "/pricing" },
        ],
      },
      {
        heading: "What about updates and maintenance?",
        body: [
          "Both need regular care, so plan for it from the start. New versions of iOS, Android and the framework keep arriving. React Native releases a new version about every two months and supports the latest three. Flutter also releases several stable versions a year. An app left alone for two years is harder to update in either one.",
          "Outside packages deserve the most attention. Payment, maps, printing and Bluetooth features often depend on packages written by other people. If the author stops updating one, your team has to replace it. Before you approve a plan, ask which packages the app needs and when each was last updated.",
          "We tell clients to expect roughly 15 to 20 percent of the build cost per year for updates and small improvements. The framework doesn't change that figure much.",
        ],
      },
      {
        heading: "Can you use the same code for your website?",
        body: [
          "Only partly, and a public website should be built separately. Flutter can run in a browser, but its own documentation says that its web output doesn't match what search engines need to index a page properly. It recommends ordinary HTML for landing pages, marketing and help content.",
          "React Native has the edge here if your website is already in React, because the same developers can work on both and share some logic. The website still needs its own pages, made for search engines and larger screens.",
          "For a login-only dashboard, search engines don't matter, so there is more freedom. We normally build admin panels as web apps, since staff use them on a computer.",
        ],
        links: [
          { label: "Mobile app development", href: "/services/mobile-app-development" },
          { label: "Website development", href: "/services/web-development" },
        ],
      },
      {
        heading: "Which one should you pick for your type of app?",
        body: [
          "Start from your situation, not from the technology. The table shows what we'd suggest first in common cases. It's our opinion from building business apps, not a rule, and a good team can make the other choice work too.",
        ],
        table: {
          headers: ["Your situation", "We'd look first at", "Why"],
          rows: [
            ["New customer app with strong branding", "Flutter", "One design that looks the same on both platforms"],
            ["You have a React website and React developers", "React Native", "Your team already knows most of it"],
            ["Arabic and English ordering or booking app", "Either, we lean to Flutter", "Both support right-to-left layouts"],
            ["App should feel like a standard iPhone or Android app", "React Native", "It uses the phone's own interface parts"],
            ["Staff app for orders, stock or deliveries", "Either", "Choose what your team can maintain"],
            ["Adding a few screens to an app you already have", "Either", "Match the skills of the team that owns the app"],
            ["Heavy 3D, AR or deep hardware features", "Ask about native first", "Much of the work may need native code anyway"],
          ],
        },
      },
      {
        heading: "What should you ask before you sign?",
        body: [
          "Ask the team why they chose this framework for your app, and what would make them choose the other one. A good answer mentions your users, your existing systems and who will look after the app later. \"It's the best\" is not an answer.",
          "Then ask to try an app they have built, on your own phone. Check that the source code and both store accounts will be in your company's name. Ask who can take over if you part ways. Those points protect you more than the choice between two good tools.",
          "If you're not sure, send us a few lines about your app and what you already have. We'll tell you which one we'd use and why, even if the answer is that you don't need an app yet.",
        ],
      },
      {
        heading: "Official sources",
        body: [
          "These are the pages we checked on 30 December 2026. Both tools change often, so look at the current versions before you make a technical decision.",
        ],
        links: [
          { label: "Flutter: Architectural overview", href: "https://docs.flutter.dev/resources/architectural-overview" },
          { label: "Flutter: Impeller rendering engine", href: "https://docs.flutter.dev/perf/impeller" },
          { label: "Flutter: Web FAQ, including search engines", href: "https://docs.flutter.dev/platform-integration/web/faq" },
          { label: "React Native: About the New Architecture", href: "https://reactnative.dev/architecture/landing-page" },
          { label: "React Native: Releases and support", href: "https://reactnative.dev/releases/overview" },
          { label: "React Native: Right-to-left support", href: "https://reactnative.dev/docs/i18nmanager" },
        ],
      },
    ],
    faqs: [
      {
        question: "Is Flutter better than React Native?",
        answer:
          "Not in every case. Flutter is a strong choice for a new app with its own look on both platforms. React Native is a strong choice when your team already works with React. Both are suitable for most business apps.",
      },
      {
        question: "Can one codebase really cover iPhone and Android?",
        answer:
          "Yes, for most of the app. Both tools share the screens and logic across the two platforms. Some parts, such as notifications, permissions, payments and store settings, still need separate setup and testing on each one.",
      },
      {
        question: "Can we switch from React Native to Flutter later?",
        answer:
          "Yes, but the app itself has to be largely rewritten, because the language and the way screens are built are different. Your server, database and designs can usually stay. Switch only if there is a clear problem to solve.",
      },
      {
        question: "Will Apple and Google accept apps built with Flutter or React Native?",
        answer:
          "Yes. Both produce normal iOS and Android apps that are submitted to the App Store and Google Play in the usual way. The app still has to follow each store's rules on privacy, payments and content.",
      },
      {
        question: "Do we need a native app instead?",
        answer:
          "Usually not for ordering, booking, loyalty or staff apps. Native development is worth discussing if the app depends on heavy 3D, augmented reality, advanced camera work or new phone features on the day they come out.",
      },
      {
        question: "Which one does CoreSolutionLabz use?",
        answer:
          "Both. We usually recommend Flutter for new business apps, and React Native when a client already has a React team or codebase. We explain the choice in writing with the quote, before any work starts.",
      },
    ],
  },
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
      "A mobile app for a UAE business is quoted for the screens, users and features. As a showcase, a simple app can start under USD 1,500. See what changes the price, and how to get a realistic quote.",
    publishedAt: "2026-12-26",
    updatedAt: "2026-12-30",
    author: { name: "Muhammad Subhan" },
    image: "/assets/illustrations/mobile-app.png",
    imageAlt: "Mobile app development illustration",
    readingTime: "7 min read",
    excerpt:
      "A mobile app for a UAE business is quoted for the work. This guide explains what moves the price up or down, and covers Gulf-specific factors like Arabic RTL and local payment gateways.",
    tags: ["mobile apps", "uae", "cost guide", "flutter", "app development"],
    content: [
      {
        heading: "How much does a mobile app cost in the UAE?",
        body: [
          "A mobile app for a UAE business is quoted for the screens, users and features. As a showcase, a simple app with fewer screens can start under USD 1,500 when built by our team in Pakistan. Apps with payments, real-time tracking, maps and several user types are quoted separately. That showcase figure is not a fixed price.",
          "Those figures cover design, development, testing, app store publishing and a web-based admin panel. They are well below the rates charged by agencies in Dubai or Abu Dhabi, because the development work happens in Pakistan while project management and communication happen in your time zone.",
          "The rest of this article explains what determines where your app falls in that range, how Gulf-specific requirements affect the price, and what to expect when you ask for a quote.",
        ],
      },
      {
        heading: "Mobile app cost breakdown by type",
        body: [
          "The table below shows a showcase starting point for a simple app. Larger apps are quoted for the work. Every project is different, so treat this as a starting point for your own conversation with a development team.",
        ],
        table: {
          headers: ["App type", "Starting point (USD)", "Timeline", "Examples"],
          rows: [
            [
              "Simple app (3–5 screens)",
              "From under 1,500",
              "4–6 weeks",
              "Business directory, event listing, company info app",
            ],
            [
              "MVP or feature-rich app",
              "Quoted for the work",
              "Confirmed in the quote",
              "Ordering, booking, payments, maps, chat, or several user types",
            ],
          ],
        },
      },
      {
        heading: "What makes a mobile app cost more or less",
        body: [
          "Several factors change a mobile app quote. Understanding them helps you make trade-offs early and avoid surprises later.",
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
        links: [
          { label: "Flutter vs React Native for a business app", href: "/blog/flutter-vs-react-native-business-app" },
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
          "Yes. Senior developers in Pakistan usually charge less than agencies in Dubai or Abu Dhabi, because the development work happens in Pakistan. The quality of code and design is comparable because the same frameworks, tools and processes are used. Communication happens in your time zone and you get the same deliverables: source code, store accounts and documentation. We quote each app in writing before work starts.",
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
