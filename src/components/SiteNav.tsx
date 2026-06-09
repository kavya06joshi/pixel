import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Moon, Sun, MessageSquare } from "lucide-react";

const links = [
  { to: "/" as const, label: "Home" },
  { to: "/about" as const, label: "Our Story" },
  { to: "/products" as const, label: "Creations" },
  { to: "/keychains" as const, label: "Keychains" },
  { to: "/gallery" as const, label: "Gallery" },
  { to: "/custom-orders" as const, label: "Custom Orders" },
  { to: "/contact" as const, label: "Contact" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const stored = typeof window !== "undefined" && localStorage.getItem("theme");
    const prefers = typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const enabled = stored ? stored === "dark" : prefers;
    setDark(enabled);
    document.documentElement.classList.toggle("dark", enabled);
  }, []);

  const toggleDark = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  const whatsappUrl = "https://wa.me/919818159661?text=Hello%20Pixel%20Play,%20I'd%20like%20to%20inquire%20about%20a%20custom%20creation!";

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="font-display italic text-2xl tracking-tight text-foreground hover:opacity-95 transition-opacity">
          Pixel Play
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium uppercase tracking-wider text-muted-foreground">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="hover:text-primary transition-colors"
              activeProps={{ className: "text-primary font-semibold" }}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleDark}
            aria-label="Toggle dark mode"
            className="p-2 rounded-full hover:bg-accent transition-colors"
          >
            {dark ? <Sun className="w-4 h-4 text-foreground" /> : <Moon className="w-4 h-4 text-foreground" />}
          </button>
          
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider hover:opacity-90 shadow-md transition-all duration-300 hover:-translate-y-0.5"
          >
            <MessageSquare className="w-4 h-4 fill-current" /> Order on WhatsApp
          </a>

          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden p-2 rounded-full hover:bg-accent text-foreground"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-background animate-fade-in">
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-3 text-sm font-medium uppercase tracking-wider text-muted-foreground hover:text-primary"
                activeProps={{ className: "text-primary font-semibold" }}
              >
                {l.label}
              </Link>
            ))}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-3 bg-primary text-primary-foreground px-5 py-3 rounded-full text-sm font-semibold text-center flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4 fill-current" /> Order on WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
