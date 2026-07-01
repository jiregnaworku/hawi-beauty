import Navbar from "./components/Navbar";
import Hero from "./premium/Hero";
import FeaturedPortfolio from "./premium/FeaturedPortfolio";
import Categories from "./premium/Categories";
import Services from "./premium/Services";
import About from "./premium/About";
import Packages from "./premium/Packages";
import Testimonials from "./premium/Testimonials";
import InstagramGallery from "./premium/InstagramGallery";
import BookingCTA from "./premium/BookingCTA";
import Contact from "./premium/Contact";
import Footer from "./premium/Footer";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" },
    );

    document
      .querySelectorAll(".reveal")
      .forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-premium-bg text-premium-ivory">
      <Navbar />
      <Hero />
      <FeaturedPortfolio />
      <Categories />
      <Services />
      <About />
      <Packages />
      <Testimonials />
      <InstagramGallery />
      <BookingCTA />
      <Contact />
      <Footer />
    </div>
  );
}
