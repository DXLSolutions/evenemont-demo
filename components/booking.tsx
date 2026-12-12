"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { bookingOccasions, bookingPackages, site } from "@/lib/content";
import { burstConfetti } from "@/lib/confetti";
import { PLAN_EVENT, type PlanDetail } from "@/lib/plan";
import { whatsappLink } from "@/lib/whatsapp";
import { Sticker } from "@/components/sticker";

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
  "w-full rounded-2xl border-2 border-plum bg-white px-4 py-3.5 text-base text-plum placeholder:text-plum-soft/70 outline-none transition-shadow duration-200 focus:shadow-[4px_4px_0_#C2185B] focus-visible:outline-none";

export function Booking() {
  const [form, setForm] = useState(emptyForm);
  const [sent, setSent] = useState(false);
  const [minDate, setMinDate] = useState<string>();
  const [flash, setFlash] = useState(0);
  const submitRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    setMinDate(d.toISOString().slice(0, 10));

    const onPlan = (e: Event) => {
      const { occasion, pkg } = (e as CustomEvent<PlanDetail>).detail;
      setSent(false);
      setForm((prev) => ({
        ...prev,
        occasion: occasion ?? prev.occasion,
        pkg: pkg ?? prev.pkg,
      }));
      setFlash((n) => n + 1);
    };
    window.addEventListener(PLAN_EVENT, onPlan);
    return () => window.removeEventListener(PLAN_EVENT, onPlan);
  }, []);

  const onChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const message = [
    "Hi Evenemont! I'd like to book a room.",
    "",
    `Name: ${form.name}`,
    `WhatsApp: ${form.whatsapp}`,
    `Occasion: ${form.occasion}`,
    `Package: ${form.pkg}`,
    `Date: ${form.date}`,
    `Area in DHA: ${form.area}`,
    `The vibe: ${form.message || "-"}`,
  ].join("\n");
  const link = whatsappLink(message);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(link, "_blank", "noopener,noreferrer");
    if (submitRef.current) burstConfetti(submitRef.current, 110);
    setSent(true);
  };

  return (
    <section
      id="book"
      aria-labelledby="book-title"
      className="relative overflow-hidden bg-bubblegum px-5 py-24 md:px-10 md:py-32"
    >
      <Sticker
        kind="star"
        className="bob pointer-events-none absolute right-[4%] top-16 hidden h-20 w-20 md:block"
      />
      <Sticker
        kind="balloon"
        fill="#FFE066"
        className="bob pointer-events-none absolute bottom-10 left-[3%] hidden h-24 w-24 lg:block"
      />

      <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <h2
            id="book-title"
            className="font-display text-[clamp(3rem,8vw,7.5rem)] font-semibold leading-[0.9] tracking-[-0.04em]"
          >
            Your moment, our room.
          </h2>
          <p className="mt-6 max-w-[34ch] text-lg font-medium leading-relaxed md:text-xl">
            Tell us what you are celebrating. Sending this opens WhatsApp with
            everything filled in, and we reply the same day.
          </p>

          <dl className="mt-10 space-y-4 text-lg">
            <div className="flex flex-wrap items-baseline gap-x-3">
              <dt className="font-hand text-2xl">WhatsApp</dt>
              <dd>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold underline decoration-2 underline-offset-4 hover:decoration-milk"
                >
                  {site.whatsappDisplay}
                </a>
              </dd>
            </div>
            <div className="flex flex-wrap items-baseline gap-x-3">
              <dt className="font-hand text-2xl">Instagram</dt>
              <dd>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold underline decoration-2 underline-offset-4 hover:decoration-milk"
                >
                  {site.instagram}
                </a>
              </dd>
            </div>
            <div className="flex flex-wrap items-baseline gap-x-3">
              <dt className="font-hand text-2xl">Based in</dt>
              <dd className="font-semibold">{site.location}</dd>
            </div>
          </dl>
        </div>

        <motion.div
          key={flash}
          className="sticker-card relative rounded-[28px] bg-milk p-6 md:p-10"
          initial={flash ? { rotate: -1.5, scale: 0.98 } : false}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 12 }}
        >
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="sent"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="flex min-h-[28rem] flex-col items-start justify-center"
                role="status"
              >
                <motion.span
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 12,
                    delay: 0.1,
                  }}
                  className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-plum bg-mint shadow-[4px_4px_0_#2A0F3D]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-10 w-10"
                    fill="none"
                    stroke="#2A0F3D"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <motion.path
                      d="M5 12l5 5 9-10"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ delay: 0.35, duration: 0.4 }}
                    />
                  </svg>
                </motion.span>
                <h3 className="font-display mt-8 text-4xl font-semibold tracking-[-0.02em] md:text-5xl">
                  Sent to WhatsApp
                </h3>
                <p className="mt-4 max-w-[38ch] text-lg leading-relaxed text-plum-soft">
                  Your details are waiting in the chat. Press send there and we
                  will reply the same day. If WhatsApp did not open, use the
                  button below.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href={link}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-plum"
                  >
                    Open WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(emptyForm);
                      setSent(false);
                    }}
                    className="btn btn-milk"
                  >
                    Plan another room
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={onSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid gap-5 md:grid-cols-2"
              >
                <Field label="Your name" htmlFor="name">
                  <input
                    id="name"
                    name="name"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={onChange}
                    className={inputClass}
                  />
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
                  <Select
                    id="occasion"
                    value={form.occasion}
                    onChange={onChange}
                    required
                  >
                    <option value="" disabled>
                      Pick one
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
                  <input
                    id="date"
                    name="date"
                    type="date"
                    required
                    min={minDate}
                    value={form.date}
                    onChange={onChange}
                    className={inputClass}
                  />
                </Field>
                <Field label="Area in DHA" htmlFor="area">
                  <input
                    id="area"
                    name="area"
                    required
                    placeholder="e.g. Phase 6"
                    value={form.area}
                    onChange={onChange}
                    className={inputClass}
                  />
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
                <div className="flex flex-col items-start gap-4 pt-2 md:col-span-2 md:flex-row md:items-center md:justify-between">
                  <p className="max-w-[34ch] text-sm font-medium text-plum-soft">
                    Opens WhatsApp with your details filled in. No spam, ever.
                  </p>
                  <button
                    ref={submitRef}
                    type="submit"
                    className="btn btn-pink text-lg"
                  >
                    Send on WhatsApp
                    <Sticker kind="heart" fill="#FFF8FC" className="h-5 w-5" />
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

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-base font-bold">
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
}: {
  id: string;
  children: React.ReactNode;
} & React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select
        id={id}
        name={id}
        {...rest}
        className={`${inputClass} appearance-none pr-12`}
      >
        {children}
      </select>
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      >
        <path d="M6 9l6 6 6-6" />
      </svg>
    </div>
  );
}
