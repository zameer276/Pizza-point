import { motion } from "motion/react";
import { Leaf, Zap, Sparkles, Tag, Heart, Handshake } from "lucide-react";

export default function WhyChooseUs() {
  const points = [
    {
      icon: <Leaf className="text-green-500" size={32} />,
      title: "Fresh Ingredients",
      desc: "We strictly source handpicked fresh farm veggies, slow-cooked savory sauces, and pristine organic cheese daily.",
      bgAccent: "group-hover:border-green-500/20"
    },
    {
      icon: <Zap className="text-orange-500" size={32} />,
      title: "Fast Delivery",
      desc: "Our delivery dispatch riders zoom straight to your doorstep across Jammu, ensuring your orders land hot and bubbling.",
      bgAccent: "group-hover:border-orange-500/20"
    },
    {
      icon: <Sparkles className="text-amber-500" size={32} />,
      title: "Hygienic Kitchen",
      desc: "Our chefs wear medical gloves, masks, and prepare every dish under strict food-safety and sterilization protocols.",
      bgAccent: "group-hover:border-amber-500/20"
    },
    {
      icon: <Tag className="text-red-500" size={32} />,
      title: "Affordable Prices",
      desc: "We believe amazing food shouldn't cost a fortune. Experience world-class Italian-fusion flavors at sweet rates.",
      bgAccent: "group-hover:border-red-500/20"
    },
    {
      icon: <Heart className="text-rose-500" size={32} />,
      title: "Great Taste",
      desc: "Our unique seasoning blend and classic hand-stretched base deliver a spectacular, addictive flavor explosion in every bite.",
      bgAccent: "group-hover:border-rose-500/20"
    },
    {
      icon: <Handshake className="text-blue-500" size={32} />,
      title: "Friendly Service",
      desc: "Whether dining in or ordering from home, our team provides super warm, prompt, and highly responsive support.",
      bgAccent: "group-hover:border-blue-500/20"
    }
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-zinc-950 border-t border-zinc-900 relative overflow-hidden">
      
      {/* Background visual graphics */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-red-500 font-mono">
            Our Quality Standards
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display text-white mt-2 leading-tight">
            Why Choose Pizza Point?
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-red-600 to-orange-500 rounded-full mt-4 mx-auto" />
          <p className="text-zinc-400 mt-4 text-sm sm:text-base font-light">
            We are dedicated to offering J&K's best dining experience, setting high bars in taste, safety, pricing, and prompt delivery.
          </p>
        </div>

        {/* Highlight Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {points.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group glass-panel p-8 rounded-3xl relative overflow-hidden flex flex-col items-start transition-all duration-300 border border-zinc-800/60 hover:bg-zinc-900/90 hover:border-red-500/20 hover:scale-101`}
            >
              {/* Highlight Glow Accent */}
              <div className="absolute -right-12 -bottom-12 w-32 h-32 bg-red-500/5 rounded-full blur-2xl group-hover:bg-red-500/10 transition-all duration-300" />

              {/* Icon Bubble */}
              <div className="p-4 bg-zinc-900/80 border border-zinc-800 rounded-2xl mb-6 group-hover:scale-105 transition-transform duration-300 shadow-md">
                {point.icon}
              </div>

              {/* Text details */}
              <h3 className="text-lg font-bold text-white font-display uppercase tracking-wide">
                {point.title}
              </h3>
              
              <p className="text-zinc-400 text-xs sm:text-sm mt-3 leading-relaxed font-sans font-light">
                {point.desc}
              </p>

              {/* Small bottom line marker */}
              <div className="w-8 h-1 bg-gradient-to-r from-red-500 to-orange-500 rounded-full mt-6 opacity-0 group-hover:opacity-100 group-hover:w-16 transition-all duration-300" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
