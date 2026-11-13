import { useState } from "react";
import { Link } from "react-router";
import { useLanguage } from "../context/LanguageContext";
import { HeroSection } from "../components/HeroSection";
import aerialView from "../../assets/c9bb529b302b3d2b068711779b6d02c3a4cf6ff6.jpg";
import beachfrontView from "../../assets/10d9b78e35f7da071d6b0b3f2c0cfaa201fcca30.jpg";
import firePitLounge from "../../assets/7742f09983c1ef2d446f89278e9befaba32eae6e.jpg";
import poolArea from "../../assets/f360338b40e15ac219a17663de6ea3766e5dc3d2.jpg";
import diningArea from "../../assets/2717ed628ed4f4d73050575531c0e1a3eac316c6.jpg";

const stripImages = [
  beachfrontView,
  poolArea,
  aerialView,
  firePitLounge,
  diningArea,
  poolArea,
  beachfrontView,
  firePitLounge,
];

const LABEL_STYLE = { fontFamily: "'Afjat Trends', sans-serif", fontSize: "10px", color: "#9A8B7A", fontWeight: 500 } as const;
const BODY_STYLE = { fontFamily: "'Nanum Myeongjo', serif", color: "#3a3028", opacity: 0.78 } as const;

export function VillasPage() {
  const { t } = useLanguage();
  const pv = t.pages.villas;

  return (
    <div style={{ backgroundColor: "#F5F0EB" }}>

      {/* ── Hero — same contained video style as the home page ── */}
      <HeroSection />

      <div style={{ height: "clamp(48px, 6vw, 88px)" }} />

      {/* ── Title + intro — centered, quiet ── */}
      <div className="am-reveal text-center px-6" style={{ paddingBottom: "clamp(48px, 6vw, 80px)" }}>
        <h1
          className="mb-4"
          style={{ fontFamily: "'Afjat Trends', serif", fontSize: "clamp(30px, 3.6vw, 46px)", color: "#3a3028", fontWeight: 400 }}
        >
          {pv.heroTitle}
        </h1>
        <p className="mx-auto" style={{ ...BODY_STYLE, fontSize: "13px", lineHeight: 1.9, maxWidth: "560px" }}>
          {pv.intro}
        </p>
      </div>

      {/* ── Horizontal draggable image strip — full bleed, no text ── */}
      <div id="all-villas">
        <VillaImageStrip />
      </div>

      {/* ── Accommodation — two-card pager ── */}
      <AccommodationPager />

      {/* ── Amenities — luxurious highlight of villa features ── */}
      <AmenitiesSection />

      {/* ── Getting there — map + info ── */}
      <div className="text-center px-6" style={{ paddingTop: "clamp(56px, 7vw, 96px)", paddingBottom: "clamp(32px, 4vw, 48px)" }}>
        <h2
          className="am-reveal mb-4"
          style={{ fontFamily: "'Afjat Trends', serif", fontSize: "clamp(24px, 2.8vw, 34px)", color: "#3a3028", fontWeight: 400 }}
        >
          {pv.gettingThere.title}
        </h2>
        <p className="am-reveal am-reveal-d1 mx-auto" style={{ ...BODY_STYLE, fontSize: "13px", lineHeight: 1.9, maxWidth: "560px" }}>
          {pv.gettingThere.intro}
        </p>
      </div>

      <div className="am-reveal px-6 md:px-16" style={{ paddingBottom: "clamp(40px, 5vw, 56px)" }}>
        <iframe
          title="Amare5 location map"
          src="https://www.google.com/maps?q=40.6547,24.5342(Amare5)&z=14&output=embed"
          loading="lazy"
          style={{ width: "100%", height: "clamp(320px, 40vw, 480px)", border: 0, display: "block", filter: "grayscale(0.15) contrast(0.96)" }}
        />
      </div>

      <div className="px-6 md:px-16" style={{ paddingBottom: "clamp(56px, 7vw, 96px)" }}>
        <div className="grid grid-cols-1 md:grid-cols-3 text-center md:text-left" style={{ gap: "clamp(24px, 4vw, 40px)" }}>
          <div className="am-reveal">
            <p className="uppercase tracking-[0.3em] mb-3" style={LABEL_STYLE}>
              {t.footer.locationLabel}
            </p>
            <p style={{ ...BODY_STYLE, fontSize: "14px", lineHeight: 1.9 }}>
              {t.footer.locationLine1}
              <br />
              {t.footer.locationLine2}
            </p>
          </div>
          <div className="am-reveal am-reveal-d1">
            <p className="uppercase tracking-[0.3em] mb-3" style={LABEL_STYLE}>
              {t.footer.contactLabel}
            </p>
            <p style={{ ...BODY_STYLE, fontSize: "14px", lineHeight: 1.9 }}>
              T: +30 2593 000000
              <br />
              E: info@amare5.gr
            </p>
          </div>
          <div className="am-reveal am-reveal-d2 flex items-center justify-center md:justify-start">
            <a
              href="https://maps.app.goo.gl/tdY4uUm5DF5hUXog6"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block uppercase tracking-[0.3em] border-b border-[#9A8B7A]/40 pb-1 hover:border-[#3a3028] transition-colors duration-500"
              style={{ ...LABEL_STYLE, fontSize: "10px" }}
            >
              Get directions
            </a>
          </div>
        </div>
      </div>

      {/* ── Discover more — quiet 3-image row ── */}
      <div className="text-center" style={{ padding: "clamp(48px, 6vw, 72px) 24px 0" }}>
        <h2
          className="am-reveal"
          style={{ fontFamily: "'Afjat Trends', serif", fontSize: "clamp(22px, 2.4vw, 30px)", color: "#3a3028", fontWeight: 400 }}
        >
          {pv.discoverTitle}
        </h2>
      </div>

      <div className="px-6 md:px-16" style={{ paddingTop: "clamp(32px, 4vw, 48px)", paddingBottom: "clamp(32px, 4vw, 48px)" }}>
        <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: "clamp(16px, 2vw, 24px)" }}>
          <DiscoverTile label={t.dining.label} title={t.dining.title2} img={diningArea} href="/dining" />
          <DiscoverTile label={t.experiences.label} title={t.experiences.title} img={poolArea} href="/experiences" />
          <DiscoverTile label={t.gallery.label} title={t.gallery.title} img={aerialView} href="/gallery" />
        </div>
      </div>

      <div className="text-center" style={{ paddingBottom: "clamp(56px, 7vw, 96px)" }}>
        <Link
          to="/"
          className="am-reveal inline-block uppercase tracking-[0.3em] border-b border-[#9A8B7A]/40 pb-1 hover:border-[#3a3028] transition-colors duration-500"
          style={{ ...LABEL_STYLE, fontSize: "10px" }}
        >
          {pv.backHome}
        </Link>
      </div>

    </div>
  );
}

