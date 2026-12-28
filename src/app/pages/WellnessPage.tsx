import { Link } from "react-router";
import { useLanguage } from "../context/LanguageContext";
import { CardRow } from "../components/CardRow";
import { BODY, CardPair, GUTTER, INK, MoreLink, SECTION_GAP, SECTION_TITLE, SERIF } from "../components/editorial";
import { Concierge } from "../components/Concierge";
import { experienceImages, firepitTopdown, jacuzzi, jacuzziNight, pathToSea, threeDining, threePergola, twoBathroom } from "../photos";

const pillarImages = [twoBathroom, pathToSea, firepitTopdown];

// Indexes into pages.experiences.items: spa, hiking, pools, beach, water sports, stargazing
const rituals = [5, 2, 1, 0, 3, 8];

export function WellnessPage() {
  const { t } = useLanguage();
  const w = t.pages.wellness;
  const amenities = t.pages.villas.amenities;
  const experiences = t.pages.experiences;
  const cta = t.explore.cta;

  return (
    <div style={{ backgroundColor: "#F5F0EB", paddingBottom: SECTION_GAP }}>
      {/* Centred introduction */}
      <div className="am-reveal text-center mx-auto" style={{ paddingInline: GUTTER, paddingTop: "clamp(140px, 14vw, 200px)", maxWidth: "1040px" }}>
        <h1 className="mb-4" style={SECTION_TITLE}>{w.title}</h1>
        <p className="mb-6" style={{ fontFamily: SERIF, fontSize: "21px", color: INK }}>{w.subtitle}</p>
        <p style={BODY}>{w.intro}</p>
      </div>

      {/* Three pillars */}
      <div
        className="am-reveal grid grid-cols-1 sm:grid-cols-3 gap-y-12"
        style={{ paddingInline: GUTTER, marginTop: "64px", columnGap: "clamp(14px, 2vw, 32px)" }}
      >
        {w.pillars.map((pillar, i) => (
          <div key={i}>
            <img loading="lazy" src={pillarImages[i]} alt={pillar.title} style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover", display: "block" }} />
            <h2 className="mt-5 mb-2" style={{ fontFamily: SERIF, fontSize: "21px", fontWeight: 400, letterSpacing: "0.04em", color: INK }}>{pillar.title}</h2>
            <p style={BODY}>{pillar.desc}</p>
          </div>
        ))}
      </div>

      <div style={{ height: SECTION_GAP }} />

      <CardRow
        to="/contact"
        title={w.ritualsTitle}
        intro={w.ritualsIntro}
        items={rituals.map((item) => ({ ...experiences.items[item], img: experienceImages[item] }))}
      />

      <div style={{ height: SECTION_GAP }} />

      <CardPair
        wide={{ to: "/villas", img: threePergola, label: amenities.label, title: amenities.pool.title, desc: amenities.pool.desc, cta }}
        narrow={{ to: "/villas", img: jacuzziNight, label: amenities.label, title: amenities.jacuzzi.title, desc: amenities.jacuzzi.desc, cta }}
      />

      <div style={{ height: SECTION_GAP }} />

      {/* Private chef */}
      <div className="am-reveal text-center" style={{ paddingInline: GUTTER }}>
        <h2 className="mb-10" style={SECTION_TITLE}>{w.nourishTitle}</h2>
        <Link to="/dining" viewTransition className="group block text-left">
          <img loading="lazy" src={threeDining} alt={t.dining.title2} style={{ width: "100%", height: "clamp(280px, 44vw, 680px)", objectFit: "cover", display: "block" }} />
          <h3 className="mt-5 mb-2" style={{ fontFamily: SERIF, fontSize: "21px", fontWeight: 400, color: INK }}>{t.dining.title1} {t.dining.title2}</h3>
          <p className="mb-6" style={{ ...BODY, maxWidth: "640px" }}>{t.dining.body}</p>
          <MoreLink text={cta} />
        </Link>
      </div>

      <div style={{ height: SECTION_GAP }} />

      <Concierge />
    </div>
  );
}
