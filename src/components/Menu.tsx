import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Flame, Star, MessageSquare, Clock, Filter, Sparkles, Check, HelpCircle } from "lucide-react";
import menuData from "../data/menuData.json";
import { MenuItem } from "../types";

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Veg Pizza");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [vegFilter, setVegFilter] = useState<"all" | "veg" | "nonveg">("all");

  const categories = menuData.categories;
  const items = menuData.items as MenuItem[];

  // Filter items in real-time based on selected category, search query, and veg/non-veg toggle
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesCategory = item.category === selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      let matchesVeg = true;
      if (vegFilter === "veg") matchesVeg = item.isVeg;
      if (vegFilter === "nonveg") matchesVeg = !item.isVeg;

      return matchesCategory && matchesSearch && matchesVeg;
    });
  }, [items, selectedCategory, searchQuery, vegFilter]);

  // Generate customized WhatsApp text for a specific menu item order
  const getWhatsAppOrderLink = (item: MenuItem) => {
    const text = encodeURIComponent(
      `Hi Pizza Point! I would like to order:\n\n` +
      `🍕 Item: ${item.name}\n` +
      `🏷️ Category: ${item.category}\n` +
      `💰 Price: ₹${item.price}\n\n` +
      `Please confirm my order and share the payment options.`
    );
    return `https://wa.me/917006802515?text=${text}`;
  };

  return (
    <section id="menu" className="py-24 bg-black border-t border-zinc-900 relative">
      {/* Background Ambience Glows */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-orange-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-red-500 font-mono">
            Explore Our Menu
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display text-white mt-2 leading-tight">
            Handcrafted Delectables
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-red-600 to-orange-500 rounded-full mt-4 mx-auto" />
          <p className="text-zinc-400 mt-4 text-sm sm:text-base font-light">
            Browse through our wide selection of freshly baked pizzas, golden sides, crisp burgers, creamy pasta, refreshing mocktails, and decadent desserts.
          </p>
        </div>

        {/* Search & Filter Controls Grid */}
        <div id="menu-controls" className="glass-panel border border-zinc-800/80 p-6 rounded-3xl mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Search Box */}
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
            <input
              id="menu-search-input"
              type="text"
              placeholder="Search for your favorite pizza, burger..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-zinc-900/60 hover:bg-zinc-900 border border-zinc-800/60 focus:border-red-500 rounded-2xl text-white text-sm focus:outline-none focus:ring-1 focus:ring-red-500 transition-all placeholder:text-zinc-500"
            />
          </div>

          {/* Veg/Non-Veg Filter Buttons */}
          <div id="veg-toggle-filters" className="flex bg-zinc-950 p-1.5 rounded-2xl border border-zinc-900 w-full md:w-auto">
            <button
              id="filter-all"
              onClick={() => setVegFilter("all")}
              className={`flex-1 md:flex-initial px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all focus:outline-none ${
                vegFilter === "all"
                  ? "bg-zinc-900 text-white shadow-inner"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              All Items
            </button>
            <button
              id="filter-veg"
              onClick={() => setVegFilter("veg")}
              className={`flex-1 md:flex-initial flex items-center justify-center space-x-1 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all focus:outline-none ${
                vegFilter === "veg"
                  ? "bg-green-950/40 text-green-400 border border-green-900/40 shadow-inner"
                  : "text-zinc-500 hover:text-green-500"
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-green-500 mr-1 animate-pulse" />
              <span>Veg Only</span>
            </button>
            <button
              id="filter-nonveg"
              onClick={() => setVegFilter("nonveg")}
              className={`flex-1 md:flex-initial flex items-center justify-center space-x-1 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all focus:outline-none ${
                vegFilter === "nonveg"
                  ? "bg-red-950/40 text-red-400 border border-red-900/40 shadow-inner"
                  : "text-zinc-500 hover:text-red-500"
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-red-500 mr-1 animate-pulse" />
              <span>Non-Veg Only</span>
            </button>
          </div>

        </div>

        {/* Categories Tab Bar */}
        <div id="category-tabs-container" className="flex items-center overflow-x-auto pb-4 mb-12 scrollbar-none space-x-3 -mx-4 px-4 sm:mx-0 sm:px-0">
          {categories.map((category) => (
            <button
              key={category}
              id={`tab-${category.toLowerCase().replace(" ", "-")}`}
              onClick={() => {
                setSelectedCategory(category);
                setSearchQuery(""); // Reset search query when category changes
              }}
              className={`whitespace-nowrap px-6 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all focus:outline-none focus:ring-2 focus:ring-red-500/30 ${
                selectedCategory === category
                  ? "active-tab"
                  : "bg-zinc-900/40 text-zinc-400 hover:text-white border border-zinc-800/80"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Cards Grid */}
        <motion.div
          layout
          id="menu-items-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                id={`menu-card-${item.id}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35 }}
                className="glass-panel glass-panel-hover flex flex-col h-full rounded-3xl overflow-hidden shadow-xl"
              >
                {/* Image Container with Badges */}
                <div className="h-48 overflow-hidden relative group">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500 filter brightness-[0.9]"
                  />

                  {/* Gradient Overlay for card images */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-100" />

                  {/* Veg/Non-Veg Corner Badge */}
                  <div className="absolute top-4 left-4 z-10 flex items-center space-x-2">
                    <span
                      className={`inline-flex items-center justify-center p-1.5 rounded-lg border shadow-md backdrop-blur-md ${
                        item.isVeg
                          ? "bg-green-950/80 text-green-400 border-green-500/30"
                          : "bg-red-950/80 text-red-400 border-red-500/30"
                      }`}
                    >
                      <span className={`w-2.5 h-2.5 rounded-full ${item.isVeg ? "bg-green-500" : "bg-red-500"}`} />
                    </span>

                    {/* Best Seller or Spicy Badge */}
                    {item.isBestSeller && (
                      <span className="bg-amber-500 text-black font-extrabold text-[9px] uppercase tracking-wider px-2.5 py-1.5 rounded-lg flex items-center shadow-md">
                        <Star size={10} className="fill-black mr-1" />
                        Best Seller
                      </span>
                    )}

                    {item.isSpicy && (
                      <span className="bg-red-600 text-white font-extrabold text-[9px] uppercase tracking-wider px-2.5 py-1.5 rounded-lg flex items-center shadow-md">
                        <Flame size={10} className="fill-white mr-1" />
                        Spicy
                      </span>
                    )}
                  </div>

                  {/* Preparation Time Bottom Badge */}
                  <div className="absolute bottom-3 right-4 z-10 flex items-center text-zinc-300 text-xs bg-black/75 px-3 py-1 rounded-full border border-zinc-800/60">
                    <Clock size={12} className="text-red-500 mr-1" />
                    <span>{item.prepTime}</span>
                  </div>
                </div>

                {/* Content Details Area */}
                <div className="p-5 flex flex-col flex-grow">
                  <div className="flex items-start justify-between">
                    <h3 className="text-base font-bold text-white font-display tracking-tight group-hover:text-red-500 transition-colors">
                      {item.name}
                    </h3>
                  </div>

                  <p className="text-zinc-400 text-xs mt-2.5 font-sans leading-relaxed flex-grow">
                    {item.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-zinc-900 flex items-center justify-between">
                    {/* Price Tag */}
                    <div className="flex flex-col">
                      <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Price</span>
                      <span className="text-xl font-extrabold text-white">
                        ₹{item.price}
                      </span>
                    </div>

                    {/* WhatsApp CTA */}
                    <a
                      id={`order-btn-${item.id}`}
                      href={getWhatsAppOrderLink(item)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center space-x-1.5 bg-zinc-900 border border-zinc-800 hover:border-red-500 hover:bg-red-600 hover:text-white text-zinc-300 text-xs font-bold uppercase px-4 py-2.5 rounded-xl transition-all"
                    >
                      <MessageSquare size={13} />
                      <span>Order</span>
                    </a>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>

          {/* Empty Search Result Fallback */}
          {filteredItems.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full py-16 text-center"
            >
              <div className="inline-flex p-4 bg-zinc-900 rounded-full text-zinc-500 border border-zinc-800 mb-4">
                <HelpCircle size={32} />
              </div>
              <h3 className="text-lg font-bold text-white font-display">No Delicious Items Found</h3>
              <p className="text-zinc-500 text-sm mt-1 max-w-sm mx-auto">
                We couldn't find any items matching "{searchQuery}" in this category. Try checking another category or spelling!
              </p>
            </motion.div>
          )}
        </motion.div>

      </div>
    </section>
  );
}
