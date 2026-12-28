import { BODY, CARD_TITLE, GUTTER, SECTION_TITLE } from "./editorial";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  intro?: string;
  image?: string;
}

/* Centred title, subtitle and introduction, with an optional contained image below */
export function PageHero({ title, subtitle, intro, image }: PageHeroProps) {
  return (
    <section style={{ paddingTop: "clamp(130px, 13vw, 190px)" }}>
      <div className="am-reveal text-center mx-auto" style={{ paddingInline: GUTTER, maxWidth: "1040px" }}>
        <h1 className="mb-4" style={SECTION_TITLE}>{title}</h1>
        {subtitle && <p className="mb-6" style={CARD_TITLE}>{subtitle}</p>}
        {intro && <p style={BODY}>{intro}</p>}
      </div>
      {image && (
        <div className="am-reveal" style={{ paddingInline: GUTTER, marginTop: "clamp(48px, 5vw, 72px)" }}>
          <img src={image} alt="" style={{ width: "100%", height: "clamp(300px, 46vw, 720px)", objectFit: "cover", display: "block" }} />
        </div>
      )}
    </section>
  );
}
