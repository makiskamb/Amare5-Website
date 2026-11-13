import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { useLanguage } from "../context/LanguageContext";
import beachfrontView from "../../assets/10d9b78e35f7da071d6b0b3f2c0cfaa201fcca30.jpg";
import poolArea from "../../assets/f360338b40e15ac219a17663de6ea3766e5dc3d2.jpg";
import firePitLounge from "../../assets/7742f09983c1ef2d446f89278e9befaba32eae6e.jpg";
import aerialView from "../../assets/c9bb529b302b3d2b068711779b6d02c3a4cf6ff6.jpg";
import diningArea from "../../assets/2717ed628ed4f4d73050575531c0e1a3eac316c6.jpg";

const LABEL_STYLE = { fontFamily: "'Afjat Trends', sans-serif", fontSize: "10px", color: "#9A8B7A", fontWeight: 500 } as const;
const BODY_STYLE = { fontFamily: "'Nanum Myeongjo', serif", color: "#3a3028", opacity: 0.75 } as const;

export function ExperiencesPage() {
  const { t } = useLanguage();
  const pe = t.pages.experiences;
  const ex = t.experiences;

  const gridItems = [
    { ...pe.items[0], img: beachfrontView },
    { ...pe.items[1], img: poolArea },
    { ...pe.items[2], img: firePitLounge },
    { ...pe.items[6], img: diningArea },
    { ...pe.items[7], img: aerialView },
    { ...pe.items[8], img: firePitLounge },
  ];

  const featured = [
    { ...pe.items[3], img: aerialView },
    { ...pe.items[4], img: diningArea },
    { ...pe.items[5], img: firePitLounge },
  ];

  return (
    <div style={{ backgroundColor: "#F5F0EB" }}>

      {/* ── Top breathing room — clears the fixed header ── */}
      <div style={{ height: "clamp(96px, 12vw, 140px)" }} />

      {/* ── Title block — centered, quiet ── */}
      <div className="am-reveal text-center px-6" style={{ paddingBottom: "clamp(56px, 7vw, 96px)" }}>
        <p className="uppercase tracking-[0.4em] mb-6" style={LABEL_STYLE}>
          {pe.heroSubtitle}
        </p>
        <h1
          className="mb-4"
          style={{ fontFamily: "'Afjat Trends', serif", fontSize: "clamp(28px, 3.4vw, 44px)", color: "#3a3028", fontWeight: 400, lineHeight: 1.15 }}
        >
          {pe.heroTitle}
        </h1>
        <p
          className="mx-auto"
          style={{ ...BODY_STYLE, fontSize: "13px", lineHeight: 1.9, maxWidth: "560px" }}
        >
          {pe.intro}
        </p>
      </div>

      {/* ── Two asymmetric portrait images ── */}
      <div className="px-6 md:px-16" style={{ paddingBottom: "clamp(56px, 7vw, 96px)" }}>
        <div className="grid grid-cols-1 md:grid-cols-2 items-start" style={{ gap: "clamp(24px, 4vw, 56px)" }}>
          <div className="am-reveal">
            <img
              loading="lazy"
              src={poolArea}
              alt={ex.poolsCaption}
              style={{ width: "100%", height: "clamp(280px, 32vw, 420px)", objectFit: "cover", display: "block" }}
            />
            <div style={{ paddingTop: "20px", maxWidth: "360px" }}>
              <h3
                className="mb-2"
                style={{ fontFamily: "'Afjat Trends', serif", fontSize: "16px", color: "#3a3028", fontWeight: 400 }}
              >
                {ex.poolsCaption}
              </h3>
              <p style={{ ...BODY_STYLE, fontSize: "13px", lineHeight: 1.8 }}>
                {pe.items[1].desc}
              </p>
            </div>
          </div>

          <div className="am-reveal am-reveal-d1" style={{ marginTop: "clamp(-40px, -4vw, -24px)" }}>
            <img
              loading="lazy"
              src={beachfrontView}
              alt={ex.sunsetCaption}
              style={{ width: "100%", height: "clamp(380px, 46vw, 620px)", objectFit: "cover", display: "block" }}
            />
          </div>
        </div>
      </div>

      {/* ── The Experiences — left text · right 3-col grid ── */}
      <div className="px-6 md:px-16" style={{ paddingTop: "clamp(56px, 7vw, 96px)", paddingBottom: "clamp(40px, 5vw, 64px)" }}>
        <div className="grid grid-cols-1 md:grid-cols-[28fr_72fr]" style={{ gap: "clamp(24px, 4vw, 56px)" }}>
          <div className="am-reveal">
            <h2
              className="mb-3"
              style={{ fontFamily: "'Afjat Trends', serif", fontSize: "clamp(22px, 2.4vw, 30px)", color: "#3a3028", fontWeight: 400 }}
            >
              {pe.sectionTitle}
            </h2>
            <p style={{ ...BODY_STYLE, fontSize: "13px", lineHeight: 1.8 }}>
              {pe.sectionSubtitle}
            </p>
          </div>

          <ExperienceScroller items={gridItems} />
        </div>
      </div>

      {/* ── Featured Experiences label — flanked by thin rules ── */}
      <div className="flex items-center px-6 md:px-16" style={{ padding: "clamp(40px, 5vw, 56px) clamp(24px, 4vw, 64px)", gap: "clamp(16px, 3vw, 40px)" }}>
        <div style={{ flex: 1, borderTop: "1px solid rgba(58,48,40,0.12)" }} />
        <p className="uppercase tracking-[0.4em] whitespace-nowrap" style={LABEL_STYLE}>
          {pe.featuredLabel}
        </p>
        <div style={{ flex: 1, borderTop: "1px solid rgba(58,48,40,0.12)" }} />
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
                style={{ fontFamily: "'Afjat Trends', serif", fontSize: "clamp(20px, 2.2vw, 28px)", color: "#3a3028", fontWeight: 400 }}
              >
                {item.title}
              </h3>
              <p style={{ ...BODY_STYLE, fontSize: "14px", lineHeight: 1.9, maxWidth: "380px" }}>
                {item.desc}
              </p>
            </div>
            <div>
              <div style={{ borderTop: "1px solid rgba(58,48,40,0.12)", marginBottom: "20px" }} />
              <Link
                to="/contact"
                className="inline-block uppercase tracking-[0.3em] border-b border-[#9A8B7A]/40 pb-1 hover:border-[#3a3028] transition-colors duration-500"
                style={{ ...LABEL_STYLE, fontSize: "10px" }}
              >
                Discover more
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
          <div key={i} className="px-6 md:px-16" style={{ paddingBottom: "clamp(32px, 4vw, 56px)" }}>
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
      <div className="px-6 md:px-16" style={{ paddingTop: "clamp(56px, 7vw, 96px)", paddingBottom: "clamp(56px, 7vw, 96px)" }}>
        <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "clamp(24px, 4vw, 56px)" }}>
          <div className="am-reveal">
            <h2
              style={{ fontFamily: "'Afjat Trends', serif", fontSize: "clamp(24px, 2.8vw, 34px)", color: "#3a3028", fontWeight: 400 }}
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
                  className="inline-block uppercase tracking-[0.25em] border-b border-[#9A8B7A]/40 pb-0.5 hover:border-[#3a3028] transition-colors duration-500"
                  style={{ ...LABEL_STYLE, fontSize: "10px" }}
                >
                  {pe.concierge.link1}
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="inline-block uppercase tracking-[0.25em] border-b border-[#9A8B7A]/40 pb-0.5 hover:border-[#3a3028] transition-colors duration-500"
                  style={{ ...LABEL_STYLE, fontSize: "10px" }}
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

