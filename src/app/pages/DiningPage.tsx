import { useLanguage } from "../context/LanguageContext";
import { PageHero } from "../components/PageHero";
import { Concierge } from "../components/Concierge";
import { BODY, GUTTER, Label, PAPER, SECTION_GAP, SplitRow } from "../components/editorial";
import { threeDiningSea, threeKitchen, threeTable, twoTable } from "../photos";

const sectionImages = [threeKitchen, threeTable, twoTable];

export function DiningPage() {
  const { t } = useLanguage();
  const pd = t.pages.dining;
  const links = [
    { to: "/villas", cta: t.explore.cta },
    { to: "/contact", cta: pd.option1 },
    { to: "/contact", cta: pd.option2 },
  ];

  return (
    <div style={{ backgroundColor: PAPER, paddingBottom: SECTION_GAP }}>
      <PageHero title={pd.heroTitle} subtitle={pd.heroSubtitle} intro={pd.intro} image={threeDiningSea} />
      <div style={{ height: SECTION_GAP }} />
      <div className="flex flex-col gap-14">
        {pd.sections.map((section, i) => (
          <SplitRow key={i} img={sectionImages[i]} title={section.title} body={section.body} {...links[i]} flip={i % 2 === 1} />
        ))}
      </div>
      <div style={{ height: SECTION_GAP }} />
      <div className="am-reveal text-center mx-auto" style={{ paddingInline: GUTTER, maxWidth: "860px" }}>
        <Label>{pd.specialDietary}</Label>
        <p style={BODY}>{pd.specialDietaryNote}</p>
      </div>
      <div style={{ height: SECTION_GAP }} />
      <Concierge />
    </div>
  );
}
