import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Pizza, Menu, X, Youtube, MessageSquare } from "lucide-react";
import menuData from "../data/menuData.json";

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Menu", href: "#menu" },
    { name: "Why Us", href: "#why-choose-us" },
    { name: "Videos", href: "#videos" },
    { name: "Gallery", href: "#gallery" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#contact" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // height of sticky navbar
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
    <>
      <nav
        id="navbar-sticky"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-black/90 backdrop-blur-md border-b border-zinc-800/80 shadow-lg py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              id="nav-logo"
              href="#home"
              onClick={(e) => handleLinkClick(e, "#home")}
              className="flex items-center space-x-2 group focus:outline-none"
            >
              <div className="bg-gradient-to-br from-red-600 to-orange-500 p-2 rounded-xl text-white shadow-md shadow-red-600/20 group-hover:scale-105 transition-transform">
                <Pizza size={24} className="stroke-[2]" />
              </div>
              <span className="text-xl font-black font-display tracking-tight bg-gradient-to-r from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
                PIZZA<span className="text-red-500">POINT</span>
              </span>
            </a>

            {/* Desktop Navigation Links */}
            <div id="desktop-nav-links" className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  id={`nav-link-${link.name.toLowerCase().replace(" ", "-")}`}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`text-sm font-semibold tracking-wide uppercase transition-colors relative py-1 focus:outline-none ${
                    activeSection === link.href.substring(1)
                      ? "text-red-500"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {link.name}
                  {activeSection === link.href.substring(1) && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-red-600 to-orange-500"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              ))}
            </div>

            {/* Actions & Socials (Desktop) */}
            <div id="desktop-actions" className="hidden lg:flex items-center space-x-4">
              {/* YouTube Link */}
              <a
                id="nav-youtube-desktop"
                href={menuData.restaurantInfo.youtubeChannel}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube Channel"
                className="text-zinc-400 hover:text-red-500 p-2 rounded-full hover:bg-zinc-900 transition-all focus:outline-none focus:ring-2 focus:ring-red-500/50"
              >
                <Youtube size={20} />
              </a>

              {/* WhatsApp Call to Action */}
              <a
                id="nav-whatsapp-cta-desktop"
                href={menuData.restaurantInfo.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-2 bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold text-sm uppercase px-5 py-2.5 rounded-full shadow-lg shadow-red-600/20 hover:shadow-red-600/40 hover:scale-102 transition-all focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                <MessageSquare size={16} className="fill-white/10" />
                <span>Order Now</span>
              </a>
            </div>

            {/* Mobile Menu Buttons */}
            <div id="mobile-controls" className="flex items-center space-x-3 lg:hidden">
              <a
                id="nav-youtube-mobile"
                href={menuData.restaurantInfo.youtubeChannel}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube Channel"
                className="text-zinc-400 hover:text-red-500 p-2 rounded-full hover:bg-zinc-900 transition-colors"
              >
                <Youtube size={20} />
              </a>

              <button
                id="hamburger-btn"
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                aria-label="Toggle Menu"
                className="text-zinc-400 hover:text-white p-2 rounded-full hover:bg-zinc-900 transition-colors focus:outline-none"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-drawer-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 bg-black/95 backdrop-blur-lg flex flex-col justify-center px-6 lg:hidden"
          >
            <div id="mobile-nav-menu" className="flex flex-col space-y-6 text-center">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <a
                    id={`mobile-nav-link-${link.name.toLowerCase().replace(" ", "-")}`}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`text-2xl font-bold font-display uppercase tracking-wider ${
                      activeSection === link.href.substring(1)
                        ? "text-red-500"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {link.name}
                  </a>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: navLinks.length * 0.05 }}
                className="pt-8 flex flex-col items-center space-y-4"
              >
                <a
                  id="mobile-nav-whatsapp-cta"
                  href={menuData.restaurantInfo.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center space-x-2 bg-gradient-to-r from-red-600 to-orange-500 text-white font-extrabold text-base uppercase px-8 py-4 rounded-full shadow-xl shadow-red-600/30 w-full max-w-xs justify-center"
                >
                  <MessageSquare size={18} />
                  <span>WhatsApp Orders</span>
                </a>
                <p className="text-zinc-500 text-xs font-mono">
                  📍 Sector-14, Guru Nanak Nagar, Jammu
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
