import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { siteConfig } from "@/lib/data";

const steps = [
  "We reply within one business day",
  "A free discovery call with a senior engineer",
  "A clear proposal, scope, and estimate",
];

export function Contact() {
  const wa = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hi! I'd like to discuss a website, software development, or technology project with CoreSolutionLabz."
  )}`;

  const channels = [
    {
      icon: Mail,
      label: "Email us",
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
    },
    {
      icon: Phone,
      label: "Call us",
      value: siteConfig.phone,
      href: `tel:${siteConfig.phone.replace(/\s+/g, "")}`,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Chat with the team",
      href: wa,
      external: true,
    },
  ];

  return (
    <section
      id="contact"
      aria-label="Contact CoreSolutionLabz for software development services"
      className="relative bg-white py-5 sm:py-8 lg:py-10"
    >
      <div className="mx-auto max-w-[1360px] px-3 sm:px-4">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-ink py-16 text-white sm:rounded-[2.5rem] lg:py-24">
          <div
            className="pointer-events-none absolute inset-0 -z-10"
            aria-hidden="true"
          >
            <div className="bg-grid mask-fade absolute inset-0" />
            <div className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-secondary/35 blur-[140px]" />
            <div className="absolute -bottom-40 right-0 h-[460px] w-[460px] rounded-full bg-accent/25 blur-[140px]" />
          </div>

          <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-5">
                <Reveal>
                  <Eyebrow tone="dark">Contact Our Team</Eyebrow>
                </Reveal>

                <Reveal delay={0.05}>
                  <h2 className="text-balance text-[2.1rem] font-bold leading-[1.08] text-white sm:text-[2.8rem] lg:text-[3.3rem]">
                    Let&apos;s discuss your{" "}
                    <span className="text-gradient">
                      next technology project.
                    </span>
                  </h2>
                </Reveal>

                <Reveal delay={0.1}>
                  <p className="max-w-md text-[15.5px] leading-relaxed text-white/65 sm:text-[17px]">
                    Looking for website development, custom software, mobile
                    app development, cloud solutions, or business automation?
                    Tell us about your requirements and the CoreSolutionLabz
                    team will get back to you with the next steps.
                  </p>
                </Reveal>
              </div>

              <Reveal delay={0.12}>
                <ol
                  className="flex flex-col gap-3"
                  aria-label="What happens after you contact us"
                >
                  {steps.map((s, i) => (
                    <li
                      key={s}
                      className="flex items-center gap-3 text-[14.5px] text-white/80"
                    >
                      <span
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 font-heading text-[12px] font-bold text-accent-300"
                        aria-hidden="true"
                      >
                        {i + 1}
                      </span>
                      {s}
                    </li>
                  ))}
                </ol>
              </Reveal>

              <Reveal
                delay={0.15}
                className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-1"
              >
                {channels.map(
                  ({ icon: Icon, label, value, href, external }) => (
                    <a
                      key={label}
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      aria-label={`${label}: ${value}`}
                      className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-all duration-300 hover:border-white/25 hover:bg-white/[0.08]"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent-300 transition-colors duration-300 group-hover:bg-accent group-hover:text-ink">
                        <Icon size={19} aria-hidden="true" />
                      </span>

                      <span className="flex min-w-0 flex-col">
                        <span className="text-[12px] text-white/50">
                          {label}
                        </span>

                        <span className="truncate text-[14.5px] font-semibold text-white">
                          {value}
                        </span>
                      </span>
                    </a>
                  )
                )}
              </Reveal>

              <Reveal
                delay={0.2}
                className="flex flex-col gap-3 text-[13.5px] text-white/55"
              >
                <span className="flex items-start gap-2.5">
                  <MapPin
                    size={16}
                    className="mt-0.5 shrink-0 text-accent-300"
                    aria-hidden="true"
                  />
                  {siteConfig.location}
                </span>

                <span className="flex items-center gap-2.5">
                  <Clock
                    size={16}
                    className="shrink-0 text-accent-300"
                    aria-hidden="true"
                  />
                  Replies within one business day (Gulf and Pakistan hours)
                </span>
              </Reveal>
            </div>

            <Reveal direction="left">
              <ContactForm />
            </Reveal>
          </Container>
        </div>
      </div>
    </section>
  );
}
