import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Instagram, MessageCircle, MapPin, ChevronDown, Mail, Phone, Clock, ArrowRight } from "lucide-react";
import { SiteLayout } from "../components/SiteLayout";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Pixel Play | Get in Touch" },
      { name: "description", content: "Reach Pixel Play via WhatsApp, Instagram, email, or visit our studio in Bahadurgarh. We respond within a few hours!" },
      { property: "og:title", content: "Contact — Pixel Play" },
      { property: "og:description", content: "Get in touch with Vanshika Singh at Pixel Play studio." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  message: z.string().trim().min(5, "Tell us a bit more").max(1000),
});

const faqs = [
  { q: "How long does a custom order take?", a: "Most custom orders are designed, proofed, and dispatched within 3–5 working days. Larger canvas commissions can take up to 8 days." },
  { q: "Can I see a preview before you start?", a: "Absolutely! Every order gets a digital mockup sent via WhatsApp for your approval before we begin crafting." },
  { q: "What photo quality do you need?", a: "Anything over 1500px on the long edge works beautifully. We'll let you know if your image needs a higher resolution." },
  { q: "Do you deliver across India?", a: "Yes! We deliver across India and also ship internationally. Delivery charges vary by location." },
  { q: "Can I return a custom piece?", a: "Since every item is handmade to your specification, returns are only accepted for damaged or defective items within 7 days of delivery." },
  { q: "What payment methods do you accept?", a: "We accept UPI, bank transfers, and cash on delivery for select locations. Payment details are shared via WhatsApp after order confirmation." },
];

const whatsappUrl = "https://wa.me/919818159661?text=Hello%20Pixel%20Play,%20I'd%20like%20to%20inquire%20about%20a%20custom%20creation!";

