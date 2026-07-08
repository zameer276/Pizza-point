import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Maximize2, X, Sparkles, Image as ImageIcon } from "lucide-react";
import { GalleryItem } from "../types";

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: "gal-1",
      title: "Artisanal Woodfired Margherita",
      image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&q=80&w=800",
      category: "pizza"
    },
    {
      id: "gal-2",
      title: "Tandoori Paneer Supreme Slice",
      image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&q=80&w=800",
      category: "pizza"
    },
    {
      id: "gal-3",
      title: "Double-Decker Brioche Burger",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800",
      category: "burger"
    },
    {
      id: "gal-4",
      title: "Crispy Golden Peri-Peri Fries",
      image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800",
      category: "fries"
    },
    {
      id: "gal-5",
      title: "Chilled Lime & Fresh Mint Mojito",
      image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800",
      category: "beverage"
    },
    {
      id: "gal-6",
      title: "Warm Cozy Dining Ambiance",
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800",
      category: "interior"
    },
    {
      id: "gal-7",
      title: "Smiling Friends Sharing Pizza",
      image: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=800",
      category: "customer"
    },
    {
      id: "gal-8",
      title: "Authentic Sizzling Brownie Plate",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=800",
      category: "fries"
    }
  ];

  const categories = [
    { key: "all", name: "Show All" },
    { key: "pizza", name: "Pizzas" },
    { key: "burger", name: "Burgers" },
    { key: "fries", name: "Sides" },
    { key: "beverage", name: "Drinks" },
    { key: "interior", name: "Ambiance" },
    { key: "customer", name: "Our Family" }
  ];

  const filteredItems = galleryItems.filter((item) => {
    if (activeCategory === "all") return true;
    return item.category === activeCategory;
  });

  return (
    <section id="gallery" className="py-24 bg-zinc-950 border-t border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-red-500 font-mono flex items-center justify-center">
            <ImageIcon size={14} className="mr-1.5" /> Moments of Taste
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display text-white mt-2 leading-tight">
            Our Food & Happy Vibes
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-red-600 to-orange-500 rounded-full mt-4 mx-auto" />
          <p className="text-zinc-400 mt-4 text-sm sm:text-base font-light">
            Take a visual tour! Experience our fresh products, beautiful kitchen prep, cozy warm interior, and happy families sharing love over pizza.
          </p>
        </div>

        {/* Gallery Categories Tabs */}
        <div id="gallery-tabs" className="flex items-center justify-center overflow-x-auto pb-4 mb-12 scrollbar-none space-x-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          {categories.map((cat) => (
            <button
              key={cat.key}
              id={`gal-tab-${cat.key}`}
              onClick={() => setActiveCategory(cat.key)}
              className={`whitespace-nowrap px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all focus:outline-none focus:ring-2 focus:ring-red-500/35 ${
                activeCategory === cat.key
                  ? "bg-red-600 text-white shadow-md shadow-red-600/25"
                  : "bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Gallery Masonry / Bento Grid */}
        <motion.div
          layout
          id="gallery-grid"
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                id={`gallery-item-${item.id}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedImage(item)}
                className="group relative h-72 rounded-3xl overflow-hidden border border-zinc-900 shadow-lg cursor-pointer bg-zinc-900"
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-[0.85] group-hover:brightness-[0.95]"
                />

                {/* Grid Overlay with Slide-Up Transition */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6" />

                {/* Overlay Text Details */}
                <div className="absolute inset-x-6 bottom-6 z-10 translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] font-bold text-red-500 uppercase tracking-widest font-mono">
                      {item.category}
                    </span>
                    <h4 className="text-sm font-bold text-white font-display mt-0.5">
                      {item.title}
                    </h4>
                  </div>
                  <div className="p-2.5 bg-red-600/20 border border-red-500/30 rounded-xl text-red-500">
                    <Maximize2 size={16} />
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Modal Lightbox Overlay */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              id="gallery-lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/98 backdrop-blur-xl flex items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
            >
              <button
                id="lightbox-close-btn"
                className="absolute top-6 right-6 p-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-full text-zinc-400 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-red-500"
                onClick={() => setSelectedImage(null)}
              >
                <X size={24} />
              </button>

              <motion.div
                id="lightbox-image-container"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="max-w-4xl w-full flex flex-col items-center"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl max-h-[70vh]">
                  <img
                    src={selectedImage.image}
                    alt={selectedImage.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto max-h-[70vh] object-contain"
                  />
                </div>
                <div className="text-center mt-6">
                  <span className="text-xs font-bold text-red-500 uppercase tracking-widest font-mono">
                    {selectedImage.category}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white font-display mt-1">
                    {selectedImage.title}
                  </h3>
                  <p className="text-zinc-500 text-xs mt-1.5 font-mono">
                    📍 Freshly Prepared at Pizza Point Jammu
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
