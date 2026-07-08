import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, ArrowUp, Star } from "lucide-react";
import menuData from "../data/menuData.json";

export default function WhatsAppFloating() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <div id="floating-actions-panel" className="fixed bottom-6 right-6 z-50 flex flex-col space-y-3.5 items-end">
      
      {/* Scroll-To-Top Button */}
      <AnimatePresence>
        {showScroll && (
          <motion.button
            id="scroll-to-top-floating-btn"
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 15 }}
            transition={{ duration: 0.3 }}
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="p-3.5 bg-zinc-900/90 backdrop-blur-md hover:bg-red-600 border border-zinc-800 hover:border-red-500 text-zinc-400 hover:text-white rounded-full shadow-2xl transition-all focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            <ArrowUp size={18} className="stroke-[2]" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Order Button */}
      <motion.a
        id="floating-whatsapp-btn"
        href={menuData.restaurantInfo.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Order on WhatsApp"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 260, damping: 20 }}
        className="relative p-4 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-105 transition-transform group"
      >
        {/* Pulsing Backing Circle */}
        <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-25 -z-10" />

        {/* Floating tooltip label */}
        <span className="absolute right-14 bg-zinc-900 border border-zinc-800 text-white font-bold text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          Order via WhatsApp
        </span>

        <MessageSquare size={24} className="fill-white/10 stroke-[2]" />
      </motion.a>

    </div>
  );
}
