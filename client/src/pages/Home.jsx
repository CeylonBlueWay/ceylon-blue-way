import { useEffect, useRef } from "react";
import ProductCategories from "../components/home/ProductCategories";
import Navbar from "../components/layout/Navbar";
import WhyChooseUs from "../components/home/WhyChooseUs";
import HowItWorks from "../components/home/HowItWorks";
import AboutUs from "../components/home/AboutUs";
import ExportCTA from "../components/home/ExportCTA";
import Hero from "../components/home/Hero";
import WhatsAppWidget from "../components/layout/WhatsAppWidget";

const slides = [
  { label: "Welcome", content: <Hero /> },
  { label: "Products", content: <ProductCategories /> },
  { label: "Why Choose Us", content: <WhyChooseUs /> },
  { label: "How It Works", content: <HowItWorks /> },
  { label: "About Us", content: <AboutUs /> },
  { label: "Export Inquiry", content: <ExportCTA /> },
];

function Home() {
  const slideViewportRef = useRef(null);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      const viewport = slideViewportRef.current;
      if (!viewport || !viewport.clientWidth) {
        return;
      }

      const currentSlide = Math.round(
        viewport.scrollLeft / viewport.clientWidth,
      );
      const nextSlide = (currentSlide + 1) % slides.length;
      viewport.scrollTo({
        left: nextSlide * viewport.clientWidth,
        behavior: "smooth",
      });
    }, 6000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <main className="min-h-screen">
      <div
        className="relative isolate min-h-screen bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/background.jpeg')" }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#102B46]/75 backdrop-blur-sm"
        />
        <div className="relative z-10">
          <Navbar />
          <div
            ref={slideViewportRef}
            aria-label="Home page slides"
            className="flex h-[calc(100dvh-150px)] min-h-0 snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:h-[calc(100dvh-120px)] xl:h-[calc(100dvh-80px)]"
            role="region"
          >
            {slides.map((slide) => (
              <div
                key={slide.label}
                aria-label={`${slide.label} slide`}
                className="h-full w-full shrink-0 snap-start overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {slide.content}
              </div>
            ))}
          </div>
        </div>
      </div>
      <WhatsAppWidget />
    </main>
  );
}

export default Home;
