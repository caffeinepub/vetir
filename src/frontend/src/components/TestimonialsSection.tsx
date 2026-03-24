import { Star } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const STAR_KEYS = ["s1", "s2", "s3", "s4", "s5"];

const TESTIMONIALS = [
  {
    id: 1,
    quote:
      "The quality is unmatched. Vetir changed how I dress — every piece feels premium and the fit is perfect.",
    name: "Jordan M.",
    role: "Creative Director",
  },
  {
    id: 2,
    quote:
      "Finally a streetwear brand that feels premium in every way. The attention to detail in every stitch is incredible.",
    name: "Alex K.",
    role: "Fashion Stylist",
  },
  {
    id: 3,
    quote:
      "The fit, the fabric, the vibe — everything is perfect. Vetir has become my go-to for every occasion.",
    name: "Sam T.",
    role: "Photographer",
  },
];

export function TestimonialsSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="testimonials"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-20 lg:py-28 px-6 lg:px-10 max-w-[1400px] mx-auto"
    >
      <div
        className={`transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="text-center mb-14">
          <span className="vetir-label text-muted-foreground tracking-[0.3em] mb-2 block">
            COMMUNITY
          </span>
          <h2 className="vetir-heading text-2xl lg:text-3xl text-foreground">
            WHAT THEY SAY
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.id}
              className="p-8 bg-secondary/50 border-t-2 border-foreground"
              style={{
                transitionDelay: `${i * 120}ms`,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(20px)",
                transition: "opacity 0.6s ease, transform 0.6s ease",
              }}
              data-ocid={`testimonials.item.${i + 1}`}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {STAR_KEYS.map((k) => (
                  <Star
                    key={k}
                    size={12}
                    className="fill-foreground text-foreground"
                  />
                ))}
              </div>

              <blockquote className="text-foreground text-sm leading-relaxed mb-6 italic">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <div>
                <p className="font-bold text-foreground text-sm">{t.name}</p>
                <p className="vetir-label text-muted-foreground text-[10px] mt-0.5">
                  {t.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
