import { useState } from "react";
import { Link } from "react-router";
import { BODY, INK, SERIF } from "./editorial";

interface VillaPhotosProps {
  images: readonly string[];
  title: string;
  height: string;
  to?: string;
}

/* One photo at a time, with arrows below the image */
export function VillaPhotos({ images, title, height, to }: VillaPhotosProps) {
  const [index, setIndex] = useState(0);
  const step = (direction: 1 | -1) => setIndex((i) => (i + direction + images.length) % images.length);
  const arrow = "p-2 hover:opacity-50 transition-opacity";
  const arrowStyle = { fontFamily: SERIF, fontSize: "24px", lineHeight: 1, color: INK };
  const photo = (
    <img
      key={index}
      loading="lazy"
      src={images[index]}
      alt={`${title}, ${index + 1} / ${images.length}`}
      style={{ width: "100%", height, objectFit: "cover", display: "block", animation: "am-loader-in 0.6s ease both" }}
    />
  );

  return (
    <div className="mb-2">
      {to ? <Link to={to} viewTransition>{photo}</Link> : photo}
      <div className="flex items-center justify-end gap-4 mt-2">
        <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={arrow} style={arrowStyle}>‹</button>
        <span style={{ ...BODY, fontSize: "12px" }}>{index + 1} / {images.length}</span>
        <button type="button" onClick={() => step(1)} aria-label="Next photo" className={arrow} style={arrowStyle}>›</button>
      </div>
    </div>
  );
}
