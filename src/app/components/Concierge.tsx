import { Link } from "react-router";
import { useLanguage } from "../context/LanguageContext";
import { BODY, GUTTER, SECTION_TITLE } from "./editorial";

export function Concierge() {
  const { t } = useLanguage();
  const concierge = t.pages.experiences.concierge;
  return (
    <div className="am-reveal grid grid-cols-1 md:grid-cols-2 gap-8" style={{ paddingInline: GUTTER }}>
      <div>
        <h2 className="mb-4" style={SECTION_TITLE}>{concierge.title}</h2>
        <p style={{ ...BODY, maxWidth: "480px" }}>{concierge.desc}</p>
      </div>
      <div className="flex flex-col items-start md:items-end justify-center gap-5">
        <Link to="/book" viewTransition className="am-link">{concierge.link1}</Link>
        <Link to="/contact" viewTransition className="am-link">{concierge.link2}</Link>
      </div>
    </div>
  );
}
