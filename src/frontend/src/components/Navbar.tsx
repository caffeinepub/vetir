import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

const NAV_LINKS = [
  { label: "NEW ARRIVALS", href: "#products" },
  { label: "MEN", href: "#products" },
  { label: "WOMEN", href: "#products" },
  { label: "ACCESSORIES", href: "#products" },
  { label: "LOOKBOOK", href: "#lookbook" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { cartCount } = useCart();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/98 shadow-nav backdrop-blur-sm"
          : "bg-white border-b border-border"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-16 lg:h-[70px]">
          {/* Logo */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#hero");
            }}
            className="text-2xl font-black tracking-[0.2em] text-foreground uppercase"
            data-ocid="nav.link"
          >
            VETIR
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
                className="vetir-label text-muted-foreground hover:text-foreground transition-colors duration-200"
                data-ocid="nav.link"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              className="hidden lg:flex p-1 hover:text-muted-foreground transition-colors"
              aria-label="Search"
            >
              <Search size={18} />
            </button>
            <button
              type="button"
              className="hidden lg:flex p-1 hover:text-muted-foreground transition-colors"
              aria-label="Account"
            >
              <User size={18} />
            </button>
            <button
              type="button"
              className="hidden lg:flex p-1 hover:text-muted-foreground transition-colors"
              aria-label="Wishlist"
            >
              <Heart size={18} />
            </button>
            <button
              type="button"
              className="relative p-1 hover:text-muted-foreground transition-colors"
              aria-label="Cart"
              data-ocid="nav.button"
            >
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-foreground text-background text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="lg:hidden p-1"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              data-ocid="nav.toggle"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-border">
          <nav className="flex flex-col py-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
                className="vetir-label px-6 py-3 text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                data-ocid="nav.link"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
