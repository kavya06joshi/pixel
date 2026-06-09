import { type ReactNode } from "react";
import { SiteNav } from "./SiteNav";
import { SiteFooter } from "./SiteFooter";
import { MessageCircle } from "lucide-react";

export function SiteLayout({ children }: { children: ReactNode }) {
  const whatsappUrl = "https://wa.me/919818159661?text=Hello%20Pixel%20Play,%20I'd%20like%20to%20inquire%20about%20a%20custom%20creation!";

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground relative">
      <SiteNav />
      <main className="flex-1">{children}</main>
      <SiteFooter />

      {/* Floating WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-transform duration-300 flex items-center justify-center group"
      >
        <MessageCircle className="w-6 h-6 fill-current animate-pulse" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-500 ease-in-out text-xs font-semibold uppercase tracking-wider whitespace-nowrap">
          Chat With Us
        </span>
      </a>
    </div>
  );
}