function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse({
      name: fd.get("name"),
      email: fd.get("email"),
      message: fd.get("message"),
    });
    if (!parsed.success) {
      const out: Record<string, string> = {};
      for (const issue of parsed.error.issues) out[issue.path[0] as string] = issue.message;
      setErrors(out);
      return;
    }
    setErrors({});

    // Build WhatsApp message from form
    const data = parsed.data;
    const waMsg = encodeURIComponent(`Hi Pixel Play!\n\nName: ${data.name}\nEmail: ${data.email}\n\nMessage: ${data.message}`);
    window.open(`https://wa.me/919818159661?text=${waMsg}`, "_blank");

    setSent(true);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <SiteLayout>
      <section className="max-w-7xl mx-auto px-4 pt-16 pb-12 text-center">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">Say Hello</span>
        <h1 className="font-display text-5xl md:text-6xl italic mt-4 text-balance">Let's create something special</h1>
        <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
          Have a question, a custom order idea, or just want to say hi? We'd love to hear from you. We usually reply within a few hours.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-20 grid lg:grid-cols-2 gap-12">
        <form onSubmit={onSubmit} className="bg-card border border-border rounded-2xl p-8 space-y-5">
          <div>
            <label htmlFor="name" className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Name</label>
            <input id="name" name="name" maxLength={100} className="mt-2 w-full bg-background border border-border rounded-full px-4 py-3 outline-none focus:border-primary transition-colors" placeholder="Your name" />
            {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="email" className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Email</label>
            <input id="email" name="email" type="email" maxLength={255} className="mt-2 w-full bg-background border border-border rounded-full px-4 py-3 outline-none focus:border-primary transition-colors" placeholder="you@example.com" />
            {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="message" className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Your message</label>
            <textarea id="message" name="message" rows={5} maxLength={1000} className="mt-2 w-full bg-background border border-border rounded-2xl px-4 py-3 outline-none focus:border-primary resize-none transition-colors" placeholder="Tell us about your idea, the occasion, or any questions you have..." />
            {errors.message && <p className="text-xs text-destructive mt-1">{errors.message}</p>}
          </div>
          <button type="submit" className="w-full bg-primary text-primary-foreground rounded-full py-3.5 font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
            <MessageCircle className="w-4 h-4" /> Send via WhatsApp
          </button>
          {sent && (
            <div className="text-sm text-primary text-center space-y-1">
              <p className="font-medium">Redirected to WhatsApp!</p>
              <p className="text-muted-foreground text-xs">If the window didn't open, <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-primary underline">click here</a>.</p>
            </div>
          )}
        </form>

        <div className="space-y-4">
          {/* WhatsApp */}
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-6 rounded-2xl bg-accent/40 hover:bg-accent transition-colors group">
            <span className="size-12 rounded-full bg-[#25D366] text-white grid place-items-center group-hover:scale-110 transition-transform">
              <MessageCircle className="w-5 h-5 fill-current" />
            </span>
            <div>
              <div className="font-medium">Chat on WhatsApp</div>
              <div className="text-sm text-muted-foreground">+91 98181 59661 · Fastest way to reach us</div>
            </div>
            <ArrowRight className="w-4 h-4 ml-auto text-muted-foreground group-hover:text-primary transition-colors" />
          </a>

          {/* Instagram */}
          <a href="https://www.instagram.com/__pixel__play_" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-6 rounded-2xl bg-accent/40 hover:bg-accent transition-colors group">
            <span className="size-12 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 text-white grid place-items-center group-hover:scale-110 transition-transform">
              <Instagram className="w-5 h-5" />
            </span>
            <div>
              <div className="font-medium">@__pixel__play_</div>
              <div className="text-sm text-muted-foreground">Follow us for updates & DM your favorite memory</div>
            </div>
            <ArrowRight className="w-4 h-4 ml-auto text-muted-foreground group-hover:text-primary transition-colors" />
          </a>

          {/* Email */}
          <a href="mailto:Vanshika.s241999@gmail.com" className="flex items-center gap-4 p-6 rounded-2xl bg-accent/40 hover:bg-accent transition-colors group">
            <span className="size-12 rounded-full bg-primary text-primary-foreground grid place-items-center group-hover:scale-110 transition-transform">
              <Mail className="w-5 h-5" />
            </span>
            <div>
              <div className="font-medium">Email Us</div>
              <div className="text-sm text-muted-foreground">Vanshika.s241999@gmail.com</div>
            </div>
            <ArrowRight className="w-4 h-4 ml-auto text-muted-foreground group-hover:text-primary transition-colors" />
          </a>

          {/* Phone */}
          <a href="tel:+919818159661" className="flex items-center gap-4 p-6 rounded-2xl bg-accent/40 hover:bg-accent transition-colors group">
            <span className="size-12 rounded-full bg-primary text-primary-foreground grid place-items-center group-hover:scale-110 transition-transform">
              <Phone className="w-5 h-5" />
            </span>
            <div>
              <div className="font-medium">Call Us</div>
              <div className="text-sm text-muted-foreground">+91 98181 59661</div>
            </div>
            <ArrowRight className="w-4 h-4 ml-auto text-muted-foreground group-hover:text-primary transition-colors" />
          </a>

          {/* Studio Address */}
          <div className="flex items-start gap-4 p-6 rounded-2xl bg-accent/40">
            <span className="size-12 rounded-full bg-primary text-primary-foreground grid place-items-center shrink-0">
              <MapPin className="w-5 h-5" />
            </span>
            <div>
              <div className="font-medium">Pixel Play Studio</div>
              <div className="text-sm text-muted-foreground leading-relaxed">
                H No. 102, Vedanta, KLJ Heights,<br />
                Near Omaxe City, Bahadurgarh - 124507
              </div>
              <div className="flex items-center gap-1.5 mt-2 text-xs text-muted-foreground">
                <Clock className="w-3 h-3" /> 10:00 AM – 8:00 PM · Open All Days
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 pb-24">
        <div className="text-center mb-10">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">FAQ</span>
          <h2 className="font-display text-4xl italic mt-3">Questions, answered</h2>
        </div>
        <div className="space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group bg-card border border-border rounded-2xl p-6">
              <summary className="flex items-center justify-between cursor-pointer list-none font-medium">
                {f.q}
                <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180 shrink-0 ml-4" />
              </summary>
              <p className="mt-4 text-muted-foreground leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
