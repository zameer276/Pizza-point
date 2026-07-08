import { motion } from "motion/react";
import { CheckCircle2, ShieldCheck, Flame, Users } from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: <Flame className="text-red-500 stroke-[1.5]" size={28} />,
      title: "Hand-Tossed Everyday",
      desc: "Our dough is freshly kneaded daily with premium flour and slow-proofed for 24 hours to achieve the ultimate airy crust.",
    },
    {
      icon: <CheckCircle2 className="text-orange-500 stroke-[1.5]" size={28} />,
      title: "Fresh Farm Ingredients",
      desc: "We source our crisp bell peppers, handpicked tomatoes, sweet baby corn, and fresh herbs daily from local growers.",
    },
    {
      icon: <ShieldCheck className="text-amber-500 stroke-[1.5]" size={28} />,
      title: "Uncompromising Hygiene",
      desc: "Our kitchens operate with strict food-grade cleanliness and sanitization rules. Your health is our highest priority.",
    },
    {
      icon: <Users className="text-red-500 stroke-[1.5]" size={28} />,
      title: "Customer Satisfaction",
      desc: "Thousands of happy customers across Jammu count on our prompt delivery, friendly staff, and consistent quality.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-zinc-950 border-t border-zinc-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Visual Side (Left on Desktop) */}
          <div className="lg:col-span-5 relative">
            <div className="relative z-10 grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-4"
              >
                <div className="h-64 rounded-3xl overflow-hidden border border-zinc-800 shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=400"
                    alt="Chef prepping pizza dough"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover filter brightness-[0.85] hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="h-44 rounded-3xl overflow-hidden border border-zinc-800 shadow-xl bg-gradient-to-br from-red-950/20 to-orange-900/10 p-6 flex flex-col justify-end">
                  <span className="text-3xl font-extrabold text-red-500 block">100%</span>
                  <span className="text-xs font-mono uppercase tracking-widest text-zinc-400 mt-1">Real Mozzarella</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: -30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-4 pt-8"
              >
                <div className="h-44 rounded-3xl overflow-hidden border border-zinc-800 shadow-xl bg-zinc-900 flex flex-col justify-center p-6 text-center">
                  <span className="text-4xl font-black text-orange-500 block">J&K</span>
                  <span className="text-xs font-bold text-white uppercase mt-1">Jammu-Owned</span>
                </div>
                <div className="h-64 rounded-3xl overflow-hidden border border-zinc-800 shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&q=80&w=400"
                    alt="Fresh baked premium pizza slice"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover filter brightness-[0.85] hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </motion.div>
            </div>

            {/* Glowing Accent Elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-red-600/10 rounded-full blur-3xl z-0" />
          </div>

          {/* Text Side (Right on Desktop) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-red-500 font-mono">
                Our Heritage & Mission
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white mt-2 leading-tight">
                Crafting Extraordinary Pizza For Jammu's Pizza Lovers
              </h2>
              <div className="w-16 h-1 bg-gradient-to-r from-red-600 to-orange-500 rounded-full mt-4" />
              <p className="text-zinc-300 mt-6 text-base leading-relaxed font-sans font-light">
                At <strong className="text-white font-semibold">Pizza Point</strong>, we believe pizza making is an art. From our custom daily-proofed dough to our rich vine-ripened tomato marinara sauce, every single element of our menu represents culinary passion. Located proudly in <strong className="text-white font-semibold">Guru Nanak Nagar, Jammu</strong>, we combine speedy WhatsApp orders with pristine food hygiene to provide the most delectable, hot, and satisfying dine-out and delivery experiences.
              </p>
            </motion.div>

            {/* Feature Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start space-x-4 p-4 rounded-2xl bg-zinc-900/50 border border-zinc-800/60 hover:bg-zinc-900 transition-colors"
                >
                  <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-xl shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider font-display">
                      {item.title}
                    </h3>
                    <p className="text-zinc-400 text-xs mt-1.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
