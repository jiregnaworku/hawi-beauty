import { Baby, Gift, GraduationCap, Heart } from "lucide-react";

const services = [
  {
    icon: Heart,
    title: "Wedding Package",
    options: [
      "Package 1 - Studio + makeup + 20 soft copies + 20x30 board (1) - 7,000 ETB",
      "Package 2 - Studio + makeup + 40 soft copies + 40x60 board (1) - 12,000 ETB",
      "Package 3 - Studio + makeup + 60 soft copies + album 10 pages - 18,000 ETB",
    ],
  },
  {
    icon: Gift,
    title: "Birthday Package",
    options: [
      "Package 1 - Studio + makeup + 15 soft copies + 20x30 board (1) - 4,000 ETB",
      "Package 2 - Studio + makeup + 30 soft copies + 20x30 board (2) - 6,500 ETB",
      "Package 3 - Studio + makeup + 50 soft copies + album 8 pages - 10,000 ETB",
    ],
  },
  {
    icon: GraduationCap,
    title: "Graduation Package",
    options: [
      "Package 1 - Studio + makeup + 15 soft copies + 20x30 board (1) - 4,000 ETB",
      "Package 2 - Studio + makeup + 50 soft copies + 40x60 board (1) - 12,000 ETB",
      "Package 3 - Studio + makeup + 70 soft copies + 40x80 board (1) + 20x30 board (1) + album 10 pages - 18,000 ETB",
    ],
  },
  {
    icon: Baby,
    title: "Baby Shower Package",
    options: [
      "Package 1 - Studio + makeup + 20 soft copies + 20x30 board (1) - 5,000 ETB",
      "Package 2 - Studio + makeup + 35 soft copies + 40x60 board (1) - 8,500 ETB",
      "Package 3 - Studio + makeup + 50 soft copies + album 10 pages - 13,000 ETB",
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 px-6 reveal bg-premium-bg">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-10">
          <div>
            <p className="uppercase tracking-[0.35em] text-xs text-premium-gold mb-3">
              Services
            </p>
            <h2 className="text-4xl md:text-5xl font-display">
              Real Event Packages in ETB
            </h2>
          </div>
          <p className="max-w-xl text-gray-300">
            Wedding, graduation, birthday, and baby shower packages with clear
            options and prices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="rounded-2xl border border-white/8 bg-premium-section p-8 shadow-soft-lg hover:-translate-y-1 transition duration-300"
              >
                <div className="w-12 h-12 rounded-full border border-premium-gold/30 flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5 text-premium-gold" />
                </div>
                <h3 className="text-2xl font-display mb-3">{service.title}</h3>
                <ul className="space-y-3 text-gray-300 leading-7 text-sm md:text-base">
                  {service.options.map((option) => (
                    <li key={option} className="flex gap-2 items-start">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-premium-gold" />
                      <span>{option}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
