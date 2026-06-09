import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "../components/SiteLayout";
import { ArrowRight, SlidersHorizontal } from "lucide-react";

// Import real product images
import canvas1 from "../assets/products/canvas-paintings/5.png";
import canvas2 from "../assets/products/canvas-paintings/6.png";
import miniPrint1 from "../assets/products/mini-canvas-prints/1.jpeg";
import frame1 from "../assets/products/photo-frames/2.jpeg";
import frame2 from "../assets/products/photo-frames/3.jpeg";
import keychain1 from "../assets/products/keychains/4.jpeg";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Shop Creations — Pixel Play" },
      { name: "description", content: "Explore our collection of custom canvas paintings, mini canvas prints, photo frames, and keychains. Personalized gifting handcrafted for you." },
      { property: "og:title", content: "Shop Creations — Pixel Play" },
      { property: "og:description", content: "Explore hand-framed custom gifts, keychains, and canvas paintings." },
      { property: "og:url", content: "/products" },
    ],
    links: [{ rel: "canonical", href: "/products" }],
  }),
  component: Products,
});

const categoriesList = ["All", "Canvas Paintings", "Mini Canvas Prints", "Photo Frames", "Keychains"];

const productsList = [
  { id: "1", name: "Modern Black Photo Frame Duo", category: "Photo Frames", price: "₹899", img: frame1, desc: "A sleek duo of black frames to elegantly showcase portraits or landscape snaps." },
  { id: "2", name: "Premium Mahogany Photo Frame", category: "Photo Frames", price: "₹999", img: frame2, desc: "Handcrafted frame in natural warm wood tone, adding a touch of rustic charm." },
  { id: "3", name: "Brushstroke Canvas Portrait", category: "Canvas Paintings", price: "₹1,499", img: canvas1, desc: "Artistic paint stroke overlay on premium woven canvas, wrapped over pinewood." },
  { id: "4", name: "Digital Couple Portrait Canvas", category: "Canvas Paintings", price: "₹1,899", img: canvas2, desc: "Clean flat-illustration style digital portrait printed on museum-grade matte canvas." },
  { id: "5", name: "Mini Desktop Easel Canvas", category: "Mini Canvas Prints", price: "₹499", img: miniPrint1, desc: "An adorable mini canvas print that stands proudly on your office or study desk." },
  { id: "6", name: "Personalized Acrylic Keychain", category: "Keychains", price: "₹299", img: keychain1, desc: "A durable double-sided acrylic keychain so you carry a smile wherever you go." },
];

function Products() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = selectedCategory === "All"
    ? productsList
    : productsList.filter(p => p.category === selectedCategory);

  return (
    <SiteLayout>
      <section className="max-w-7xl mx-auto px-4 pt-16 pb-8 text-center space-y-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary font-semibold">The Workshop Catalog</span>
        <h1 className="font-display text-5xl md:text-6xl mt-4 text-balance">Shop our creations</h1>
        <p className="text-muted-foreground mt-2 max-w-xl mx-auto text-sm leading-relaxed">
          Select a category or browse all designs. We personalize each piece with your custom photos and deliver it gift-wrapped to your door.
        </p>
      </section>

      {/* Interactive Category Filter Menu */}
      <section className="max-w-7xl mx-auto px-4 mb-12">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 border-y border-border/60 py-5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase text-muted-foreground tracking-wider mb-2 sm:mb-0">
            <SlidersHorizontal className="w-3.5 h-3.5" /> Filter By:
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {categoriesList.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-300 ${
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-secondary text-secondary-foreground hover:bg-accent/60"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-4 pb-24">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((p, i) => (
            <Link
              to="/contact"
              key={p.id}
              style={{ animationDelay: `${i * 50}ms` }}
              className="group animate-fade-up bg-card border border-border rounded-2xl overflow-hidden hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-500 flex flex-col justify-between"
            >
              <div className="aspect-[4/5] overflow-hidden bg-accent relative deckle">
                <img 
                  src={p.img} 
                  alt={p.name} 
                  loading="lazy" 
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700" 
                />
                <div className="absolute bottom-4 right-4 bg-card/95 backdrop-blur-sm px-3.5 py-1.5 rounded-lg text-sm font-mono font-semibold shadow-md border border-border/50 text-primary">
                  {p.price}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono">{p.category}</span>
                  <h3 className="font-display italic text-2xl group-hover:text-primary transition-colors">{p.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-border/50 flex items-center justify-between text-sm font-semibold text-primary">
                  <span>Start Customizing</span>
                  <span className="group-hover:translate-x-1.5 transition-transform flex items-center gap-1">
                    Order <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}

