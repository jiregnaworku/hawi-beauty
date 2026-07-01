import { Heart, Gift, Users, Camera } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Heart,
      title: "Wedding Photography",
      description:
        "Capture the most important moments of your special day with stunning high-resolution photos and cinematic videos.",
      features: [
        "Pre-wedding shoots",
        "Candid moments",
        "4K videography",
        "Album design",
      ],
    },
    {
      icon: Gift,
      title: "Birthday Photography",
      description:
        "Make birthday celebrations unforgettable with professional photography that captures every laugh and smile.",
      features: [
        "Party coverage",
        "Portrait sessions",
        "Digital gallery",
        "Custom editing",
      ],
    },
    {
      icon: Users,
      title: "Baby Shower Events",
      description:
        "Document precious baby shower moments with beautiful, artistic photography.",
      features: [
        "Candid shots",
        "Portrait sessions",
        "Group photos",
        "Quick turnaround",
      ],
    },
    {
      icon: Camera,
      title: "Graduation Photos",
      description:
        "Celebrate academic achievements with professional graduation portraits and event coverage.",
      features: [
        "Cap & gown shoots",
        "Group photos",
        "Venue coverage",
        "Digital delivery",
      ],
    },
  ];

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            From intimate celebrations to grand occasions, we provide
            comprehensive photography services tailored to your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => {
            const IconComponent = service.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2"
              >
                <div className="w-14 h-14 bg-rose-100 rounded-xl flex items-center justify-center mb-6">
                  <IconComponent className="w-7 h-7 text-rose-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, fidx) => (
                    <li
                      key={fidx}
                      className="flex items-center gap-2 text-sm text-gray-700"
                    >
                      <span className="w-2 h-2 bg-rose-600 rounded-full"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
