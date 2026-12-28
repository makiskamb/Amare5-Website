import { useState } from "react";
import { useSearchParams } from "react-router";
import { useLanguage } from "../context/LanguageContext";
import { PageHero } from "../components/PageHero";
import { BODY, CARD_TITLE, FIELD_CLASS, FIELD_STYLE, Field, GUTTER, LABEL, PAPER, SECTION_GAP, SECTION_TITLE } from "../components/editorial";
import { VillaSpecLine } from "../components/VillaSpecs";
import { VILLAS, VILLA_KEYS, type VillaKey } from "../villas";

interface Addon {
  id: string;
  label: { en: string; gr: string };
  desc: { en: string; gr: string };
  price: string;
}

const ADDONS: Addon[] = [
  {
    id: "beach",
    label: { en: "Private Beach Setup",       gr: "Ιδιωτική Παραλία" },
    desc:  { en: "Sun beds, umbrella & towel service", gr: "Ξαπλώστρες, ομπρέλα & υπηρεσία πετσέτας" },
    price: "+€50 / day",
  },
  {
    id: "boat",
    label: { en: "Sunset Boat Excursion",      gr: "Εκδρομή με Σκάφος" },
    desc:  { en: "3-hour private coastal tour",        gr: "3ωρη ιδιωτική περιήγηση ακτής" },
    price: "+€200 / person",
  },
  {
    id: "spa",
    label: { en: "In-Villa Spa Treatment",     gr: "Θεραπεία Spa στη Βίλα" },
    desc:  { en: "Massage, hammam or aromatherapy",    gr: "Μασάζ, χαμάμ ή αρωματοθεραπεία" },
    price: "+€80 / person",
  },
  {
    id: "chef",
    label: { en: "Private Chef Dinner",        gr: "Δείπνο με Ιδιωτικό Σεφ" },
    desc:  { en: "3-course Mediterranean menu",        gr: "Μεσογειακό μενού 3 πιάτων" },
    price: "+€120 / person",
  },
  {
    id: "transfer",
    label: { en: "Airport Transfer",           gr: "Μεταφορά από Αεροδρόμιο" },
    desc:  { en: "Private transfer from Kavala Airport", gr: "Ιδιωτική μεταφορά από αεροδρόμιο Καβάλας" },
    price: "+€60 / trip",
  },
  {
    id: "hamper",
    label: { en: "Welcome Hamper",             gr: "Καλάθι Υποδοχής" },
    desc:  { en: "Local honey, wine & Thassos olive oil", gr: "Τοπικό μέλι, κρασί & ελαιόλαδο Θάσου" },
    price: "+€40",
  },
];

