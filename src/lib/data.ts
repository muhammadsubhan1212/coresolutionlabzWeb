
export const siteConfig = {
  name: "CoreSolutionLabz",
  tagline: "Build • Innovate • Transform",
  description:
    "CoreSolutionLabz is a Karachi-based software development company that builds custom software, mobile apps, websites and business automation for small and mid-sized businesses in the UAE, Saudi Arabia, Qatar and Pakistan.",
  shortDescription:
    "Custom software, web and mobile app development for businesses in the UAE, Saudi Arabia and Pakistan. Senior engineers, clear quotes, free consultation.",
  url: "https://www.coresolutionlabz.online",
  email: "hello@coresolutionlabz.online",
  phone: "+92 312 2264055",
  phoneSecondary: "+92 319 6869553",
  whatsappNumber: "923122264055",
  location:
    "CoreSolutionLabz, c/o Strategix Marketing Co., St. 4, Jahangir Town, Block H, Gulzar-e-Hijri, Scheme 33, Karachi, Pakistan 74700",
  address: {
    streetAddress: "c/o Strategix Marketing Co., St. 4, Jahangir Town, Block H, Gulzar-e-Hijri, Scheme 33",
    addressLocality: "Karachi",
    addressRegion: "Sindh",
    postalCode: "74700",
    addressCountry: "PK",
  },
  markets: ["UAE", "Saudi Arabia", "Qatar", "Pakistan"],
  marketsSentence: "We work with businesses in the UAE, Saudi Arabia, Qatar and Pakistan.",
  responsePromise: "We reply within one business day, usually much sooner on WhatsApp.",
  founders: ["Muhammad Subhan", "Saud Ashfaq"],
  foundersTitle: "Founders & CEOs",
};

export const socialLinks = {
  facebook: "https://www.facebook.com/profile.php?id=61591839523492",
  linkedin: "https://www.linkedin.com/company/core-solutions-labz",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export const photos = {
  hero: "/assets/photos/team-modern-office.jpeg",
  heroAccentA: "/assets/photos/technology-service-ecosystem.jpeg",
  heroAccentB: "/assets/photos/responsive-website-devices.jpeg",
  about: "/assets/photos/professionals-collaborating-office.jpeg",
  aboutAccent: "/assets/photos/team-planning-project.jpeg",
  whyChooseUs: "/assets/photos/professionals-collaborating-meeting.jpeg",
  contact: "/assets/photos/professionals-reviewing-project.jpeg",
  studio: [
    {
      src: "/assets/photos/analyst-presenting-bi.jpeg",
      alt: "Analyst presenting business intelligence dashboards",
      className: "md:col-span-2 md:row-span-2",
    },
    {
      src: "/assets/photos/developer-writing-software.jpeg",
      alt: "Developer writing software at a dual-monitor workstation",
      className: "",
    },
    {
      src: "/assets/photos/analyst-data-visualization.jpeg",
      alt: "Analyst reviewing data visualizations",
      className: "",
    },
    {
      src: "/assets/photos/professionals-reviewing-software.jpeg",
      alt: "Professionals reviewing custom software",
      className: "md:col-span-2",
    },
    {
      src: "/assets/photos/analyst-laptop-data.jpeg",
      alt: "Analyst working with laptop data dashboards",
      className: "",
    },
    {
      src: "/assets/photos/professional-digital-interface.jpeg",
      alt: "Professional reviewing a digital interface",
      className: "",
    },
  ],
} as const;

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  points: string[];
};

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Website Development",
    shortTitle: "Website",
    description:
      "Professional website development for businesses, including responsive corporate websites, landing pages, web platforms, and CMS-powered solutions designed for performance, usability, and search visibility.",
    image: "/assets/photos/responsive-website-devices.jpeg",
    points: [
      "Responsive website design and development",
      "CMS and headless architecture",
      "Website performance and SEO optimization",
    ],
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    shortTitle: "Software",
    description:
      "Custom software development for businesses that need solutions tailored to their workflows, including web applications, internal management systems, business platforms, and API integrations.",
    image: "/assets/photos/developer-writing-software.jpeg",
    points: [
      "Custom web applications and platforms",
      "Business management systems",
      "API development and systems integration",
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortTitle: "Mobile",
    description:
      "Mobile app development for iOS and Android, including native and cross-platform applications designed around user experience, application performance, reliability, and business requirements.",
    image: "/assets/photos/professional-business-mobile.jpeg",
    points: [
      "iOS and Android application development",
      "Cross-platform mobile applications",
      "Mobile app testing and deployment",
    ],
  },
  {
    slug: "cloud-solutions",
    title: "Cloud Solutions",
    shortTitle: "Cloud",
    description:
      "Cloud solutions covering infrastructure architecture, application deployment, cloud migration, and optimization to help businesses improve system reliability, performance, and scalability.",
    image: "/assets/photos/technology-service-ecosystem.jpeg",
    points: [
      "Cloud architecture and infrastructure",
      "Cloud migration and modernization",
      "Infrastructure performance optimization",
    ],
  },
  {
    slug: "business-automation",
    title: "Business Automation",
    shortTitle: "Automation",
    description:
      "Business process automation solutions that connect applications, streamline repetitive workflows, reduce manual tasks, and help teams improve operational efficiency.",
    image: "/assets/photos/professionals-reviewing-automation.jpeg",
    points: [
      "Business workflow automation",
      "RPA and application integrations",
      "Custom operational tools",
    ],
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    shortTitle: "Security",
    description:
      "Cybersecurity solutions focused on identifying security weaknesses, strengthening infrastructure, improving access controls, and building secure software and technology environments.",
    image: "/assets/photos/professional-database-review.jpeg",
    points: [
      "Security assessments and system hardening",
      "Access control and security architecture",
      "Security monitoring and risk reduction",
    ],
  },
  {
    slug: "it-consulting",
    title: "IT Consulting",
    shortTitle: "Consulting",
    description:
      "IT consulting services that help businesses evaluate technology options, plan software projects, modernize existing systems, and make informed architecture and infrastructure decisions.",
    image: "/assets/photos/consultants-project-discussion.jpeg",
    points: [
      "Technology planning and roadmapping",
      "Digital transformation consulting",
      "Software architecture assessment",
    ],
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce Development",
    shortTitle: "E-commerce",
    description:
      "E-commerce website development on Shopify, WooCommerce or a custom Next.js storefront, with local payment gateways, delivery integrations, Arabic and English catalogues, and stores built to load fast on mobile.",
    image: "/assets/photos/responsive-website-devices.jpeg",
    points: [
      "Shopify, WooCommerce and custom Next.js stores",
      "Payment gateway and delivery integrations",
      "Product catalogue, inventory and order flows",
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortTitle: "UI/UX",
    description:
      "UI/UX design for websites, web apps and mobile apps: user research, wireframes, clickable prototypes and design systems, including right-to-left Arabic layouts, handed to developers ready to build.",
    image: "/assets/photos/professional-digital-interface.jpeg",
    points: [
      "Wireframes and clickable prototypes",
      "Design systems and component libraries",
      "Arabic (RTL) and English interface design",
    ],
  },
  {
    slug: "seo-digital-marketing",
    title: "SEO & Digital Marketing",
    shortTitle: "SEO",
    description:
      "Technical SEO, on-page optimisation, Google Business Profile setup and content planning for small businesses, so the website you invested in actually brings in enquiries from search and AI assistants.",
    image: "/assets/photos/analyst-data-visualization.jpeg",
    points: [
      "Technical SEO audits and fixes",
      "Search Console, GA4 and conversion tracking",
      "Content plans and local SEO",
    ],
  },
];

