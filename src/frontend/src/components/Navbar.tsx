import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useCart } from "../context/CartContext";

export function Navbar() {
  const { totalItems, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
      <nav
        className="w-full max-w-6xl rounded-pill shadow-navbar px-5 py-3 flex items-center justify-between"
        style={{ backgroundColor: "oklch(0.218 0.009 258)" }}
        aria-label="Main navigation"
      >
        {/* Logo */}
        <button
          type="button"
          onClick={() => scrollToSection("hero")}
          className="flex items-center gap-2 flex-shrink-0"
          data-ocid="nav.link"
          aria-label="Cyber Shelf - Back to top"
        >
          <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center">
            <span className="text-xs font-bold text-black leading-none">C</span>
          </div>
          <span
            className="text-lg font-bold tracking-tight"
            style={{ color: "oklch(0.92 0.006 256)" }}
          >
            Cyber Shelf
          </span>
        </button>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex items-center gap-6">
          {[
            { label: "Products", id: "products" },
            { label: "Features", id: "features" },
            { label: "Support", id: "support" },
          ].map((link) => (
            <li key={link.id}>
              <button
                type="button"
                onClick={() => scrollToSection(link.id)}
                className="text-sm font-medium transition-colors hover:text-white"
                style={{ color: "oklch(0.72 0.008 256)" }}
                data-ocid="nav.link"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Right Icons */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="hidden md:flex p-1.5 rounded-lg transition-colors hover:bg-white/10"
            style={{ color: "oklch(0.72 0.008 256)" }}
            aria-label="Search"
            data-ocid="nav.button"
          >
            <Search className="w-[18px] h-[18px]" />
          </button>
          <button
            type="button"
            className="hidden md:flex p-1.5 rounded-lg transition-colors hover:bg-white/10"
            style={{ color: "oklch(0.72 0.008 256)" }}
            aria-label="Account"
            data-ocid="nav.button"
          >
            <User className="w-[18px] h-[18px]" />
          </button>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative p-1.5 rounded-lg transition-colors hover:bg-white/10"
            style={{ color: "oklch(0.72 0.008 256)" }}
            aria-label={`Cart, ${totalItems} items`}
            data-ocid="nav.button"
          >
            <ShoppingBag className="w-[18px] h-[18px]" />
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-white text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center leading-none">
                {totalItems}
              </span>
            )}
          </button>

          {/* Admin link - subtle */}
          <a
            href="#/admin"
            className="hidden md:flex items-center text-xs font-medium transition-colors hover:text-white px-1.5"
            style={{ color: "oklch(0.52 0.006 256)" }}
            data-ocid="nav.link"
          >
            Admin
          </a>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden p-1.5 rounded-lg transition-colors hover:bg-white/10"
            style={{ color: "oklch(0.72 0.008 256)" }}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            {mobileMenuOpen ? (
              <X className="w-[18px] h-[18px]" />
            ) : (
              <Menu className="w-[18px] h-[18px]" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute top-16 left-4 right-4 rounded-2xl shadow-navbar py-2"
            style={{ backgroundColor: "oklch(0.218 0.009 258)" }}
          >
            {[
              { label: "Products", id: "products" },
              { label: "Features", id: "features" },
              { label: "Support", id: "support" },
            ].map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToSection(link.id)}
                className="w-full text-left px-5 py-3 text-sm font-medium transition-colors hover:bg-white/10"
                style={{ color: "oklch(0.72 0.008 256)" }}
                data-ocid="nav.link"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                window.location.hash = "#/admin";
              }}
              className="w-full text-left px-5 py-3 text-sm font-medium transition-colors hover:bg-white/10"
              style={{ color: "oklch(0.52 0.006 256)" }}
              data-ocid="nav.link"
            >
              Admin
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
