import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AboutSection } from "./components/AboutSection";
import { ContactSection } from "./components/ContactSection";
import { FeaturedCollections } from "./components/FeaturedCollections";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { LookbookSection } from "./components/LookbookSection";
import { Navbar } from "./components/Navbar";
import { NewsletterSection } from "./components/NewsletterSection";
import { ProductsSection } from "./components/ProductsSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { CartProvider } from "./context/CartContext";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <div className="min-h-screen bg-background">
          <Navbar />
          <main>
            <HeroSection />
            <FeaturedCollections />
            <AboutSection />
            <ProductsSection />
            <LookbookSection />
            <TestimonialsSection />
            <NewsletterSection />
            <ContactSection />
          </main>
          <Footer />
        </div>
      </CartProvider>
    </QueryClientProvider>
  );
}
