import { useCallback, useState, useEffect, type CSSProperties } from "react";
import { Link, useLocation } from "react-router";
import { useLanguage } from "../context/LanguageContext";
import { SearchPanel } from "./SearchPanel";
import logoImg from "../../assets/d70a7dfdc5b2fbaf4173fce891e3d6e1089d971c.png";

function SearchButton({ open, label, onClick, className }: { open: boolean; label: string; onClick: () => void; className: string }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} aria-expanded={open} className={`p-2 hover:opacity-60 transition-opacity ${className}`}>
      <svg width="17" height="17" viewBox="0 0 17 17" fill="none" stroke="#313131" strokeWidth="1.2" strokeLinecap="round" aria-hidden="true">
        {open ? <path d="M3 3l11 11M14 3L3 14" /> : <><circle cx="7" cy="7" r="5.5" /><path d="M11.2 11.2L16 16" /></>}
      </svg>
    </button>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const toggleSearch = () => {
    setMenuOpen(false);
    setSearchOpen((open) => !open);
  };
  const [scrolled, setScrolled] = useState(false);
  const { t, lang, setLang } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen || searchOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen, searchOpen]);

  // No page has full-bleed content behind the fixed header anymore —
  // always render the light-bg / dark-text style.
  const useScrolledStyle = true;
  const textLight = false;

  const cssVars = {
    "--bar-h": scrolled ? "60px" : "72px",
    "--bar-h-md": scrolled ? "72px" : "88px",
    "--logo-h": scrolled ? "56px" : "72px",
    "--logo-h-md": scrolled ? "88px" : "112px",
  } as CSSProperties;

  const navItems = [
    { label: t.nav.home,          href: "/" },
    { label: t.nav.villas,        href: "/villas" },
    { label: t.nav.experiences,   href: "/experiences" },
    { label: t.nav.wellness,      href: "/wellness" },
    { label: t.nav.gallery,       href: "/gallery" },
    // { label: t.nav.architecture,  href: "/architecture" },
    // { label: t.nav.dining,      href: "/dining" },
    { label: t.nav.contact,       href: "/contact" },
  ];

  const logoFilter = menuOpen ? "brightness-0 opacity-70" : "brightness-0 opacity-80";

  return (
    <>
      {/* ── Centred logo — always fixed ── */}
      <div
        className="am-header-logo-wrap fixed top-0 left-1/2 -translate-x-1/2 z-[200] flex items-center pointer-events-none transition-all duration-500"
        style={{ ...cssVars, paddingTop: "env(safe-area-inset-top, 0px)" }}
      >
        <Link to="/" viewTransition className="pointer-events-auto">
          <img
            src={logoImg}
            alt="Amare5 Thassos Exclusive Villas"
            className={`am-header-logo w-auto transition-all duration-500 ${logoFilter}`}
          />
        </Link>
      </div>

      {/* ── Header bar ── */}
      <header
        className={`am-header-bar fixed top-0 left-0 right-0 z-[150] flex items-center justify-between transition-all duration-500 ${
          useScrolledStyle
            ? "bg-[#F5F0EB]/92 backdrop-blur-md"
            : "bg-gradient-to-b from-black/30 to-transparent"
        }`}
        style={{
          ...cssVars,
          paddingLeft: "clamp(16px, 4vw, 48px)",
          paddingRight: "clamp(16px, 4vw, 48px)",
          paddingTop: "env(safe-area-inset-top, 0px)",
        }}
      >
        {/* Hamburger + label — always visible, whole group clickable */}
        <div className="flex items-center gap-5">
        <label className="flex items-center gap-3 cursor-pointer" aria-label="Toggle menu">
          <span className={`burger${textLight && !menuOpen ? " light" : ""}`}>
            <input
              type="checkbox"
              checked={menuOpen}
              onChange={(e) => { setSearchOpen(false); setMenuOpen(e.target.checked); }}
            />
            <span />
            <span />
            <span />
          </span>
          <span className="relative inline-block" style={{ minWidth: "52px", height: "12px" }}>
            <span
              className="absolute inset-0 uppercase tracking-[0.3em] transition-all duration-300 ease-in-out"
              style={{
                fontFamily: "'Afjat Trends', sans-serif",
                fontSize: "10px",
                fontWeight: 500,
                color: textLight ? "white" : "#313131",
                opacity: menuOpen ? 0 : 1,
                transform: menuOpen ? "translateY(-4px)" : "translateY(0)",
              }}
            >
              Menu
            </span>
            <span
              className="absolute inset-0 uppercase tracking-[0.3em] transition-all duration-300 ease-in-out"
              style={{
                fontFamily: "'Afjat Trends', sans-serif",
                fontSize: "10px",
                fontWeight: 500,
                color: textLight ? "white" : "#313131",
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? "translateY(0)" : "translateY(4px)",
              }}
            >
              {t.nav.close}
            </span>
          </span>
        </label>
        <SearchButton open={searchOpen} label={searchOpen ? t.nav.close : t.search.label} onClick={toggleSearch} className="max-md:hidden" />
        </div>

        {/* Right: Book Now — hidden on mobile, visible md+ */}
        <div className="flex items-center gap-4">
          <SearchButton open={searchOpen} label={searchOpen ? t.nav.close : t.search.label} onClick={toggleSearch} className="md:hidden -mr-2" />
          <Link
            to="/book"
            viewTransition
            className="am-button max-md:hidden"
          >
            {t.nav.bookNow}
          </Link>
        </div>
      </header>

      {searchOpen && <SearchPanel onClose={closeSearch} />}

      {/* ── Mobile booking bar ── */}
      {!menuOpen && location.pathname !== "/book" && (
        <Link to="/book" viewTransition className="am-button md:hidden fixed left-3 right-3 z-[90] text-center" style={{ bottom: "calc(12px + env(safe-area-inset-bottom, 0px))" }}>
          {t.nav.bookNow}
        </Link>
      )}

      {/* ── Full-screen Menu Overlay ── */}
      <div
        className={`fixed inset-0 z-[100] transition-all duration-500 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{ backgroundColor: "#F5F0EB" }}
      >
        {/* Overlay top bar — spacer only, burger sits above via z-index */}
        <div className="am-header-bar" style={cssVars} />

        {/* Nav links */}
        <nav className="flex flex-col items-start pt-10 h-[calc(100%-88px)] overflow-y-auto gap-1" style={{ paddingInline: "clamp(24px, 7vw, 120px)" }}>
          {navItems.map((item, i) => (
            <Link
              key={item.href}
              to={item.href}
              viewTransition
              onClick={() => setMenuOpen(false)}
              className={`group relative text-[#313131] py-2 transition-all duration-300 hover:opacity-60${menuOpen ? " am-menu-item" : ""}`}
              style={{
                fontFamily: "'Afjat Trends', serif",
                fontSize: "clamp(24px, 2.6vw, 36px)",
                fontWeight: 400,
                letterSpacing: "0.02em",
                animationDelay: menuOpen ? `${i * 0.07}s` : "0s",
              }}
            >
              <span className="relative inline-block">
                {item.label}
                <span
                  className="absolute left-0 -bottom-1 h-px bg-[#313131] w-0 group-hover:w-full transition-all duration-500 ease-out"
                />
              </span>
            </Link>
          ))}

          <Link
            to="/book"
            viewTransition
            onClick={() => setMenuOpen(false)}
            className={`mt-8 am-button${menuOpen ? " am-menu-item" : ""}`}
            style={{ animationDelay: menuOpen ? `${navItems.length * 0.07}s` : "0s" }}
          >
            {t.nav.bookNow}
          </Link>

          {/* ── Bottom row: socials + language ── */}
          <div
            className={`flex items-center gap-6 mt-12${menuOpen ? " am-menu-item" : ""}`}
            style={{ animationDelay: menuOpen ? `${(navItems.length + 1) * 0.07}s` : "0s" }}
          >
            {[
              { label: "Instagram", href: "https://www.instagram.com/" },
              { label: "Facebook",  href: "https://www.facebook.com/" },
              { label: "Google",    href: "https://g.page/" },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#585858] hover:text-[#313131] transition-colors duration-300"
                style={{ fontFamily: "'Nanum Myeongjo', serif", fontSize: "13px" }}
              >
                {label}
              </a>
            ))}

            <span className="w-px h-3 bg-[#313131]/20" />

            <button
              onClick={() => setLang(lang === "en" ? "gr" : "en")}
              className="uppercase tracking-[0.25em] text-[#585858] hover:text-[#313131] transition-colors duration-300"
              style={{ fontFamily: "'Afjat Trends', sans-serif", fontSize: "10px", fontWeight: 500 }}
            >
              {lang === "en" ? "ΕΛ" : "EN"}
            </button>
          </div>
        </nav>
      </div>
    </>
  );
}
