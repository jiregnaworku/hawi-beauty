export default function Categories() {
  const cats = [
    "Weddings",
    "Engagements",
    "Editorial",
    "Portraits",
    "Events",
    "Lifestyle",
  ];
  return (
    <section className="py-16 bg-premium-section reveal">
      <div className="max-w-6xl mx-auto px-6">
        <p className="uppercase tracking-[0.35em] text-xs text-premium-gold mb-3">
          Categories
        </p>
        <h3 className="text-3xl md:text-4xl font-display mb-6">
          Every chapter, photographed with intention
        </h3>
        <div className="flex flex-wrap gap-3">
          {cats.map((c) => (
            <span
              key={c}
              className="px-4 py-2 rounded-full border border-white/10 text-sm text-premium-ivory/90 bg-black/20"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
