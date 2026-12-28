import { threeBedImages, twoBedImages } from "./photos";
import { executiveRooms, superiorRooms } from "./villaRooms";

/* Figures from the client's "AMARE 5 Room Facilities" document */
export const VILLAS = {
  threeBed: { slug: "executive", size: 166, bedrooms: 3, bathrooms: 4, guests: 6, units: 1, images: threeBedImages, rooms: executiveRooms },
  twoBed: { slug: "superior", size: 122, bedrooms: 2, bathrooms: 3, guests: 5, units: 4, images: twoBedImages, rooms: superiorRooms },
} as const;

export type VillaKey = keyof typeof VILLAS;
export const VILLA_KEYS = Object.keys(VILLAS) as VillaKey[];
export const villaPath = (key: VillaKey) => `/villas/${VILLAS[key].slug}`;
