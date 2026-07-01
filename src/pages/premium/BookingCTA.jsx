export default function BookingCTA() {
  return (
    <section className="py-20 px-6 bg-premium-section reveal">
      <div className="max-w-4xl mx-auto text-center">
        <p className="uppercase tracking-[0.35em] text-xs text-premium-gold mb-3">
          Booking
        </p>
        <h2 className="text-3xl md:text-5xl font-display mb-4">Book Hawi</h2>
        <p className="mb-6 text-gray-300 max-w-2xl mx-auto leading-8">
          Secure your date — limited availability each season. Complimentary
          consultation with every booking.
        </p>
        <a
          href="#contact"
          className="gold-btn px-6 py-3 rounded-full font-semibold"
        >
          Request Availability
        </a>
      </div>
    </section>
  );
}
