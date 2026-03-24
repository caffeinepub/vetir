import { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { ref, isVisible } = useScrollReveal();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 lg:py-32 bg-foreground text-background"
    >
      <div
        className={`max-w-[1400px] mx-auto px-6 lg:px-10 text-center transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <span className="vetir-label text-background/50 tracking-[0.3em] mb-4 block">
          EXCLUSIVE ACCESS
        </span>
        <h2 className="vetir-heading text-3xl lg:text-5xl text-background mb-4">
          JOIN THE INNER CIRCLE
        </h2>
        <p className="text-background/60 max-w-md mx-auto mb-10 text-sm leading-relaxed">
          Be first to know about new drops, exclusive deals, collaborations, and
          more.
        </p>

        {submitted ? (
          <div
            className="inline-flex items-center gap-3 bg-background/10 border border-background/20 px-8 py-4"
            data-ocid="newsletter.success_state"
          >
            <span className="vetir-label text-background tracking-wider">
              ✓ YOU'RE IN. WELCOME TO THE CIRCLE.
            </span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-0 max-w-lg mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="flex-1 px-5 py-4 bg-background/10 border border-background/20 text-background placeholder:text-background/40 text-sm focus:outline-none focus:border-background/60 transition-colors"
              required
              data-ocid="newsletter.input"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-background text-foreground vetir-label text-[11px] hover:bg-background/90 transition-colors whitespace-nowrap"
              data-ocid="newsletter.submit_button"
            >
              SUBSCRIBE
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
