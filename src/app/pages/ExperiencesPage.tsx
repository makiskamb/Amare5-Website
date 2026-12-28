import { Link } from "react-router";
import { SwipeRow } from "../components/SwipeRow";
import { BODY, CARD_TITLE, MoreLink } from "../components/editorial";
import { useLanguage } from "../context/LanguageContext";
import { experienceImages, poolSunset, threeTerrace } from "../photos";

const LABEL_STYLE = { fontFamily: "'Afjat Trends', sans-serif", fontSize: "10px", color: "#585858", fontWeight: 500 } as const;
const BODY_STYLE = { fontFamily: "'Nanum Myeongjo', serif", color: "#313131", opacity: 0.75 } as const;

export function ExperiencesPage() {
  const { t } = useLanguage();
  const pe = t.pages.experiences;
  const ex = t.experiences;

  const gridItems = [
    { ...pe.items[0], img: experienceImages[0] },
    { ...pe.items[1], img: experienceImages[1] },
    { ...pe.items[2], img: experienceImages[2] },
    { ...pe.items[6], img: experienceImages[6] },
    { ...pe.items[7], img: experienceImages[7] },
    { ...pe.items[8], img: experienceImages[8] },
  ];

  const featured = [
    { ...pe.items[3], img: experienceImages[3] },
    { ...pe.items[4], img: experienceImages[4] },
    { ...pe.items[5], img: experienceImages[5] },
  ];

  return (
    <div style={{ backgroundColor: "#F5F0EB" }}>

      {/* ── Top breathing room — clears the fixed header ── */}
      <div style={{ height: "clamp(96px, 12vw, 140px)" }} />

      {/* ── Title block — centered, quiet ── */}
      <div className="am-reveal text-center px-6" style={{ paddingBottom: "clamp(56px, 7vw, 96px)" }}>
        <p className="uppercase tracking-[0.2em] mb-6" style={LABEL_STYLE}>
          {pe.heroSubtitle}
        </p>
        <h1
          className="mb-4"
          style={{ fontFamily: "'Afjat Trends', serif", fontSize: "clamp(26px, 2.6vw, 38px)", color: "#313131", fontWeight: 400, lineHeight: 1.15 }}
        >
          {pe.heroTitle}
        </h1>
        <p
          className="mx-auto"
          style={{ ...BODY_STYLE, fontSize: "14px", lineHeight: 1.9, maxWidth: "560px" }}
        >
          {pe.intro}
        </p>
      </div>

      {/* ── Two asymmetric portrait images ── */}
      <div className="px-(--gutter)" style={{ paddingBottom: "clamp(56px, 7vw, 96px)" }}>
        <div className="grid grid-cols-1 md:grid-cols-2 items-start" style={{ gap: "clamp(24px, 4vw, 56px)" }}>
          <div className="am-reveal">
            <img
              loading="lazy"
              src={threeTerrace}
              alt={ex.poolsCaption}
              style={{ width: "100%", height: "clamp(280px, 32vw, 420px)", objectFit: "cover", display: "block" }}
            />
            <div style={{ paddingTop: "20px", maxWidth: "360px" }}>
              <h3
                className="mb-2"
                style={{ fontFamily: "'Afjat Trends', serif", fontSize: "16px", color: "#313131", fontWeight: 400 }}
              >
                {ex.poolsCaption}
              </h3>
              <p style={{ ...BODY_STYLE, fontSize: "14px", lineHeight: 1.8 }}>
                {pe.items[1].desc}
              </p>
            </div>
          </div>

          <div className="am-reveal am-reveal-d1" style={{ marginTop: "clamp(-40px, -4vw, -24px)" }}>
            <img
              loading="lazy"
              src={poolSunset}
              alt={ex.sunsetCaption}
              style={{ width: "100%", height: "clamp(380px, 46vw, 620px)", objectFit: "cover", display: "block" }}
            />
          </div>
        </div>
      </div>

      {/* ── The Experiences — left text · right 3-col grid ── */}
      <div className="px-(--gutter)" style={{ paddingTop: "clamp(56px, 7vw, 96px)", paddingBottom: "clamp(40px, 5vw, 64px)" }}>
        <div className="grid grid-cols-1 md:grid-cols-[28fr_72fr]" style={{ gap: "clamp(24px, 4vw, 56px)" }}>
          <div className="am-reveal">
            <h2
              className="mb-3"
              style={{ fontFamily: "'Afjat Trends', serif", fontSize: "clamp(22px, 2.4vw, 30px)", color: "#313131", fontWeight: 400 }}
            >
              {pe.sectionTitle}
            </h2>
            <p style={{ ...BODY_STYLE, fontSize: "14px", lineHeight: 1.8 }}>
              {pe.sectionSubtitle}
            </p>
          </div>

          <ExperienceScroller items={gridItems} />
        </div>
      </div>

      {/* ── Featured Experiences label — flanked by thin rules ── */}
      <div className="flex items-center px-(--gutter)" style={{ padding: "clamp(40px, 5vw, 56px) var(--gutter)", gap: "clamp(16px, 3vw, 40px)" }}>
        <div style={{ flex: 1, borderTop: "1px solid rgba(49,49,49,0.12)" }} />
        <p className="uppercase tracking-[0.2em] whitespace-nowrap" style={LABEL_STYLE}>
          {pe.featuredLabel}
        </p>
        <div style={{ flex: 1, borderTop: "1px solid rgba(49,49,49,0.12)" }} />
      </div>

      {/* ── Alternating image + text sections — dominant image, top-aligned text pinned bottom ── */}
      {featured.map((item, i) => {
        const textFirst = i % 2 === 0;
        const textCol = (
          <div
            key="text"
            className="am-reveal flex flex-col justify-between h-full"
            style={{ paddingTop: "4px", paddingBottom: "4px" }}
          >
            <div>
              <h3
                className="mb-3"
                style={{ fontFamily: "'Afjat Trends', serif", fontSize: "clamp(20px, 2.2vw, 28px)", color: "#313131", fontWeight: 400 }}
              >
                {item.title}
              </h3>
              <p style={{ ...BODY_STYLE, fontSize: "14px", lineHeight: 1.9, maxWidth: "380px" }}>
                {item.desc}
              </p>
            </div>
            <div>
              <div style={{ borderTop: "1px solid rgba(49,49,49,0.12)", marginBottom: "20px" }} />
              <Link
                to="/contact"
                className="am-link"
              >
                {t.explore.cta}
              </Link>
            </div>
          </div>
        );
        const imageCol = (
          <div key="image" className="am-reveal am-reveal-d1">
            <img
              loading="lazy"
              src={item.img}
              alt={item.title}
              style={{ width: "100%", height: "clamp(420px, 48vw, 640px)", objectFit: "cover", display: "block" }}
            />
          </div>
        );
        return (
          <div key={i} className="px-(--gutter)" style={{ paddingBottom: "clamp(32px, 4vw, 56px)" }}>
            <div
              className="hidden md:grid"
              style={{
                gridTemplateColumns: textFirst ? "36fr 64fr" : "64fr 36fr",
                gap: "clamp(24px, 4vw, 56px)",
              }}
            >
              {textFirst ? [textCol, imageCol] : [imageCol, textCol]}
            </div>
            {/* Mobile stacked fallback */}
            <div className="grid grid-cols-1 md:hidden" style={{ gap: "24px" }}>
              {imageCol}
              {textCol}
            </div>
          </div>
        );
      })}

      {/* ── Amare5 Concierge — footer CTA ── */}
      <div className="px-(--gutter)" style={{ paddingTop: "clamp(56px, 7vw, 96px)", paddingBottom: "clamp(56px, 7vw, 96px)" }}>
        <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "clamp(24px, 4vw, 56px)" }}>
          <div className="am-reveal">
            <h2
              style={{ fontFamily: "'Afjat Trends', serif", fontSize: "clamp(26px, 2.6vw, 38px)", color: "#313131", fontWeight: 400 }}
            >
              {pe.concierge.title}
            </h2>
          </div>
          <div className="am-reveal am-reveal-d1">
            <p className="mb-6" style={{ ...BODY_STYLE, fontSize: "14px", lineHeight: 1.9, maxWidth: "440px" }}>
              {pe.concierge.desc}
            </p>
            <ul className="flex flex-col gap-2">
              <li>
                <Link
                  to="/book"
                  className="am-link"
                >
                  {pe.concierge.link1}
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="am-link"
                >
                  {pe.concierge.link2}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

    </div>
  );
}

/* Swipeable row, two cards in full view and the next one fading in */
function ExperienceScroller({ items }: { items: { title: string; desc: string; img: string }[] }) {
  const { t } = useLanguage();
  return (
    <SwipeRow gap="clamp(20px, 2.4vw, 32px)">
      {items.map((item, i) => (
        <Link key={i} to="/contact" viewTransition className="group flex flex-col items-start" style={{ flex: "0 0 auto", width: "max(230px, 42%)" }}>
          <img loading="lazy" src={item.img} alt={item.title} style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", display: "block" }} />
          <h3 className="mt-5 mb-2" style={CARD_TITLE}>{item.title}</h3>
          <p className="mb-6 line-clamp-4" style={BODY}>{item.desc}</p>
          <span className="mt-auto"><MoreLink text={t.explore.cta} /></span>
        </Link>
      ))}
    </SwipeRow>
  );
}
