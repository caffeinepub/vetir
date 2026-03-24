import { SiFacebook, SiInstagram, SiX } from "react-icons/si";

const YEAR = new Date().getFullYear();
const hostname =
  typeof window !== "undefined" ? window.location.hostname : "vetir";

const FOOTER_LINKS = {
  Shop: [
    { label: "New Arrivals", href: "#products" },
    { label: "Men", href: "#products" },
    { label: "Women", href: "#products" },
    { label: "Accessories", href: "#products" },
  ],
  Info: [
    { label: "About", href: "#about" },
    { label: "FAQ", href: "#contact" },
    { label: "Shipping", href: "#contact" },
    { label: "Returns", href: "#contact" },
  ],
};

export function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#1C1C1C] text-[#F5F5F5]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <p className="text-2xl font-black tracking-[0.2em] uppercase mb-4">
              VETIR
            </p>
            <p className="text-[#F5F5F5]/50 text-sm leading-relaxed max-w-xs">
              Premium streetwear for the modern icon. Est. 2023.
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 border border-white/20 text-white/60 hover:border-white/60 hover:text-white transition-all"
                aria-label="Instagram"
                data-ocid="footer.link"
              >
                <SiInstagram size={15} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 border border-white/20 text-white/60 hover:border-white/60 hover:text-white transition-all"
                aria-label="Facebook"
                data-ocid="footer.link"
              >
                <SiFacebook size={15} />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 border border-white/20 text-white/60 hover:border-white/60 hover:text-white transition-all"
                aria-label="Twitter"
                data-ocid="footer.link"
              >
                <SiX size={15} />
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(FOOTER_LINKS).map(([col, links]) => (
            <div key={col}>
              <p className="vetir-label text-[#F5F5F5]/50 text-[10px] mb-5">
                {col.toUpperCase()}
              </p>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(link.href);
                      }}
                      className="text-[#F5F5F5]/70 hover:text-[#F5F5F5] text-sm transition-colors"
                      data-ocid="footer.link"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Social Column */}
          <div>
            <p className="vetir-label text-[#F5F5F5]/50 text-[10px] mb-5">
              CONNECT
            </p>
            <ul className="space-y-3">
              {[
                { label: "Instagram", href: "https://instagram.com" },
                { label: "Facebook", href: "https://facebook.com" },
                { label: "Twitter", href: "https://x.com" },
              ].map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F5F5F5]/70 hover:text-[#F5F5F5] text-sm transition-colors"
                    data-ocid="footer.link"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#F5F5F5]/40 text-xs">
            © {YEAR} Vetir. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="/privacy"
              className="text-[#F5F5F5]/40 hover:text-[#F5F5F5]/70 text-xs transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              className="text-[#F5F5F5]/40 hover:text-[#F5F5F5]/70 text-xs transition-colors"
            >
              Terms of Service
            </a>
          </div>
          <p className="text-[#F5F5F5]/30 text-xs">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F5F5F5]/60 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
