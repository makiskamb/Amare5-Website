import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { useLanguage } from "../context/LanguageContext";
import { BODY, GUTTER, Label, SECTION_TITLE } from "./editorial";
import nightVideo from "../../assets/video/night.mp4";
import nightPoster from "../../assets/video/night-poster.webp";

/* Portrait night film beside a short text; it downloads and plays only while on screen */
export function NightFilm() {
  const { t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="am-reveal grid grid-cols-1 md:grid-cols-2 items-center gap-10" style={{ paddingInline: GUTTER }}>
      <div style={{ maxWidth: "440px" }}>
        <Label className="mb-4">{t.night.label}</Label>
        <h2 className="mb-5" style={SECTION_TITLE}>{t.night.title}</h2>
        <p className="mb-7" style={BODY}>{t.night.body}</p>
        <Link to="/gallery" viewTransition className="am-link">{t.explore.cta}</Link>
      </div>
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        poster={nightPoster}
        aria-label={t.night.title}
        className="block w-full md:max-w-[560px] md:justify-self-end object-cover aspect-[9/16] md:aspect-[4/5]"
      >
        <source src={nightVideo} type="video/mp4" />
      </video>
    </div>
  );
}
