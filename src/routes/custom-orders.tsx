import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MessageCircle, Upload, Palette, Package, CheckCircle, Heart, ArrowRight, Sparkles } from "lucide-react";
import { SiteLayout } from "../components/SiteLayout";

import canvas1 from "../assets/products/canvas-paintings/5.png";
import canvas2 from "../assets/products/canvas-paintings/6.png";
import miniPrint1 from "../assets/products/mini-canvas-prints/1.jpeg";
import frame1 from "../assets/products/photo-frames/2.jpeg";
import frame2 from "../assets/products/photo-frames/3.jpeg";
import keychain1 from "../assets/products/keychains/4.jpeg";

export const Route = createFileRoute("/custom-orders")({
  head: () => ({
    meta: [
      { title: "Custom Orders — Pixel Play | Personalized Art & Gifts" },
      { name: "description", content: "Order personalized canvas paintings, custom photo frames, keychains, and mini prints from Pixel Play. Share your photos, approve the mockup, and receive handcrafted art." },
      { property: "og:title", content: "Custom Orders — Pixel Play" },
      { property: "og:description", content: "Turn your photos into handcrafted art. Order custom creations via WhatsApp." },
      { property: "og:url", content: "/custom-orders" },
    ],
    links: [{ rel: "canonical", href: "/custom-orders" }],
  }),
  component: CustomOrders,
});

const steps = [
  { icon: Upload, title: "Share Your Photos", desc: "Send us your favorite photos via WhatsApp or our form below. Tell us the occasion and what style you'd love." },
  { icon: Palette, title: "We Create a Mockup", desc: "Our artist Vanshika designs a digital preview of your custom piece — whether it's a canvas, frame, keychain, or mini print." },
  { icon: CheckCircle, title: "You Approve", desc: "Review the mockup and suggest any changes. We won't start crafting until you're fully satisfied with the design." },
  { icon: Package, title: "Handcrafted & Delivered", desc: "Your piece is carefully handcrafted, beautifully packaged, and delivered to your doorstep — ready to gift or display." },
];

const customCategories = [
  { name: "Canvas Paintings", desc: "Hand-painted portraits, couple art, pet portraits, and landscape art on premium cotton canvas.", img: canvas1, priceRange: "₹999 – ₹3,999" },
  { name: "Photo Frames", desc: "Custom printed photo frames in multiple styles — perfect for birthdays, anniversaries, and celebrations.", img: frame1, priceRange: "₹499 – ₹1,499" },
  { name: "Mini Canvas Prints", desc: "Adorable pocket-sized artworks with a mini easel — a unique desk companion or gift.", img: miniPrint1, priceRange: "₹299 – ₹699" },
  { name: "Keychains", desc: "Durable acrylic keychains featuring your favorite photos — carry your memories everywhere.", img: keychain1, priceRange: "₹149 – ₹399" },
];

const inspirationGallery = [
  { img: canvas2, caption: "Couple portrait canvas" },
  { img: frame2, caption: "Custom anniversary frame" },
  { img: canvas1, caption: "Digital art canvas painting" },
  { img: miniPrint1, caption: "Mini canvas desk print" },
  { img: frame1, caption: "Personalized photo frame set" },
  { img: keychain1, caption: "Custom photo keychain" },
];

const occasions = [
  "Birthday Gift", "Anniversary", "Valentine's Day", "Wedding Gift",
  "Friendship Day", "Mother's Day", "Father's Day", "Raksha Bandhan",
  "House Warming", "Pet Portrait", "Couple Portrait", "Self Portrait",
];

