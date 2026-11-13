import { useLanguage } from "../context/LanguageContext";

const HERO_VIDEO =
  "https://cdn.builder.io/o/assets%2F7d5202236cd845e8b5ebf8eed31e0b5e%2Ff42312966fff49dd956b74e66e443afc?alt=media&token=f473ca89-f3d1-43c9-ac0e-de90fa313474&apiKey=7d5202236cd845e8b5ebf8eed31e0b5e";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section style={{ backgroundColor: "#F5F0EB" }} aria-label="Hero">

      {/* ── Top breathing room — clears the fixed header ── */}
      <div style={{ height: "clamp(96px, 12vw, 140px)" }} />

      {/* ── Contained video box with corner tags — matches Explore section style ── */}
      <div className="am-hero-item am-d1 px-6 md:px-16">
        <div className="relative overflow-hidden">
          <video
            autoPlay
            muted
            loop
            playsInline
            style={{
              width: "100%",
              height: "clamp(420px, 58vw, 760px)",
              objectFit: "cover",
              display: "block",
            }}
          >
            <source src={HERO_VIDEO} type="video/mp4" />
          </video>

          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.14) 0%, transparent 30%, transparent 70%, rgba(0,0,0,0.22) 100%)" }}
          />

          {/* Top-left tag */}
          <div className="absolute top-6 left-6 md:top-10 md:left-10">
            <span
              className="uppercase tracking-[0.35em] text-white"
              style={{ fontFamily: "'Afjat Trends', sans-serif", fontSize: "11px", fontWeight: 500 }}
            >
              Amare5
            </span>
          </div>

          {/* Bottom-right tag — italic serif */}
          <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10">
            <span
              className="text-white"
              style={{ fontFamily: "'Afjat Trends', serif", fontSize: "clamp(16px, 1.8vw, 22px)", fontStyle: "italic", fontWeight: 300 }}
            >
              {t.hero.location}
            </span>
          </div>
        </div>
      </div>

    </section>
  );
}
