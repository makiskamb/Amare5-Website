import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { PageHero } from "../components/PageHero";
import { BODY, CARD_TITLE, FIELD_CLASS, FIELD_STYLE, Field, GUTTER, Label, PAPER, SECTION_GAP, SECTION_TITLE } from "../components/editorial";
import { facadeNight } from "../photos";

const STEPS = [
  { step: "01", title: "Inquire", body: "Send us a message with your preferred dates, villa, and number of guests. No commitment required." },
  { step: "02", title: "Confirm", body: "We'll respond within 24 hours with availability, a tailored quote, and all the details you need." },
  { step: "03", title: "Arrive", body: "Once confirmed, simply arrive and let us take care of everything. Your stay begins the moment you do." },
];

const FAQ = [
  { q: "What is the minimum stay?", a: "Our villas require a minimum of 3 nights. During peak season (July–August) a 7-night minimum applies." },
  { q: "What is your pricing?", a: "Rates vary by villa, season, and duration. Contact us for a tailored quote — we're happy to find the best option for your stay." },
  { q: "What is included in the villa?", a: "Each villa includes daily housekeeping, welcome hamper, private pool, high-speed Wi-Fi, air conditioning, and a fully equipped kitchen." },
  { q: "What is your cancellation policy?", a: "Cancellations 90+ days before arrival receive a full refund. 60–90 days: 50% refund. Under 60 days: non-refundable. See our Terms & Conditions for full details." },
  { q: "Can I host events or gatherings?", a: "Small private gatherings for villa guests are welcome. Larger events require prior approval — please mention this in your enquiry." },
  { q: "Are pets allowed?", a: "We love animals, but unfortunately pets are not permitted in our villas at this time." },
  { q: "Is airport transfer available?", a: "Yes. We can arrange private transfers from Kavala Airport (KVA) or Thessaloniki Airport (SKG). Please enquire when booking." },
  { q: "Can I request early check-in or late check-out?", a: "We'll do our best to accommodate, subject to availability. Please let us know in advance and we'll arrange it." },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[#313131]/12">
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="w-full flex items-center justify-between gap-6 py-5 text-left">
        <span style={{ ...CARD_TITLE, fontSize: "17px" }}>{question}</span>
        <span aria-hidden="true" className="transition-transform duration-300" style={{ transform: open ? "rotate(45deg)" : "none", fontSize: "20px", lineHeight: 1 }}>+</span>
      </button>
      <div className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: open ? "1fr" : "0fr" }}>
        <p className="overflow-hidden" style={BODY}><span className="block pb-6">{answer}</span></p>
      </div>
    </div>
  );
}

export function ContactPage() {
  const { t } = useLanguage();
  const pc = t.pages.contact;
  const villaTypes = t.pages.villas.villaTypes;

  const [form, setForm] = useState({ name: "", email: "", phone: "", dates: "", guests: "", villa: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };
  const field = { onChange: handleChange, className: FIELD_CLASS, style: FIELD_STYLE };

  return (
    <div style={{ backgroundColor: PAPER, paddingBottom: SECTION_GAP }}>
      <PageHero title={pc.heroTitle} subtitle={pc.heroSubtitle} intro={pc.intro} image={facadeNight} />
      <div style={{ height: SECTION_GAP }} />

      {/* Form beside contact details */}
      <div className="grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-y-16" style={{ paddingInline: GUTTER, columnGap: "clamp(40px, 8vw, 140px)" }}>
        {submitted ? (
          <p className="self-center" style={CARD_TITLE}>{pc.form.success}</p>
        ) : (
          <form onSubmit={handleSubmit} className="am-reveal space-y-8">
            <Field label={pc.form.name}><input type="text" name="name" autoComplete="name" value={form.name} required {...field} /></Field>
            <Field label={pc.form.email}><input type="email" name="email" autoComplete="email" value={form.email} required {...field} /></Field>
            <Field label={pc.form.phone}><input type="tel" name="phone" autoComplete="tel" value={form.phone} {...field} /></Field>
            <div className="grid grid-cols-2 gap-6">
              <Field label={pc.form.dates}><input type="text" name="dates" value={form.dates} placeholder="DD/MM – DD/MM" {...field} /></Field>
              <Field label={pc.form.guests}><input type="number" name="guests" min={1} max={10} value={form.guests} {...field} /></Field>
            </div>
            <Field label={pc.form.villaLabel}>
              <select name="villa" value={form.villa} {...field}>
                <option value="">{pc.selectVilla}</option>
                <option value="threeBed">{villaTypes.threeBed.title}</option>
                <option value="twoBed">{villaTypes.twoBed.title}</option>
              </select>
            </Field>
            <Field label={pc.form.message}><textarea name="message" rows={4} value={form.message} {...field} /></Field>
            <button type="submit" className="am-button">{pc.form.submit}</button>
          </form>
        )}

        <div className="am-reveal space-y-10">
          <div>
            <Label>{pc.reachUs}</Label>
            <p style={BODY}>
              <a href="tel:+302593000000" className="hover:underline">+30 2593 000000</a><br />
              <a href="mailto:info@amare5.gr" className="hover:underline">info@amare5.gr</a>
            </p>
          </div>
          <div>
            <Label>{t.footer.locationLabel}</Label>
            <p style={BODY}>{t.footer.locationLine1}<br />{t.footer.locationLine2}</p>
          </div>
          <div>
            <Label>Check-in / Check-out</Label>
            <p style={BODY}>From 15:00 / Until 11:00<br />Early check-in and late check-out available upon request.</p>
          </div>
          <div>
            <Label>{pc.hours}</Label>
            <p style={BODY}>{pc.hoursValue}</p>
          </div>
          <div>
            <Label>{t.footer.followUsLabel}</Label>
            <div className="flex gap-6">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="am-link">Instagram</a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="am-link">Facebook</a>
            </div>
          </div>
        </div>
      </div>

      <div style={{ height: SECTION_GAP }} />

      {/* How it works */}
      <div className="am-reveal grid grid-cols-1 md:grid-cols-3 gap-10" style={{ paddingInline: GUTTER }}>
        {STEPS.map(({ step, title, body }) => (
          <div key={step} className="pt-6 border-t border-[#313131]/12">
            <Label>{step}</Label>
            <h3 className="mb-2" style={CARD_TITLE}>{title}</h3>
            <p style={BODY}>{body}</p>
          </div>
        ))}
      </div>

      <div style={{ height: SECTION_GAP }} />

      <div className="am-reveal" style={{ paddingInline: GUTTER }}>
        <iframe
          title="Amare5 location map"
          src="https://www.google.com/maps?q=40.6251637,24.555295&z=15&output=embed"
          loading="lazy"
          style={{ width: "100%", height: "clamp(320px, 38vw, 520px)", border: 0, display: "block" }}
        />
        <div className="mt-6">
          <a href="https://maps.app.goo.gl/tdY4uUm5DF5hUXog6" target="_blank" rel="noopener noreferrer" className="am-link">{t.pages.villas.directions}</a>
        </div>
      </div>

      <div style={{ height: SECTION_GAP }} />

      <div className="am-reveal mx-auto" style={{ paddingInline: GUTTER, maxWidth: "1040px" }}>
        <h2 className="mb-8 text-center" style={SECTION_TITLE}>Frequently Asked Questions</h2>
        {FAQ.map(({ q, a }) => <FAQItem key={q} question={q} answer={a} />)}
      </div>
    </div>
  );
}
