"use client";

import { useMemo, useState } from "react";
import { bookingOccasions, site } from "@/lib/content";

function buildWhatsAppLink(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function Booking() {
  const [form, setForm] = useState({
    name: "",
    whatsapp: "",
    occasion: "",
    date: "",
    area: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const waLink = useMemo(() => {
    const lines = [
      "Hi Evenemont! I'd like to book a room styling.",
      "",
      `Name: ${form.name || "-"}`,
      `WhatsApp: ${form.whatsapp || "-"}`,
      `Occasion: ${form.occasion || "-"}`,
      `Date: ${form.date || "-"}`,
      `Area in DHA: ${form.area || "-"}`,
      `Message: ${form.message || "-"}`,
    ];
    return buildWhatsAppLink(lines.join("\n"));
  }, [form]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(waLink, "_blank", "noopener,noreferrer");
    setStatus("success");
  };

  return (
    <section id="book" className="bg-blush px-5 py-24 md:px-10 md:py-36 lg:py-44">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-muted">
            <span className="mr-3 inline-block h-[5px] w-[5px] translate-y-[-2px] rounded-full bg-cherry align-middle" aria-hidden />
            Book your moment
          </p>
          <h2 className="mt-6 font-serif text-[clamp(48px,7.8vw,136px)] leading-[0.84] tracking-[-0.045em] text-cocoa">
            your moment,
            <br />
            <span className="italic text-cherry">our room.</span>
          </h2>
          <p className="mt-8 max-w-[400px] text-[16px] leading-[1.9] text-muted">
            Tell us what you’re celebrating. We’ll take it from there — and make it look like you meant it.
          </p>

          <div className="mt-12 space-y-4 text-[14px] leading-[1.8] text-cocoa">
            <p>
              <span className="text-muted">WhatsApp</span>{" "}
              <a className="border-b border-cocoa/25 pb-0.5 transition-colors hover:text-cherry" href={`https://wa.me/${site.whatsappNumber}`} target="_blank" rel="noreferrer">
                {site.whatsappDisplay}
              </a>
            </p>
            <p>
              <span className="text-muted">Instagram</span>{" "}
              <a className="border-b border-cocoa/25 pb-0.5 transition-colors hover:text-cherry" href={site.instagramUrl} target="_blank" rel="noreferrer">
                {site.instagram}
              </a>
            </p>
            <p>
              <span className="text-muted">Based in</span> {site.location}
            </p>
          </div>
        </div>

        <div className="lg:pt-10">
          {status === "success" ? (
            <div className="border border-[rgba(43,27,24,0.15)] bg-cream/50 p-8 md:p-12">
              <p className="font-script text-[42px] leading-none text-cherry">it’s in motion</p>
              <h3 className="mt-4 font-serif text-[clamp(36px,4vw,64px)] leading-[0.95] tracking-[-0.03em] text-cocoa">
                We got your details.
              </h3>
              <p className="mt-6 max-w-[420px] text-[15px] leading-[1.85] text-muted">
                WhatsApp should have opened with your message. If it didn’t, tap below and we’ll pick it up from there.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center bg-cocoa px-7 py-4 text-[11px] uppercase tracking-[0.2em] text-cream transition-colors duration-300 hover:bg-cherry"
                >
                  Open WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="inline-flex items-center border border-cocoa/30 px-7 py-4 text-[11px] uppercase tracking-[0.2em] text-cocoa transition-colors duration-300 hover:border-cherry hover:text-cherry"
                >
                  Send another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <Field label="Your name" htmlFor="name">
                  <input id="name" name="name" type="text" required value={form.name} onChange={onChange} placeholder="Your name" className={inputClass} />
                </Field>
                <Field label="WhatsApp number" htmlFor="whatsapp">
                  <input id="whatsapp" name="whatsapp" type="tel" required value={form.whatsapp} onChange={onChange} placeholder="+92 ..." className={inputClass} />
                </Field>
              </div>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <Field label="Occasion" htmlFor="occasion">
                  <div className="relative">
                    <select id="occasion" name="occasion" required value={form.occasion} onChange={onChange} className={`${inputClass} appearance-none pr-8`}>
                      <option value="" disabled>Pick one</option>
                      {bookingOccasions.map((o) => (
                        <option key={o} value={o}>{o}</option>
                      ))}
                    </select>
                    <span className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-muted" aria-hidden>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </span>
                  </div>
                </Field>
                <Field label="Date" htmlFor="date">
                  <input id="date" name="date" type="date" required value={form.date} onChange={onChange} className={inputClass} />
                </Field>
              </div>

              <Field label="Area in DHA" htmlFor="area">
                <input id="area" name="area" type="text" required value={form.area} onChange={onChange} placeholder="e.g. Phase 6" className={inputClass} />
              </Field>

              <Field label="Tell us the vibe" htmlFor="message">
                <textarea id="message" name="message" rows={3} value={form.message} onChange={onChange} placeholder="Colours, mood, a Pinterest link, anything..." className={`${inputClass} resize-none`} />
              </Field>

              <div className="flex flex-col items-start gap-5 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-[300px] text-[13px] leading-[1.8] text-muted">
                  This will open WhatsApp with your details pre-filled. No spam, ever.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center bg-cocoa px-8 py-4 text-[11px] uppercase tracking-[0.22em] text-cream transition-colors duration-300 hover:bg-cherry"
                >
                  Send on WhatsApp
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div className="group">
      <label htmlFor={htmlFor} className="mb-2 block font-sans text-[11px] uppercase tracking-[0.22em] text-muted">
        {label}
      </label>
      {children}
    </div>
  );
}

const inputClass =
  "w-full border-0 border-b border-[rgba(43,27,24,0.35)] bg-transparent px-0 py-3 font-sans text-[16px] leading-[1.4] text-cocoa placeholder:text-[#6E5C57] outline-none transition-colors duration-300 focus:border-cherry focus-visible:outline-2 focus-visible:outline-cocoa focus-visible:outline-offset-4";
