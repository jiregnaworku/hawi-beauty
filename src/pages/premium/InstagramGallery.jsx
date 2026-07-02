export default function InstagramGallery() {
  const imgs = [
    "/grad.jpg",
    "/gradend.jpg",
    "/gradframe.jpg",
    "/gradstand.jpg",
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
