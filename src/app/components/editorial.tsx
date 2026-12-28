/* Shared page furniture: one set of type, spacing and card styles for every page */
import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router";

export const GUTTER = "var(--gutter)";
export const SECTION_GAP = "clamp(88px, 10vw, 150px)";
export const PAPER = "#F5F0EB";
export const INK = "#313131";
export const SERIF = "'Afjat Trends', serif";
export const BODY = { fontFamily: "'Nanum Myeongjo', serif", fontSize: "14px", lineHeight: 1.8, color: INK, opacity: 0.8 } as const;
export const LABEL = { fontFamily: "'Afjat Trends', sans-serif", fontSize: "10px", fontWeight: 500, color: INK } as const;
export const SECTION_TITLE = { fontFamily: SERIF, fontSize: "clamp(26px, 2.6vw, 38px)", fontWeight: 400, lineHeight: 1.2, color: INK } as const;
export const CARD_TITLE = { fontFamily: SERIF, fontSize: "21px", fontWeight: 400, lineHeight: 1.35, letterSpacing: "0.04em", color: INK } as const;

export const FIELD_CLASS =
  "w-full bg-transparent border-b border-[#313131]/30 py-3 outline-none focus:border-[#313131] transition-colors placeholder:text-[#313131]/35";
export const FIELD_STYLE: CSSProperties = { fontFamily: "'Nanum Myeongjo', serif", fontSize: "16px", color: INK };

export function MoreLink({ text }: { text: string }) {
  return <span className="am-link">{text}</span>;
}

export function Label({ children, className = "mb-3" }: { children: ReactNode; className?: string }) {
  return <p className={`uppercase tracking-[0.2em] ${className}`} style={LABEL}>{children}</p>;
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="block uppercase tracking-[0.2em]" style={LABEL}>{label}</span>
      {children}
    </label>
  );
}

interface CardProps {
  to: string;
  img: string;
  label: string;
  title: string;
  desc: string;
  cta: string;
  height: string;
}

export function Card({ to, img, label, title, desc, cta, height }: CardProps) {
  return (
    <Link to={to} viewTransition className="group flex flex-col items-start">
      <img loading="lazy" src={img} alt={title} draggable={false} style={{ width: "100%", height, objectFit: "cover", display: "block" }} />
      <Label className="mt-5 mb-3">{label}</Label>
      <h3 className="mb-2" style={CARD_TITLE}>{title}</h3>
      <p className="mb-6" style={{ ...BODY, maxWidth: "640px" }}>{desc}</p>
      <span className="mt-auto"><MoreLink text={cta} /></span>
    </Link>
  );
}

/* Wide card beside a narrow one, both the same height */
export function CardPair({ wide, narrow, flip }: { wide: Omit<CardProps, "height">; narrow: Omit<CardProps, "height">; flip?: boolean }) {
  const height = "clamp(280px, 34vw, 540px)";
  const cards = flip ? [narrow, wide] : [wide, narrow];
  return (
    <div
      className={`am-reveal grid grid-cols-1 gap-y-14 ${flip ? "md:grid-cols-[1fr_2fr]" : "md:grid-cols-[2fr_1fr]"}`}
      style={{ columnGap: "clamp(20px, 2.8vw, 44px)", paddingInline: GUTTER }}
    >
      {cards.map((card, i) => <Card key={i} {...card} height={height} />)}
    </div>
  );
}

/* Large image beside a narrow text column; the link sits at the foot of the image */
export function SplitRow({ img, title, body, to, cta, flip }: { img: string; title: string; body: string; to: string; cta: string; flip?: boolean }) {
  return (
    <div
      className={`am-reveal grid grid-cols-1 gap-y-6 ${flip ? "md:grid-cols-[64fr_36fr]" : "md:grid-cols-[36fr_64fr]"}`}
      style={{ columnGap: "clamp(24px, 3vw, 48px)", paddingInline: GUTTER }}
    >
      <img
        loading="lazy"
        src={img}
        alt={title}
        className={flip ? "" : "md:order-2"}
        style={{ width: "100%", height: "clamp(280px, 38vw, 580px)", objectFit: "cover", display: "block" }}
      />
      <div className="flex flex-col justify-between items-start">
        <div>
          <h2 className="mb-4" style={CARD_TITLE}>{title}</h2>
          <p style={BODY}>{body}</p>
        </div>
        <div className="w-full mt-8 pt-6 border-t border-[#313131]/12">
          <Link to={to} viewTransition className="am-link">{cta}</Link>
        </div>
      </div>
    </div>
  );
}
