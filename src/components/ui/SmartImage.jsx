import { useState } from "react";

const FALLBACK_IMAGE =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1125" viewBox="0 0 900 1125"><rect width="900" height="1125" fill="#f1eee8"/><path d="M348 400c18-79 186-79 204 0l70 62-58 92-38-28v269H374V526l-38 28-58-92 70-62Z" fill="#d7cbb5"/><text x="450" y="890" text-anchor="middle" font-family="Arial,sans-serif" font-size="28" letter-spacing="7" fill="#8d806b">STYLESTREET</text></svg>`,
  );

export default function SmartImage({
  src,
  alt,
  className = "",
  containerClassName = "",
  loading = "lazy",
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <span
      className={`relative block overflow-hidden bg-stone-100 ${containerClassName}`}
    >
      {!loaded && (
        <span
          className="absolute inset-0 animate-pulse bg-gradient-to-r from-stone-100 via-stone-200/70 to-stone-100 bg-[length:200%_100%]"
          aria-hidden="true"
        />
      )}
      <img
        src={failed ? FALLBACK_IMAGE : src}
        alt={alt}
        loading={loading}
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (!failed) setFailed(true);
        }}
        className={`h-full w-full object-cover transition-opacity duration-300 ${className} ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </span>
  );
}
