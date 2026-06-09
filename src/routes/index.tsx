import { createFileRoute, Link } from "@tanstack/react-router";
import { Star, Heart, Truck, Sparkles, Instagram, ArrowRight, ShieldCheck, Gift } from "lucide-react";
import { SiteLayout } from "../components/SiteLayout";
import paperTexture from "../assets/texture-paper.jpg";

// Import real product images
import canvas1 from "../assets/products/canvas-paintings/5.png";
import canvas2 from "../assets/products/canvas-paintings/6.png";
import miniPrint1 from "../assets/products/mini-canvas-prints/1.jpeg";
import frame1 from "../assets/products/photo-frames/2.jpeg";
import frame2 from "../assets/products/photo-frames/3.jpeg";
import keychain1 from "../assets/products/keychains/4.jpeg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pixel Play — Premium Custom Photo Frames & Personalized Gifts" },
      { name: "description", content: "Handcrafted boutique photo frames, custom canvas paintings, mini prints, and keychains. Turn your favorite memories into premium physical art." },
      { property: "og:title", content: "Pixel Play — Custom Photo Frames & Gifts" },
      { property: "og:description", content: "Turn your memories into beautiful handcrafted gifts." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

// Categorized products using actual images
const bestSellers = [
  { id: "1", name: "Premium Duo Photo Frame Set", category: "Photo Frames", price: "₹899", img: frame1, badge: "Best Seller", rating: 4.9, reviews: 142 },
  { id: "2", name: "Custom Memory Canvas Painting", category: "Canvas Paintings", price: "₹1,499", img: canvas1, badge: "Popular", rating: 5.0, reviews: 98 },
  { id: "3", name: "Personalized Couple Photo Keychain", category: "Keychains", price: "₹299", img: keychain1, badge: "Trending", rating: 4.8, reviews: 215 },
];

const newArrivals = [
  { id: "4", name: "Classic Wooden Photo Frame", category: "Photo Frames", price: "₹999", img: frame2, badge: "New", rating: 4.9, reviews: 34 },
  { id: "5", name: "Mini Easel Canvas Print", category: "Mini Canvas Prints", price: "₹499", img: miniPrint1, badge: "New", rating: 4.7, reviews: 56 },
  { id: "6", name: "Aesthetic Couple Illustration Canvas", category: "Canvas Paintings", price: "₹1,899", img: canvas2, badge: "Exclusive", rating: 5.0, reviews: 12 },
];

const ourCreations = [
  { name: "Canvas Paintings", desc: "Museum-grade canvas stretched over sturdy wooden frames, capturing vibrant strokes.", img: canvas1, link: "/products" },
  { name: "Mini Canvas Prints", desc: "Adorable pocket-sized masterpieces complete with a miniature desktop easel.", img: miniPrint1, link: "/products" },
  { name: "Photo Frames", desc: "Classic hand-pressed frames in natural wood and modern black profiles.", img: frame2, link: "/products" },
  { name: "Keychains", desc: "Durable clear acrylic keychains to carry your favorite moments wherever you go.", img: keychain1, link: "/products" },
];

const instagramFeed = [
  { img: frame1, alt: "Customer custom frames styled on a cozy nightstand" },
  { img: canvas1, alt: "Canvas painting displaying couples design on easel" },
  { img: keychain1, alt: "Acrylic keychain showcasing friends trip photo" },
  { img: frame2, alt: "Warm mahogany frame highlighting happy family picture" },
  { img: miniPrint1, alt: "Mini print standing on office desk setup" },
  { img: canvas2, alt: "Premium canvas print hung on minimalist living room wall" },
];

const whyChooseUs = [
  { icon: Sparkles, title: "Artisan Quality", body: "Every canvas and frame is checked and finished by hand in our studio." },
  { icon: Heart, title: "Personalized Elegance", body: "Tailor-made designs that reflect your stories, perfect for thoughtful gifting." },
  { icon: Gift, title: "Premium Gifting Pack", body: "All orders arrive in signature gift-ready packaging with a custom card." },
  { icon: ShieldCheck, title: "Quality Guarantee", body: "We send digital mockups for approval before crafting and shipping." },
];

function Home() {
  return (
    <SiteLayout>
      {/* Premium Hero Section */}
      <header className="relative pt-8 pb-24 md:py-32 px-4 max-w-7xl mx-auto overflow-hidden">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 animate-fade-up space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Est. 2024 — Boutique Personal Gifting
            </div>
            <h1 className="font-display text-5xl md:text-7xl leading-[1.05] text-balance">
              Turn Your <span className="italic font-normal text-primary">Precious Memories</span> Into Timeless Art
            </h1>
            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed text-pretty">
              We handcraft premium custom photo frames, mini canvases, keychains, and paintings that breathe life into your digital snaps. Crafted locally, gifted globally.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link to="/products" className="px-8 py-4 bg-primary text-primary-foreground font-medium rounded-full shadow-lg shadow-primary/20 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300">
                Explore Products
              </Link>
              <Link to="/gallery" className="px-8 py-4 border border-border font-medium rounded-full hover:bg-accent/60 transition-all duration-300">
                View Gallery
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative animate-fade-up [animation-delay:200ms] flex justify-center">
            {/* Main Hero Showcase (Canvas 2 illustration) */}
            <div className="w-full max-w-[460px] aspect-[4/5] bg-accent overflow-hidden rounded-2xl shadow-2xl transition-transform duration-500 hover:rotate-1 hover:scale-[1.02] deckle relative group border border-black/5">
              <img 
                src={canvas2} 
                alt="Custom couple portrait canvas painting mockup" 
                width={1024} 
                height={1280} 
                priority="true"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute bottom-4 left-4 right-4 bg-background/95 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-border flex items-center justify-between opacity-90 group-hover:opacity-100 transition-opacity">
                <div>
                  <h4 className="font-display italic text-lg text-foreground">Aesthetic Portrait Canvas</h4>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest mt-0.5">Canvas Paintings</p>
                </div>
                <Link to="/products" className="p-2.5 bg-primary text-primary-foreground rounded-full hover:scale-105 transition-transform">
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Small floating element */}
            <div className="absolute -bottom-6 -left-6 w-[160px] aspect-square bg-card p-2 shadow-2xl -rotate-6 hidden md:block rounded-xl border border-border deckle">
              <img src={miniPrint1} alt="Mini print detail preview" loading="lazy" width={160} height={160} className="w-full h-full object-cover rounded" />
            </div>
          </div>
        </div>
      </header>

      {/* Brand Value Section */}
      <section className="bg-accent/40 py-20 border-y border-border/60 relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-14 text-center max-w-md mx-auto">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">Pixel Play Promise</span>
            <h2 className="font-display text-4xl italic mt-3">Personalized with absolute care</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, idx) => (
              <div key={idx} className="bg-card border border-border/80 p-6 rounded-2xl space-y-4 hover:-translate-y-1 transition-all duration-300">
                <div className="size-12 rounded-xl bg-primary/10 grid place-items-center">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display italic text-xl">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Collection / Best Sellers Section */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-primary font-semibold">Curated Favorites</span>
            <h2 className="font-display text-4xl md:text-5xl mt-2">Best Sellers</h2>
            <p className="text-muted-foreground text-sm mt-2">These are the gifts our community loves the most.</p>
          </div>
          <Link to="/products" className="inline-flex items-center gap-2 text-sm font-medium border-b border-primary pb-1 text-primary hover:text-primary/80 transition-colors">
            View All Best Sellers <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {bestSellers.map((p) => (
            <Link to="/products" key={p.id} className="group flex flex-col bg-card border border-border rounded-2xl overflow-hidden hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-500">
              <div className="relative aspect-[4/5] bg-accent overflow-hidden deckle">
                <img 
                  src={p.img} 
                  alt={p.name} 
                  loading="lazy" 
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700" 
                />
                {p.badge && (
                  <span className="absolute top-4 left-4 bg-primary text-primary-foreground font-mono text-[10px] uppercase tracking-widest px-3 py-1 rounded-full shadow-md">
                    {p.badge}
                  </span>
                )}
                <div className="absolute bottom-4 right-4 bg-card/95 backdrop-blur-sm px-3 py-1.5 rounded-lg text-sm font-mono font-semibold shadow-md border border-border/50 text-primary">
                  {p.price}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono">{p.category}</span>
                  <h3 className="font-display text-2xl mt-1 group-hover:text-primary transition-colors">{p.name}</h3>
                </div>
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border/50">
                  <div className="flex text-amber-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(p.rating) ? 'fill-current' : ''}`} />
                    ))}
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">{p.rating} ({p.reviews} reviews)</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Our Creations Section */}
      <section className="bg-accent/25 py-24 border-y border-border/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-16 text-center max-w-xl mx-auto space-y-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary font-semibold">Our Creations</span>
            <h2 className="font-display text-4xl md:text-5xl">Gifts for every chapter</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Explore our core catalog, handcrafted in our local workshop. Click to customize each frame, keychain, or canvas with your personal pictures.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ourCreations.map((creation, i) => (
              <Link to={creation.link} key={i} className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
                <div className="aspect-[1/1] overflow-hidden bg-accent relative border-b border-border">
                  <img src={creation.img} alt={creation.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="font-display italic text-2xl text-foreground group-hover:text-primary transition-colors">{creation.name}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{creation.desc}</p>
                  </div>
                  <span className="text-xs font-semibold text-primary mt-4 inline-flex items-center gap-1.5">
                    Customize Category <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-primary font-semibold">Latest Additions</span>
            <h2 className="font-display text-4xl md:text-5xl mt-2">New Arrivals</h2>
            <p className="text-muted-foreground text-sm mt-2">Fresh designs hot off the framing bench.</p>
          </div>
          <Link to="/products" className="inline-flex items-center gap-2 text-sm font-medium border-b border-primary pb-1 text-primary hover:text-primary/80 transition-colors">
            Explore All New Items <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {newArrivals.map((p) => (
            <Link to="/products" key={p.id} className="group flex flex-col bg-card border border-border rounded-2xl overflow-hidden hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-500">
              <div className="relative aspect-[4/5] bg-accent overflow-hidden deckle">
                <img 
                  src={p.img} 
                  alt={p.name} 
                  loading="lazy" 
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700" 
                />
                {p.badge && (
                  <span className="absolute top-4 left-4 bg-primary/90 text-primary-foreground font-mono text-[10px] uppercase tracking-widest px-3 py-1 rounded-full shadow-md">
                    {p.badge}
                  </span>
                )}
                <div className="absolute bottom-4 right-4 bg-card/95 backdrop-blur-sm px-3 py-1.5 rounded-lg text-sm font-mono font-semibold shadow-md border border-border/50 text-primary">
                  {p.price}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono">{p.category}</span>
                  <h3 className="font-display text-2xl mt-1 group-hover:text-primary transition-colors">{p.name}</h3>
                </div>
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border/50">
                  <div className="flex text-amber-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">{p.rating} ({p.reviews})</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Instagram-Inspired Gallery Showcase */}
      <section className="py-20 border-t border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 text-center mb-12 space-y-2">
          <span className="font-mono text-[10px] uppercase tracking-widest text-primary font-semibold">Social Showcase</span>
          <br />
          <a href="https://www.instagram.com/__pixel__play_" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-display italic text-3xl hover:text-primary transition-colors">
            <Instagram className="w-6 h-6 text-primary" /> @__pixel__play_
          </a>
          <p className="text-sm text-muted-foreground">Follow us for daily inspiration. Share yours with #PixelPlayCreations</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 border-t border-border/50">
          {instagramFeed.map((item, i) => (
            <div key={i} className="aspect-square overflow-hidden border-r border-b border-border/55 bg-accent group relative">
              <img 
                src={item.img} 
                alt={item.alt} 
                loading="lazy" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-left">
                <Instagram className="w-5 h-5 text-white/90 mb-2" />
                <p className="text-[10px] text-white/80 line-clamp-3 font-sans leading-relaxed">
                  {item.alt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Wrap Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto bg-primary text-primary-foreground rounded-3xl p-12 md:p-16 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: `url(${paperTexture})` }} />
          <h2 className="font-display italic text-4xl md:text-5xl mb-6 text-balance relative z-10">
            Have a memory you'd like to frame?
          </h2>
          <p className="text-primary-foreground/85 mb-10 max-w-md mx-auto relative z-10 text-pretty leading-relaxed">
            Tell us about your special moment, upload your pictures, and select your favorite style. We will craft a high-quality preview before finalizing your order.
          </p>
          <Link to="/contact" className="relative z-10 inline-flex items-center gap-2 bg-background text-foreground hover:bg-background/90 px-8 py-4 rounded-full font-semibold hover:-translate-y-0.5 transition-all shadow-md">
            Start Your Custom Order <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}

