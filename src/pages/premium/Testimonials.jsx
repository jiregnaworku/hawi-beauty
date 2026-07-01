export default function Testimonials() {
  const items = [
    {
      name: "Sarah & Ahmed",
      text: "They made us feel at ease; the photos are quietly beautiful.",
    },
    {
      name: "Maria J.",
      text: "A truly cinematic body of work. Fast, professional, kind.",
    },
    {
      name: "James",
      text: "Unobtrusive and brilliant — the shots tell the whole story.",
    },
  ];
  return (
    <section className="py-20 bg-premium-section reveal">
      <div className="max-w-6xl mx-auto px-6">
        <p className="uppercase tracking-[0.35em] text-xs text-premium-gold mb-3">
          Testimonials
        </p>
        <h2 className="text-3xl md:text-5xl font-display mb-8">
          Kind words from families and couples
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <blockquote
              key={i}
              className="p-6 bg-black/30 rounded-2xl border border-white/8"
            >
              <p className="italic text-gray-200">“{t.text}”</p>
              <footer className="mt-4 text-sm text-premium-ivory">
                — {t.name}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
