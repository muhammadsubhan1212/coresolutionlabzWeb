import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/data";

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[13px] text-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link href="/" className="hover:text-secondary">
            Home
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={item.path} className="flex items-center gap-1.5">
            <span aria-hidden="true">/</span>
            {index === items.length - 1 ? (
              <span aria-current="page" className="text-primary">
                {item.name}
              </span>
            ) : (
              <Link href={item.path} className="hover:text-secondary">
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  crumbs,
  eyebrow,
  title,
  intro,
  whatsappMessage,
}: {
  crumbs: { name: string; path: string }[];
  eyebrow: string;
  title: string;
  intro: string;
  whatsappMessage: string;
}) {
  const wa = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
  return (
    <section className="bg-surface pb-14 pt-32 sm:pt-36 lg:pb-20 lg:pt-44">
      <Container className="flex max-w-4xl flex-col gap-6">
        <Breadcrumbs items={crumbs} />
        <p className="font-heading text-[13px] font-bold uppercase tracking-[0.16em] text-secondary">{eyebrow}</p>
        <h1 className="text-balance text-[2.2rem] font-extrabold leading-[1.08] tracking-tight text-primary sm:text-5xl">
          {title}
        </h1>
        <p className="max-w-3xl text-[16.5px] leading-relaxed text-primary/80 sm:text-[18px]">{intro}</p>
        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <Button href={wa} target="_blank" rel="noopener noreferrer" size="lg">
            <MessageCircle size={18} aria-hidden="true" />
            Message us on WhatsApp
          </Button>
          <Button href="/#contact" variant="secondary" size="lg">
            Get a free quote
            <ArrowRight size={17} aria-hidden="true" />
          </Button>
        </div>
        <p className="text-[13.5px] text-muted">{siteConfig.responsePromise}</p>
      </Container>
    </section>
  );
}

export function FAQList({ faqs, heading }: { faqs: { question: string; answer: string }[]; heading: string }) {
  return (
    <section className="section-padding bg-white">
      <Container className="flex max-w-4xl flex-col gap-8">
        <h2 className="text-[1.9rem] font-bold leading-tight text-primary sm:text-[2.3rem]">{heading}</h2>
        <div className="flex flex-col gap-3">
          {faqs.map((faq) => (
            <details key={faq.question} className="group rounded-[1.25rem] border border-border bg-white p-5 open:bg-surface sm:p-6" open>
              <summary className="cursor-pointer list-none font-heading text-[16.5px] font-bold text-primary">
                <h3 className="inline">{faq.question}</h3>
              </summary>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function ContactCTA({ text }: { text: string }) {
  return (
    <section className="pb-16 sm:pb-24">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-ink p-8 text-white sm:flex-row sm:items-center sm:p-12">
          <div className="flex max-w-2xl flex-col gap-2">
            <p className="font-heading text-[1.6rem] font-bold leading-tight">Ready to talk about your project?</p>
            <p className="text-[15px] text-white/70">{text}</p>
          </div>
          <Button href="/#contact" variant="light" size="lg">
            Book a free discovery call
            <ArrowRight size={17} aria-hidden="true" />
          </Button>
        </div>
      </Container>
    </section>
  );
}
