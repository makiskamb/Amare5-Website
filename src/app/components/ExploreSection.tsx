import { Link } from "react-router";
import { villaPath } from "../villas";
import { useLanguage } from "../context/LanguageContext";
import { NightFilm } from "./NightFilm";
import { CardRow } from "./CardRow";
import { BODY, CardPair, GUTTER, LABEL, MoreLink, SECTION_GAP, SECTION_TITLE } from "./editorial";
import { experienceImages, gardenDusk, loungePool, pathToSea, poolDetail, poolFloat, stoneSea, threeDining, villasNight, windowDusk } from "../photos";

export function ExploreSection() {
  const { t } = useLanguage();
  const ex = t.explore;
  const villas = t.pages.villas;

  return (
    <div style={{ backgroundColor: "#F5F0EB", paddingBottom: SECTION_GAP }}>
      {/* Caption under the hero */}
      <div className="am-reveal" style={{ paddingInline: GUTTER, paddingTop: "32px" }}>
        <p className="uppercase tracking-[0.2em] mb-4" style={LABEL}>{ex.label}</p>
        <h2 className="mb-6" style={SECTION_TITLE}>{ex.title}</h2>
        <Link to="/villas" viewTransition className="group inline-block">
          <MoreLink text={ex.cta} />
        </Link>
      </div>

      <div style={{ height: SECTION_GAP }} />

      <CardPair
        wide={{ to: "/villas", img: villasNight, label: ex.cardVillas.category, title: ex.cardVillas.title, desc: ex.cardVillas.desc, cta: ex.cta }}
        narrow={{ to: "/gallery", img: pathToSea, label: ex.cardGallery.category, title: ex.cardGallery.title, desc: ex.cardGallery.desc, cta: ex.cta }}
      />

      <div style={{ height: SECTION_GAP }} />

      {/* Welcome statement */}
      <div className="am-reveal text-center mx-auto" style={{ paddingInline: GUTTER, maxWidth: "980px" }}>
        <p className="uppercase tracking-[0.2em] mb-4" style={LABEL}>{t.about.label}</p>
        <h2 className="mb-6" style={SECTION_TITLE}>{t.about.title}</h2>
        <p className="mb-4" style={BODY}>{t.about.p1}</p>
        <p style={BODY}>{t.about.p2}</p>
      </div>

      {/* Three quiet portraits, the middle one set lower */}
      <div className="grid grid-cols-2 md:grid-cols-3 items-start" style={{ paddingInline: GUTTER, marginTop: "clamp(56px, 6vw, 96px)", gap: "clamp(16px, 2.8vw, 44px)" }}>
        {[poolDetail, poolFloat, loungePool].map((src, i) => (
          <img
            key={src}
            loading="lazy"
            src={src}
            alt=""
            className={`am-reveal am-reveal-d${i + 1} ${i === 1 ? "mt-12 md:mt-24" : ""} ${i === 2 ? "max-md:hidden" : ""}`}
            style={{ width: "100%", aspectRatio: "2 / 3", objectFit: "cover" }}
          />
        ))}
      </div>

      <div style={{ height: SECTION_GAP }} />

      <CardPair
        flip
        narrow={{ to: villaPath("twoBed"), img: gardenDusk, label: villas.accommodationLabel, title: villas.villaTypes.twoBed.title, desc: villas.villaTypes.twoBed.desc, cta: ex.cta }}
        wide={{ to: villaPath("threeBed"), img: windowDusk, label: villas.accommodationLabel, title: villas.villaTypes.threeBed.title, desc: villas.villaTypes.threeBed.desc, cta: ex.cta }}
      />

      <div style={{ height: SECTION_GAP }} />

      <NightFilm />

      <div style={{ height: SECTION_GAP }} />

      <CardRow
        to="/experiences"
        title={t.experiences.title}
        intro={t.pages.experiences.intro}
        items={t.pages.experiences.items.map((item, i) => ({ ...item, img: experienceImages[i] }))}
      />

      <div style={{ height: SECTION_GAP }} />

      <CardPair
        wide={{ to: "/dining", img: threeDining, label: t.dining.label, title: `${t.dining.title1} ${t.dining.title2}`, desc: t.dining.body, cta: ex.cta }}
        narrow={{ to: "/villas", img: stoneSea, label: t.architecture.label, title: `${t.architecture.title1} ${t.architecture.title2}`, desc: t.architecture.body, cta: ex.cta }}
      />
    </div>
  );
}
