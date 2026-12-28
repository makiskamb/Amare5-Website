import { Link } from "react-router";
import { useLanguage } from "../context/LanguageContext";
import { SwipeRow } from "./SwipeRow";
import { BODY, CARD_TITLE, GUTTER, MoreLink, SECTION_TITLE } from "./editorial";

interface CardRowProps {
  title: string;
  intro: string;
  items: { title: string; desc: string; img: string }[];
  to: string;
}

/* Heading + swipeable row of square cards */
export function CardRow({ title, intro, items, to }: CardRowProps) {
  const { t } = useLanguage();
  return (
    <div className="am-reveal">
      <div className="mb-10" style={{ paddingInline: GUTTER }}>
        <h2 className="mb-4" style={SECTION_TITLE}>{title}</h2>
        <p style={{ ...BODY, maxWidth: "620px" }}>{intro}</p>
      </div>
      <SwipeRow gap="24px" bleed>
        {items.map((item, i) => (
          <Link key={i} to={to} viewTransition className="group flex flex-col items-start" style={{ flex: "0 0 auto", width: "clamp(240px, 24vw, 360px)" }}>
            <img loading="lazy" src={item.img} alt={item.title} style={{ width: "100%", aspectRatio: "1 / 1", objectFit: "cover", display: "block" }} />
            <h3 className="mt-5 mb-2" style={CARD_TITLE}>{item.title}</h3>
            <p className="mb-6 line-clamp-4" style={BODY}>{item.desc}</p>
            <span className="mt-auto"><MoreLink text={t.explore.cta} /></span>
          </Link>
        ))}
      </SwipeRow>
    </div>
  );
}
