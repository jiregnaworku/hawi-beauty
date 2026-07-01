import { Heart, Gift, Users, GraduationCap } from "lucide-react";

const services = [
  {
    icon: Heart,
    title: "Wedding Storytelling",
    description:
      "Elegant, cinematic coverage for intimate ceremonies and lavish destination weddings.",
  },
  {
    icon: Gift,
    title: "Birthday Celebrations",
    description:
      "Refined coverage for milestone birthdays with portraits, candids, and atmosphere.",
  },
  {
    icon: Users,
    title: "Baby Shower Moments",
    description:
      "Soft, emotional imagery for one of the most meaningful chapters in family life.",
  },
  {
    icon: GraduationCap,
    title: "Graduation Portraits",
    description:
      "Polished editorial portraits for students and families celebrating a proud achievement.",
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
              Photography with presence and restraint
            </h2>
          </div>
          <p className="max-w-xl text-gray-300">
            Every package is crafted around your event so the final gallery
            feels personal, elevated, and emotionally honest.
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
                <p className="text-gray-300 leading-7">{service.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
