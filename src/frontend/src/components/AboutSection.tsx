import { useScrollReveal } from "../hooks/useScrollReveal";

export function AboutSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="about"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-20 lg:py-28 bg-accent/30"
    >
      <div
        className={`max-w-[1400px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Left: Text */}
        <div className="order-2 lg:order-1">
          <span className="vetir-label text-muted-foreground tracking-[0.3em] mb-4 block">
            OUR STORY
          </span>
          <h2 className="vetir-heading text-3xl lg:text-5xl text-foreground leading-tight mb-6">
            BORN FROM THE STREETS.
            <br />
            <span className="text-muted-foreground">BUILT FOR THE BOLD.</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4 text-sm lg:text-base">
            Vetir was founded in 2023 at the intersection of urban culture and
            contemporary design. We believe clothing is more than fabric — it's
            a statement, a mindset, an identity.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-8 text-sm lg:text-base">
            Every piece is crafted with uncompromising attention to quality,
            cut, and detail. We make clothes for the generation that refuses to
            conform — confident, creative, and unapologetically authentic.
          </p>

          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border">
            <div>
              <p className="text-3xl font-black text-foreground">50+</p>
              <p className="vetir-label text-muted-foreground text-[10px] mt-1">
                STYLES
              </p>
            </div>
            <div>
              <p className="text-3xl font-black text-foreground">12K+</p>
              <p className="vetir-label text-muted-foreground text-[10px] mt-1">
                CUSTOMERS
              </p>
            </div>
            <div>
              <p className="text-3xl font-black text-foreground">EST.</p>
              <p className="vetir-label text-muted-foreground text-[10px] mt-1">
                2023
              </p>
            </div>
          </div>
        </div>

        {/* Right: Image */}
        <div className="order-1 lg:order-2">
          <div className="relative">
            <img
              src="/assets/generated/lookbook-1.dim_600x800.jpg"
              alt="Vetir Brand Story"
              className="w-full aspect-[3/4] object-cover object-top"
              loading="lazy"
            />
            <div className="absolute -bottom-4 -left-4 bg-foreground text-background p-6 hidden lg:block">
              <p className="vetir-heading text-xl text-background">
                UNCOMPROMISING
              </p>
              <p className="vetir-heading text-xl text-background/60">
                QUALITY.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
