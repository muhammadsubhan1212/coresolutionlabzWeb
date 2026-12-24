import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LinkedInIcon, FacebookIcon } from "@/components/icons/SocialIcons";
import { navLinks, services, siteConfig, socialLinks as socials } from "@/lib/data";

const socialLinks = [
  { icon: FacebookIcon, label: "Facebook", href: socials.facebook },
  { icon: LinkedInIcon, label: "LinkedIn", href: socials.linkedin },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-white pt-5 sm:pt-8">
      <div className="mx-auto max-w-[1360px] px-3 pb-3 sm:px-4 sm:pb-4">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-primary text-white sm:rounded-[2.5rem]">
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="bg-grid absolute inset-0 opacity-50" />
            <div className="absolute -right-40 top-0 h-[400px] w-[400px] rounded-full bg-secondary/25 blur-[130px]" />
          </div>

          <Container className="flex flex-col gap-14 py-14 lg:py-20">
            <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.5fr_0.8fr_0.9fr_1.2fr] lg:gap-12">
              <div className="col-span-2 flex flex-col gap-5 lg:col-span-1">
                <Link href="/" className="flex items-center gap-2.5" aria-label={`${siteConfig.name} home`}>
                  <Image src="/assets/logo/icon-full-color.png" alt="CoreSolutionLabz logo" width={44} height={44} className="h-10 w-10" />
                  <span className="font-heading text-[21px] font-extrabold tracking-tight text-white">
                    Core<span className="text-secondary-400">Solution</span>Labz
                  </span>
                </Link>
                <p className="max-w-sm text-[14.5px] leading-relaxed text-white/60">{siteConfig.description}</p>
                <p className="max-w-sm text-[13.5px] leading-relaxed text-white/50">
                  Serving clients in{" "}
                  <Link href="/uae" className="underline-offset-2 hover:text-white hover:underline">the UAE</Link>,{" "}
                  <Link href="/saudi-arabia" className="underline-offset-2 hover:text-white hover:underline">Saudi Arabia</Link>, Qatar and Pakistan.
                </p>
                <div className="flex items-center gap-2.5">
                  {socialLinks.map(({ icon: Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-300 hover:bg-accent-300 hover:text-ink"
                    >
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-5">
                <h3 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/40">Company</h3>
                <ul className="flex flex-col gap-3">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <Link href={`/${link.href}`} className="text-[14.5px] text-white/75 transition-colors duration-200 hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-5">
                <h3 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/40">Services</h3>
                <ul className="flex flex-col gap-3">
                  {services.map((service) => (
                    <li key={service.slug}>
                      <Link href={`/services/${service.slug}`} className="text-[14.5px] text-white/75 transition-colors duration-200 hover:text-white">
                        {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-2 flex flex-col gap-5 lg:col-span-1">
                <h3 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/40">Contact</h3>
                <ul className="flex flex-col gap-4 text-[14.5px] text-white/75">
                  <li className="flex items-start gap-3">
                    <Mail size={17} className="mt-0.5 shrink-0 text-accent-300" />
                    <a href={`mailto:${siteConfig.email}`} className="break-all transition-colors duration-200 hover:text-white">
                      {siteConfig.email}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone size={17} className="mt-0.5 shrink-0 text-accent-300" />
                    <div className="flex flex-col gap-1">
                      <a href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`} className="transition-colors duration-200 hover:text-white">
                        {siteConfig.phone}
                      </a>
                      <a
                        href={`tel:${siteConfig.phoneSecondary.replace(/\s+/g, "")}`}
                        className="transition-colors duration-200 hover:text-white"
                      >
                        {siteConfig.phoneSecondary}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin size={17} className="mt-0.5 shrink-0 text-accent-300" />
                    <span className="leading-relaxed">{siteConfig.location}</span>
                  </li>
                </ul>
                <Link
                  href="/#contact"
                  className="group mt-1 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-[14px] font-semibold text-primary transition-all duration-300 hover:-translate-y-0.5"
                >
                  Start a project
                  <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:rotate-45" />
                </Link>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="select-none text-center font-heading whitespace-nowrap text-[clamp(1.8rem,8.4vw,7.5rem)] font-extrabold leading-[0.85] tracking-[-0.05em] text-white/[0.07]"
            >
              CoreSolutionLabz
            </div>

            <div className="-mt-6 flex flex-col items-center gap-4 border-t border-white/10 pt-8 text-[13px] text-white/45 sm:flex-row sm:justify-between">
              <p>
                © {year} {siteConfig.name}. All rights reserved.
              </p>
              <p className="hidden tracking-[0.2em] text-white/35 md:block">{siteConfig.tagline.toUpperCase()}</p>
              <div className="flex items-center gap-6">
                <Link href="/privacy-policy" className="transition-colors duration-200 hover:text-white">
                  Privacy Policy
                </Link>
                <Link href="/terms-of-service" className="transition-colors duration-200 hover:text-white">
                  Terms of Service
                </Link>
                <Link href="/pricing" className="transition-colors duration-200 hover:text-white">
                  Pricing
                </Link>
                <Link href="/blog" className="transition-colors duration-200 hover:text-white">
                  Blog
                </Link>
                <Link href="/about" className="transition-colors duration-200 hover:text-white">
                  About
                </Link>
              </div>
            </div>
          </Container>
        </div>
      </div>
    </footer>
  );
}
