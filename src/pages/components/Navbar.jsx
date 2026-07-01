import { useEffect, useState } from "react";
import { Menu, X, Camera } from "lucide-react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition ${scrolled ? "bg-premium-section/90 shadow-soft-lg" : "bg-transparent"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-2">
            <Camera className="w-8 h-8 text-premium-gold" />
            <span className="text-2xl font-display font-bold text-premium-ivory">
              Hawi
            </span>
            <span className="text-sm text-premium-gold font-semibold">
              Photography
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <a
              href="#services"
              className="text-premium-ivory/90 hover:text-premium-ivory transition font-medium"
            >
              Services
            </a>
            <a
              href="#portfolio"
              className="text-premium-ivory/90 hover:text-premium-ivory transition font-medium"
            >
              Portfolio
            </a>
            <a
              href="#categories"
              className="text-premium-ivory/90 hover:text-premium-ivory transition font-medium"
            >
              Categories
            </a>
            <a
              href="#services"
              className="text-premium-ivory/90 hover:text-premium-ivory transition font-medium"
            >
              Services
            </a>
            <a
              href="#packages"
              className="text-premium-ivory/90 hover:text-premium-ivory transition font-medium"
            >
              Packages
            </a>
            <a
              href="#contact"
              className="text-premium-ivory/90 hover:text-premium-ivory transition font-medium"
            >
              Contact
            </a>
          </div>

          {/* CTA Button */}
          <button className="hidden md:block px-6 py-2 rounded-full border border-premium-gold text-premium-gold hover:bg-premium-gold/10 transition font-semibold">
            Book Now
          </button>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-premium-ivory" />
            ) : (
              <Menu className="w-6 h-6 text-premium-ivory" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <a
              href="#portfolio"
              className="block px-4 py-2 text-premium-ivory/90 hover:bg-white/5 rounded"
            >
              Portfolio
            </a>
            <a
              href="#categories"
              className="block px-4 py-2 text-premium-ivory/90 hover:bg-white/5 rounded"
            >
              Categories
            </a>
            <a
              href="#services"
              className="block px-4 py-2 text-premium-ivory/90 hover:bg-white/5 rounded"
            >
              Services
            </a>
            <a
              href="#packages"
              className="block px-4 py-2 text-premium-ivory/90 hover:bg-white/5 rounded"
            >
              Packages
            </a>
            <a
              href="#contact"
              className="block px-4 py-2 text-premium-ivory/90 hover:bg-white/5 rounded"
            >
              Contact
            </a>
            <button className="w-full mt-2 px-4 py-2 rounded-full border border-premium-gold text-premium-gold">
              Book Now
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
