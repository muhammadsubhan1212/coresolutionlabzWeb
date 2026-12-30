import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Privacy Policy",
    description: `How ${siteConfig.name} collects, uses, and protects your information.`,
    path: "/privacy-policy",
  }),
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="section-padding pt-36! lg:pt-44!">
      <Container className="max-w-3xl">
        <h1 className="text-3xl font-semibold text-primary sm:text-4xl">Privacy Policy</h1>
        <p className="mt-3 text-sm text-muted">Last updated: December 2026</p>

        <div className="mt-10 flex flex-col gap-8 text-[15px] leading-relaxed text-primary/85">
          <p>
            {siteConfig.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) respects your privacy
            and is committed to protecting the personal information you share with us. This
            policy explains what information we collect, how we use it, and the choices you
            have.
          </p>

          <div>
            <h2 className="text-xl font-semibold text-primary">Information We Collect</h2>
            <p className="mt-3 text-muted">
              We collect information you provide directly to us, such as your name, email
              address, phone number, and project details submitted through our contact form. We
              may also collect limited technical information, such as browser type and device
              information, to help us improve our website.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-primary">Website Analytics & Cookies</h2>
            <p className="mt-3 text-muted">
              We count visits to understand how people use this website: which pages are viewed, which
              site or search brought the visitor here, and the country, device and browser used. We use
              two services for this. Vercel Web Analytics counts visits without using cookies. Google
              Analytics sets cookies in your browser and processes this information under Google&apos;s
              own privacy policy. You can block or delete these cookies in your browser settings, and
              the website will still work.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-primary">Chat Assistant</h2>
            <p className="mt-3 text-muted">
              The chat assistant on this website is an AI. What you type in it is sent to our chat server
              and to an AI provider (Groq, Cloudflare or OpenRouter) to write the answer. We do not save
              the conversation unless you share contact details. If you ask to contact us, it may ask for your name, email and phone number. You can say no. If you share an email or phone number, it is emailed to our team together with the chat, so that we can reply to you. It is also used to write your WhatsApp message.
              Please do not type passwords, ID numbers or payment details in the chat.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-primary">How We Use Information</h2>
            <p className="mt-3 text-muted">
              We use the information we collect to respond to inquiries, deliver our services,
              improve our website and offerings, and communicate with you about your project or
              our services. We do not sell your personal information to third parties.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-primary">Data Retention & Security</h2>
            <p className="mt-3 text-muted">
              We retain personal information only as long as necessary to fulfill the purposes
              outlined in this policy and apply reasonable technical and organizational measures
              to protect it against unauthorized access, loss, or misuse.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-primary">Your Rights</h2>
            <p className="mt-3 text-muted">
              You may request access to, correction of, or deletion of your personal information
              at any time by contacting us at{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-secondary hover:underline">
                {siteConfig.email}
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-primary">Contact</h2>
            <p className="mt-3 text-muted">
              If you have questions about this Privacy Policy, please contact us at{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-secondary hover:underline">
                {siteConfig.email}
              </a>{" "}
              or {siteConfig.phone}.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
