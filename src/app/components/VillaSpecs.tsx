import { useLanguage } from "../context/LanguageContext";
import { VILLAS, type VillaKey } from "../villas";
import { BODY, CARD_TITLE, Label } from "./editorial";

/* "122 m² · 2 bedrooms · 3 bathrooms · 5 guests" */
export function VillaSpecLine({ villa }: { villa: VillaKey }) {
  const { t } = useLanguage();
  const { size, bedrooms, bathrooms, guests } = VILLAS[villa];
  const s = t.pages.villas.specs;
  return (
    <span className="block" style={BODY}>
      {[`${size} m²`, `${bedrooms} ${s.bedrooms}`, `${bathrooms} ${s.bathrooms}`, `${guests} ${s.guests}`].join(" · ")}
    </span>
  );
}

/* The same figures as a row of labelled columns */
export function VillaSpecGrid({ villa }: { villa: VillaKey }) {
  const { t } = useLanguage();
  const { size, bedrooms, bathrooms, guests, units } = VILLAS[villa];
  const s = t.pages.villas.specs;
  const specs = [
    [s.sizeLabel, `${size} m²`],
    [s.bedroomsLabel, bedrooms],
    [s.bathroomsLabel, bathrooms],
    [s.guestsLabel, `${guests} ${s.adults}`],
    [s.viewLabel, s.seaView],
    [s.unitsLabel, units],
  ];
  return (
    <dl className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 border-y border-[#313131]/12">
      {specs.map(([label, value]) => (
        <div key={label} className="py-6 pr-4">
          <dt><Label className="mb-2">{label}</Label></dt>
          <dd style={CARD_TITLE}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
