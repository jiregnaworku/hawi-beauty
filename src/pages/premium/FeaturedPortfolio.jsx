import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const images = [
  {
    src: "/wedding.jpg",
    alt: "Wedding showcase portrait",
  },
  {
    src: "/bride.jpg",
    alt: "Bridal showcase moment",
  },
  {
    src: "/girlweding.jpg",
    alt: "Wedding portrait",
  },
  {
    src: "/ring.jpg",
    alt: "Ring detail",
  },
  {
    src: "/wedblack.jpg",
    alt: "Wedding ceremony scene",
  },
  {
    src: "/edsit.jpg",
    alt: "Editorial wedding scene",
  },
];

export default function FeaturedPortfolio() {
  const [lightbox, setLightbox] = useState({ open: false, idx: 0 });

  return (
    <section id="portfolio" className="py-20 reveal">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="uppercase tracking-[0.35em] text-xs text-premium-gold mb-3">
              Portfolio
            </p>
            <h2 className="text-4xl md:text-5xl font-display">Featured Work</h2>
          </div>
          <p className="text-sm text-gray-300 md:whitespace-nowrap">
            Swipe to browse
          </p>
        </div>
        <div
          className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory touch-pan-x [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {images.map((image, i) => (
            <div
              key={i}
              className="snap-start shrink-0 w-[84%] sm:w-[62%] lg:w-[38%] rounded-2xl overflow-hidden shadow-soft-lg"
            >
              <button
                onClick={() => setLightbox({ open: true, idx: i })}
                className="w-full h-full block group"
              >
                <img
                  src={image.src}
                  className="w-full h-[420px] object-cover transform group-hover:scale-105 transition duration-700"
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
