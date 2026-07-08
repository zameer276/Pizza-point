import React from "react";
import { motion } from "motion/react";
import { MessageSquare, ArrowRight, Star, Clock, Heart } from "lucide-react";
import menuData from "../data/menuData.json";

export default function Hero() {
  const scrollToMenu = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const element = document.querySelector("#menu");
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-zinc-950 pt-20"
    >
      {/* Background Hero Image with Slow Zoom Animation & Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1.0, opacity: 0.35 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=1920"
          alt="Appetizing Gourmet Pizza Background"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center filter saturate-[1.2] brightness-[0.75]"
        />
        {/* Radial Vignette & Linear Dark Gradients for Maximum Typographic Contrast */}
        <div className="absolute inset-0 bg-radial-at-c from-transparent via-black/40 to-black/90" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black" />
      </div>

      {/* Hero Content Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 md:py-24 text-center lg:text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Copy Area */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            
            {/* Rating / Quality Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-red-500/10 border border-red-500/20 px-4 py-1.5 rounded-full mb-6"
            >
              <span className="flex items-center text-orange-400">
                <Star size={14} className="fill-current mr-1" />
                <span className="text-xs font-black">4.9 Star Rated</span>
              </span>
              <span className="w-1 h-1 bg-zinc-600 rounded-full" />
              <span className="text-zinc-300 text-xs font-semibold">Jammu's Favorite Pizza Spot</span>
            </motion.div>

            {/* Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold font-display tracking-tight text-white leading-none"
            >
              Fresh, Hot & <br />
              <span className="bg-gradient-to-r from-red-500 via-orange-500 to-amber-500 bg-clip-text text-transparent">
                Delicious Pizza
              </span>{" "}<br className="hidden md:inline" />
              Delivered Fast
            </motion.h2>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.7 }}
              className="mt-6 text-zinc-300 text-base sm:text-lg md:text-xl max-w-2xl font-sans font-light leading-relaxed"
            >
              Savor premium handcrafted pizzas loaded with local fresh ingredients, melt-in-your-mouth liquid mozzarella cheese, and our secret recipe tangy marinara sauce. Freshly baked in Jammu!
            </motion.p>

            {/* Call To Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.7 }}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full sm:w-auto"
            >
              {/* Primary WhatsApp Button */}
              <a
                id="hero-whatsapp-order"
                href={menuData.restaurantInfo.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto flex items-center justify-center space-x-3 bg-gradient-to-r from-red-600 to-orange-500 text-white font-extrabold text-base uppercase px-8 py-4 rounded-full shadow-lg shadow-red-600/30 hover:shadow-red-600/50 hover:scale-103 transition-all"
              >
                <MessageSquare size={18} className="fill-white/10" />
                <span>Order on WhatsApp</span>
              </a>

              {/* Secondary View Menu Button */}
              <button
                id="hero-view-menu"
                onClick={scrollToMenu}
                className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-white font-bold text-base uppercase px-8 py-4 rounded-full transition-all focus:outline-none"
              >
                <span>View Menu</span>
                <ArrowRight size={18} className="text-red-500" />
              </button>
            </motion.div>

            {/* Micro Badges / Highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="mt-12 grid grid-cols-3 gap-6 pt-8 border-t border-zinc-900 w-full max-w-lg"
            >
              <div className="flex flex-col items-center lg:items-start">
                <div className="flex items-center text-red-500 mb-1">
                  <Heart size={16} className="fill-current mr-1" />
                  <span className="text-sm font-extrabold text-white">100% Fresh</span>
                </div>
                <p className="text-zinc-500 text-xs">Hand-tossed dough</p>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <div className="flex items-center text-orange-500 mb-1">
                  <Clock size={16} className="mr-1" />
                  <span className="text-sm font-extrabold text-white">Super Fast</span>
                </div>
                <p className="text-zinc-500 text-xs">Served hot & sizzling</p>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <div className="flex items-center text-amber-500 mb-1">
                  <Star size={16} className="fill-current mr-1" />
                  <span className="text-sm font-extrabold text-white">Affordable</span>
                </div>
                <p className="text-zinc-500 text-xs">Premium taste, best rates</p>
              </div>
            </motion.div>

          </div>

          {/* Floating Hero Pizza Feature Graphic (Right-hand on Desktop) */}
          <div className="lg:col-span-5 hidden lg:flex justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -20 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: 0.6, duration: 1.0, type: "spring" }}
              className="relative w-[380px] h-[380px] xl:w-[440px] xl:h-[440px]"
            >
              {/* Circular Glow Effect Behind Pizza */}
              <div className="absolute inset-0 bg-gradient-to-tr from-red-600 to-orange-500 rounded-full blur-3xl opacity-30 animate-pulse-slow" />
              
              {/* Rotating Pizza Asset Container */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
                className="w-full h-full relative z-10 drop-shadow-[0_20px_40px_rgba(239,68,68,0.35)]"
              >
                <img
                  src="https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&q=80&w=800"
                  alt="Feature Paneer Pizza"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-full border-4 border-zinc-900 shadow-inner"
                />
              </motion.div>

              {/* Float Badge 1 */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute top-4 -left-4 z-20 glass-panel border border-zinc-800 px-4 py-2.5 rounded-2xl flex items-center space-x-2 shadow-xl"
              >
                <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping" />
                <span className="text-xs font-bold text-zinc-100 uppercase font-mono">100% Hygienic</span>
              </motion.div>

              {/* Float Badge 2 */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
                className="absolute bottom-6 -right-2 z-20 bg-gradient-to-r from-red-600 to-orange-500 px-4 py-3 rounded-2xl flex flex-col shadow-xl"
              >
                <span className="text-[10px] font-bold text-zinc-100/80 uppercase font-mono tracking-widest">Sizzling Hot</span>
                <span className="text-sm font-extrabold text-white">Cheese Burst</span>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