export const stats = [
  { value: "100+", label: "Projects Delivered" },
  { value: "8+", label: "Industries Served" },
  { value: "12+", label: "Years, Combined Team Experience" },
  { value: "1 day", label: "Reply Time on New Enquiries" },
];

export const whyChooseUs = [
  {
    title: "Senior engineering, from day one",
    description:
      "Our approach puts experienced engineering and technical decision-making at the centre of every engagement, with direct accountability throughout the project.",
  },
  {
    title: "Built to scale, not just to ship",
    description:
      "We develop software with long-term performance, maintainability, and business growth in mind, making architecture decisions around your current and future requirements.",
  },
  {
    title: "Security and reliability by default",
    description:
      "We prioritize secure development practices, appropriate testing, and documented handovers to help ensure your software is reliable and maintainable.",
  },
  {
    title: "Transparent process, real communication",
    description:
      "We keep clients informed through clear project discussions, realistic estimates, regular updates, and direct communication with the people working on their solutions.",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Discovery & Strategy",
    description:
      "We understand your business goals, project requirements, target users, and technical constraints to define the scope, priorities, and objectives before development begins.",
    image: "/assets/photos/team-planning-project.jpeg",
  },
  {
    step: "02",
    title: "Architecture & Design",
    description:
      "We plan the software architecture, user journeys, technical structure, and interface design, validating the proposed solution with you before implementation.",
    image: "/assets/photos/professionals-reviewing-project.jpeg",
  },
  {
    step: "03",
    title: "Engineering & Development",
    description:
      "We build your website, application, or software platform through structured development cycles, with regular progress reviews, code quality checks, and integration.",
    image: "/assets/photos/developer-responsive-web.jpeg",
  },
  {
    step: "04",
    title: "Quality Assurance & Testing",
    description:
      "We test functionality, usability, performance, and relevant security requirements to identify issues and prepare the solution for deployment.",
    image: "/assets/photos/developer-mobile-testing.jpeg",
  },
  {
    step: "05",
    title: "Launch & Deployment",
    description:
      "We prepare and deploy the completed solution, configure the required infrastructure, and provide the documentation and handover needed for launch.",
    image: "/assets/photos/analyst-presenting-bi.jpeg",
  },
  {
    step: "06",
    title: "Support & Growth",
    description:
      "After launch, we can continue supporting your solution through maintenance, monitoring, improvements, and additional development as your business requirements evolve.",
    image: "/assets/photos/professional-business-software.jpeg",
  },
];

