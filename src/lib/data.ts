
export const siteConfig = {
  name: "CoreSolutionLabz",
  tagline: "Build • Innovate • Transform",
  description:
    "CoreSolutionLabz is a software development company providing website development, custom software, mobile app development, cloud solutions, business automation, and cybersecurity services for businesses.",
  url: "https://www.coresolutionlabz.online",
  email: "hello@coresolutionlabz.online",
  phone: "+92 312 2264055",
  phoneSecondary: "+92 319 6869553",
  whatsappNumber: "923122264055",
  location:
    "Strategix Marketing Co., St. 4, Jahangir Town, Block H, Gulzar-e-Hijri, Scheme 33, Karachi, Pakistan 74700",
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
    slug: "website-development",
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
];

export const stats = [
  { value: "100+", label: "Projects Delivered" },
  { value: "8+", label: "Industries Served" },
  { value: "12+", label: "Years, Combined Team Experience" },
  { value: "24/7", label: "Support Availability" },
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
};

export const techStack: TechCapability[] = [
  {
    category: "Frontend Engineering",
    description:
      "Modern frontend frameworks and component-based development approaches for responsive, accessible, and high-performance websites and application interfaces.",
  },
  {
    category: "Backend & APIs",
    description:
      "Backend development and API engineering for business applications, data processing, application integrations, and scalable software services.",
  },
  {
    category: "Mobile Development",
    description:
      "Native and cross-platform mobile application development for iOS and Android, with a focus on usability, performance, and maintainability.",
  },
  {
    category: "Cloud & Infrastructure",
    description:
      "Cloud infrastructure, application deployment, containerization, and infrastructure automation to support reliable software delivery.",
  },
  {
    category: "Data & Storage",
    description:
      "Database and data storage solutions, including relational databases, NoSQL systems, and caching technologies selected around application requirements.",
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
      "CoreSolutionLabz provides website development, custom software development, mobile app development, cloud solutions, business automation, cybersecurity, and IT consulting. We work with businesses to understand their requirements and develop technology solutions suited to their needs.",
  },
  {
    question: "What industries does CoreSolutionLabz serve?",
    answer:
      "Our portfolio and service areas cover finance and fintech, healthcare, retail and e-commerce, logistics and supply chain, real estate, education, manufacturing, and the public sector.",
  },
  {
    question: "Do you work with startups and established businesses?",
    answer:
      "Yes. We work with different types of businesses, from startups planning an initial digital product or MVP to established organizations looking for custom software, application development, integrations, or technology improvements.",
  },
  {
    question: "How does your software development process work?",
    answer:
      "Our process generally includes discovery and strategy, architecture and design, engineering and development, quality assurance and testing, launch and deployment, and ongoing support. The specific scope and workflow are adapted to each project.",
  },
  {
    question: "Can you take over an existing website or software project?",
    answer:
      "Yes. We can assess existing websites, applications, and software projects to understand their architecture, current condition, technical challenges, and improvement requirements before recommending the next steps.",
  },
  {
    question: "Do you develop mobile apps for iOS and Android?",
    answer:
      "Yes. Our mobile app development services cover native and cross-platform application development for iOS and Android, depending on the project's requirements, intended users, and technical needs.",
  },
  {
    question: "Can you integrate different business applications and automate workflows?",
    answer:
      "Yes. We provide business automation and integration solutions that connect applications, streamline repetitive workflows, and reduce manual processes. The recommended approach depends on your existing tools and operational requirements.",
  },
  {
    question: "What happens after my website or software is launched?",
    answer:
      "We provide project documentation and handover. Depending on the agreed engagement, we can also support maintenance, monitoring, troubleshooting, improvements, and further development after launch.",
  },
  {
    question: "How much does a software development project cost?",
    answer:
      "Project costs depend on the scope, complexity, required features, technology, integrations, and delivery timeline. We first discuss your requirements and then provide a project scope and estimate before development begins.",
  },
  {
    question: "How can I start a project with CoreSolutionLabz?",
    answer:
      "You can contact us through the website contact form, email, phone, or WhatsApp. Tell us about your business, project requirements, and goals so our team can discuss the next steps with you.",
  },
];
