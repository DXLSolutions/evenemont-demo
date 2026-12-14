"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { bookingOccasions, bookingPackages, site } from "@/lib/content";
import { burstConfetti } from "@/lib/confetti";
import { luxe } from "@/lib/motion";
import { PLAN_EVENT, type PlanDetail } from "@/lib/plan";
import { whatsappLink } from "@/lib/whatsapp";
import { Icon, type IconName } from "@/components/icons";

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
  "block min-h-12.5 w-full rounded-xl border border-line-2 bg-ink/70 px-4 py-3 text-[0.95rem] text-cream placeholder:text-faint outline-none transition-[border-color,background-color,box-shadow] duration-300 hover:border-white/20 focus:border-gold/60 focus:bg-ink focus:shadow-[0_0_0_4px_rgb(232_198_144/0.12)] focus-visible:outline-none scheme-light";

/** The form, in a lit window, with the ways to reach us beside it. */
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
      setForm((prev) => ({
        ...prev,
        occasion: occasion ?? prev.occasion,
        pkg: pkg ?? prev.pkg,
      }));
      setHighlight((n) => n + 1);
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

  const contacts: {
    icon: IconName;
    label: string;
    value: string;
    href?: string;
  }[] = [
    {
      icon: "whatsapp",
      label: "WhatsApp",
      value: site.whatsappDisplay,
      href: whatsappLink(),
    },
    {
      icon: "instagram",
      label: "Instagram",
      value: site.instagram,
      href: site.instagramUrl,
    },
    { icon: "pin", label: "Studio", value: site.location },
  ];

  return (
    <section
      id="book"
      aria-labelledby="book-title"
      className="section relative overflow-x-clip"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-[-10%] top-1/4 -z-10 h-160 w-160 rounded-full bg-[radial-gradient(closest-side,rgb(232_198_144/0.08),transparent)]"
      />
      <div className="shell grid items-start gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div data-reveal className="lg:sticky lg:top-28">
          <p className="eyebrow">Book a room</p>
          <h2 id="book-title" className="mt-5">
            When&rsquo;s the <span className="accent">date?</span>
          </h2>
          <p className="lead mt-6 max-w-md">
            Tell us what you are celebrating. Sending this opens WhatsApp with
            everything filled in, and we reply the same day.
          </p>

          <ul className="mt-10 space-y-3">
            {contacts.map((c) => {
              const inner = (
                <>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold/10 text-gold">
                    <Icon name={c.icon} className="h-5 w-5" />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-[0.75rem] font-medium text-muted">
                      {c.label}
                    </span>
                    <span className="mt-1 block font-semibold text-cream">
                      {c.value}
                    </span>
                  </span>
                  {c.href && (
                    <Icon
                      name="arrow"
                      className="ml-auto h-4 w-4 -rotate-45 text-faint transition-colors group-hover:text-gold"
                    />
                  )}
                </>
              );
              return (
                <li key={c.label}>
                  {c.href ? (
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noreferrer"
                      className="card card-hover group flex items-center gap-4 rounded-md p-3.5 pr-5"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="card flex items-center gap-4 rounded-md p-3.5 pr-5">
                      {inner}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="dark-scope relative mt-8 hidden h-44 overflow-hidden rounded-lg border border-line lg:block">
            <Image
              src="/images/room-rose-petal-bed.webp"
              alt=""
              fill
              sizes="440px"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(to_right,rgb(13_10_11/0.85),transparent_70%)]"
            />
            <p className="absolute bottom-5 left-5 max-w-[16ch] font-display text-[1.25rem] font-bold leading-tight tracking-[-0.035em] text-cream">
              Setup before you arrive. Gone after.
            </p>
          </div>
        </div>

        <div className="relative">
          <motion.div
            key={highlight}
            aria-hidden
            className="pointer-events-none absolute -inset-1.5 rounded-[calc(var(--radius-xl)+6px)] ring-2 ring-gold"
            initial={{ opacity: highlight ? 1 : 0 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 2, ease: luxe }}
          />
          <div
            data-reveal
            className="card overflow-hidden rounded-xl border-line-2 shadow-[0_50px_100px_-40px_rgb(0_0_0/0.9)]"
          >
            <div className="flex items-center gap-3 border-b border-line px-6 py-4">
              <span className="tile h-9 w-9 rounded-[10px]">
                <Icon name="calendar" className="h-4.5 w-4.5" />
              </span>
              <span className="leading-tight">
                <span className="block text-[0.925rem] font-semibold text-cream">
                  Plan your room
                </span>
                <span className="block text-[0.75rem] text-muted">
                  Takes about a minute
                </span>
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="sent"
                    role="status"
                    className="flex min-h-120 flex-col items-center justify-center text-center"
                    initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.6, ease: luxe }}
                  >
                    <span className="tile h-16 w-16 rounded-md">
                      <Icon name="sparkle" className="h-7 w-7" />
                    </span>
                    <h3 className="mt-8 text-[2rem] font-bold tracking-[-0.045em]">
                      Sent to <span className="accent">WhatsApp</span>
                    </h3>
                    <p className="mt-4 max-w-[40ch] text-muted">
                      Your details are waiting in the chat. Press send there and
                      we will reply the same day. If WhatsApp did not open, use
                      the button below.
                    </p>
                    <div className="mt-10 flex flex-wrap justify-center gap-3">
                      <a
                        href={link}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-gold"
                      >
                        Open WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setForm(emptyForm);
                          setSent(false);
                        }}
                        className="btn btn-dark"
                      >
                        Plan another room
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={onSubmit}
                    className="grid gap-5 md:grid-cols-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.4 }}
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
                        pattern="\+?[0-9\(][0-9 \(\)\-]{8,17}"
                        title="A phone number, like 0300 1234567 or +92 300 1234567"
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
                    <Field label="Area" htmlFor="area">
                      <input
                        id="area"
                        name="area"
                        required
                        placeholder="e.g. DHA Phase 6"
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
                          rows={4}
                          placeholder="Colours, mood, a Pinterest link, anything"
                          value={form.message}
                          onChange={onChange}
                          className={`${inputClass} resize-none`}
                        />
                      </Field>
                    </div>
                    <div className="flex flex-col items-start gap-4 pt-2 md:col-span-2 md:flex-row md:items-center md:justify-between">
                      <p className="flex max-w-[34ch] items-center gap-2 text-[0.85rem] text-muted">
                        <Icon
                          name="check"
                          className="h-4 w-4 shrink-0 text-mint"
                          strokeWidth={2}
                        />
                        Opens WhatsApp with your details. Nothing is stored
                        here.
                      </p>
                      <button
                        ref={submitRef}
                        type="submit"
                        className="btn btn-gold w-full md:w-auto"
                      >
                        <Icon name="whatsapp" className="h-4.5 w-4.5" />
                        Send on WhatsApp
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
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
      <label
        htmlFor={htmlFor}
        className="mb-2 block text-[0.8125rem] font-semibold text-cream-2"
      >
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
        className={`${inputClass} cursor-pointer appearance-none pr-10 [&>option]:bg-surface`}
      >
        {children}
      </select>
      <Icon
        name="arrow"
        className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 rotate-90 text-muted"
      />
    </div>
  );
}