export type Project = {
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    title: "Enterprise Web Platform",
    category: "Website Development",
    description:
      "A high-performance corporate web platform rebuilt to improve website speed, user experience, content clarity, and search visibility across the client's target markets.",
    image: "/assets/photos/developer-responsive-web.jpeg",
    tags: ["Modern Web Stack", "Headless CMS", "SEO"],
  },
  {
    title: "Operations Management Suite",
    category: "Custom Software",
    description:
      "A custom operations management platform that replaced disconnected spreadsheets with a centralized system for managing operational information and business reporting.",
    image: "/assets/photos/professional-business-software.jpeg",
    tags: ["Custom Platform", "Dashboards", "Integrations"],
  },
  {
    title: "Consumer Banking App",
    category: "Mobile App Development",
    description:
      "A cross-platform banking application developed with biometric security features, offline resilience, and a focus on consistent performance and user experience.",
    image: "/assets/photos/developer-mobile-testing.jpeg",
    tags: ["Cross-Platform Mobile", "Fintech", "Security"],
  },
  {
    title: "Cloud Infrastructure Migration",
    category: "Cloud Solutions",
    description:
      "An infrastructure migration project that moved on-premise systems to a scalable cloud architecture, with an emphasis on availability, resource optimization, and operational reliability.",
    image: "/assets/photos/professional-digital-interface.jpeg",
    tags: ["Cloud Architecture", "DevOps", "Cost Optimization"],
  },
  {
    title: "Warehouse Automation Pipeline",
    category: "Business Automation",
    description:
      "An automated warehouse fulfillment workflow designed to reduce manual order processing, streamline logistics operations, and minimize fulfillment errors.",
    image: "/assets/photos/professionals-reviewing-automation.jpeg",
    tags: ["Workflow Automation", "RPA", "Logistics"],
  },
  {
    title: "Zero-Trust Security Overhaul",
    category: "Cybersecurity",
    description:
      "A security architecture improvement project covering identity and access management, encrypted data pipelines, and security controls for a regulated services provider.",
    image: "/assets/photos/professional-database-review.jpeg",
    tags: ["Zero Trust", "Compliance", "Monitoring"],
  },
];

export type TechCapability = {
  category: string;
  description: string;
  tools: string[];
};

export const techStack: TechCapability[] = [
  {
    category: "Frontend Engineering",
    description:
      "Modern frontend frameworks and component-based development approaches for responsive, accessible, and high-performance websites and application interfaces.",
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "WordPress", "Shopify"],
  },
  {
    category: "Backend & APIs",
    description:
      "Backend development and API engineering for business applications, data processing, application integrations, and scalable software services.",
    tools: ["Node.js", "Express", "REST APIs", "Webhooks", "WhatsApp Business API"],
  },
  {
    category: "Mobile Development",
    description:
      "Native and cross-platform mobile application development for iOS and Android, with a focus on usability, performance, and maintainability.",
    tools: ["Flutter", "React Native", "Android", "iOS"],
  },
  {
    category: "Cloud & Infrastructure",
    description:
      "Cloud infrastructure, application deployment, containerization, and infrastructure automation to support reliable software delivery.",
    tools: ["Vercel", "AWS", "Docker", "GitHub Actions", "Cloudflare"],
  },
  {
    category: "Data & Storage",
    description:
      "Database and data storage solutions, including relational databases, NoSQL systems, and caching technologies selected around application requirements.",
    tools: ["PostgreSQL", "MySQL", "MongoDB", "Firebase", "Redis"],
  },
];

export type Industry = {
  name: string;
  description: string;
};

