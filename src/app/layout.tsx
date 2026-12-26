import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AnalyticsEvents } from "@/components/providers/AnalyticsEvents";
import { FloatingWidgets } from "@/components/chat/FloatingWidgets";
import { services, siteConfig, socialLinks } from "@/lib/data";
import "./globals.css";

// Self-hosted on purpose: next/font/google downloads at build time, and a failed download fails the deploy.
const monaSans = localFont({
  src: "../fonts/MonaSans-latin.woff2",
  variable: "--font-mona",
  weight: "200 900",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});

const seoTitle =
  "Custom Software & Web Development Company | CoreSolutionLabz";

const seoDescription = siteConfig.shortDescription;

// Structured data: one entity for the company, referenced by every page via @id.
const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    alternateName: "Core Solution Labz",
    url: `${siteConfig.url}/`,
    logo: `${siteConfig.url}/assets/logo/icon-full-color.png`,
    image: `${siteConfig.url}/assets/photos/team-modern-office.jpeg`,
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    email: siteConfig.email,
    telephone: siteConfig.phone.replace(/\s+/g, ""),
    address: { "@type": "PostalAddress", ...siteConfig.address },
    areaServed: [
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "Saudi Arabia" },
      { "@type": "Country", name: "Qatar" },
      { "@type": "Country", name: "Pakistan" },
    ],
    founder: siteConfig.founders.map((name) => ({ "@type": "Person", name })),
    knowsAbout: services.map((s) => s.title),
    knowsLanguage: ["en", "ar", "ur"],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: siteConfig.phone.replace(/\s+/g, ""),
        email: siteConfig.email,
        availableLanguage: ["English", "Urdu"],
        areaServed: ["AE", "SA", "QA", "PK"],
      },
    ],
    sameAs: [socialLinks.linkedin, socialLinks.facebook],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: `${siteConfig.url}/`,
    publisher: { "@id": `${siteConfig.url}/#organization` },
    inLanguage: "en",
  },
];

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),

  title: {
    default: seoTitle,
    template: `%s | ${siteConfig.name}`,
  },

  description: seoDescription,

  applicationName: siteConfig.name,
  category: "Technology",

  verification: {
    google: "E-72zyCjSPW4MxFKzBlDaLuL79GyZINLqYsoh1SwzO0",
  },

  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,

  icons: {
    icon: "/assets/logo/icon-full-color.png",
    apple: "/assets/logo/icon-full-color.png",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: siteConfig.name,
    title: seoTitle,
    description: seoDescription,
    images: [
      {
        url: "/assets/photos/team-modern-office.jpeg",
        width: 1376,
        height: 768,
        alt: "CoreSolutionLabz software development team",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: seoTitle,
    description: seoDescription,
    images: ["/assets/photos/team-modern-office.jpeg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${monaSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-text">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <SmoothScrollProvider>
          <Header />

          <main id="main-content" className="flex-1">
            {children}
          </main>

          <Footer />
        </SmoothScrollProvider>

        <FloatingWidgets />
        <AnalyticsEvents />
        <Analytics />

        {/* Organization and Website Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />

        {/* Google Analytics 4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-GNX2J2REWC"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-GNX2J2REWC');
          `}
        </Script>
      </body>
    </html>
  );
}
