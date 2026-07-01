export default function Packages() {
  const packages = [
    {
      name: "Silver Package",
      price: "$599",
      duration: "4 hours",
      includes: [
        "2 photographers",
        "200+ photos",
        "Digital gallery",
        "Same-day preview",
      ],
      color: "from-gray-200 to-gray-400",
    },
    {
      name: "Gold Package",
      price: "$999",
      duration: "8 hours",
      includes: [
        "2 photographers",
        "500+ photos",
        "1 video reel",
        "Album design",
        "Prints included",
      ],
      color: "from-yellow-300 to-yellow-500",
      popular: true,
    },
    {
      name: "Platinum Package",
      price: "$1,499",
      duration: "Full day",
      includes: [
        "3 photographers",
        "800+ photos",
        "4K video",
        "Album",
        "Prints",
        "Custom edits",
      ],
      color: "from-purple-300 to-purple-600",
    },
  ];

  return (
    <section
      id="packages"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-purple-50"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Pricing Packages
          </h2>
          <p className="text-xl text-gray-600">
            Flexible packages designed to fit your budget and vision
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg, idx) => (
            <div
              key={idx}
              className={`relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition ${pkg.popular ? "transform md:scale-105 md:z-10" : ""}`}
            >
              {pkg.popular && (
                <div className="absolute top-0 left-0 right-0 bg-rose-600 text-white text-center py-2 font-bold text-sm">
                  ⭐ MOST POPULAR
                </div>
              )}
              <div
                className={`bg-gradient-to-br ${pkg.color} pt-12 pb-8 px-8 text-white`}
              >
                <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                <p className="text-sm opacity-90 mb-6">{pkg.duration}</p>
                <p className="text-4xl font-bold">{pkg.price}</p>
              </div>
              <div className="bg-white p-8">
                <ul className="space-y-4 mb-8">
                  {pkg.includes.map((item, iidx) => (
                    <li
                      key={iidx}
                      className="flex items-center gap-3 text-gray-700"
                    >
                      <span className="w-2 h-2 bg-rose-600 rounded-full"></span>
                      {item}
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 rounded-lg font-semibold transition ${pkg.popular ? "bg-rose-600 text-white hover:bg-rose-700" : "border-2 border-rose-600 text-rose-600 hover:bg-rose-50"}`}
                >
                  Choose Package
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