/* ── Feature block — image top, label + title + desc + discover link ── */
interface FeatureBlockProps {
  label: string;
  title: string;
  desc: string;
  img: string;
  href: string;
  small?: boolean;
}

function FeatureBlock({ label, title, desc, img, href, small }: FeatureBlockProps) {
  return (
    <Link to={href} className="am-reveal group block">
      <div className="overflow-hidden mb-4">
        <img
          loading="lazy"
          src={img}
          alt={title}
          style={{ width: "100%", height: small ? "clamp(180px, 20vw, 240px)" : "clamp(280px, 32vw, 420px)", objectFit: "cover", display: "block" }}
        />
      </div>
      <p className="uppercase tracking-[0.3em] mb-2" style={{ ...LABEL_STYLE, fontSize: small ? "9px" : "10px" }}>
        {label}
      </p>
      <h3
        className="mb-3"
        style={{ fontFamily: "'Afjat Trends', serif", fontSize: small ? "18px" : "clamp(20px, 2.2vw, 26px)", color: "#3a3028", fontWeight: 400 }}
      >
        {title}
      </h3>
      <p className="mb-4" style={{ ...BODY_STYLE, fontSize: small ? "12.5px" : "14px", lineHeight: 1.85, maxWidth: "420px" }}>
        {desc}
      </p>
      <span
        className="inline-block uppercase tracking-[0.25em] border-b border-[#9A8B7A]/40 pb-0.5 group-hover:border-[#3a3028] transition-colors duration-500"
        style={{ ...LABEL_STYLE, fontSize: "9px" }}
      >
        Discover more
      </span>
    </Link>
  );
}

