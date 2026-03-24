import { useScrollReveal } from "../hooks/useScrollReveal";

const COLLECTIONS = [
  {
    id: 1,
    name: "URBAN ESSENTIALS",
    subtitle: "The everyday uniform",
    image: "/assets/generated/product-hoodie.dim_600x700.jpg",
  },
  {
    id: 2,
    name: "CORE COLLECTION",
    subtitle: "Timeless silhouettes",
    image: "/assets/generated/product-jacket.dim_600x700.jpg",
  },
  {
    id: 3,
    name: "LIMITED DROPS",
    subtitle: "Exclusive releases",
    image: "/assets/generated/product-cargo.dim_600x700.jpg",
  },
];

export function FeaturedCollections() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="collections"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-20 lg:py-28 px-6 lg:px-10 max-w-[1400px] mx-auto"
    >
      <div
        className={`transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="flex items-center justify-between mb-12">
          <h2 className="vetir-heading text-2xl lg:text-3xl text-foreground">
            FEATURED COLLECTIONS
          </h2>
          <button
            type="button"
            onClick={() =>
              document
                .querySelector("#products")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="vetir-label text-muted-foreground hover:text-foreground transition-colors hidden sm:block"
          >
            VIEW ALL →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {COLLECTIONS.map((col, i) => (
            <div
              key={col.id}
              className="group relative overflow-hidden cursor-pointer"
              style={{
                transitionDelay: `${i * 100}ms`,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(20px)",
                transition: "opacity 0.6s ease, transform 0.6s ease",
              }}
              data-ocid={`collections.item.${i + 1}`}
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={col.image}
                  alt={col.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-white/60 text-xs tracking-widest mb-1">
                  {col.subtitle}
                </p>
                <h3 className="vetir-heading text-white text-lg mb-3">
                  {col.name}
                </h3>
                <span className="vetir-label text-white/80 text-[11px] group-hover:text-white transition-colors flex items-center gap-1">
                  VIEW COLLECTION
                  <span className="group-hover:translate-x-1 transition-transform duration-200">
                    →
                  </span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
