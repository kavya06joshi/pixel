import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "../components/SiteLayout";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/keychains")({
  head: () => ({
    meta: [
      { title: "Keychains — Pixel Play" },
      { name: "description", content: "Custom personalized keychains that carry your memories wherever you go." },
      { property: "og:title", content: "Keychains — Pixel Play" },
      { property: "og:description", content: "Personalized keychain collections and custom designs." },
      { property: "og:url", content: "/keychains" },
    ],
    links: [{ rel: "canonical", href: "/keychains" }],
  }),
  component: Keychains,
});

function Keychains() {
  return (
    <SiteLayout>
      <section className="max-w-7xl mx-auto px-4 pt-16 pb-8 text-center space-y-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary font-semibold">Pocket-Sized Memories</span>
        <h1 className="font-display text-5xl md:text-6xl mt-4 text-balance">Custom Keychains</h1>
        <p className="text-muted-foreground mt-2 max-w-xl mx-auto text-sm leading-relaxed">
          Personalized acrylic keychains featuring your favorite photos. Choose from individual designs or curated collection sets.
        </p>
      </section>

      {/* Two Column Layout */}
      <section className="max-w-7xl mx-auto px-4 pb-24">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Individual Keychains */}
          <Link
            to="/keychains/individual"
            className="group bg-card border border-border rounded-2xl overflow-hidden hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-500 p-8 flex flex-col justify-between min-h-80"
          >
            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono">Collection Type</span>
              <h2 className="font-display italic text-3xl group-hover:text-primary transition-colors">Individual Keychains</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Browse our curated selection of personalized keychain designs. Each one features your custom photo printed on premium durable acrylic.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-border/50 flex items-center justify-between text-sm font-semibold text-primary">
              <span>Explore Collection</span>
              <span className="group-hover:translate-x-1.5 transition-transform flex items-center gap-1">
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>

          {/* Collection Sets */}
          <Link
            to="/keychains/collections"
            className="group bg-card border border-border rounded-2xl overflow-hidden hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-500 p-8 flex flex-col justify-between min-h-80"
          >
            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono">Collection Type</span>
              <h2 className="font-display italic text-3xl group-hover:text-primary transition-colors">Collection Sets</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Curated keychain collections designed for families, couples, friends, and more. Perfect for group gifts or themed sets.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-border/50 flex items-center justify-between text-sm font-semibold text-primary">
              <span>View Sets</span>
              <span className="group-hover:translate-x-1.5 transition-transform flex items-center gap-1">
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
