import { Mail, Send } from "lucide-react";
import { useState } from "react";
import { SiFacebook, SiInstagram, SiX } from "react-icons/si";
import { useScrollReveal } from "../hooks/useScrollReveal";

export function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const { ref, isVisible } = useScrollReveal();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-20 lg:py-28 bg-secondary/30"
    >
      <div
        className={`max-w-[1400px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-16 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Left: Info */}
        <div>
          <span className="vetir-label text-muted-foreground tracking-[0.3em] mb-4 block">
            REACH OUT
          </span>
          <h2 className="vetir-heading text-2xl lg:text-3xl text-foreground mb-6">
            GET IN TOUCH
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed mb-8 max-w-sm">
            Have a question about an order, collaboration, or just want to
            connect? We'd love to hear from you.
          </p>

          <div className="flex items-center gap-3 mb-8">
            <Mail size={16} className="text-muted-foreground" />
            <a
              href="mailto:hello@vetir.com"
              className="text-sm text-foreground hover:text-muted-foreground transition-colors"
            >
              hello@vetir.com
            </a>
          </div>

          <div className="flex gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 border border-border hover:border-foreground hover:bg-foreground hover:text-background transition-all duration-200"
              aria-label="Instagram"
              data-ocid="contact.link"
            >
              <SiInstagram size={16} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 border border-border hover:border-foreground hover:bg-foreground hover:text-background transition-all duration-200"
              aria-label="Facebook"
              data-ocid="contact.link"
            >
              <SiFacebook size={16} />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 border border-border hover:border-foreground hover:bg-foreground hover:text-background transition-all duration-200"
              aria-label="Twitter / X"
              data-ocid="contact.link"
            >
              <SiX size={16} />
            </a>
          </div>
        </div>

        {/* Right: Form */}
        <div>
          {sent ? (
            <div
              className="border border-border p-8 text-center h-full flex flex-col items-center justify-center"
              data-ocid="contact.success_state"
            >
              <div className="w-12 h-12 bg-foreground text-background flex items-center justify-center mb-4">
                <Send size={18} />
              </div>
              <h3 className="vetir-heading text-lg mb-2">MESSAGE SENT</h3>
              <p className="text-muted-foreground text-sm">
                We'll get back to you within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="vetir-label text-[10px] text-muted-foreground block mb-2"
                >
                  NAME
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                  placeholder="Your full name"
                  required
                  className="w-full px-4 py-3 border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-foreground transition-colors"
                  data-ocid="contact.input"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="vetir-label text-[10px] text-muted-foreground block mb-2"
                >
                  EMAIL
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, email: e.target.value }))
                  }
                  placeholder="your@email.com"
                  required
                  className="w-full px-4 py-3 border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-foreground transition-colors"
                  data-ocid="contact.input"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-message"
                  className="vetir-label text-[10px] text-muted-foreground block mb-2"
                >
                  MESSAGE
                </label>
                <textarea
                  id="contact-message"
                  value={form.message}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, message: e.target.value }))
                  }
                  placeholder="Tell us how we can help..."
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-foreground transition-colors resize-none"
                  data-ocid="contact.textarea"
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-4 bg-foreground text-background vetir-label text-[11px] hover:bg-foreground/85 transition-colors"
                data-ocid="contact.submit_button"
              >
                <Send size={13} />
                SEND MESSAGE
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
