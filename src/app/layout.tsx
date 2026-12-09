import type { Metadata } from "next";
import Script from "next/script";
import { Manrope, Inter } from "next/font/google";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageLoader } from "@/components/layout/PageLoader";
import { FloatingWidgets } from "@/components/chat/FloatingWidgets";
import { siteConfig } from "@/lib/data";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const seoTitle =
  "Custom Software & Web Development Company | CoreSolutionLabz";

const seoDescription =
  "CoreSolutionLabz builds custom software, professional websites, mobile applications, and business automation solutions to help businesses streamline operations and grow.";

// Structured Data for Search Engines
const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/assets/logo/icon-full-color.png`,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    description: seoDescription,
    sameAs: [
      "https://www.facebook.com/profile.php?id=61591839523492",
      "https://www.linkedin.com/company/core-solutions-labz",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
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

  keywords: [
    "custom software development",
    "software development company",
    "web development company",
    "website design and development",
    "mobile app development",
    "business automation",
    "cloud solutions",
    "UI UX design",
    "IT consulting",
    "cybersecurity services",
    "digital transformation",
  ],

  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,

  alternates: {
    canonical: "/",
  },

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  icons: {
    icon: "/assets/logo/icon-full-color.png",
    apple: "/assets/logo/icon-full-color.png",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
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
      className={`${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-text">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <PageLoader />

        <SmoothScrollProvider>
          <Header />

          <main id="main-content" className="flex-1">
            {children}
          </main>

          <Footer />
        </SmoothScrollProvider>

        <FloatingWidgets />

        {/* Organization and Website Structured Data */}
        <Script
          id="structured-data"
          type="application/ld+json"
          strategy="beforeInteractive"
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
