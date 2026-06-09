import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "../components/SiteLayout";
import { ArrowRight } from "lucide-react";

// Reference images from pics folder (7-12 are keychains)
import pic7 from "@pics/7.jpeg";
import pic8 from "@pics/8.jpeg";
import pic9 from "@pics/9.jpeg";
import pic10 from "@pics/10.jpeg";
import pic11 from "@pics/11.jpeg";
import pic12 from "@pics/12.jpeg";

export const Route = createFileRoute("/keychains/individual")({
  head: () => ({
    meta: [
      { title: "Individual Keychains — Pixel Play" },
      { name: "description", content: "Browse personalized acrylic keychains with your custom photos." },
      { property: "og:title", content: "Individual Keychains — Pixel Play" },
      { property: "og:url", content: "/keychains/individual" },
    ],
    links: [{ rel: "canonical", href: "/keychains/individual" }],
  }),
  component: IndividualKeychains,
});

const keychainProducts = [
  { id: "1", name: "Classic Portrait Keychain", price: "₹299", img: pic7, desc: "Single photo double-sided acrylic keychain" },
  { id: "2", name: "Minimalist Design Keychain", price: "₹299", img: pic8, desc: "Clean, elegant photo display on durable acrylic" },
  { id: "3", name: "Artistic Style Keychain", price: "₹329", img: pic9, desc: "Artistic design with personalized photo details" },
  { id: "4", name: "Premium Photo Keychain", price: "₹349", img: pic10, desc: "High-quality print on premium acrylic" },
  { id: "5", name: "Custom Shape Keychain", price: "₹379", img: pic11, desc: "Personalized shape with your favorite photo" },
  { id: "6", name: "Color Pop Keychain", price: "₹299", img: pic12, desc: "Vibrant colored design with your custom image" },
];

function IndividualKeychains() {
  return (
    <SiteLayout>
      <section className="max-w-7xl mx-auto px-4 pt-16 pb-8 text-center space-y-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary font-semibold">Browse Collection</span>
        <h1 className="font-display text-5xl md:text-6xl mt-4 text-balance">Individual Keychains</h1>
        <p className="text-muted-foreground mt-2 max-w-xl mx-auto text-sm leading-relaxed">
          Each keychain features your custom photo on premium durable acrylic. Perfect for personal use or as thoughtful gifts.
        </p>
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-4 pb-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {keychainProducts.map((p, i) => (
            <Link
              to="/contact"
              key={p.id}
              style={{ animationDelay: `${i * 50}ms` }}
              className="group animate-fade-up bg-card border border-border rounded-2xl overflow-hidden hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-500 flex flex-col justify-between"
            >
              <div className="aspect-square overflow-hidden bg-accent relative">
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
                  <h3 className="font-display italic text-lg group-hover:text-primary transition-colors">{p.name}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{p.desc}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-border/50 flex items-center justify-between text-xs font-semibold text-primary">
                  <span>Customize Now</span>
                  <span className="group-hover:translate-x-1.5 transition-transform">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Custom CTA Section */}
      <section className="max-w-4xl mx-auto px-4 py-16 mb-12">
        <div className="bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-2xl p-8 text-center space-y-4">
          <h2 className="font-display text-2xl md:text-3xl italic">Don't see what you're looking for?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We can create a custom keychain according to your requirements. From unique shapes to special designs, we bring your vision to life.
          </p>
          <div className="pt-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg text-sm font-semibold uppercase tracking-wider hover:opacity-90 shadow-md transition-all duration-300 hover:-translate-y-0.5"
            >
              Request Custom Keychain
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
