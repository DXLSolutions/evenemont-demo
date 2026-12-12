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
  "w-full border-0 border-b border-candle/25 bg-transparent px-0 py-3 text-lg text-candle placeholder:text-smoke/60 outline-none transition-colors duration-500 focus:border-flame focus:shadow-[0_1px_0_0_#EFB45F] focus-visible:outline-none [color-scheme:dark]";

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
    <section id="book" aria-labelledby="book-title" className="px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <div>
          <h2 id="book-title" className="font-serif text-[clamp(2.8rem,7vw,6.8rem)] leading-[0.95] tracking-[-0.035em]">
            your moment,
            <br />
            <span className="italic">our room.</span>
          </h2>
          <p className="mt-8 max-w-[36ch] text-lg leading-relaxed text-smoke">
            Tell us what you are celebrating. Sending this opens WhatsApp with everything filled in, and we reply the same day.
          </p>

          <div className="mt-12 flex items-end gap-8">
            <div className="arch relative hidden aspect-[3/4] w-40 shrink-0 overflow-hidden bg-wine sm:block md:w-48">
              <Image src="/images/occasion-proposal.webp" alt="" fill sizes="192px" className="object-cover" />
            </div>
            <dl className="space-y-4">
              <div>
                <dt className="text-sm text-smoke">WhatsApp</dt>
                <dd>
                  <a href={whatsappLink()} target="_blank" rel="noreferrer" className="link-draw text-lg">
                    {site.whatsappDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-smoke">Instagram</dt>
                <dd>
                  <a href={site.instagramUrl} target="_blank" rel="noreferrer" className="link-draw text-lg">
                    {site.instagram}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-smoke">Studio</dt>
                <dd className="text-lg">{site.location}</dd>
              </div>
            </dl>
          </div>
        </div>

        <motion.div
          key={highlight}
          className="relative rounded-[1.5rem] bg-wine p-7 md:p-12"
          initial={highlight ? { boxShadow: "0 0 0 1px #EFB45F, 0 0 60px -10px rgba(239,180,95,0.5)" } : false}
          animate={{ boxShadow: "0 0 0 1px rgba(244,234,223,0.08), 0 0 0px 0px rgba(239,180,95,0)" }}
          transition={{ duration: 2.2, ease: luxe }}
        >
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="sent"
                role="status"
                className="flex min-h-[30rem] flex-col items-start justify-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.8, ease: luxe }}
              >
                <Icon name="sparkle" className="h-10 w-10 text-flame" />
                <h3 className="mt-8 font-serif text-5xl italic tracking-[-0.02em]">sent to WhatsApp</h3>
                <p className="mt-5 max-w-[40ch] text-lg leading-relaxed text-smoke">
                  Your details are waiting in the chat. Press send there and we will reply the same day. If WhatsApp did not open, use the button below.
                </p>
                <div className="mt-10 flex flex-wrap gap-3">
                  <a href={link} target="_blank" rel="noreferrer" className="btn btn-cherry">
                    Open WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(emptyForm);
                      setSent(false);
                    }}
                    className="btn btn-ghost"
                  >
                    Plan another room
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={onSubmit}
                className="grid gap-x-8 gap-y-8 md:grid-cols-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.6 }}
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
                <div className="flex flex-col items-start gap-5 md:col-span-2 md:flex-row md:items-center md:justify-between">
                  <p className="max-w-[34ch] text-sm text-smoke">Opens WhatsApp with your details filled in. Nothing is stored here.</p>
                  <button ref={submitRef} type="submit" className="btn btn-cherry">
                    Send on WhatsApp
                    <Icon name="arrow" className="h-4 w-4" />
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-sm text-smoke">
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
      <select id={id} name={id} {...rest} className={`${inputClass} cursor-pointer appearance-none pr-8 [&>option]:bg-wine`}>
        {children}
      </select>
      <Icon name="arrow" className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 rotate-90 text-smoke" />
    </div>
  );
}