/* ── Amenities — two large lifestyle images + refined amenities grid ── */
function AmenitiesSection() {
  const { t } = useLanguage();
  const am = t.pages.villas.amenities;

  return (
    <div style={{ paddingTop: "clamp(56px, 7vw, 96px)" }}>

      {/* Section intro — centered, quiet */}
      <div className="am-reveal text-center px-6" style={{ paddingBottom: "clamp(40px, 5vw, 56px)" }}>
        <p className="uppercase tracking-[0.4em] mb-4" style={LABEL_STYLE}>
          {am.label}
        </p>
        <h2
          className="mb-4"
          style={{ fontFamily: "'Afjat Trends', serif", fontSize: "clamp(26px, 3vw, 38px)", color: "#3a3028", fontWeight: 400 }}
        >
          {am.title}
        </h2>
        <p className="mx-auto" style={{ ...BODY_STYLE, fontSize: "13px", lineHeight: 1.9, maxWidth: "560px" }}>
          {am.intro}
        </p>
      </div>

      {/* Two dominant lifestyle images */}
      <div className="px-6 md:px-16" style={{ paddingBottom: "clamp(56px, 7vw, 96px)" }}>
        <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "clamp(24px, 4vw, 40px)" }}>
          <Link to="/contact" className="am-reveal group block">
            <div className="overflow-hidden mb-4">
              <img
                loading="lazy"
                src={poolArea}
                alt={am.pool.title}
                style={{ width: "100%", height: "clamp(300px, 34vw, 460px)", objectFit: "cover", display: "block" }}
              />
            </div>
            <p className="uppercase tracking-[0.3em] mb-2" style={LABEL_STYLE}>
              {am.label}
            </p>
            <h3
              className="mb-3"
              style={{ fontFamily: "'Afjat Trends', serif", fontSize: "clamp(20px, 2.2vw, 26px)", color: "#3a3028", fontWeight: 400 }}
            >
              {am.pool.title}
            </h3>
            <p style={{ ...BODY_STYLE, fontSize: "14px", lineHeight: 1.85, maxWidth: "420px" }}>
              {am.pool.desc}
            </p>
          </Link>

          <Link to="/contact" className="am-reveal am-reveal-d1 group block">
            <div className="overflow-hidden mb-4">
              <img
                loading="lazy"
                src={firePitLounge}
                alt={am.jacuzzi.title}
                style={{ width: "100%", height: "clamp(300px, 34vw, 460px)", objectFit: "cover", display: "block" }}
              />
            </div>
            <p className="uppercase tracking-[0.3em] mb-2" style={LABEL_STYLE}>
              {am.label}
            </p>
            <h3
              className="mb-3"
              style={{ fontFamily: "'Afjat Trends', serif", fontSize: "clamp(20px, 2.2vw, 26px)", color: "#3a3028", fontWeight: 400 }}
            >
              {am.jacuzzi.title}
            </h3>
            <p style={{ ...BODY_STYLE, fontSize: "14px", lineHeight: 1.85, maxWidth: "420px" }}>
              {am.jacuzzi.desc}
            </p>
          </Link>
        </div>
      </div>

      {/* Refined amenities grid — quiet, editorial */}
      <div className="px-6 md:px-16" style={{ paddingBottom: "clamp(56px, 7vw, 96px)" }}>
        <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: "0" }}>
          {am.items.map((item, i) => (
            <div
              key={i}
              className={`am-reveal am-reveal-d${i % 3 + 1}`}
              style={{
                borderTop: "1px solid rgba(58,48,40,0.12)",
                padding: "clamp(24px, 3vw, 32px) clamp(16px, 2vw, 24px) clamp(24px, 3vw, 32px) 0",
              }}
            >
              <span
                className="uppercase tracking-[0.1em] block mb-3"
                style={{ fontFamily: "'Afjat Trends', sans-serif", fontSize: "10px", color: "#9A8B7A", fontWeight: 500 }}
              >
                0{i + 1}
              </span>
              <h4
                className="mb-2"
                style={{ fontFamily: "'Afjat Trends', serif", fontSize: "18px", color: "#3a3028", fontWeight: 400, lineHeight: 1.25 }}
              >
                {item.title}
              </h4>
              <p style={{ ...BODY_STYLE, fontSize: "13px", lineHeight: 1.8, maxWidth: "320px" }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Discover tile — small image, label above title ── */
function DiscoverTile({ label, title, img, href }: { label: string; title: string; img: string; href: string }) {
  return (
    <Link to={href} className="am-reveal group block">
      <div className="overflow-hidden mb-3">
        <img
          loading="lazy"
          src={img}
          alt={title}
          style={{ width: "100%", height: "clamp(160px, 20vw, 240px)", objectFit: "cover", display: "block" }}
        />
      </div>
      <p className="uppercase tracking-[0.3em] mb-1" style={{ ...LABEL_STYLE, fontSize: "9px" }}>
        {label}
      </p>
      <h4
        className="group-hover:opacity-60 transition-opacity duration-500"
        style={{ fontFamily: "'Afjat Trends', serif", fontSize: "16px", color: "#3a3028", fontWeight: 400 }}
      >
        {title}
      </h4>
    </Link>
  );
}

/* ── Accommodation pager — two villa cards, prev/next + dots ── */
function AccommodationPager() {
  const { t } = useLanguage();
  const pv = t.pages.villas;

  const cards = [
    { ...pv.villaTypes.threeBed, img: aerialView },
    { ...pv.villaTypes.twoBed, img: poolArea },
  ];

  return (
    <div className="px-6 md:px-16" style={{ paddingTop: "clamp(56px, 7vw, 96px)", paddingBottom: "clamp(40px, 5vw, 56px)" }}>
      <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "clamp(24px, 3.4vw, 40px)" }}>
        {cards.map((villa, i) => (
          <div key={i} className="am-reveal">
            <Link to="/contact" className="group block">
              <div className="relative overflow-hidden mb-4">
                <img
                  loading="lazy"
                  src={villa.img}
                  alt={villa.title}
                  style={{ width: "100%", height: "clamp(320px, 38vw, 500px)", objectFit: "cover", display: "block" }}
                />
                {/* Decorative pager arrows — visual only, matches reference style */}
                <div className="absolute bottom-4 right-4 flex items-center gap-4">
                  <span aria-hidden="true" style={{ fontFamily: "'Afjat Trends', serif", fontSize: "16px", color: "#3a3028", opacity: 0.5, lineHeight: 1 }}>
                    ‹
                  </span>
                  <span aria-hidden="true" style={{ fontFamily: "'Afjat Trends', serif", fontSize: "16px", color: "#3a3028", opacity: 0.5, lineHeight: 1 }}>
                    ›
                  </span>
                </div>
              </div>
              <p className="uppercase tracking-[0.3em] mb-3" style={LABEL_STYLE}>
                {pv.accommodationLabel}
              </p>
              <h3
                className="mb-3"
                style={{ fontFamily: "'Afjat Trends', serif", fontSize: "clamp(22px, 2.4vw, 30px)", color: "#3a3028", fontWeight: 400 }}
              >
                {villa.title}
              </h3>
              <p style={{ ...BODY_STYLE, fontSize: "14px", lineHeight: 1.85, maxWidth: "440px" }}>
                {villa.desc}
              </p>
            </Link>
          </div>
        ))}
      </div>

      {/* View all + Book now */}
      <div className="text-center flex flex-col items-center gap-8" style={{ marginTop: "clamp(48px, 6vw, 72px)" }}>
        <Link
          to="#all-villas"
          className="am-reveal inline-block uppercase tracking-[0.25em] border-b border-[#9A8B7A]/40 pb-1 hover:border-[#3a3028] transition-colors duration-500"
          style={{ ...LABEL_STYLE, fontSize: "10px" }}
        >
          {pv.viewAllAccommodation}
        </Link>
        <Link
          to="/book"
          className="am-reveal inline-block uppercase tracking-[0.3em] border-b border-[#3a3028]/30 pb-1 hover:border-[#3a3028] transition-colors duration-500"
          style={{ fontFamily: "'Afjat Trends', sans-serif", fontSize: "10px", color: "#3a3028", fontWeight: 500 }}
        >
          {t.nav.bookNow}
        </Link>
      </div>
    </div>
  );
}

/* ── Uneven wave sizing — cycled per item, vertically centered ── */
const STRIP_SIZES = [
  { height: 260, width: 320 },
  { height: 340, width: 360 },
  { height: 220, width: 300 },
  { height: 300, width: 400 },
  { height: 280, width: 340 },
];

/* ── Slot offsets, relative to the centered image — determines size + edge fade ── */
const STRIP_OFFSETS = [-2, -1, 0, 1, 2];

/* ── Click-to-reveal, looping image row — no drag, no wrap, smooth slide ── */
function VillaImageStrip() {
  const [centerIndex, setCenterIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const total = stripImages.length;
  const lastSlot = STRIP_OFFSETS.length - 1;

  const shiftTo = (offset: number) => {
    setDirection(offset > 0 ? 1 : -1);
    setCenterIndex((c) => ((c + offset) % total + total) % total);
  };

  return (
    <div
      className="flex justify-center"
      style={{
        gap: "clamp(28px, 3.2vw, 48px)",
        alignItems: "center",
        flexWrap: "nowrap",
        overflow: "hidden",
        paddingTop: "24px",
        paddingBottom: "24px",
      }}
    >
      {STRIP_OFFSETS.map((offset, slot) => {
        const idx = ((centerIndex + offset) % total + total) % total;
        const size = STRIP_SIZES[slot];
        const isEdge = slot === 0 || slot === lastSlot;
        const clickable = offset !== 0;
        return (
          <div
            key={slot}
            className="am-reveal"
            onClick={clickable ? () => shiftTo(offset) : undefined}
            role={clickable ? "button" : undefined}
            aria-label={clickable ? "Reveal this photo" : undefined}
            style={{
              flex: "0 0 auto",
              width: `min(${size.width}px, 22vw)`,
              opacity: isEdge ? 0.7 : 1,
              cursor: clickable ? "pointer" : "default",
              transition: "opacity 0.4s ease",
            }}
          >
            <img
              key={idx}
              loading="lazy"
              src={stripImages[idx]}
              alt=""
              className={direction === 1 ? "am-slide-from-right" : "am-slide-from-left"}
              style={{
                width: "100%",
                height: `clamp(140px, ${size.height / 6.4}vw, ${size.height}px)`,
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