export function BookPage() {
  const { t, lang } = useLanguage();
  const isGr = lang === "gr";
  const [params] = useSearchParams();
  const villaTypes = t.pages.villas.villaTypes;

  const [selectedVilla, setSelectedVilla] = useState<VillaKey | "">(
    () => VILLA_KEYS.find((key) => VILLAS[key].slug === params.get("villa")) ?? ""
  );
  const [selectedAddons, setSelectedAddons] = useState<Set<string>>(new Set());
  const [form, setForm] = useState({ checkIn: "", checkOut: "", guests: "", name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) => {
      const next = new Set(prev);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };
  const field = { onChange: handleChange, className: FIELD_CLASS, style: FIELD_STYLE };
  const sectionLabelStyle = { ...LABEL, letterSpacing: "0.2em", textTransform: "uppercase" as const };

  return (
    <div style={{ backgroundColor: PAPER, paddingBottom: SECTION_GAP }}>
      <PageHero
        title={isGr ? "Κράτηση" : "Book Your Stay"}
        subtitle={isGr ? "Ιδιωτικές Βίλες" : "Private Villas"}
        intro={isGr
          ? "Επιλέξτε τη βίλα και τις ημερομηνίες σας. Θα επιβεβαιώσουμε τη διαθεσιμότητα και θα επικοινωνήσουμε μαζί σας άμεσα."
          : "Choose your villa and travel dates. We'll confirm availability and respond promptly."}
      />

      {submitted ? (
        <p className="text-center py-24 px-6" style={SECTION_TITLE}>
          {isGr ? "Ευχαριστούμε για το αίτημά σας." : "Thank you for your request."}
          <span className="block mt-4" style={BODY}>
            {isGr ? "Θα επικοινωνήσουμε σύντομα μαζί σας." : "We will be in touch shortly."}
          </span>
        </p>
      ) : (
        <form onSubmit={handleSubmit} style={{ paddingTop: "clamp(56px, 6vw, 90px)" }}>
          {/* Villa */}
          <div className="am-reveal grid grid-cols-1 md:grid-cols-2 gap-y-12" style={{ paddingInline: GUTTER, columnGap: "clamp(20px, 2.8vw, 44px)" }}>
            {VILLA_KEYS.map((key) => {
              const selected = selectedVilla === key;
              return (
                <button key={key} type="button" aria-pressed={selected} onClick={() => setSelectedVilla(selected ? "" : key)} className="flex flex-col items-start text-left">
                  <img
                    src={VILLAS[key].images[0]}
                    alt=""
                    style={{ width: "100%", height: "clamp(260px, 32vw, 500px)", objectFit: "cover", display: "block", outline: selected ? "1px solid #313131" : "none", outlineOffset: "8px" }}
                  />
                  <span className="mt-6 mb-2" style={CARD_TITLE}>{villaTypes[key].title}</span>
                  <span className="mb-5" style={{ ...BODY, maxWidth: "560px", fontWeight: 400 }}>{villaTypes[key].desc}</span>
                  <span className="mb-5"><VillaSpecLine villa={key} /></span>
                  <span className="mt-auto am-link">{selected ? (isGr ? "Επιλέχθηκε" : "Selected") : (isGr ? "Επιλογή" : "Select")}</span>
                </button>
              );
            })}
          </div>

          <div style={{ height: SECTION_GAP }} />

          {/* ── Step 3: Add-ons ── (hidden for now) */}
          <section className="px-6 md:px-16 py-16" style={{ backgroundColor: "#F5F0EB", display: "none" }}>
            <div className="max-w-6xl mx-auto">
              <p className="am-reveal text-center mb-3" style={sectionLabelStyle}>
                {isGr ? "03 — Βελτιώστε τη Διαμονή σας" : "03 — Enhance Your Stay"}
              </p>
              <p
                className="text-center mb-12"
                style={{ fontFamily: "'Nanum Myeongjo', serif", fontSize: "14px", color: "#585858", opacity: 0.9 }}
              >
                {isGr ? "Προαιρετικά" : "Optional add-ons"}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {ADDONS.map((addon, addonIdx) => {
                  const isChecked = selectedAddons.has(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`am-reveal am-reveal-d${addonIdx % 5 + 1} text-left p-8 transition-all duration-300 focus:outline-none`}
                      style={{
                        backgroundColor: isChecked ? "#EDE8E1" : "transparent",
                        border: isChecked ? "1px solid rgba(49,49,49,0.2)" : "1px solid rgba(49,49,49,0.1)",
                      }}
                    >
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <h4
                          style={{
                            fontFamily: "'Afjat Trends', serif",
                            fontSize: "17px",
                            color: "#313131",
                            fontWeight: 400,
                            lineHeight: 1.25,
                          }}
                        >
                          {isGr ? addon.label.gr : addon.label.en}
                        </h4>
                        {/* Checkbox */}
                        <div
                          className="w-5 h-5 border flex-shrink-0 flex items-center justify-center transition-colors duration-200"
                          style={{
                            borderColor: isChecked ? "#313131" : "rgba(49,49,49,0.25)",
                            backgroundColor: isChecked ? "#313131" : "transparent",
                          }}
                        >
                          {isChecked && (
                            <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                              <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                            </svg>
                          )}
                        </div>
                      </div>
                      <p
                        style={{ fontFamily: "'Afjat Trends', sans-serif", fontSize: "12px", color: "#585858", lineHeight: 1.6, marginBottom: "8px" }}
                      >
                        {isGr ? addon.desc.gr : addon.desc.en}
                      </p>
                      <p
                        style={{
                          fontFamily: "'Afjat Trends', sans-serif",
                          fontSize: "11px",
                          color: "#313131",
                          fontWeight: 500,
                          letterSpacing: "0.05em",
                        }}
                      >
                        {addon.price}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Dates and details */}
          <div className="am-reveal mx-auto space-y-14" style={{ paddingInline: GUTTER, maxWidth: "1040px" }}>
            <section>
              <h2 className="mb-8" style={SECTION_TITLE}>{isGr ? "Ημερομηνίες & Άτομα" : "Dates & Guests"}</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Field label={isGr ? "Άφιξη" : "Check-in"}><input type="date" name="checkIn" value={form.checkIn} required {...field} /></Field>
                <Field label={isGr ? "Αναχώρηση" : "Check-out"}><input type="date" name="checkOut" min={form.checkIn || undefined} value={form.checkOut} required {...field} /></Field>
                <Field label={isGr ? "Αριθμός Ατόμων" : "Guests"}>
                  <select name="guests" value={form.guests} required {...field}>
                    <option value="">–</option>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={n}>{n} {n === 1 ? (isGr ? "άτομο" : "guest") : (isGr ? "άτομα" : "guests")}</option>
                    ))}
                  </select>
                </Field>
              </div>
            </section>

            <section>
              <h2 className="mb-8" style={SECTION_TITLE}>{isGr ? "Στοιχεία Επικοινωνίας" : "Your Details"}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Field label={isGr ? "Πλήρες Όνομα" : "Full Name"}><input type="text" name="name" autoComplete="name" value={form.name} required {...field} /></Field>
                <Field label={isGr ? "Τηλέφωνο" : "Phone"}><input type="tel" name="phone" autoComplete="tel" value={form.phone} {...field} /></Field>
                <div className="md:col-span-2"><Field label="Email"><input type="email" name="email" autoComplete="email" value={form.email} required {...field} /></Field></div>
                <div className="md:col-span-2"><Field label={isGr ? "Μήνυμα ή Ειδικές Απαιτήσεις" : "Message or Special Requests"}><textarea name="message" rows={4} value={form.message} {...field} /></Field></div>
              </div>
            </section>

            <section className="pt-10 border-t border-[#313131]/12">
              {selectedVilla && <p className="mb-3" style={CARD_TITLE}>{villaTypes[selectedVilla].title}</p>}
              {selectedAddons.size > 0 && (
                <ul className="mb-6">
                  {ADDONS.filter((a) => selectedAddons.has(a.id)).map((addon) => (
                    <li key={addon.id} style={BODY}>{isGr ? addon.label.gr : addon.label.en} {addon.price}</li>
                  ))}
                </ul>
              )}
              <p className="mb-8" style={{ ...BODY, maxWidth: "560px" }}>
                {isGr
                  ? "Αυτό είναι αίτημα κράτησης. Θα επιβεβαιώσουμε τη διαθεσιμότητα και θα σας αποστείλουμε προσφορά εντός 24 ωρών."
                  : "This is a reservation request. We will confirm availability and send you a tailored quote within 24 hours."}
              </p>
              <div className="flex flex-wrap items-center gap-8">
                <button type="submit" className="am-button">{isGr ? "Αποστολή Αιτήματος" : "Send Request"}</button>
                <a href="tel:+302593000000" className="am-link">+30 2593 000000</a>
              </div>
            </section>
          </div>
        </form>
      )}
    </div>
  );
}
