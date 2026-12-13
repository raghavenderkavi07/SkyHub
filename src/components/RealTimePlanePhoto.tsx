import { useState } from "react";
import { Plane } from "lucide-react";

interface RealTimePlanePhotoProps {
  wikipediaTitle?: string;
  query?: string;
  directProxyUrl?: string;
  alt: string;
  className?: string;
  accentColor?: string;
}

export default function RealTimePlanePhoto({
  wikipediaTitle,
  query,
  directProxyUrl,
  alt,
  className = "w-full h-full object-cover",
  accentColor = "#0284C7",
}: RealTimePlanePhotoProps) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  const src =
    directProxyUrl ||
    `/api/aircraft-photo-img?title=${encodeURIComponent(wikipediaTitle || "")}&q=${encodeURIComponent(
      query || alt
    )}`;

  if (errored) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-slate-100 to-sky-50"
        role="img"
        aria-label={alt}
      >
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center mb-2 text-white"
          style={{ backgroundColor: accentColor }}
        >
          <Plane className="w-5 h-5" />
        </div>
        <span className="text-xs font-semibold text-slate-700 line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-slate-100 overflow-hidden">
      {!loaded && (
        <div className="absolute inset-0 bg-slate-100 flex items-center justify-center">
          <Plane className="w-5 h-5 text-slate-300" />
        </div>
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setErrored(true)}
        className={`${className} transition-opacity duration-200 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
