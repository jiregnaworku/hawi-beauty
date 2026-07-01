export default function InstagramGallery() {
  const imgs = [
    "https://images.unsplash.com/photo-1523438097201-512ae7d59b4c?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1529634786662-1c0a7f6e4e84?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1507914372368-b14b2e4f2ddf?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
  ];
  return (
    <section className="py-16 px-6 reveal">
      <div className="max-w-7xl mx-auto">
        <p className="uppercase tracking-[0.35em] text-xs text-premium-gold mb-3">
          Instagram
        </p>
        <h3 className="text-2xl md:text-4xl font-display mb-6">
          Recent moments and behind the scenes
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {imgs.map((s, i) => (
            <img
              key={i}
              src={s}
              className="w-full h-44 object-cover rounded-xl hover:scale-[1.02] transition duration-500 shadow-soft-lg"
              alt="insta"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
