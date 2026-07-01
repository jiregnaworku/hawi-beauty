const heroImage =
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=80";

export default function Hero() {
  return (
    <header
      className="hero-slide relative pt-24 md:pt-28"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="absolute inset-0 bg-hero-luxury"></div>
      <div className="relative z-10 max-w-6xl mx-auto h-full flex items-start md:items-center px-6">
        <div className="text-center w-full pt-12 md:pt-0">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display leading-tight tracking-tight max-w-4xl mx-auto">
            Moments That Last a Lifetime
          </h1>
          <p className="mt-4 md:mt-6 text-base sm:text-lg md:text-xl text-premium-ivory max-w-2xl mx-auto">
            We tell your love story with cinema-grade imagery and quiet, emotive
            craftsmanship.
          </p>
          <div className="mt-8 md:mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="#portfolio"
              className="gold-btn px-6 py-3 rounded-full font-semibold shadow-soft-lg"
            >
              View Portfolio
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-full border border-white/10 text-premium-ivory glass-cta"
            >
              Book a Consultation
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
