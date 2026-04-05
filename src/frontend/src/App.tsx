import { Toaster } from "@/components/ui/sonner";
import { CartDrawer } from "./components/CartDrawer";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { KeyFeatures } from "./components/KeyFeatures";
import { Navbar } from "./components/Navbar";
import { ProductLineup } from "./components/ProductLineup";
import { CartProvider } from "./context/CartContext";

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <ProductLineup />
          <KeyFeatures />
        </main>
        <Footer />
        <CartDrawer />
        <Toaster />
      </div>
    </CartProvider>
  );
}
