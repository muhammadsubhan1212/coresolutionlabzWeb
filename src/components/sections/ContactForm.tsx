"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { services, siteConfig } from "@/lib/data";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/components/providers/AnalyticsEvents";

type Status = "idle" | "submitting" | "success" | "error";
type FieldErrors = Partial<Record<"name" | "email" | "message", string>>;

const sources = ["Google search", "ChatGPT / AI assistant", "LinkedIn", "Facebook / Instagram", "Referral from someone", "Other"];
const budgets = ["Under $500", "$500 – $1,500", "$1,500 – $4,000", "$4,000+", "Not sure yet"];

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [selectedService, setSelectedService] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    data.service = selectedService;

    setStatus("submitting");
    setError("");
    setFieldErrors({});

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        errors?: FieldErrors;
      };
      if (!res.ok || !json.ok) {
        setFieldErrors(json.errors ?? {});
        setError(json.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      trackEvent("generate_lead", { form: "contact", service: String(data.service ?? ""), source: String(data.source ?? "") });
      form.reset();
      setSelectedService("");
      setStatus("success");
    } catch {
      setError("Network error — please check your connection and try again.");
      setStatus("error");
    }
  }

  return (
    <div className="relative rounded-2xl bg-white p-6 text-text sm:p-10">
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex min-h-[520px] flex-col items-center justify-center gap-5 text-center"
            role="status"
          >
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-accent-50 text-accent">
              <CheckCircle2 size={40} strokeWidth={1.75} />
            </span>
            <h3 className="text-2xl font-bold text-primary">Message sent</h3>
            <p className="max-w-sm text-[15px] leading-relaxed text-muted">
              Thanks for reaching out. We&apos;ve emailed you a confirmation, and a senior member of
              our team will get back to you within one business day.
            </p>
            <Button variant="secondary" size="sm" onClick={() => setStatus("idle")} type="button">
              Send another message
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-5"
          >
            <div className="flex flex-col gap-1.5">
              <h3 className="text-[1.4rem] font-bold text-primary sm:text-[1.6rem]">Tell us about your project</h3>
              <p className="text-[14px] text-muted">Fields marked * are required.</p>
            </div>

            {/* Honeypot */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor="website">Website</label>
              <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="text-[13px] font-semibold text-primary">What can we help with?</span>
              <div className="flex flex-wrap gap-2">
                {[...services.map((s) => ({ value: s.slug, label: s.shortTitle })), { value: "other", label: "Other" }].map(
                  (opt) => {
                    const active = selectedService === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedService(active ? "" : opt.value)}
                        className={cn(
                          "rounded-lg border px-3.5 py-2 text-[13px] font-medium transition-all duration-200",
                          active
                            ? "border-secondary bg-secondary text-white"
                            : "border-border bg-white text-primary/75 hover:border-primary/25 hover:text-primary"
                        )}
                      >
                        {opt.label}
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Full name *" htmlFor="name" error={fieldErrors.name}>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  aria-invalid={Boolean(fieldErrors.name)}
                  className="input-field"
                />
              </Field>
              <Field label="Email *" htmlFor="email" error={fieldErrors.email}>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                  aria-invalid={Boolean(fieldErrors.email)}
                  className="input-field"
                />
              </Field>
              <Field label="Phone / WhatsApp" htmlFor="phone">
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+92 3xx xxxxxxx"
                  className="input-field"
                />
              </Field>
              <Field label="Company" htmlFor="company">
                <input
                  id="company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  placeholder="Company name"
                  className="input-field"
                />
              </Field>
            </div>

            <Field label="Estimated budget" htmlFor="budget">
              <select id="budget" name="budget" defaultValue="" className="input-field cursor-pointer appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%2364748b%22 stroke-width=%222%22 viewBox=%220 0 24 24%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:16px] bg-[right_0.9rem_center] bg-no-repeat pr-10">
                <option value="">Select a range (optional)</option>
                {budgets.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="How did you hear about us?" htmlFor="source">
              <select id="source" name="source" defaultValue="" className="input-field cursor-pointer appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%2364748b%22 stroke-width=%222%22 viewBox=%220 0 24 24%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:16px] bg-[right_0.9rem_center] bg-no-repeat pr-10">
                <option value="">Select one (optional)</option>
                {sources.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Project details *" htmlFor="message" error={fieldErrors.message}>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                placeholder="What are you building? Share goals, timeline, and anything we should know."
                aria-invalid={Boolean(fieldErrors.message)}
                className="input-field resize-none"
              />
            </Field>

            {status === "error" && error ? (
              <div role="alert" className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-[14px] text-red-700">
                <AlertCircle size={18} className="mt-0.5 shrink-0" />
                <span>
                  {error}{" "}
                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline"
                  >
                    WhatsApp us
                  </a>
                </span>
              </div>
            ) : null}

            <div className="flex flex-col-reverse items-stretch gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-center gap-2 text-[12.5px] text-muted">
                <Lock size={13} /> Your details stay private. No spam, ever.
              </p>
              <Button type="submit" size="lg" disabled={status === "submitting"} className="w-full sm:w-auto">
                {status === "submitting" ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    Send message
                    <ArrowRight size={18} className="transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </>
                )}
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-[13px] font-semibold text-primary">
        {label}
      </label>
      {children}
      {error ? <p className="text-[12.5px] font-medium text-red-600">{error}</p> : null}
    </div>
  );
}
