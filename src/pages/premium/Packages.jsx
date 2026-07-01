const packages = [
  {
    title: "Signature",
    price: "$650",
    detail: "Ideal for intimate gatherings and short event coverage.",
    features: [
      "4 hours coverage",
      "1 photographer",
      "Edited gallery",
      "Private download link",
    ],
  },
  {
    title: "Bridal Collection",
    price: "$1,250",
    detail:
      "Designed for weddings, bridal portraits, and full-day storytelling.",
    features: [
      "8 hours coverage",
      "2 photographers",
      "Preview within 48h",
      "Fine-art retouching",
    ],
    featured: true,
  },
  {
    title: "Legacy",
    price: "$2,000",
    detail:
      "The most complete option for couples wanting a full cinematic record.",
    features: [
      "Full-day coverage",
      "Engagement session",
      "Album design",
      "Priority delivery",
    ],
  },
];

export default function Packages() {
  return (
    <section id="packages" className="py-20 px-6 reveal bg-premium-section">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <p className="uppercase tracking-[0.35em] text-xs text-premium-gold mb-3">
            Packages
          </p>
          <h2 className="text-4xl md:text-5xl font-display">
            Luxury collections tailored to your story
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <article
              key={pkg.title}
              className={`rounded-3xl border p-8 shadow-soft-lg transition duration-300 hover:-translate-y-1 ${pkg.featured ? "border-premium-gold bg-black/25" : "border-white/8 bg-black/15"}`}
            >
              {pkg.featured && (
                <span className="inline-flex mb-5 px-3 py-1 rounded-full text-xs uppercase tracking-[0.3em] border border-premium-gold text-premium-gold">
                  Most Popular
                </span>
              )}
              <h3 className="text-2xl font-display mb-2">{pkg.title}</h3>
              <p className="text-gray-300 mb-6">{pkg.detail}</p>
              <p className="text-5xl font-display text-premium-ivory mb-6">
                {pkg.price}
              </p>
              <ul className="space-y-3 mb-8 text-gray-200">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-premium-gold"></span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="gold-btn inline-flex px-5 py-3 rounded-full font-semibold"
              >
                Enquire Now
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
