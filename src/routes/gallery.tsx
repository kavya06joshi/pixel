import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { SiteLayout } from "../components/SiteLayout";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Pixel Play" },
      { name: "description", content: "Browse our gallery of hand-pressed photo frames, custom gifts and wall art created for our customers." },
      { property: "og:title", content: "Gallery — Pixel Play" },
      { property: "og:description", content: "Hand-pressed memories from our studio." },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: Gallery,
});

const images = [
  { src: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=900&q=80", alt: "Oak frame on shelf" },
  { src: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=900&q=80", alt: "Polaroid set" },
  { src: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=900&q=80", alt: "Gallery wall" },
  { src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=900&q=80", alt: "Landscape canvas" },
  { src: "https://images.unsplash.com/photo-1499781350541-7783f6c6a0c8?w=900&q=80", alt: "Travel print" },
  { src: "https://images.unsplash.com/photo-1528465424850-54d22f092f9d?w=900&q=80", alt: "Couple frame" },
  { src: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=900&q=80", alt: "Photo wall" },
  { src: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=900&q=80", alt: "Couple gift" },
  { src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=900&q=80", alt: "Birthday gift" },
  { src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=900&q=80", alt: "Anniversary" },
  { src: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=900&q=80", alt: "Custom gift" },
  { src: "https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?w=900&q=80", alt: "Wall art" },
];

function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <SiteLayout>
      <section className="max-w-7xl mx-auto px-4 pt-16 pb-12 text-center">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">Portfolio</span>
        <h1 className="font-display text-5xl md:text-6xl italic mt-4 text-balance">Recent commissions</h1>
        <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
          A window into the moments our customers have trusted us to frame.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-4 pb-24">
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="group relative mb-4 block w-full overflow-hidden bg-accent break-inside-avoid deckle"
            >
              <img src={img.src} alt={img.alt} loading="lazy" className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors grid place-items-center">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity font-mono text-[10px] uppercase tracking-widest text-background bg-foreground/70 px-3 py-1 rounded-full">
                  View
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {active !== null && (
        <div
          onClick={() => setActive(null)}
          className="fixed inset-0 z-[100] bg-foreground/90 backdrop-blur-sm grid place-items-center p-4 animate-fade-in"
        >
          <button
            onClick={() => setActive(null)}
            aria-label="Close"
            className="absolute top-6 right-6 size-10 grid place-items-center rounded-full bg-background/10 text-background hover:bg-background/20"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={images[active].src.replace("w=900", "w=1600")}
            alt={images[active].alt}
            className="max-w-full max-h-[85vh] object-contain animate-scale-in deckle"
          />
        </div>
      )}
    </SiteLayout>
  );
}
