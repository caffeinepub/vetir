import { useScrollReveal } from "../hooks/useScrollReveal";

const LOOKBOOK_IMAGES = [
  {
    src: "/assets/generated/lookbook-1.dim_600x800.jpg",
    alt: "Lookbook 1",
    tall: true,
  },
  {
    src: "/assets/generated/lookbook-2.dim_600x800.jpg",
    alt: "Lookbook 2",
    tall: false,
  },
  {
    src: "/assets/generated/lookbook-3.dim_600x800.jpg",
    alt: "Lookbook 3",
    tall: false,
  },
  {
    src: "/assets/generated/lookbook-4.dim_600x800.jpg",
    alt: "Lookbook 4",
    tall: true,
  },
];

export function LookbookSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="lookbook"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-20 lg:py-28 bg-secondary/50"
    >
      <div
        className={`max-w-[1400px] mx-auto px-6 lg:px-10 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="text-center mb-12">
          <span className="vetir-label text-muted-foreground tracking-[0.3em] mb-2 block">
            STYLE EDITORIAL
          </span>
          <h2 className="vetir-heading text-2xl lg:text-3xl text-foreground">
            THE LOOKBOOK
          </h2>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {LOOKBOOK_IMAGES.map((img) => (
            <div
              key={img.src}
              className={`group relative overflow-hidden ${
                img.tall ? "row-span-2" : ""
              }`}
              data-ocid="lookbook.item.1"
            >
              <div className={img.tall ? "aspect-[3/8]" : "aspect-[3/4]"}>
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="vetir-label text-white tracking-[0.3em] text-xs border border-white/60 px-6 py-3">
                  VIEW
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