function CustomOrders() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const whatsappBase = "https://wa.me/919818159661";

  const buildWhatsAppUrl = () => {
    const category = selectedCategory ? `\nCategory: ${selectedCategory}` : "";
    const text = encodeURIComponent(`Hello Pixel Play! 🎨\n\nI'd like to place a custom order.${category}\n\nPlease let me know the next steps!`);
    return `${whatsappBase}?text=${text}`;
  };

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-4 pt-20 pb-16 text-center">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">Custom Orders</span>
        <h1 className="font-display text-5xl md:text-6xl italic mt-4 text-balance leading-[1.05]">
          Your vision, <span className="text-primary">our craft</span>
        </h1>
        <p className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto leading-relaxed">
          Have a special memory you'd like to preserve? A gift idea that's truly one-of-a-kind? Tell us your story and we'll handcraft something beautiful — just for you.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-full font-semibold shadow-lg shadow-[#25D366]/20 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300"
          >
            <MessageCircle className="w-5 h-5 fill-current" /> Order on WhatsApp
          </a>
          <a
            href="#inquiry-form"
            className="inline-flex items-center gap-2 border border-border px-8 py-4 rounded-full font-medium hover:bg-accent/60 transition-all duration-300"
          >
            Fill Inquiry Form <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-accent/30 py-24 border-y border-border/50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">How It Works</span>
            <h2 className="font-display text-4xl italic mt-3">Four simple steps to your custom creation</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, idx) => (
              <div key={idx} className="bg-card border border-border rounded-2xl p-6 text-center hover:-translate-y-1 transition-all duration-300 group relative">
                <div className="size-14 rounded-2xl bg-primary/10 grid place-items-center mx-auto mb-5 group-hover:bg-primary/20 transition-colors">
                  <s.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display italic text-xl mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-primary/30 text-2xl">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary font-semibold">What You Can Order</span>
          <h2 className="font-display text-4xl md:text-5xl mt-2">Choose your canvas</h2>
          <p className="text-muted-foreground text-sm mt-3 max-w-md mx-auto">Every category is fully customizable. Just share your photos and preferences.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {customCategories.map((cat, idx) => (
            <div key={idx} className="group flex flex-col md:flex-row bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="md:w-2/5 aspect-square md:aspect-auto overflow-hidden bg-accent">
                <img src={cat.img} alt={cat.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div>
                  <h3 className="font-display italic text-2xl group-hover:text-primary transition-colors">{cat.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-2">{cat.desc}</p>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-mono text-sm text-primary font-semibold">{cat.priceRange}</span>
                  <a
                    href={`${whatsappBase}?text=${encodeURIComponent(`Hi Pixel Play! I'd like to order a custom ${cat.name}. 🎨`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-primary inline-flex items-center gap-1.5 hover:gap-2.5 transition-all"
                  >
                    Order Now <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Occasions */}
      <section className="bg-accent/20 py-20 border-y border-border/50">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary font-semibold">Perfect For Every Occasion</span>
          <h2 className="font-display text-4xl italic mt-3 mb-10">What's the occasion?</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {occasions.map((occasion) => (
              <a
                key={occasion}
                href={`${whatsappBase}?text=${encodeURIComponent(`Hi Pixel Play! I'm looking for a ${occasion} gift. 🎁`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-card border border-border text-sm font-medium hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 hover:-translate-y-0.5"
              >
                {occasion}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Inspiration Gallery */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary font-semibold">Inspiration</span>
          <h2 className="font-display text-4xl md:text-5xl mt-2">Recent custom creations</h2>
          <p className="text-muted-foreground text-sm mt-3">Real orders crafted by Pixel Play — each one unique, each one special.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {inspirationGallery.map((item, i) => (
            <div key={i} className="group relative aspect-square overflow-hidden rounded-2xl border border-border bg-accent">
              <img src={item.img} alt={item.caption} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-sm font-medium">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Inquiry Form */}
      <section id="inquiry-form" className="bg-card py-24 border-t border-border">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">Get Started</span>
            <h2 className="font-display text-4xl italic mt-3">Tell us about your idea</h2>
            <p className="text-muted-foreground text-sm mt-3">Fill out the form below and we'll get back to you within a few hours with a mockup estimate.</p>
          </div>
          <InquiryForm selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} whatsappBase={whatsappBase} />
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto bg-primary text-primary-foreground rounded-3xl p-12 md:p-16 text-center shadow-2xl">
          <Heart className="w-8 h-8 mx-auto mb-4 opacity-80" />
          <h2 className="font-display italic text-3xl md:text-4xl mb-4 text-balance">
            Every gift tells a story. Let us tell yours.
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-md mx-auto leading-relaxed">
            Whether it's a birthday surprise, an anniversary keepsake, or just because — we'll make it unforgettable.
          </p>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-background text-foreground hover:bg-background/90 px-8 py-4 rounded-full font-semibold hover:-translate-y-0.5 transition-all shadow-md"
          >
            <MessageCircle className="w-5 h-5" /> Start on WhatsApp
          </a>
        </div>
      </section>
    </SiteLayout>
  );
}

function InquiryForm({ selectedCategory, onCategoryChange, whatsappBase }: { selectedCategory: string; onCategoryChange: (v: string) => void; whatsappBase: string }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Build WhatsApp message from form data
    const parts = [`Hi Pixel Play! 🎨`, `\nName: ${name}`];
    if (phone) parts.push(`Phone: ${phone}`);
    if (selectedCategory) parts.push(`Category: ${selectedCategory}`);
    if (message) parts.push(`\nDetails: ${message}`);
    parts.push(`\nPlease send me a mockup!`);

    const url = `${whatsappBase}?text=${encodeURIComponent(parts.join("\n"))}`;
    window.open(url, "_blank");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-background border border-border rounded-2xl p-12 text-center space-y-4">
        <Sparkles className="w-10 h-10 text-primary mx-auto" />
        <h3 className="font-display italic text-2xl">Redirected to WhatsApp!</h3>
        <p className="text-muted-foreground text-sm">If the WhatsApp window didn't open, <a href={whatsappBase} target="_blank" rel="noopener noreferrer" className="text-primary underline">click here</a> to message us directly.</p>
        <button onClick={() => setSubmitted(false)} className="text-sm text-primary font-medium hover:underline">Submit another inquiry</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-background border border-border rounded-2xl p-8 space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="custom-name" className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Your Name *</label>
          <input
            id="custom-name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={100}
            className="mt-2 w-full bg-card border border-border rounded-full px-4 py-3 outline-none focus:border-primary transition-colors"
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="custom-phone" className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Phone / WhatsApp</label>
          <input
            id="custom-phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            maxLength={15}
            className="mt-2 w-full bg-card border border-border rounded-full px-4 py-3 outline-none focus:border-primary transition-colors"
            placeholder="+91 98181 59661"
          />
        </div>
      </div>
      <div>
        <label htmlFor="custom-category" className="text-xs font-mono uppercase tracking-widest text-muted-foreground">What would you like? *</label>
        <select
          id="custom-category"
          required
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="mt-2 w-full bg-card border border-border rounded-full px-4 py-3 outline-none focus:border-primary transition-colors appearance-none"
        >
          <option value="">Select a category</option>
          <option value="Canvas Painting">Canvas Painting</option>
          <option value="Photo Frame">Photo Frame</option>
          <option value="Mini Canvas Print">Mini Canvas Print</option>
          <option value="Keychain">Keychain</option>
          <option value="Custom Gift Set">Custom Gift Set</option>
          <option value="Something Else">Something Else — I'll describe below</option>
        </select>
      </div>
      <div>
        <label htmlFor="custom-message" className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Tell us about your idea</label>
        <textarea
          id="custom-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          maxLength={1000}
          className="mt-2 w-full bg-card border border-border rounded-2xl px-4 py-3 outline-none focus:border-primary resize-none transition-colors"
          placeholder="E.g. I want a canvas painting of my dog for my mom's birthday. Size: 12x16 inches. Style: watercolor..."
        />
      </div>
      <button type="submit" className="w-full bg-primary text-primary-foreground rounded-full py-4 font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
        <MessageCircle className="w-5 h-5" /> Send Inquiry via WhatsApp
      </button>
      <p className="text-center text-xs text-muted-foreground">
        This will open WhatsApp with your details pre-filled. You can also attach photos there!
      </p>
    </form>
  );
}