/* ── Click-and-drag horizontal scroller — two cards active, the rest fade ── */
interface ScrollerItem {
  title: string;
  desc: string;
  img: string;
}

function ExperienceScroller({ items }: { items: ScrollerItem[] }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [ratios, setRatios] = useState<number[]>(() => items.map(() => 1));
  const drag = useRef({ dragging: false, startX: 0, startScroll: 0, moved: false });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setRatios((prev) => {
          const next = [...prev];
          entries.forEach((entry) => {
            const idx = Number((entry.target as HTMLElement).dataset.index);
            next[idx] = entry.intersectionRatio;
          });
          return next;
        });
      },
      { root: container, threshold: [0, 0.15, 0.3, 0.5, 0.7, 0.85, 1] }
    );

    itemRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [items.length]);

  const onPointerDown = (e: React.PointerEvent) => {
    const container = containerRef.current;
    if (!container) return;
    drag.current = { dragging: true, startX: e.clientX, startScroll: container.scrollLeft, moved: false };
    container.setPointerCapture(e.pointerId);
    container.style.cursor = "grabbing";
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const container = containerRef.current;
    const state = drag.current;
    if (!container || !state.dragging) return;
    const dx = e.clientX - state.startX;
    if (Math.abs(dx) > 4) state.moved = true;
    container.scrollLeft = state.startScroll - dx;
  };

  const endDrag = (e: React.PointerEvent) => {
    const container = containerRef.current;
    const state = drag.current;
    if (!container) return;
    if (state.dragging && state.moved) {
      const blockClick = (ev: MouseEvent) => {
        ev.preventDefault();
        ev.stopPropagation();
      };
      container.addEventListener("click", blockClick, { capture: true, once: true });
    }
    state.dragging = false;
    container.style.cursor = "grab";
    try {
      container.releasePointerCapture(e.pointerId);
    } catch {
      // pointer already released
    }
  };

  return (
    <div
      ref={containerRef}
      className="am-hscroll"
      style={{
        gap: "clamp(20px, 2.4vw, 32px)",
        cursor: "grab",
        userSelect: "none",
        touchAction: "pan-x",
        scrollSnapType: "none",
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerLeave={endDrag}
      onPointerCancel={endDrag}
    >
      {items.map((item, i) => (
        <div
          key={i}
          ref={(el) => { itemRefs.current[i] = el; }}
          data-index={i}
          className="am-reveal"
          style={{
            flex: "0 0 auto",
            width: "42%",
            scrollSnapAlign: "none",
            opacity: 0.35 + ratios[i] * 0.65,
            transition: "opacity 0.35s ease",
          }}
        >
          <div className="overflow-hidden mb-4">
            <img
              loading="lazy"
              src={item.img}
              alt={item.title}
              draggable={false}
              style={{ width: "100%", height: "clamp(160px, 18vw, 220px)", objectFit: "cover", display: "block" }}
            />
          </div>
          <h4
            className="mb-2"
            style={{ fontFamily: "'Afjat Trends', serif", fontSize: "16px", color: "#3a3028", fontWeight: 400 }}
          >
            {item.title}
          </h4>
          <p className="mb-3" style={{ ...BODY_STYLE, fontSize: "12.5px", lineHeight: 1.75 }}>
            {item.desc}
          </p>
          <Link
            to="/contact"
            draggable={false}
            className="inline-block uppercase tracking-[0.25em] border-b border-[#9A8B7A]/40 pb-0.5 hover:border-[#3a3028] transition-colors duration-500"
            style={{ ...LABEL_STYLE, fontSize: "9px" }}
          >
            Discover more
          </Link>
        </div>
      ))}
    </div>
  );
}
