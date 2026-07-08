import React from "react";
import { Pizza, Youtube, MessageSquare, MapPin, Phone, Mail, ArrowUp } from "lucide-react";
import menuData from "../data/menuData.json";

export default function Footer() {
  const info = menuData.restaurantInfo;

  const handleScrollToTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer id="main-footer" className="bg-black border-t border-zinc-900 pt-20 pb-10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-zinc-900">
          
          {/* Brand block (5 cols on lg) */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <a
              id="footer-logo"
              href="#home"
              onClick={(e) => handleLinkClick(e, "#home")}
              className="flex items-center space-x-2 group focus:outline-none mb-6"
            >
              <div className="bg-gradient-to-br from-red-600 to-orange-500 p-2 rounded-xl text-white shadow-md shadow-red-600/20 group-hover:scale-105 transition-transform">
                <Pizza size={22} className="stroke-[2]" />
              </div>
              <span className="text-lg font-black font-display tracking-tight text-white">
                PIZZA<span className="text-red-500">POINT</span>
              </span>
            </a>
            <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed max-w-sm font-light">
              Craving J&K's best pizzas, loaded cheese burst crusts, sizzling burgers, fries, and mouth-watering sides? Pizza Point is your ultimate destination in Jammu for quality taste, hygiene, and super-fast delivery.
            </p>

            {/* Social icons row */}
            <div className="flex items-center space-x-4 mt-6">
              <a
                id="footer-youtube-link"
                href={info.youtubeChannel}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube Channel"
                className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 hover:border-red-500 hover:text-red-500 text-zinc-400 flex items-center justify-center transition-colors focus:outline-none"
              >
                <Youtube size={18} />
              </a>
              <a
                id="footer-whatsapp-link"
                href={info.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp Order"
                className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 hover:border-green-500 hover:text-green-400 text-zinc-400 flex items-center justify-center transition-colors focus:outline-none"
              >
                <MessageSquare size={18} />
              </a>
            </div>
          </div>

          {/* Quick links block (3 cols on lg) */}
          <div className="lg:col-span-3 flex flex-col">
            <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400 font-mono mb-6">
              Quick Navigation
            </h4>
            <ul className="space-y-3.5 text-xs sm:text-sm font-semibold text-zinc-500">
              <li>
                <a href="#home" onClick={(e) => handleLinkClick(e, "#home")} className="hover:text-red-500 transition-colors">Home Base</a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleLinkClick(e, "#about")} className="hover:text-red-500 transition-colors">About Story</a>
              </li>
              <li>
                <a href="#menu" onClick={(e) => handleLinkClick(e, "#menu")} className="hover:text-red-500 transition-colors">Delicious Menu</a>
              </li>
              <li>
                <a href="#why-choose-us" onClick={(e) => handleLinkClick(e, "#why-choose-us")} className="hover:text-red-500 transition-colors">Quality Standards</a>
              </li>
              <li>
                <a href="#gallery" onClick={(e) => handleLinkClick(e, "#gallery")} className="hover:text-red-500 transition-colors">Food Gallery</a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleLinkClick(e, "#contact")} className="hover:text-red-500 transition-colors">Contact Address</a>
              </li>
            </ul>
          </div>

          {/* Contact details block (4 cols on lg) */}
          <div className="lg:col-span-4 flex flex-col">
            <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400 font-mono mb-6">
              Contact & Address
            </h4>
            <ul className="space-y-4 text-xs sm:text-sm text-zinc-500 font-medium">
              <li className="flex items-start">
                <MapPin size={16} className="text-red-500 mr-3 shrink-0 mt-0.5" />
                <span className="leading-relaxed text-zinc-400 font-display">
                  {info.address}
                </span>
              </li>
              <li className="flex items-center">
                <Phone size={16} className="text-orange-500 mr-3 shrink-0" />
                <span className="text-zinc-400">{info.whatsappNumber}</span>
              </li>
              <li className="flex items-center">
                <Mail size={16} className="text-amber-500 mr-3 shrink-0" />
                <span className="text-zinc-400">info@pizzapointjammu.com</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-3 text-xs shrink-0 font-bold uppercase font-mono mt-0.5">HRS:</span>
                <span className="text-zinc-500 leading-relaxed font-light">
                  Weekdays: <strong className="text-zinc-300 font-medium">{info.openingHours.weekdays}</strong><br />
                  Weekends: <strong className="text-red-400 font-medium">{info.openingHours.weekends}</strong>
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright block */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 text-xs text-zinc-600 font-mono text-center sm:text-left gap-4">
          <div>
            <p>© {new Date().getFullYear()} Pizza Point. All rights reserved.</p>
            <p className="mt-1 text-[10px] text-zinc-700">Sector-14, Guru Nanak Nagar, Jammu, J&K.</p>
          </div>
          
          {/* Scroll back to top button */}
          <button
            id="scroll-to-top-footer-btn"
            onClick={handleScrollToTop}
            aria-label="Scroll back to top"
            className="flex items-center space-x-1.5 px-4 py-2 bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 text-zinc-400 hover:text-white rounded-xl transition-all focus:outline-none"
          >
            <span>Back to Top</span>
            <ArrowUp size={12} className="text-red-500" />
          </button>
        </div>

      </div>
    </footer>
  );
}
