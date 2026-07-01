import { Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah & Ahmed",
      event: "Wedding",
      text: "Hawi captured every precious moment of our wedding day beautifully. The team was professional and made us feel so comfortable in front of the camera.",
      rating: 5,
    },
    {
      name: "Maria Johnson",
      event: "Baby Shower",
      text: "The quality of photos is outstanding! We received our digital gallery within 24 hours and the editing is flawless. Highly recommended!",
      rating: 5,
    },
    {
      name: "James & Family",
      event: "Birthday Party",
      text: "Amazing candid shots of our son's birthday. The photographers were discrete and got all the fun moments without interrupting the celebration.",
      rating: 5,
    },
    {
      name: "Lisa Chen",
      event: "Graduation",
      text: "Professional, punctual, and incredibly talented. My graduation photos look like they belong in a magazine. Worth every penny!",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600">
            Real stories from real clients who trusted us with their special
            moments
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-br from-rose-50 to-purple-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
              <div>
                <p className="font-bold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-rose-600 font-semibold">
                  {testimonial.event} Photography
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
