import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const images = [
  {
    src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1600&q=80",
    alt: "Luxury wedding portrait",
  },
  {
    src: "https://images.unsplash.com/photo-1519741347686-c1e4fd6b3f44?auto=format&fit=crop&w=1600&q=80",
    alt: "Elegant bridal moment",
  },
  {
    src: "https://images.unsplash.com/photo-1492691527719-9d1e6f1b4b61?auto=format&fit=crop&w=1600&q=80",
    alt: "Couple portrait",
  },
  {
    src: "https://images.unsplash.com/photo-1529634786662-1c0a7f6e4e84?auto=format&fit=crop&w=1600&q=80",
    alt: "Celebration table details",
  },
  {
    src: "https://images.unsplash.com/photo-1507914372368-b14b2e4f2ddf?auto=format&fit=crop&w=1600&q=80",
    alt: "Romantic ceremony scene",
  },
  {
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80",
    alt: "Cinematic wedding scene",
  },
];

export default function FeaturedPortfolio() {
  const [lightbox, setLightbox] = useState({ open: false, idx: 0 });

  return (
    <section id="portfolio" className="py-20 reveal">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-8">
          <p className="uppercase tracking-[0.35em] text-xs text-premium-gold mb-3">
            Portfolio
          </p>
          <h2 className="text-4xl md:text-5xl font-display">Featured Work</h2>
        </div>
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {images.map((image, i) => (
            <div
              key={i}
              className="break-inside-avoid rounded-lg overflow-hidden shadow-soft-lg"
            >
              <button
                onClick={() => setLightbox({ open: true, idx: i })}
                className="w-full h-full block group"
              >
                <img
                  src={image.src}
                  className="w-full h-auto transform group-hover:scale-105 transition duration-700"
                  alt={image.alt}
                />
              </button>
            </div>
          ))}
        </div>
      </div>

      {lightbox.open && (
        <Lightbox
          open={lightbox.open}
          close={() => setLightbox({ open: false, idx: 0 })}
          slides={images.map((image) => ({ src: image.src, alt: image.alt }))}
          index={lightbox.idx}
          animation={{ fade: 240 }}
        />
      )}
    </section>
  );
}
