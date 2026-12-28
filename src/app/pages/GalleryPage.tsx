import { useState, useCallback } from "react";
import { useLanguage } from "../context/LanguageContext";
import { PageHero } from "../components/PageHero";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { bay, cabanaSea, facadeDay, facadeNight, firepitDusk, firepitTopdown, gardenDusk, jacuzzi, jacuzziNight, loungeWater, pathToSea, poolDetail, poolFloat, poolSunset, stoneSea, sunset, threeBedroomThree, threeDining, threeKitchen, threeLiving, threeTerrace, topdownDay, twoBalcony, twoBedroomOne, twoLiving, twoPool, twoTerrace, villasNight, windowDusk } from "../photos";

type Category = "all" | "villas" | "architecture" | "experiences";

interface GalleryItem {
  src: string;
  alt: string;
  category: Category;
}

const ALL_ITEMS: GalleryItem[] = [
  { src: villasNight, alt: "Villas and pools lit at nightfall", category: "architecture" },
  { src: pathToSea, alt: "Stone path leading to the beach", category: "architecture" },
  { src: poolDetail, alt: "Sunlight on the pool water", category: "experiences" },
  { src: threeTerrace, alt: "Three bedroom villa terrace facing Mount Athos", category: "villas" },
  { src: cabanaSea, alt: "Cabana and palm tree by the sea", category: "experiences" },
  { src: stoneSea, alt: "Stone walls and timber louvres above the sea", category: "architecture" },
  { src: twoPool, alt: "Two bedroom villa and private pool", category: "villas" },
  { src: threeLiving, alt: "Living room opening onto the pool", category: "villas" },
  { src: firepitTopdown, alt: "Fire pit lounge from above at night", category: "architecture" },
  { src: loungeWater, alt: "Sunken lounge beside the water", category: "experiences" },
  { src: twoTerrace, alt: "Outdoor table with a sea view", category: "villas" },
  { src: bay, alt: "The beach and bay in front of Amare5", category: "experiences" },
  { src: poolFloat, alt: "Guest floating in the infinity pool", category: "experiences" },
  { src: threeDining, alt: "Dining table opening to the terrace", category: "villas" },
  { src: facadeDay, alt: "The five villas seen from the beach", category: "architecture" },
  { src: twoBedroomOne, alt: "Bedroom in the two bedroom villa", category: "villas" },
  { src: jacuzziNight, alt: "Private jacuzzi and loungers", category: "experiences" },
  { src: windowDusk, alt: "The villas framed at dusk", category: "architecture" },
  { src: threeBedroomThree, alt: "Bedroom in the three bedroom villa", category: "villas" },
  { src: poolSunset, alt: "Infinity pool at sunset", category: "experiences" },
  { src: facadeNight, alt: "Amare5 at night from the beach", category: "architecture" },
  { src: twoBalcony, alt: "Balcony overlooking the coast", category: "villas" },
  { src: threeKitchen, alt: "Open kitchen", category: "villas" },
  { src: topdownDay, alt: "Amare5 and the beach from above", category: "architecture" },
  { src: firepitDusk, alt: "Fire pit garden at dusk", category: "experiences" },
  { src: twoLiving, alt: "Living room in the two bedroom villa", category: "villas" },
  { src: gardenDusk, alt: "Garden and villas in the evening", category: "architecture" },
  { src: sunset, alt: "Sunset over the sea", category: "experiences" },
];

const CATEGORIES: { key: Category; label: string; labelGr: string }[] = [
  { key: "all",          label: "All",          labelGr: "Όλα"           },
  { key: "villas",       label: "Villas",       labelGr: "Βίλες"        },
  { key: "architecture", label: "Architecture", labelGr: "Αρχιτεκτονική"},
  { key: "experiences",  label: "Experiences",  labelGr: "Εμπειρίες"    },
];

const ROW_LAYOUTS = [
  { count: 2, columns: "md:grid-cols-[60fr_40fr]", height: "clamp(280px, 38vw, 600px)" },
  { count: 3, columns: "md:grid-cols-3", height: "clamp(280px, 30vw, 480px)" },
  { count: 2, columns: "md:grid-cols-[40fr_60fr]", height: "clamp(280px, 38vw, 600px)" },
];

