import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-rose-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Capture Your{" "}
              <span className="text-rose-600">Perfect Moments</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Professional photography and videography for weddings, birthdays,
              baby showers, graduations, and special events. We transform your
              memories into timeless masterpieces.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition font-semibold flex items-center justify-center gap-2">
                Book a Consultation <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-8 py-4 border-2 border-rose-600 text-rose-600 rounded-lg hover:bg-rose-50 transition font-semibold">
                View Portfolio
              </button>
            </div>
            <div className="mt-10 flex gap-8 text-gray-700">
              <div>
                <p className="text-3xl font-bold text-rose-600">500+</p>
                <p className="text-sm">Events Covered</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-rose-600">98%</p>
                <p className="text-sm">Client Satisfaction</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-rose-600">15+</p>
                <p className="text-sm">Awards Won</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-rose-200 to-purple-300 rounded-3xl p-1">
              <div className="bg-white rounded-3xl p-8 aspect-square flex items-center justify-center">
                <div className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-purple-600">
                  📸
                </div>
              </div>
            </div>
            <div className="absolute top-10 right-10 bg-white shadow-xl rounded-2xl p-4 w-48">
              <p className="font-bold text-gray-900 mb-2">Premium Quality</p>
              <p className="text-sm text-gray-600">
                4K resolution & professional editing
              </p>
            </div>
            <div className="absolute -bottom-5 left-10 bg-white shadow-xl rounded-2xl p-4 w-48">
              <p className="font-bold text-gray-900 mb-2">Quick Delivery</p>
              <p className="text-sm text-gray-600">
                24-48 hours digital delivery
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
