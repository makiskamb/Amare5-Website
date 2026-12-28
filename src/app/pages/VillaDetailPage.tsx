import { Link, Navigate, useParams } from "react-router";
import { useLanguage } from "../context/LanguageContext";
import { PageHero } from "../components/PageHero";
import { SwipeRow } from "../components/SwipeRow";
import { VillaSpecGrid } from "../components/VillaSpecs";
import { BODY, CARD_TITLE, Card, GUTTER, PAPER, SECTION_GAP, SECTION_TITLE } from "../components/editorial";
import { VILLAS, VILLA_KEYS, villaPath } from "../villas";

export function VillaDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useLanguage();
  const pv = t.pages.villas;

  const key = VILLA_KEYS.find((k) => VILLAS[k].slug === slug);
  if (!key) return <Navigate to="/villas" replace />;

  const villa = pv.villaTypes[key];
  const { images: [hero], rooms } = VILLAS[key];
  const other = key === "threeBed" ? "twoBed" : "threeBed";

  return (
    <div key={key} style={{ backgroundColor: PAPER, paddingBottom: SECTION_GAP }}>
      <PageHero title={villa.title} subtitle={villa.subtitle} intro={villa.desc} image={hero} />

      <div className="am-reveal" style={{ paddingInline: GUTTER, marginTop: "clamp(40px, 5vw, 72px)" }}>
        <VillaSpecGrid villa={key} />
        <div className="flex flex-wrap items-center gap-8 mt-10">
          <Link to={`/book?villa=${VILLAS[key].slug}`} viewTransition className="am-button">{pv.bookVilla}</Link>
          <Link to="/contact" viewTransition className="am-link">{t.nav.contact}</Link>
        </div>
      </div>

      <div style={{ height: SECTION_GAP }} />
      <h2 className="am-reveal mb-14" style={{ ...SECTION_TITLE, paddingInline: GUTTER }}>{pv.roomsTitle}</h2>
      <div className="space-y-20">
        {rooms.map((room) => (
          <section key={room.key} className="am-reveal">
            <div className="flex items-baseline justify-between gap-6 mb-6" style={{ paddingInline: GUTTER }}>
              <h3 style={CARD_TITLE}>{pv.rooms[room.key]}</h3>
              {room.photos.length > 1 && <span style={{ ...BODY, fontSize: "12px" }}>{room.photos.length} {pv.photosLabel}</span>}
            </div>
            <SwipeRow gap="clamp(12px, 1.6vw, 24px)" bleed>
              {room.photos.map(([src, ratio], i) => (
                <img
                  key={src}
                  loading="lazy"
                  src={src}
                  alt={`${villa.title}, ${pv.rooms[room.key]} ${i + 1}`}
                  className="shrink-0 h-[56vw] md:h-[clamp(320px,36vw,600px)] w-auto max-w-none object-cover"
                  style={{ aspectRatio: ratio }}
                />
              ))}
            </SwipeRow>
          </section>
        ))}
      </div>

      <div style={{ height: SECTION_GAP }} />
      <div className="am-reveal" style={{ paddingInline: GUTTER }}>
        <h2 className="mb-10" style={SECTION_TITLE}>{pv.facilitiesTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {villa.facilities.map((group) => (
            <section key={group.title}>
              <h3 className="mb-3" style={CARD_TITLE}>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item} className="py-2.5 border-t border-[#313131]/12" style={BODY}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>

      <div style={{ height: SECTION_GAP }} />
      <div className="am-reveal" style={{ paddingInline: GUTTER }}>
        <Card
          to={villaPath(other)}
          img={VILLAS[other].images[0]}
          label={pv.accommodationLabel}
          title={pv.villaTypes[other].title}
          desc={pv.villaTypes[other].desc}
          cta={pv.exploreVilla}
          height="clamp(280px, 40vw, 620px)"
        />
      </div>
    </div>
  );
}
