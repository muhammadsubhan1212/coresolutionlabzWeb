import { Container } from "@/components/ui/Container";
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
    { label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { label: "Call", value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s+/g, "")}` },
    { label: "WhatsApp", value: "Chat with the team", href: wa, external: true },
  ];

  return (
    <section id="contact" aria-labelledby="contact-heading" className="section-padding bg-secondary text-white">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="flex flex-col gap-10">
          <h2 id="contact-heading" className="text-balance text-[clamp(2.5rem,1.2rem+4vw,4.75rem)] font-semibold leading-none text-white">
            Tell us what you need built
          </h2>

          <ol aria-label="What happens after you contact us" className="flex flex-col gap-3 text-[17px]">
            {steps.map((s, i) => (
              <li key={s} className="flex gap-4">
                <span aria-hidden="true" className="font-semibold">
                  {i + 1}
                </span>
                {s}
              </li>
            ))}
          </ol>

          <dl className="border-t border-white/40">
            {channels.map((c) => (
              <div key={c.label} className="flex flex-wrap items-baseline justify-between gap-x-6 border-b border-white/40 py-4">
                <dt className="text-[16px]">{c.label}</dt>
                <dd>
                  <a
                    href={c.href}
                    target={c.external ? "_blank" : undefined}
                    rel={c.external ? "noopener noreferrer" : undefined}
                    className="text-[17px] font-semibold underline-offset-4 hover:underline"
                  >
                    {c.value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>

          <p className="max-w-[48ch] text-[15px] leading-relaxed">{siteConfig.location}</p>
        </div>

        <ContactForm />
      </Container>
    </section>
  );
}
