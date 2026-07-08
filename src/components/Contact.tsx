import { motion } from "motion/react";
import { MapPin, Phone, MessageSquare, Clock, Map, Compass } from "lucide-react";
import menuData from "../data/menuData.json";

export default function Contact() {
  const info = menuData.restaurantInfo;
  const mapsEmbedUrl = `https://maps.google.com/maps?q=Pizza%20Point,%20Sector-14,%20Guru%20Nanak%20Nagar,%20Jammu&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  return (
    <section id="contact" className="py-24 bg-zinc-950 border-t border-zinc-900 relative overflow-hidden">
      
      {/* Background Ambience Accent */}
      <div className="absolute -bottom-12 -left-12 w-96 h-96 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-red-500 font-mono flex items-center justify-center">
            <Compass size={14} className="mr-1.5" /> Find & Connect
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display text-white mt-2 leading-tight">
            Contact Pizza Point
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-red-600 to-orange-500 rounded-full mt-4 mx-auto" />
          <p className="text-zinc-400 mt-4 text-sm sm:text-base font-light">
            Craving some hot cheesy goodness? Walk into our cozy branch or ping us on WhatsApp for lightning-fast deliveries across Jammu.
          </p>
        </div>

        {/* Contact Info & Maps Embed Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Details Column (5 cols on lg) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            
            {/* Contact Info Cards */}
            <div className="space-y-6">
              
              {/* Address Card */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start space-x-4 p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800/60"
              >
                <div className="p-3 bg-red-950/40 text-red-500 rounded-xl border border-red-900/30">
                  <MapPin size={22} />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-500 font-mono">
                    Restaurant Address
                  </h4>
                  <p className="text-zinc-100 text-sm font-semibold mt-1.5 leading-relaxed font-display">
                    {info.address}
                  </p>
                </div>
              </motion.div>

              {/* Phone / WhatsApp Card */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="flex items-start space-x-4 p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800/60"
              >
                <div className="p-3 bg-orange-950/40 text-orange-500 rounded-xl border border-orange-900/30">
                  <Phone size={22} />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-500 font-mono">
                    WhatsApp Orders & Inquiries
                  </h4>
                  <p className="text-zinc-100 text-base font-extrabold mt-1.5 font-display">
                    {info.whatsappNumber}
                  </p>
                  <a
                    id="contact-whatsapp-btn"
                    href={info.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center text-xs text-orange-500 hover:text-orange-400 font-bold uppercase mt-2"
                  >
                    <MessageSquare size={12} className="mr-1" /> Send WhatsApp Message
                  </a>
                </div>
              </motion.div>

              {/* Working Hours Card */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex items-start space-x-4 p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800/60"
              >
                <div className="p-3 bg-amber-950/40 text-amber-500 rounded-xl border border-amber-900/30">
                  <Clock size={22} />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-500 font-mono">
                    Opening Hours
                  </h4>
                  <div className="text-zinc-300 text-xs sm:text-sm mt-1.5 space-y-1 font-semibold">
                    <p className="flex justify-between space-x-4">
                      <span>Mon - Fri:</span>
                      <span className="text-white">{info.openingHours.weekdays}</span>
                    </p>
                    <p className="flex justify-between space-x-4">
                      <span>Sat - Sun:</span>
                      <span className="text-red-500">{info.openingHours.weekends}</span>
                    </p>
                  </div>
                </div>
              </motion.div>

            </div>

            {/* Direct Dial Banner */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-3xl bg-gradient-to-r from-red-950/40 to-orange-950/20 border border-red-500/10 flex flex-col justify-center items-center text-center"
            >
              <h5 className="text-xs font-bold uppercase tracking-widest text-red-500 font-mono">Express Delivery</h5>
              <p className="text-zinc-300 text-sm font-bold font-display mt-2">
                Fastest hand-tossed pizzas delivered hot to your doorstep!
              </p>
              <a
                id="contact-whatsapp-direct"
                href={info.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center space-x-2 bg-gradient-to-r from-red-600 to-orange-500 text-white font-extrabold text-xs uppercase px-6 py-3 rounded-xl shadow-md shadow-red-600/10 hover:scale-103 transition-all"
              >
                <MessageSquare size={14} />
                <span>Place Order Now</span>
              </a>
            </motion.div>

          </div>

          {/* Interactive Google Map Frame (7 cols on lg) */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-full h-full min-h-[380px] rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-900 shadow-xl relative group glow-orange"
            >
              {/* Corner Map Indicator */}
              <div className="absolute top-4 left-4 z-10 bg-black/80 px-3.5 py-1.5 rounded-full border border-zinc-800 text-xs font-mono text-zinc-300 flex items-center space-x-1.5 shadow-md">
                <Map size={12} className="text-red-500" />
                <span>Guru Nanak Nagar, Jammu</span>
              </div>

              {/* Map IFrame */}
              <iframe
                id="google-maps-embed"
                src={mapsEmbedUrl}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer"
                title="Pizza Point Google Maps Location"
                className="w-full h-full border-0 min-h-[380px] filter saturate-[1.1] brightness-[0.85] contrast-[1.05]"
              />
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
