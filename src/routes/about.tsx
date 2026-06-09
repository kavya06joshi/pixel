import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, Palette, Eye, Package, Sparkles, ArrowRight } from "lucide-react";
import { SiteLayout } from "../components/SiteLayout";

import canvas1 from "../assets/products/canvas-paintings/5.png";
import canvas2 from "../assets/products/canvas-paintings/6.png";
import frame1 from "../assets/products/photo-frames/2.jpeg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story — Pixel Play | Handcrafted Art & Personalized Gifts" },
      { name: "description", content: "Meet Vanshika Singh, the artist behind Pixel Play. Discover how we turn your cherished memories into handcrafted art — canvas paintings, photo frames, keychains, and more." },
      { property: "og:title", content: "Our Story — Pixel Play" },
      { property: "og:description", content: "The heart behind every handcrafted creation." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const values = [
  { icon: Palette, title: "Handcrafted with Love", body: "Every piece is created by hand, not by machines. Each stroke, cut, and finish reflects our personal dedication to your memories." },
  { icon: Eye, title: "Mockup Before Making", body: "We send you a digital preview of your custom order before we start crafting. You approve, we create — no surprises." },
  { icon: Heart, title: "Emotionally Personal", body: "We believe gifts should tell stories. That's why every creation is designed to capture the emotions behind your memories." },
  { icon: Package, title: "Gift-Ready Packaging", body: "Every order arrives beautifully packaged, ready to be gifted. Because the unboxing experience matters just as much." },
];

const processSteps = [
  { step: "01", title: "Share Your Memory", desc: "Send us your favorite photos and tell us the story behind them via WhatsApp or our custom order form." },
  { step: "02", title: "We Design a Mockup", desc: "Our team creates a digital preview of your custom creation — canvas, frame, keychain, or mini print." },
  { step: "03", title: "You Approve", desc: "Review the mockup and request any changes. We don't start crafting until you're 100% happy." },
  { step: "04", title: "Handcrafted & Delivered", desc: "We carefully handcraft your piece, package it beautifully, and deliver it to your doorstep." },
];

function About() {
  return (
    <SiteLayout>
      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-4 pt-20 pb-16 text-center">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">Our Story</span>
        <h1 className="font-display text-5xl md:text-6xl italic mt-4 text-balance leading-[1.05]">
          Where <span className="text-primary">memories</span> become art
        </h1>
        <p className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto leading-relaxed">
          Pixel Play was born from a simple belief — that your most cherished moments deserve more than just a spot in your phone gallery. They deserve to be held, gifted, and displayed with pride.
        </p>
      </section>

      {/* Vanshika's Story */}
      <section className="bg-accent/30 py-20 grain">
        <div className="grain-overlay" />
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">Meet the Creator</span>
            <h2 className="font-display italic text-3xl md:text-4xl">Hi, I'm Vanshika Singh</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I started Pixel Play with a passion for turning digital photos into tangible treasures. What began as a creative hobby — painting canvases for friends and family — quickly grew into something bigger when I saw how much joy a personalized gift could bring.
              </p>
              <p>
                Every canvas I paint, every frame I assemble, and every keychain I craft carries a piece of someone's story. I believe that the best gifts aren't the most expensive ones — they're the ones that say <em>"I remembered. I cared."</em>
              </p>
              <p>
                Today, Pixel Play operates from our small studio in Bahadurgarh, Haryana. We serve customers across India and beyond, creating custom art pieces that celebrate love, friendship, milestones, and everyday moments worth preserving.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-xl border border-border deckle">
              <img src={canvas2} alt="Custom couple portrait canvas by Vanshika" loading="lazy" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-xl border border-border deckle mt-8">
              <img src={frame1} alt="Handcrafted photo frame by Pixel Play" loading="lazy" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="text-center mb-14">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">What We Stand For</span>
          <h2 className="font-display text-4xl italic mt-3">The Pixel Play Promise</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v, idx) => (
            <div key={idx} className="bg-card border border-border/80 p-6 rounded-2xl space-y-4 hover:-translate-y-1 transition-all duration-300">
              <div className="size-12 rounded-xl bg-primary/10 grid place-items-center">
                <v.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-display italic text-xl">{v.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Timeline */}
      <section className="bg-accent/20 py-24 border-y border-border/50">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">The Process</span>
            <h2 className="font-display text-4xl italic mt-3">From photo to masterpiece</h2>
            <p className="text-muted-foreground text-sm mt-3 max-w-md mx-auto">Simple, transparent, and personal — every step of the way.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((s, idx) => (
              <div key={idx} className="relative bg-card border border-border rounded-2xl p-6 text-center hover:-translate-y-1 transition-all duration-300 group">
                <div className="font-display text-5xl text-primary/15 font-bold absolute top-3 right-4 group-hover:text-primary/25 transition-colors">{s.step}</div>
                <div className="relative z-10 pt-4 space-y-3">
                  <h3 className="font-display italic text-xl">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Create Showcase */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="text-center mb-14">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">Our Craft</span>
          <h2 className="font-display text-4xl italic mt-3">What we create</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="group relative overflow-hidden rounded-2xl aspect-[3/4] border border-border">
            <img src={canvas1} alt="Hand painted canvas artwork" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <h3 className="font-display italic text-2xl">Canvas Paintings</h3>
              <p className="text-sm text-white/70 mt-1">Hand-painted custom artworks on premium cotton canvas</p>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-2xl aspect-[3/4] border border-border">
            <img src={frame1} alt="Custom photo frames" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <h3 className="font-display italic text-2xl">Photo Frames</h3>
              <p className="text-sm text-white/70 mt-1">Beautifully crafted frames to showcase your memories</p>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-2xl aspect-[3/4] border border-border">
            <img src={canvas2} alt="Personalized gifts and keychains" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <h3 className="font-display italic text-2xl">Personalized Gifts</h3>
              <p className="text-sm text-white/70 mt-1">Mini prints, keychains, and custom creations for every occasion</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto bg-primary text-primary-foreground rounded-3xl p-12 md:p-16 text-center relative overflow-hidden shadow-2xl">
          <Sparkles className="w-8 h-8 mx-auto mb-4 opacity-80" />
          <h2 className="font-display italic text-3xl md:text-4xl mb-4 text-balance">
            Ready to turn your memories into art?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-md mx-auto leading-relaxed">
            Share your favorite photos and let us create something beautiful for you or your loved ones. Every piece is made with heart.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/custom-orders" className="inline-flex items-center gap-2 bg-background text-foreground hover:bg-background/90 px-8 py-4 rounded-full font-semibold hover:-translate-y-0.5 transition-all shadow-md">
              Start a Custom Order <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/919818159661?text=Hello%20Pixel%20Play,%20I'd%20like%20to%20know%20more%20about%20your%20story!"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-primary-foreground/30 text-primary-foreground px-8 py-4 rounded-full font-semibold hover:bg-primary-foreground/10 hover:-translate-y-0.5 transition-all"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
