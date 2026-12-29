import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactCTA, FAQList, PageHero } from "@/components/seo/InnerPage";
import { ORG_ID, absoluteUrl, breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";
import { tailorPos } from "@/lib/solutions";

const path = tailorPos.path;

export const metadata = pageMetadata({
  title: tailorPos.seoTitle,
  description: tailorPos.metaDescription,
  path,
});

const crumbs = [{ name: tailorPos.name, path }];

const comparison = [
  ["What you sell", "Finished items with a barcode", "Garments that don't exist yet, plus fabric and ready-made items"],
  ["Customer record", "Name and phone, often optional", "Saved measurements, fit and style choices for each person"],
  ["Payment", "Paid in full at the counter", "Advance when ordering, balance on pickup"],
  ["After the sale", "The job is done", "Cutting, stitching, trial, finishing, then pickup or delivery"],
  ["Staff pay", "Salary or shift", "Often per piece, by garment type"],
  ["Stock", "Counted in units", "Fabric in metres or rolls, accessories in units"],
];

const steps = [
  ["Take the order", "Find the customer by phone number, or add a new one, and choose the garments."],
  ["Record measurements and style", "Reuse the last measurements or take new ones, then pick the collar, cuff, fit and fabric. The customer's own fabric can be noted too."],
  ["Collect the advance", "The system works out the total and VAT, takes the advance and shows the balance and the due date."],
  ["Send it to the workshop", "Each piece gets its own tag and is given to a tailor, so two kanduras on one order can be at different stages."],
  ["Trial and alterations", "Book the trial, note what needs changing and send the piece back without losing the original order."],
  ["Pickup or delivery", "See what's ready and which balance is still unpaid before the garment leaves the shop."],
];

const modules = [
  ["Counter and orders", "Stitching orders, ready-made sales, appointments, and a list of what's due today or overdue."],
  ["Customers and measurements", "Measurement history for each customer, with separate profiles for family members on one phone number."],
  ["Workshop", "A board showing every piece by stage, the work in each tailor's hands, trials and alterations."],
  ["Fabric and stock", "Fabric rolls in metres, buttons and thread, suppliers, purchases and barcode labels."],
  ["Billing and cash", "Advances, balances, VAT invoices, refunds, expenses and closing the cash drawer at the end of a shift."],
  ["Tailor wages", "Piece rates for each garment, so wages come from the work that was finished."],
  ["Reports and branches", "Sales, late orders and unpaid balances for one shop or several, with different access for each staff role."],
];

const bands = [
  ["USD 1,500 to 4,000", "AED 5,500 to 14,700", "SAR 5,625 to 15,000", "One shop: orders, measurements, workshop stages, billing and basic reports"],
  ["Above USD 4,000 (custom quote)", "Above AED 14,700", "Above SAR 15,000", "Several branches, wages, fabric stock, a customer app or links to other systems"],
];

const h2 = "text-[1.75rem] font-bold leading-tight text-primary sm:text-[2rem]";
const body = "max-w-3xl text-[15.5px] leading-relaxed text-muted";
const link = "font-semibold text-secondary underline underline-offset-4 hover:text-primary";
const th = "px-5 py-3 font-semibold";

export default function Page() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Tailor shop POS software development",
      serviceType: "Custom POS software development",
      description: tailorPos.metaDescription,
      url: absoluteUrl(path),
      provider: { "@id": ORG_ID },
      areaServed: ["AE", "SA", "QA", "PK"].map((name) => ({ "@type": "Country", name })),
    },
    breadcrumbSchema(crumbs),
    faqSchema(tailorPos.faqs),
  ];

  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        crumbs={crumbs}
        eyebrow="For tailoring shops in the UAE, Saudi Arabia, Qatar and Pakistan"
        title="POS Software for Tailor Shops"
        intro="We build POS software for tailoring shops that keeps measurements, stitching orders, advances, workshop progress and VAT invoices in one place. It's made around how your shop already works, whether you stitch kanduras, abayas, suits or shalwar kameez."
        whatsappMessage="Hi, I have a tailoring shop and I'd like to ask about POS software."
      />

      <section className="bg-surface pb-14 lg:pb-20">
        <Container className="max-w-6xl">
          <figure>
            <div className="overflow-hidden rounded-xl border border-border bg-white shadow-soft">
              <Image
                src="/assets/work/khayati-pos.webp"
                alt="Tailor shop POS dashboard showing today's sales, pieces at each workshop stage, orders due today and the work each tailor has in hand"
                width={1440}
                height={693}
                priority
                sizes="(max-width: 1200px) 92vw, 1104px"
                className="h-auto w-full"
              />
            </div>
            <figcaption className="pt-3 text-[14px] text-muted">
              Our dashboard design for KHAYATI Tailor POS. The names and figures are sample data.
            </figcaption>
          </figure>
        </Container>
      </section>

      <section className="section-padding bg-white">
        <Container className="flex max-w-6xl flex-col gap-6">
          <h2 className={h2}>How is a tailor shop POS different from a normal POS?</h2>
          <p className={body}>
            A normal POS records a sale and finishes. A tailor shop POS starts there. It saves the customer&apos;s
            measurements, takes an advance, follows each garment through cutting, stitching and trial, and collects the
            balance at pickup. Without that, the shop still needs a paper book beside the till.
          </p>
          <div className="overflow-x-auto rounded-[1.25rem] border border-border" tabIndex={0} role="region" aria-label="Tailor shop POS compared with a normal POS">
            <table className="w-full min-w-[640px] text-left text-[14.5px]">
              <thead className="bg-surface text-primary">
                <tr>
                  <th scope="col" className={th}><span className="sr-only">Area</span></th>
                  <th scope="col" className={th}>Tailor shop POS</th>
                  <th scope="col" className={th}>Normal retail POS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {comparison.map(([area, retail, tailor]) => (
                  <tr key={area}>
                    <th scope="row" className={`${th} text-primary`}>{area}</th>
                    <td className="px-5 py-3 text-primary/85">{tailor}</td>
                    <td className="px-5 py-3 text-muted">{retail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <section className="section-padding bg-surface">
        <Container className="grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div className="flex flex-col gap-4">
            <h2 className={h2}>How does one order move through the system?</h2>
            <p className={body}>
              Every garment has a stage and a due date from the moment it&apos;s ordered. When a customer calls to ask if
              their kandura is ready, your staff can answer from the screen instead of walking to the workshop.
            </p>
          </div>
          <ol className="flex flex-col">
            {steps.map(([title, text], i) => (
              <li key={title} className="grid grid-cols-[2rem_1fr] gap-x-3 border-t border-border py-4">
                <span aria-hidden="true" className="text-[16px] font-bold tabular-nums text-secondary">{i + 1}</span>
                <div>
                  <h3 className="text-[16px] font-bold text-primary">{title}</h3>
                  <p className="pt-1 text-[15px] leading-relaxed text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="section-padding bg-white">
        <Container className="flex max-w-6xl flex-col gap-6">
          <h2 className={h2}>What can the software include?</h2>
          <p className={body}>
            You don&apos;t need all of this on day one. Most shops should start with orders, measurements and billing, then
            add the rest once the team is used to it.
          </p>
          <dl>
            {modules.map(([name, text]) => (
              <div key={name} className="grid gap-1 border-t border-border py-4 md:grid-cols-[16rem_1fr] md:gap-8">
                <dt className="text-[16px] font-bold text-primary">{name}</dt>
                <dd className="max-w-3xl text-[15px] leading-relaxed text-muted">{text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="section-padding bg-surface">
        <Container className="grid max-w-6xl gap-10 md:grid-cols-2 md:gap-14">
          <div className="flex flex-col gap-3">
            <h2 className={h2}>Does it handle VAT in the UAE and Saudi Arabia?</h2>
            <p className="text-[15.5px] leading-relaxed text-muted">
              Yes, we set up tax for the country you work in. UAE VAT is 5 percent, and a VAT-registered shop needs its TRN
              and the tax amount on its invoices. In Saudi Arabia VAT is 15 percent, and invoices to walk-in customers need
              a QR code under ZATCA&apos;s e-invoicing rules.
            </p>
            <p className="text-[15.5px] leading-relaxed text-muted">
              Connecting to ZATCA&apos;s Fatoora platform is separate work that we plan and quote with you. Your accountant
              should confirm what applies to your shop. Our guide explains{" "}
              <Link href="/blog/zatca-e-invoicing-pos-billing-software" className={link}>
                what ZATCA requires from POS software
              </Link>
              . Read more about our work in{" "}
              <Link href="/uae" className={link}>the UAE</Link> and{" "}
              <Link href="/saudi-arabia" className={link}>Saudi Arabia</Link>.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h2 className={h2}>Should you buy ready-made software or build your own?</h2>
            <p className="text-[15.5px] leading-relaxed text-muted">
              Buy ready-made if your shop works in a standard way and a monthly plan covers what you need. It&apos;s quicker
              to start, and there&apos;s no build cost.
            </p>
            <p className="text-[15.5px] leading-relaxed text-muted">
              Build your own if you&apos;re paying for several tools that don&apos;t talk to each other, your pricing or
              piece rates don&apos;t fit, or you want to own the system. With{" "}
              <Link href="/services/custom-software-development" className={link}>custom software</Link>, the source code is
              yours once the project is paid for. If ready-made is the better choice for you, we&apos;ll say so on the call.
            </p>
          </div>
        </Container>
      </section>

      <section className="section-padding bg-white">
        <Container className="flex max-w-6xl flex-col gap-6">
          <h2 className={h2}>How much does tailor shop POS software cost?</h2>
          <p className={body}>
            A custom POS for one tailoring shop usually costs USD 1,500 to 4,000 and takes about 6 to 14 weeks. Several
            branches, wages or a customer app move it into a custom quote. These are starting ranges, not fixed prices, and
            you get the price in writing before work starts.
          </p>
          <div className="overflow-x-auto rounded-[1.25rem] border border-border" tabIndex={0} role="region" aria-label="Tailor shop POS cost ranges">
            <table className="w-full min-w-[720px] text-left text-[14.5px]">
              <thead className="bg-surface text-primary">
                <tr>
                  <th scope="col" className={th}>Budget (USD)</th>
                  <th scope="col" className={th}>Approx. AED</th>
                  <th scope="col" className={th}>Approx. SAR</th>
                  <th scope="col" className={th}>What it usually covers</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-primary/85">
                {bands.map(([usd, aed, sar, covers]) => (
                  <tr key={usd}>
                    <th scope="row" className={th}>{usd}</th>
                    <td className="px-5 py-3">{aed}</td>
                    <td className="px-5 py-3">{sar}</td>
                    <td className="px-5 py-3 text-muted">{covers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={body}>
            Hosting, receipt printers and barcode scanners are separate. See the{" "}
            <Link href="/pricing" className={link}>pricing guide</Link> for how we quote.
          </p>
        </Container>
      </section>

      <FAQList faqs={tailorPos.faqs} heading="Questions from tailoring shops" />
      <ContactCTA text="Tell us how your shop takes orders today and where things get lost. We'll tell you what to build first, and what it would cost." />
    </>
  );
}
