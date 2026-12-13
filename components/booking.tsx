"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { bookingOccasions, bookingPackages, site } from "@/lib/content";
import { burstConfetti } from "@/lib/confetti";
import { luxe } from "@/lib/motion";
import { PLAN_EVENT, type PlanDetail } from "@/lib/plan";
import { whatsappLink } from "@/lib/whatsapp";
import { Icon } from "@/components/icons";

const emptyForm = {
  name: "",
  whatsapp: "",
  occasion: "",
  pkg: bookingPackages[0],
  date: "",
  area: "",
  message: "",
};

const inputClass =
  "block min-h-12 w-full border-0 border-b border-muted bg-transparent px-0 py-[var(--space-xs)] text-[1.0625rem] text-ink placeholder:text-muted/70 outline-none transition-colors duration-200 focus:border-accent focus-visible:outline-none [color-scheme:light]";

/** The close: a letterpress card beside the last photograph. */
export function Booking() {
  const [form, setForm] = useState(emptyForm);
  const [sent, setSent] = useState(false);
  const [minDate, setMinDate] = useState<string>();
  const [highlight, setHighlight] = useState(0);
  const submitRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    setMinDate(d.toISOString().slice(0, 10));

    const onPlan = (e: Event) => {
      const { occasion, pkg } = (e as CustomEvent<PlanDetail>).detail;
      setSent(false);
      setForm((prev) => ({ ...prev, occasion: occasion ?? prev.occasion, pkg: pkg ?? prev.pkg }));
      setHighlight((n) => n + 1);
    };
    window.addEventListener(PLAN_EVENT, onPlan);
    return () => window.removeEventListener(PLAN_EVENT, onPlan);
  }, []);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const link = whatsappLink(
    [
      "Hi Evenemont! I'd like to book a room.",
      "",
      `Name: ${form.name}`,
      `WhatsApp: ${form.whatsapp}`,
      `Occasion: ${form.occasion}`,
      `Package: ${form.pkg}`,
      `Date: ${form.date}`,
      `Area: ${form.area}`,
      `The vibe: ${form.message || "-"}`,
    ].join("\n"),
  );

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(link, "_blank", "noopener,noreferrer");
    if (submitRef.current) burstConfetti(submitRef.current, 80);
    setSent(true);
  };

  return (
    <section id="book" aria-labelledby="book-title" className="section">
      <div className="container grid gap-[var(--space-2xl)] lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
        <div data-reveal className="lg:col-span-5">
          <h2 id="book-title">When&rsquo;s the date?</h2>
          <p className="lead mt-[var(--space-lg)] text-muted">
            Tell us what you are celebrating. Sending this opens WhatsApp with everything filled in, and we reply the same day.
          </p>

          <div className="mt-[var(--space-2xl)] grid grid-cols-[minmax(0,10rem)_minmax(0,1fr)] items-end gap-[var(--space-lg)] sm:grid-cols-[minmax(0,13rem)_minmax(0,1fr)]">
            <figure className="stock p-[var(--space-xs)]">
              <div className="relative aspect-[4/5] overflow-hidden bg-paper-3">
                <Image src="/images/occasion-proposal.webp" alt="" fill sizes="208px" className="object-cover" />
              </div>
            </figure>
            <dl className="space-y-[var(--space-md)]">
              <div>
                <dt className="text-sm text-muted">WhatsApp</dt>
                <dd>
                  <a href={whatsappLink()} target="_blank" rel="noreferrer" className="link whitespace-nowrap text-ink">
                    {site.whatsappDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Instagram</dt>
                <dd>
                  <a href={site.instagramUrl} target="_blank" rel="noreferrer" className="link text-ink">
                    {site.instagram}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Studio</dt>
                <dd className="text-ink">{site.location}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="relative lg:col-span-7 lg:col-start-6 xl:col-span-6 xl:col-start-7">
          <motion.div
            key={highlight}
            aria-hidden
            className="pointer-events-none absolute -inset-1 rounded-[6px] ring-2 ring-accent"
            initial={{ opacity: highlight ? 1 : 0 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 1.8, ease: luxe }}
          />
          <div className="stock stock-frame p-[var(--space-xl)] md:p-[var(--space-2xl)]">
            <p aria-hidden className="text-center font-outlier text-[1.75rem] italic leading-none text-ink">
              {site.name}
            </p>
            <p aria-hidden className="mt-[var(--space-xs)] text-center text-sm text-pencil">
              A room, reserved for
            </p>

            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="sent"
                  role="status"
                  className="flex min-h-[26rem] flex-col items-center justify-center text-center"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.5, ease: luxe }}
                >
                  <Icon name="sparkle" className="h-8 w-8 text-accent" />
                  <h3 className="mt-[var(--space-lg)] text-[2.25rem] font-light tracking-[-0.02em]">Sent to WhatsApp</h3>
                  <p className="mt-[var(--space-md)] max-w-[40ch] text-ink-2">
                    Your details are waiting in the chat. Press send there and we will reply the same day. If WhatsApp did not open, use the button below.
                  </p>
                  <div className="mt-[var(--space-xl)] flex flex-wrap justify-center gap-[var(--space-sm)]">
                    <a href={link} target="_blank" rel="noreferrer" className="btn btn-primary">
                      Open WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(emptyForm);
                        setSent(false);
                      }}
                      className="btn btn-line"
                    >
                      Plan another room
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  className="mt-[var(--space-xl)] grid gap-x-[var(--space-xl)] gap-y-[var(--space-lg)] md:grid-cols-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.4 }}
                >
                  <Field label="Your name" htmlFor="name">
                    <input id="name" name="name" required autoComplete="name" value={form.name} onChange={onChange} className={inputClass} />
                  </Field>
                  <Field label="WhatsApp number" htmlFor="whatsapp">
                    <input
                      id="whatsapp"
                      name="whatsapp"
                      type="tel"
                      required
                      autoComplete="tel"
                      inputMode="tel"
                      placeholder="03xx xxxxxxx"
                      value={form.whatsapp}
                      onChange={onChange}
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Occasion" htmlFor="occasion">
                    <Select id="occasion" value={form.occasion} onChange={onChange} required>
                      <option value="" disabled>
                        Choose one
                      </option>
                      {bookingOccasions.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </Select>
                  </Field>
                  <Field label="Package" htmlFor="pkg">
                    <Select id="pkg" value={form.pkg} onChange={onChange}>
                      {bookingPackages.map((p) => (
                        <option key={p}>{p}</option>
                      ))}
                    </Select>
                  </Field>
                  <Field label="Date" htmlFor="date">
                    <input id="date" name="date" type="date" required min={minDate} value={form.date} onChange={onChange} className={inputClass} />
                  </Field>
                  <Field label="Area" htmlFor="area">
                    <input id="area" name="area" required placeholder="e.g. DHA Phase 6" value={form.area} onChange={onChange} className={inputClass} />
                  </Field>
                  <div className="md:col-span-2">
                    <Field label="Tell us the vibe" htmlFor="message">
                      <textarea
                        id="message"
                        name="message"
                        rows={3}
                        placeholder="Colours, mood, a Pinterest link, anything"
                        value={form.message}
                        onChange={onChange}
                        className={`${inputClass} resize-none`}
                      />
                    </Field>
                  </div>
                  <div className="flex flex-col items-start gap-[var(--space-md)] pt-[var(--space-xs)] md:col-span-2 md:flex-row md:items-center md:justify-between">
                    <p className="max-w-[32ch] text-sm text-muted">Opens WhatsApp with your details filled in. Nothing is stored here.</p>
                    <button ref={submitRef} type="submit" className="btn btn-primary">
                      Send on WhatsApp
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-sm text-muted">
        {label}
      </label>
      {children}
    </div>
  );
}

function Select({
  id,
  children,
  ...rest
}: { id: string; children: React.ReactNode } & React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select id={id} name={id} {...rest} className={`${inputClass} cursor-pointer appearance-none pr-8 [&>option]:bg-paper`}>
        {children}
      </select>
      <Icon name="arrow" className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 rotate-90 text-muted" />
    </div>
  );
}
