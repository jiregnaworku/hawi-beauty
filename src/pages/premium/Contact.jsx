export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 reveal">
      <div className="max-w-4xl mx-auto">
        <p className="uppercase tracking-[0.35em] text-xs text-premium-gold mb-3">
          Contact
        </p>
        <h3 className="text-3xl md:text-5xl font-display mb-6">Get in touch</h3>
        <form className="grid grid-cols-1 gap-4">
          <input
            placeholder="Your name"
            className="px-4 py-3 bg-black/20 rounded-xl border border-white/10 outline-none focus:border-premium-gold/70 transition"
          />
          <input
            placeholder="Email"
            className="px-4 py-3 bg-black/20 rounded-xl border border-white/10 outline-none focus:border-premium-gold/70 transition"
          />
          <textarea
            placeholder="Tell us about your event"
            className="px-4 py-3 bg-black/20 rounded-xl border border-white/10 outline-none focus:border-premium-gold/70 transition h-32"
          ></textarea>
          <button
            type="button"
            className="gold-btn px-6 py-3 rounded-full w-44"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
