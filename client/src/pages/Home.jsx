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
  const interactionPauseRef = useRef(false);
  const resumeTimeoutRef = useRef(null);
  const dragRef = useRef(null);

  const pauseAutoSlide = (resumeDelay = 8000) => {
    interactionPauseRef.current = true;
    window.clearTimeout(resumeTimeoutRef.current);
    resumeTimeoutRef.current = window.setTimeout(() => {
      interactionPauseRef.current = false;
    }, resumeDelay);
  };

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      const viewport = slideViewportRef.current;
      if (!viewport || !viewport.clientWidth || interactionPauseRef.current) {
        return;
      }

      const currentSlide = Math.round(
        viewport.scrollLeft / viewport.clientWidth,
      );
      const atLastSlide = currentSlide >= slides.length - 1;
      const nextSlide = atLastSlide ? 0 : currentSlide + 1;
      viewport.scrollTo({
        left: nextSlide * viewport.clientWidth,
        behavior: "smooth",
      });
    }, 6000);

    return () => {
      window.clearInterval(intervalId);
      window.clearTimeout(resumeTimeoutRef.current);
    };
  }, []);

  const handlePointerDown = (event) => {
    if (event.pointerType !== "mouse") {
      pauseAutoSlide();
      return;
    }

    const target = event.target;
    if (target.closest("a, button, input, textarea, select, [role='button']")) {
      return;
    }

    pauseAutoSlide();
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      scrollLeft: event.currentTarget.scrollLeft,
      dragging: false,
    };
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) {
      return;
    }

    const distance = event.clientX - drag.startX;
    if (Math.abs(distance) > 4) {
      drag.dragging = true;
      event.currentTarget.setPointerCapture?.(event.pointerId);
      event.currentTarget.scrollLeft = drag.scrollLeft - distance;
    }
  };

  const handlePointerUp = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) {
      return;
    }

    dragRef.current = null;
    pauseAutoSlide();

    if (drag.dragging) {
      const viewport = event.currentTarget;
      const distance = event.clientX - drag.startX;
      const maxScrollLeft = (slides.length - 1) * viewport.clientWidth;
      let nearestSlide = Math.round(viewport.scrollLeft / viewport.clientWidth);

      if (drag.scrollLeft <= 0 && distance > 50) {
        nearestSlide = slides.length - 1;
      } else if (
        drag.scrollLeft >= maxScrollLeft - 2 &&
        distance < -50
      ) {
        nearestSlide = 0;
      }

      viewport.scrollTo({
        left: nearestSlide * viewport.clientWidth,
        behavior: "smooth",
      });
    }
  };

  const handleWheel = (event) => {
    const viewport = event.currentTarget;
    const horizontalAmount =
      Math.abs(event.deltaX) > Math.abs(event.deltaY)
        ? event.deltaX
        : event.shiftKey
          ? event.deltaY
          : 0;

    if (!horizontalAmount) {
      return;
    }

    pauseAutoSlide();
    const currentSlide = Math.round(viewport.scrollLeft / viewport.clientWidth);

    if (horizontalAmount > 0 && currentSlide >= slides.length - 1) {
      event.preventDefault();
      viewport.scrollTo({ left: 0, behavior: "smooth" });
    } else if (horizontalAmount < 0 && currentSlide <= 0) {
      event.preventDefault();
      viewport.scrollTo({
        left: (slides.length - 1) * viewport.clientWidth,
        behavior: "smooth",
      });
    }
  };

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
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onWheel={handleWheel}
            onScroll={() => pauseAutoSlide(2500)}
            className="flex h-[calc(100dvh-150px)] min-h-0 cursor-grab snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-smooth [scrollbar-width:none] active:cursor-grabbing [&::-webkit-scrollbar]:hidden sm:h-[calc(100dvh-120px)] xl:h-[calc(100dvh-80px)]"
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