export function GalleryPage() {
  const { t, lang } = useLanguage();
  const pg = t.pages.gallery;

  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === "all"
      ? ALL_ITEMS
      : ALL_ITEMS.filter((item) => item.category === activeCategory);

  // Rows repeat in a steady rhythm: wide + narrow, three equal, narrow + wide
  const rows: { start: number; count: number; columns: string; height: string }[] = [];
  for (let start = 0, n = 0; start < filteredItems.length; n++) {
    const layout = ROW_LAYOUTS[n % ROW_LAYOUTS.length];
    rows.push({ start, ...layout });
    start += layout.count;
  }

  const openLightbox  = useCallback((i: number) => setLightboxIndex(i), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const goPrev = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
  }, [lightboxIndex, filteredItems.length]);
  const goNext = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
  }, [lightboxIndex, filteredItems.length]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape")     closeLightbox();
    if (e.key === "ArrowLeft")  goPrev();
    if (e.key === "ArrowRight") goNext();
  };

  return (
    <div style={{ backgroundColor: "#F5F0EB" }}>

      <PageHero title={pg.heroTitle} subtitle={pg.heroSubtitle} intro={pg.intro} />

      {/* ── Category tabs — full width ── */}
      <section style={{ backgroundColor: "#F5F0EB", paddingTop: "clamp(48px, 6vw, 80px)" }}>
        <div className="am-reveal flex items-center justify-center gap-6 md:gap-12 flex-wrap px-6">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`pb-1.5 tracking-[0.06em] transition-all duration-300 ${
                  isActive
                    ? "text-[#313131] border-b border-[#313131]"
                    : "text-[#585858] hover:text-[#313131] border-b border-transparent"
                }`}
                style={{
                  fontFamily: "'Afjat Trends', sans-serif",
                  fontSize: "14px",
                  fontWeight: 400,
                }}
              >
                {lang === "gr" ? cat.labelGr : cat.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* ── Image grid — irregular editorial, full bleed ── */}
      <section style={{ backgroundColor: "#F5F0EB", paddingTop: "48px", paddingInline: "var(--gutter)", lineHeight: 0 }}>

        {rows.map((row) => (
          <div key={row.start} className={`grid grid-cols-1 ${row.columns}`} style={{ gap: "clamp(16px, 2vw, 32px)", marginBottom: "clamp(16px, 2vw, 32px)" }}>
            {filteredItems.slice(row.start, row.start + row.count).map((item, i) => (
              <GalleryTile key={item.src} item={item} index={row.start + i} onClick={openLightbox} height={row.height} />
            ))}
          </div>
        ))}

        <div style={{ height: "clamp(100px, 13vw, 200px)" }} />
      </section>

      {/* ── Lightbox ── */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
          onKeyDown={handleKeyDown}
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
        >
          <button
            className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors z-10"
            style={{ fontFamily: "'Afjat Trends', sans-serif", fontSize: "10px", letterSpacing: "0.25em" }}
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            {t.nav.close} ×
          </button>

          <div
            className="absolute top-6 left-1/2 -translate-x-1/2 text-white/40"
            style={{ fontFamily: "'Afjat Trends', sans-serif", fontSize: "10px", letterSpacing: "0.3em" }}
          >
            {lightboxIndex + 1} / {filteredItems.length}
          </div>

          <div
            className="relative max-w-5xl w-full mx-4 md:mx-16"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              loading="lazy"
              src={filteredItems[lightboxIndex].src}
              alt={filteredItems[lightboxIndex].alt}
              className="max-w-full max-h-[80vh] object-contain mx-auto block"
            />
            <p
              className="text-center text-white/50 mt-4"
              style={{ fontFamily: "'Nanum Myeongjo', serif", fontSize: "13px", letterSpacing: "0.04em", lineHeight: 1 }}
            >
              {filteredItems[lightboxIndex].alt}
            </p>
          </div>

          <button
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors z-10"
            style={{ fontFamily: "'Afjat Trends', serif", fontSize: "40px", lineHeight: 1 }}
            onClick={(e) => { e.stopPropagation(); goPrev(); }}
            aria-label="Previous image"
          >
            ‹
          </button>

          <button
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors z-10"
            style={{ fontFamily: "'Afjat Trends', serif", fontSize: "40px", lineHeight: 1 }}
            onClick={(e) => { e.stopPropagation(); goNext(); }}
            aria-label="Next image"
          >
            ›
          </button>
        </div>
      )}
    </div>
  );
}

/* ── Gallery Tile ── */
interface GalleryTileProps {
  item: GalleryItem;
  index: number;
  onClick: (index: number) => void;
  height: string;
}

function GalleryTile({ item, index, onClick, height }: GalleryTileProps) {
  return (
    <div
      className={`am-reveal am-reveal-d${index % 3 + 1} overflow-hidden cursor-pointer group relative`}
      style={{ lineHeight: 0 }}
      onClick={() => onClick(index)}
    >
      <ImageWithFallback
        src={item.src}
        alt={item.alt}
        className="w-full object-cover"
        style={{ height, display: "block" }}
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/18 transition-all duration-500" />

      {/* Zoom icon */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div
          className="w-11 h-11 rounded-full border border-white/50 flex items-center justify-center backdrop-blur-sm"
          style={{ backgroundColor: "rgba(255,255,255,0.08)" }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 2H14V6M6 14H2V10M14 2L9 7M2 14L7 9" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    </div>
  );
}
