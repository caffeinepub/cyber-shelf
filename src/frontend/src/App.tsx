import { Toaster } from "@/components/ui/sonner";
import { useEffect, useState } from "react";
import { CartDrawer } from "./components/CartDrawer";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { KeyFeatures } from "./components/KeyFeatures";
import { Navbar } from "./components/Navbar";
import { ProductLineup } from "./components/ProductLineup";
import { CartProvider } from "./context/CartContext";
import { AdminPage } from "./pages/AdminPage";

function getRoute(): string {
  const hash = window.location.hash;
  if (hash.startsWith("#/admin")) return "admin";
  return "store";
}

export default function App() {
  const [route, setRoute] = useState(getRoute);

  useEffect(() => {
    const handleHashChange = () => setRoute(getRoute());
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  if (route === "admin") {
    return (
      <>
        <AdminPage />
        <Toaster />
      </>
    );
  }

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
