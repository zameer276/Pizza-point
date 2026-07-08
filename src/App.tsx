import { useState, useEffect } from "react";
import { AnimatePresence } from "motion/react";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import WhyChooseUs from "./components/WhyChooseUs";
import WatchVideos from "./components/WatchVideos";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppFloating from "./components/WhatsAppFloating";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("home");

  // Lightweight Scroll Spy to track active viewport sections
  useEffect(() => {
    const sections = [
      "home",
      "about",
      "menu",
      "why-choose-us",
      "videos",
      "gallery",
      "reviews",
      "contact",
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 160; // offset to align with sticky navbar
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    // Initial trigger to highlight correct link on mount
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen key="loader" onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <div id="root-viewport-container" className="min-h-screen bg-black text-white relative">
          {/* Header Navigation */}
          <Navbar activeSection={activeSection} />

          {/* Main Website Content Sections */}
          <main id="main-content-flow">
            {/* 1. Hero Landing Section */}
            <Hero />

            {/* 2. Brand Story / About */}
            <About />

            {/* 3. Interactive Filterable Food Menu */}
            <Menu />

            {/* 4. Quality Value Grid */}
            <WhyChooseUs />

            {/* 5. Embedded YouTube Player & Channel Actions */}
            <WatchVideos />

            {/* 6. Filterable Moments & Ambiance Gallery */}
            <Gallery />

            {/* 7. Testimonials Carousel / Grid */}
            <Reviews />

            {/* 8. Contact, Directions, Map Embed */}
            <Contact />
          </main>

          {/* Footer block */}
          <Footer />

          {/* Floating WhatsApp and Scroll to top utilities */}
          <WhatsAppFloating />
        </div>
      )}
    </>
  );
}
