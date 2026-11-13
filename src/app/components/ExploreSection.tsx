import { Link } from "react-router";
import { useLanguage } from "../context/LanguageContext";
import poolArea from "../../assets/f360338b40e15ac219a17663de6ea3766e5dc3d2.jpg";
import aerialView from "../../assets/c9bb529b302b3d2b068711779b6d02c3a4cf6ff6.jpg";

export function ExploreSection() {
  const { t } = useLanguage();
  const ex = t.explore;

  return (
    <section style={{ backgroundColor: "#F5F0EB" }}>

      {/* ── Label + title + CTA — left aligned, quiet ── */}
      <div className="px-6 md:px-16" style={{ paddingTop: "clamp(48px, 6vw, 80px)", paddingBottom: "clamp(48px, 6vw, 80px)" }}>
        <p
          className="am-reveal uppercase tracking-[0.4em] mb-4"
          style={{ fontFamily: "'Afjat Trends', sans-serif", fontSize: "10px", color: "#9A8B7A", fontWeight: 500 }}
        >
          {ex.label}
        </p>
        <h2
          className="am-reveal am-reveal-d1 mb-5"
          style={{ fontFamily: "'Afjat Trends', serif", fontSize: "clamp(30px, 4.2vw, 52px)", color: "#3a3028", fontWeight: 400, lineHeight: 1.1 }}
        >
          {ex.title}
        </h2>
        <Link
          to="/villas"
          className="am-reveal am-reveal-d2 inline-block uppercase tracking-[0.3em] border-b border-[#9A8B7A]/40 pb-1 hover:border-[#3a3028] transition-colors duration-500"
          style={{ fontFamily: "'Afjat Trends', sans-serif", fontSize: "10px", color: "#3a3028", fontWeight: 500 }}
        >
          {ex.cta}
        </Link>
      </div>

      {/* ── Two-column feature cards ── */}
      <div className="px-6 md:px-16" style={{ paddingBottom: "clamp(80px, 11vw, 160px)" }}>
        <div className="grid grid-cols-1 md:grid-cols-[58fr_42fr]" style={{ gap: "clamp(24px, 3vw, 40px)" }}>

          {/* Card 1 — Villas — wider column */}
          <Link to="/villas" className="am-reveal group block">
            <div className="overflow-hidden mb-5">
              <img
                loading="lazy"
                src={poolArea}
                alt={ex.cardVillas.title}
                style={{ width: "100%", height: "clamp(320px, 38vw, 500px)", objectFit: "cover", display: "block" }}
              />
            </div>
            <p
              className="uppercase tracking-[0.3em] mb-3"
              style={{ fontFamily: "'Afjat Trends', sans-serif", fontSize: "9px", color: "#9A8B7A", fontWeight: 500 }}
            >
              {ex.cardVillas.category}
            </p>
            <h3
              className="mb-3"
              style={{ fontFamily: "'Afjat Trends', serif", fontSize: "clamp(20px, 2.2vw, 26px)", color: "#3a3028", fontWeight: 400 }}
            >
              {ex.cardVillas.title}
            </h3>
            <p
              className="mb-5"
              style={{ fontFamily: "'Nanum Myeongjo', serif", fontSize: "14px", color: "#3a3028", lineHeight: 1.8, opacity: 0.75, maxWidth: "420px" }}
            >
              {ex.cardVillas.desc}
            </p>
            <span
              className="inline-block uppercase tracking-[0.3em] border-b border-[#9A8B7A]/40 pb-1 group-hover:border-[#3a3028] transition-colors duration-500"
              style={{ fontFamily: "'Afjat Trends', sans-serif", fontSize: "10px", color: "#3a3028", fontWeight: 500 }}
            >
              {ex.cta}
            </span>
          </Link>

          {/* Card 2 — Gallery — narrower column, 9:16 portrait photo cropped to match Card 1's height */}
          <Link to="/gallery" className="am-reveal am-reveal-d1 group block">
            <div className="overflow-hidden mb-5">
              <img
                loading="lazy"
                src={aerialView}
                alt={ex.cardGallery.title}
                style={{ width: "100%", height: "clamp(320px, 38vw, 500px)", objectFit: "cover", display: "block" }}
              />
            </div>
            <p
              className="uppercase tracking-[0.3em] mb-3"
              style={{ fontFamily: "'Afjat Trends', sans-serif", fontSize: "9px", color: "#9A8B7A", fontWeight: 500 }}
            >
              {ex.cardGallery.category}
            </p>
            <h3
              className="mb-3"
              style={{ fontFamily: "'Afjat Trends', serif", fontSize: "clamp(20px, 2.2vw, 26px)", color: "#3a3028", fontWeight: 400 }}
            >
              {ex.cardGallery.title}
            </h3>
            <p
              className="mb-5"
              style={{ fontFamily: "'Nanum Myeongjo', serif", fontSize: "14px", color: "#3a3028", lineHeight: 1.8, opacity: 0.75, maxWidth: "420px" }}
            >
              {ex.cardGallery.desc}
            </p>
            <span
              className="inline-block uppercase tracking-[0.3em] border-b border-[#9A8B7A]/40 pb-1 group-hover:border-[#3a3028] transition-colors duration-500"
              style={{ fontFamily: "'Afjat Trends', sans-serif", fontSize: "10px", color: "#3a3028", fontWeight: 500 }}
            >
              {ex.cta}
            </span>
          </Link>
        </div>
      </div>

    </section>
  );
}
