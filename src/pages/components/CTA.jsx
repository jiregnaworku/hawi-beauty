export default function CTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-rose-600 to-purple-600">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">Ready to Book Your Photography?</h2>
        <p className="text-xl text-rose-100 mb-10 max-w-2xl mx-auto">
          Don't let another special moment pass by. Contact us today to discuss your event and get a personalized quote.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 bg-white text-rose-600 rounded-lg hover:bg-gray-100 transition font-semibold">
            Schedule Now
          </button>
          <button className="px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white hover:bg-opacity-10 transition font-semibold">
            Get a Quote
          </button>
        </div>
      </div>
    </section>
  );
}
