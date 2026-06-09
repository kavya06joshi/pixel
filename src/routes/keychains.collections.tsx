import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "../components/SiteLayout";
import { ArrowRight } from "lucide-react";

// Reference images from pics folder (1-6 are canvas for collections)
import pic1 from "@pics/1.jpeg";
import pic2 from "@pics/2.jpeg";
import pic3 from "@pics/3.jpeg";
import pic4 from "@pics/4.jpeg";
import pic5 from "@pics/5.png";
import pic6 from "@pics/6.png";

export const Route = createFileRoute("/keychains/collections")({
  head: () => ({
    meta: [
      { title: "Keychain Collections — Pixel Play" },
      { name: "description", content: "Browse curated keychain collections for families, couples, friends and more." },
      { property: "og:title", content: "Keychain Collections — Pixel Play" },
      { property: "og:url", content: "/keychains/collections" },
    ],
    links: [{ rel: "canonical", href: "/keychains/collections" }],
  }),
  component: KeychainCollections,
});

const collections = [
  { id: "1", name: "Family Collection", price: "₹1,299", img: pic1, desc: "A set of matching keychains for every family member" },
  { id: "2", name: "Couple Collection", price: "₹699", img: pic2, desc: "Complementary pair keychains celebrating togetherness" },
  { id: "3", name: "Friends Collection", price: "₹999", img: pic3, desc: "Trio or quad set designed to match best friends" },
  { id: "4", name: "Sports Collection", price: "₹899", img: pic4, desc: "Keychains celebrating your favorite sports and teams" },
  { id: "5", name: "Superhero Collection", price: "₹1,199", img: pic5, desc: "Fun themed keychains with iconic superhero designs" },
  { id: "6", name: "Custom Collection", price: "Custom", img: pic6, desc: "Mix and match your own unique collection set" },
];

function KeychainCollections() {
  return (
    <SiteLayout>
      <section className="max-w-7xl mx-auto px-4 pt-16 pb-8 text-center space-y-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary font-semibold">Curated Sets</span>
        <h1 className="font-display text-5xl md:text-6xl mt-4 text-balance">Collection Sets</h1>
        <p className="text-muted-foreground mt-2 max-w-xl mx-auto text-sm leading-relaxed">
          Thoughtfully curated keychain collections perfect for groups, celebrations, or themed gifts. Each set tells a story.
        </p>
      </section>

      {/* Collection Grid */}
      <section className="max-w-7xl mx-auto px-4 pb-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((c, i) => (
            <Link
              to="/contact"
              key={c.id}
              style={{ animationDelay: `${i * 50}ms` }}
              className="group animate-fade-up bg-card border border-border rounded-2xl overflow-hidden hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-500 flex flex-col justify-between"
            >
              <div className="aspect-square overflow-hidden bg-accent relative">
                <img 
                  src={c.img} 
                  alt={c.name} 
                  loading="lazy" 
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700" 
                />
                <div className="absolute bottom-4 right-4 bg-card/95 backdrop-blur-sm px-3.5 py-1.5 rounded-lg text-sm font-mono font-semibold shadow-md border border-border/50 text-primary">
                  {c.price}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="font-display italic text-lg group-hover:text-primary transition-colors">{c.name}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{c.desc}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-border/50 flex items-center justify-between text-xs font-semibold text-primary">
                  <span>Customize Set</span>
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
          <h2 className="font-display text-2xl md:text-3xl italic">Looking for something unique?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We can create a completely custom keychain collection tailored to your group, theme, or special occasion. Let's bring your idea to life.
          </p>
          <div className="pt-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg text-sm font-semibold uppercase tracking-wider hover:opacity-90 shadow-md transition-all duration-300 hover:-translate-y-0.5"
            >
              Request Custom Collection
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
