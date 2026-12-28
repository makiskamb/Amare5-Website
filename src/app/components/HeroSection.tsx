import { useEffect, useRef } from "react";
import { useLocation } from "react-router";
import { useLanguage } from "../context/LanguageContext";
import { GUTTER, PAPER, SERIF } from "./editorial";
import heroVideo from "../../assets/video/hero.mp4";
import heroVideoMobile from "../../assets/video/hero-mobile.mp4";
import heroPoster from "../../assets/video/hero-poster.webp";

/* The logo and "Where love meets the sea" are part of the footage, so the overlay stays minimal */
export function HeroSection() {
  const { t } = useLanguage();
  const location = useLocation();
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // location.key changes on every click on Home or the logo, so the film starts over each time
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) video.pause();
    else video.play().catch(() => {});
  }, [location.key]);

  return (
    <section style={{ backgroundColor: PAPER }} aria-label="Hero">
      <div style={{ height: "clamp(96px, 12vw, 140px)" }} />
      <div className="am-hero-item am-d1" style={{ paddingInline: GUTTER }}>
        <div className="relative overflow-hidden">
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            poster={heroPoster}
            aria-label="Amare5, where love meets the sea"
            className="block w-full aspect-video object-cover"
          >
            <source src={heroVideoMobile} type="video/mp4" media="(max-width: 767px)" />
            <source src={heroVideo} type="video/mp4" />
          </video>
          <span
            className="absolute bottom-4 right-4 md:bottom-10 md:right-10 text-white"
            style={{ fontFamily: SERIF, fontSize: "clamp(11px, 1vw, 14px)", fontStyle: "italic", fontWeight: 300 }}
          >
            {t.hero.location}
          </span>
        </div>
      </div>
    </section>
  );
}
