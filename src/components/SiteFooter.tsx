import { Link } from "@tanstack/react-router";
import { Instagram, MessageCircle, Mail, Phone, Clock, MapPin } from "lucide-react";

export function SiteFooter() {
  const whatsappUrl = "https://wa.me/919818159661?text=Hello%20Pixel%20Play,%20I'd%20like%20to%20inquire%20about%20a%20custom%20creation!";

  return (
    <footer className="bg-foreground text-background/90 pt-20 pb-10 mt-24">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-12 mb-16">
        <div>
          <h3 className="font-display italic text-2xl mb-4">Pixel Play</h3>
          <p className="text-sm text-background/50 leading-relaxed max-w-xs mb-4">
            Turning your precious memories into timeless art. Every piece is handcrafted with love by Vanshika Singh in our Bahadurgarh studio.
          </p>
          <div className="space-y-2 text-sm text-background/60">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>H No. 102, Vedanta, KLJ Heights, Near Omaxe City, Bahadurgarh - 124507</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 shrink-0" />
              <a href="tel:+919818159661" className="hover:text-primary transition-colors">+91 98181 59661</a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 shrink-0" />
              <a href="mailto:Vanshika.s241999@gmail.com" className="hover:text-primary transition-colors">Vanshika.s241999@gmail.com</a>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 shrink-0" />
              <span>10:00 AM – 8:00 PM · Open All Days</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8">
          <ul className="space-y-3 text-sm font-medium">
            <li className="text-[10px] uppercase tracking-widest text-background/40 font-mono mb-1">Explore</li>
            <li><Link to="/about" className="hover:text-primary transition-colors">Our Story</Link></li>
            <li><Link to="/products" className="hover:text-primary transition-colors">Creations</Link></li>
            <li><Link to="/gallery" className="hover:text-primary transition-colors">Gallery</Link></li>
          </ul>
          <ul className="space-y-3 text-sm font-medium">
            <li className="text-[10px] uppercase tracking-widest text-background/40 font-mono mb-1">Services</li>
            <li><Link to="/custom-orders" className="hover:text-primary transition-colors">Custom Orders</Link></li>
            <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            <li><a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">WhatsApp Us</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-mono text-[10px] uppercase tracking-widest text-background/40 mb-6">Connect With Us</h4>
          <p className="text-sm text-background/50 mb-4 leading-relaxed">
            Follow us on Instagram for daily inspiration, behind-the-scenes peeks, and new product launches!
          </p>
          <div className="flex gap-3 mt-4">
            <a href="https://www.instagram.com/__pixel__play_" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="size-10 grid place-items-center rounded-full border border-background/20 hover:bg-primary hover:border-primary transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="size-10 grid place-items-center rounded-full border border-background/20 hover:bg-[#25D366] hover:border-[#25D366] transition-colors">
              <MessageCircle className="w-4 h-4" />
            </a>
            <a href="mailto:Vanshika.s241999@gmail.com" aria-label="Email" className="size-10 grid place-items-center rounded-full border border-background/20 hover:bg-primary hover:border-primary transition-colors">
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 border-t border-background/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-mono uppercase tracking-[0.2em] text-background/30">
        <span>© {new Date().getFullYear()} Pixel Play · Vanshika Singh</span>
        <div className="flex gap-8">
          <span>Handcrafted with ♥ in Bahadurgarh</span>
        </div>
      </div>
    </footer>
  );
}