export const industries: Industry[] = [
  {
    name: "Finance & Fintech",
    description:
      "Software solutions for financial services, banking platforms, payment systems, and financial technology products.",
  },
  {
    name: "Healthcare",
    description:
      "Digital platforms and software solutions for healthcare providers, clinics, medical operations, and health technology businesses.",
  },
  {
    name: "Retail & E-commerce",
    description:
      "E-commerce websites, online storefronts, inventory systems, and digital platforms for retail businesses.",
  },
  {
    name: "Logistics & Supply Chain",
    description:
      "Software for logistics operations, shipment tracking, routing, warehouse management, and supply chain workflows.",
  },
  {
    name: "Real Estate",
    description:
      "Property listing platforms, real estate portals, management applications, and digital solutions for property businesses.",
  },
  {
    name: "Education",
    description:
      "Learning management platforms, educational applications, and administrative software for educational institutions.",
  },
  {
    name: "Manufacturing",
    description:
      "Operational software, production management systems, and technology integrations for manufacturing environments.",
  },
  {
    name: "Government & Public Sector",
    description:
      "Digital platforms and software solutions supporting public services, administrative workflows, and organizational operations.",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "CoreSolutionLabz rebuilt our core platform without slowing the business down for a single day. Their engineering discipline is the kind you usually only find at much larger firms.",
    name: "S. Malik",
    role: "CTO, Financial Services Company",
  },
  {
    quote:
      "What stood out was the clarity — every decision was explained, every timeline was honest. The mobile app they delivered has been rock solid since day one.",
    name: "R. Ahmed",
    role: "Founder, Consumer Mobile App",
  },
  {
    quote:
      "Our cloud costs dropped noticeably and our uptime went from a liability to a non-issue. That migration paid for itself faster than we expected.",
    name: "N. Farooq",
    role: "VP Engineering, Logistics Platform",
  },
  {
    quote:
      "They approached our security overhaul like it was their own company on the line. Thorough, methodical, and completely transparent throughout.",
    name: "A. Siddiqui",
    role: "Director of IT, Regulated Services Firm",
  },
];

export const faqs = [
  {
    question: "What software development services does CoreSolutionLabz offer?",
    answer:
      "CoreSolutionLabz offers ten services: website development, custom software development, mobile app development, e-commerce development, UI/UX design, business automation, cloud solutions, cybersecurity, SEO and digital marketing, and IT consulting. Most clients start with one project, such as a website or a business management system, and add services as they grow.",
  },
  {
    question: "Which countries does CoreSolutionLabz work with?",
    answer:
      "We work with businesses in the UAE, Saudi Arabia, Qatar and Pakistan, and with clients in other countries remotely. Our team is in Karachi, which is one hour ahead of the UAE and two hours ahead of Saudi Arabia, so our working day overlaps almost fully with Gulf business hours.",
  },
  {
    question: "How much does a software development project cost?",
    answer:
      "Most projects we quote fall into one of four budget bands: under USD 500, USD 500 to 1,500, USD 1,500 to 4,000, or above USD 4,000 for larger custom work. A simple business website sits at the lower end; a mobile app or a custom management system usually sits in the middle or upper bands. These are starting ranges, not fixed prices. Bigger or more complex work, like enterprise systems or projects with many integrations, is quoted separately, and every price is open to discussion. We confirm the price in writing after a free discovery call, and we can quote in AED, SAR or PKR.",
  },
  {
    question: "How long does it take to build a website, app or custom system?",
    answer:
      "A business website usually takes 2 to 4 weeks, an online store 3 to 6 weeks, a mobile app MVP 8 to 14 weeks, and a custom management system 6 to 16 weeks, depending on scope. We agree a written timeline with milestones before work starts and share progress every week.",
  },
  {
    question: "Can you build Arabic and right-to-left (RTL) websites and apps?",
    answer:
      "Yes. We build bilingual Arabic and English interfaces with proper right-to-left layouts, mirrored navigation, Arabic fonts and correctly formatted numbers and dates. This matters for customers in the UAE, Saudi Arabia and Qatar, where many users prefer Arabic.",
  },
  {
    question: "Do you work with startups and established businesses?",
    answer:
      "Yes. We work with startups building a first product or MVP and with established small and mid-sized businesses that need custom software, integrations or a better website. The process is the same: a short discovery call, a written scope and quote, then delivery in milestones.",
  },
  {
    question: "Who owns the source code when the project is finished?",
    answer:
      "You do. Once the project is paid for, the source code, design files, domains and hosting accounts belong to your business. We hand over the code repository, credentials and documentation so any developer can continue the work.",
  },
  {
    question: "Can you take over an existing website or software project?",
    answer:
      "Yes. We start with a short technical review of the existing code, hosting and data, then tell you plainly what can be kept, what should be fixed first and what it will cost. You get the review in writing before you commit to any further work.",
  },
  {
    question: "What happens after my website or software is launched?",
    answer:
      "Every project ends with a documented handover. After launch you can choose a monthly support plan for hosting, updates, backups, monitoring and small changes, or contact us only when you need new features.",
  },
  {
    question: "How can I start a project with CoreSolutionLabz?",
    answer:
      "Send us a message on WhatsApp, email hello@coresolutionlabz.online or use the contact form. Tell us what your business does and what you need built. We reply within one business day and book a free 30-minute discovery call.",
  },
];
