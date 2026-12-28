import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useLanguage } from "../context/LanguageContext";
import { villaPath } from "../villas";
import { translations } from "../translations";
import { BODY, CARD_TITLE, GUTTER, LABEL, PAPER, SERIF, INK } from "./editorial";

type Copy = (typeof translations)["en"] | (typeof translations)["gr"];

/* Everything a visitor can search for, in one language */
function buildEntries(t: Copy) {
  const p = t.pages;
  return [
    { title: t.nav.villas, desc: p.villas.intro, to: "/villas" },
    { title: t.nav.experiences, desc: p.experiences.intro, to: "/experiences" },
    { title: t.nav.wellness, desc: p.wellness.intro, to: "/wellness" },
    { title: t.nav.dining, desc: p.dining.intro, to: "/dining" },
    { title: t.nav.gallery, desc: p.gallery.intro, to: "/gallery" },
    { title: t.nav.contact, desc: p.contact.intro, to: "/contact" },
    { title: t.nav.bookNow, desc: p.experiences.concierge.desc, to: "/book" },
    { title: p.villas.villaTypes.threeBed.title, desc: `${p.villas.villaTypes.threeBed.subtitle}. ${p.villas.villaTypes.threeBed.desc}`, to: villaPath("threeBed") },
    { title: p.villas.villaTypes.twoBed.title, desc: `${p.villas.villaTypes.twoBed.subtitle}. ${p.villas.villaTypes.twoBed.desc}`, to: villaPath("twoBed") },
    { ...p.villas.amenities.pool, to: "/villas" },
    { ...p.villas.amenities.jacuzzi, to: "/villas" },
    ...p.villas.amenities.items.map((item) => ({ ...item, to: "/villas" })),
    { title: p.villas.gettingThere.title, desc: p.villas.gettingThere.intro, to: "/villas" },
    ...p.experiences.items.map((item) => ({ ...item, to: "/experiences" })),
    ...p.dining.sections.map((section) => ({ title: section.title, desc: section.body, to: "/dining" })),
    { title: t.footer.privacyPolicy, desc: "", to: "/privacy" },
    { title: t.footer.cookiePolicy, desc: "", to: "/cookies" },
    { title: t.footer.terms, desc: "", to: "/terms" },
  ];
}

/* Ignore case, accents and the Greek final sigma */
const normalise = (text: string) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/ς/g, "σ");

const PAGE_COUNT = 7;

export function SearchPanel({ onClose }: { onClose: () => void }) {
  const { t, lang } = useLanguage();
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Results show in the current language but match text in either one
  const entries = useMemo(() => {
    const en = buildEntries(translations.en);
    const gr = buildEntries(translations.gr);
    return (lang === "gr" ? gr : en).map((entry, i) => ({
      ...entry,
      titles: normalise(`${en[i].title} ${gr[i].title}`),
      text: normalise(`${en[i].title} ${gr[i].title} ${en[i].desc} ${gr[i].desc}`),
    }));
  }, [lang]);

  const words = normalise(query).split(/\s+/).filter(Boolean);
  const results = words.length
    ? entries
        .filter((entry) => words.every((word) => entry.text.includes(word)))
        .sort((a, b) => Number(words.every((w) => b.titles.includes(w))) - Number(words.every((w) => a.titles.includes(w))))
    : entries.slice(0, PAGE_COUNT);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!words.length || !results.length) return;
    onClose();
    navigate(results[0].to);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.search.label}
      data-lenis-prevent
      className="fixed inset-0 z-[100] overflow-y-auto"
      style={{ backgroundColor: PAPER, paddingInline: GUTTER, paddingTop: "clamp(120px, 12vw, 170px)", paddingBottom: "80px", animation: "am-loader-in 0.3s ease both" }}
    >
      <form onSubmit={handleSubmit} role="search">
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.search.placeholder}
          aria-label={t.search.label}
          className="w-full bg-transparent border-b border-[#313131]/45 pb-4 outline-none focus:border-[#313131] placeholder:text-[#313131]/50"
          style={{ fontFamily: SERIF, fontSize: "clamp(22px, 2.6vw, 36px)", color: INK }}
        />
      </form>

      <p className="uppercase tracking-[0.2em] mt-10 mb-2" style={LABEL} aria-live="polite">
        {!words.length ? t.search.suggestions : results.length ? `${t.search.results} (${results.length})` : t.search.empty}
      </p>
      <ul>
        {results.map((entry, i) => (
          <li key={i} className="border-b border-[#313131]/12">
            <Link to={entry.to} viewTransition onClick={onClose} className="block py-5 hover:opacity-60 transition-opacity">
              <span className="block" style={CARD_TITLE}>{entry.title}</span>
              {entry.desc && <span className="block mt-1 line-clamp-2" style={{ ...BODY, maxWidth: "760px" }}>{entry.desc}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
