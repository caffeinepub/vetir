import { motion } from "motion/react";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        backgroundImage: `url('/assets/generated/hero-banner.dim_1600x900.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center top",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-10 w-full pt-20">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="vetir-label text-white/70 mb-6 tracking-[0.3em]"
          >
            EST. 2023 — FW26 COLLECTION
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl sm:text-6xl lg:text-8xl font-black text-white uppercase leading-[0.95] tracking-tight mb-8"
          >
            REDEFINING
            <br />
            STREETWEAR
            <br />
            <span className="text-white/50">CULTURE</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="text-white/60 text-base lg:text-lg mb-10 max-w-md leading-relaxed"
          >
            Premium streetwear crafted for the bold. Uncompromising quality
            meets disruptive design.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button
              type="button"
              onClick={() =>
                document
                  .querySelector("#products")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="inline-flex items-center justify-center px-10 py-4 bg-white text-foreground vetir-label hover:bg-white/90 transition-all duration-200 group"
              data-ocid="hero.primary_button"
            >
              SHOP NOW
              <span className="ml-2 group-hover:translate-x-1 transition-transform duration-200">
                →
              </span>
            </button>
            <button
              type="button"
              onClick={() =>
                document
                  .querySelector("#lookbook")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="inline-flex items-center justify-center px-10 py-4 border border-white/40 text-white vetir-label hover:border-white hover:bg-white/10 transition-all duration-200"
              data-ocid="hero.secondary_button"
            >
              VIEW LOOKBOOK
            </button>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="vetir-label text-white/40 text-[10px] tracking-[0.4em]">
          SCROLL
        </span>
        <div className="w-px h-12 bg-white/30 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-white/60 animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
}
