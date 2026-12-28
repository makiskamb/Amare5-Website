import { useState } from "react";
import { Link } from "react-router";
import { useLanguage } from "../context/LanguageContext";
import { CARD_TITLE, GUTTER } from "./editorial";
import logoImg from "../../assets/d70a7dfdc5b2fbaf4173fce891e3d6e1089d971c.png";
import mushroomLogo from "../../assets/MUSHROOM_WHITE web.png";

const TEXT = { fontFamily: "'Nanum Myeongjo', serif", fontSize: "13px", lineHeight: 1.9, color: "#585858" } as const;
const linkClass = "hover:text-[#313131] hover:underline underline-offset-4";

export function Footer() {
  const [email, setEmail] = useState("");
  const { t } = useLanguage();

  const pages = [
    { label: t.nav.villas, href: "/villas" },
    { label: t.nav.experiences, href: "/experiences" },
    { label: t.nav.wellness, href: "/wellness" },
    { label: t.nav.dining, href: "/dining" },
    { label: t.nav.gallery, href: "/gallery" },
    { label: t.nav.contact, href: "/contact" },
    { label: t.nav.bookNow, href: "/book" },
  ];
  const legal = [
    { label: t.footer.privacyPolicy, href: "/privacy" },
    { label: t.footer.cookiePolicy, href: "/cookies" },
    { label: t.footer.terms, href: "/terms" },
  ];

  return (
    <footer id="contact" className="pb-28 md:pb-10" style={{ backgroundColor: "#FFFFFF", paddingInline: GUTTER, paddingTop: "56px" }}>
      {/* Newsletter */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#313131]/12">
        <h2 style={CARD_TITLE}>{t.footer.stayInTouch}</h2>
        <div className="flex items-end gap-4 w-full md:max-w-[460px]">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.footer.emailPlaceholder}
            aria-label={t.footer.emailPlaceholder}
            className="flex-1 min-w-0 bg-transparent border-b border-[#313131]/30 py-2.5 outline-none focus:border-[#313131] placeholder:text-[#585858]"
            style={{ fontFamily: "'Nanum Myeongjo', serif", fontSize: "16px", color: "#313131" }}
          />
          <button type="button" className="am-button">{t.footer.subscribe}</button>
        </div>
      </div>

      {/* Columns */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 py-12">
        <ul style={TEXT}>
          {pages.map((item) => (
            <li key={item.href}><Link to={item.href} viewTransition className={linkClass}>{item.label}</Link></li>
          ))}
        </ul>
        <ul style={TEXT}>
          {legal.map((item) => (
            <li key={item.href}><Link to={item.href} viewTransition className={linkClass}>{item.label}</Link></li>
          ))}
        </ul>
        <div style={TEXT}>
          <h3 className="mb-2" style={{ ...CARD_TITLE, fontSize: "16px" }}>{t.footer.locationLabel}</h3>
          <p>{t.footer.locationLine1}<br />{t.footer.locationLine2}</p>
        </div>
        <div style={TEXT}>
          <h3 className="mb-2" style={{ ...CARD_TITLE, fontSize: "16px" }}>{t.footer.contactLabel}</h3>
          <p>
            <a href="tel:+302593000000" className={linkClass}>+30 2593 000000</a><br />
            <a href="mailto:info@amare5.gr" className={linkClass}>info@amare5.gr</a>
          </p>
        </div>
      </div>

      {/* Base line */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-[#313131]/12" style={{ ...TEXT, fontSize: "12px" }}>
        <Link to="/"><img src={logoImg} alt="Amare5 Thassos Exclusive Villas" className="h-20 w-auto brightness-0 opacity-80" /></Link>
        <div className="flex gap-6">
          {["Instagram", "Facebook"].map((social) => <a key={social} href="#" className={linkClass}>{social}</a>)}
        </div>
        <p className="text-center">{t.footer.copyright}</p>
        {/* rel leaves out "noreferrer" so Mushroom's analytics can see visits from this site */}
        <a href="https://www.mushroomdesign.gr/" target="_blank" rel="noopener" className="group flex items-center gap-3">
          <span className="group-hover:text-[#313131] group-hover:underline underline-offset-4">Designed &amp; Developed by Mushroom Strategic Design</span>
          <img src={mushroomLogo} alt="" className="shrink-0" style={{ height: "18px", width: "auto", filter: "brightness(0)" }} />
        </a>
      </div>
    </footer>
  );
}
