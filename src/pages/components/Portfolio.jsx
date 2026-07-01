import { ArrowRight } from "lucide-react";

export default function Portfolio() {
  const portfolio = [
    { category: "Wedding", count: "150+ events", image: "💍" },
    { category: "Birthday", count: "200+ parties", image: "🎂" },
    { category: "Baby Shower", count: "100+ celebrations", image: "👶" },
    { category: "Graduation", count: "80+ ceremonies", image: "🎓" },
  ];

  return (
    <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Our Portfolio
          </h2>
          <p className="text-xl text-gray-600">
            Thousands of beautiful moments captured with excellence and
            creativity
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {portfolio.map((item, idx) => (
            <div
              key={idx}
              className="relative group cursor-pointer rounded-2xl overflow-hidden bg-gradient-to-br from-rose-100 to-purple-100 aspect-square flex items-center justify-center"
            >
              <div className="z-10 text-center">
                <p className="text-5xl mb-4">{item.image}</p>
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  {item.category}
                </h3>
                <p className="text-gray-600 font-semibold">{item.count}</p>
              </div>
              <div className="absolute inset-0 bg-rose-600 opacity-0 group-hover:opacity-90 transition flex items-center justify-center">
                <div className="text-center text-white">
                  <p className="text-3xl mb-2">View Gallery</p>
                  <ArrowRight className="w-6 h-6 mx-auto" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
