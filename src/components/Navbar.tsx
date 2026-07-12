"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Scrolled past threshold
      if (currentScrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Hide / show navbar based on scroll direction
      if (currentScrollY > lastScrollY && currentScrollY > 150) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const navItems = [
    { label: "Selected Works", href: "#exhibition" },
    { label: "Manifesto", href: "#manifesto" },
    { label: "Community", href: "#community" },
    { label: "Forensic Artistry", href: "#forensics" },
    { label: "Press", href: "#press" },
    { label: "Contact", href: "#contact" }
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ 
          y: isVisible ? 0 : -100,
          backgroundColor: isScrolled ? "rgba(8, 8, 8, 0.85)" : "rgba(8, 8, 8, 0)",
          backdropFilter: isScrolled ? "blur(12px)" : "blur(0px)",
          borderBottom: isScrolled ? "1px solid rgba(197, 168, 128, 0.1)" : "1px solid rgba(197, 168, 128, 0)",
        }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 w-full z-40 px-6 py-4 md:px-12 flex justify-between items-center transition-all duration-300"
      >
        {/* Logo / Title */}
        <a href="#" className="flex items-center space-x-2" data-cursor="link">
          <span className="font-serif text-lg tracking-[0.2em] uppercase text-ivory flex flex-col">
            VICTORIA RENEE
            <span className="text-[8px] font-sans tracking-[0.3em] text-gold text-right">PRODUCTIONS</span>
          </span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex space-x-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-xs uppercase tracking-[0.15em] text-ivory/80 hover:text-gold transition-colors duration-300 relative py-1 group"
              data-cursor="link"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="md:hidden text-ivory hover:text-gold transition-colors duration-300"
          aria-label="Toggle Menu"
          data-cursor="link"
        >
          <Menu size={20} />
        </button>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-pitch/98 z-50 flex flex-col justify-center px-8 md:hidden"
          >
            {/* Close button */}
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-6 right-6 text-ivory hover:text-gold transition-colors duration-300"
              aria-label="Close Menu"
            >
              <X size={24} />
            </button>

            {/* Logo */}
            <div className="absolute top-6 left-6">
              <span className="font-serif text-lg tracking-[0.2em] uppercase text-ivory flex flex-col">
                VICTORIA RENEE
                <span className="text-[8px] font-sans tracking-[0.3em] text-gold text-right">PRODUCTIONS</span>
              </span>
            </div>

            {/* Links */}
            <nav className="flex flex-col space-y-6">
              {navItems.map((item, idx) => (
                <motion.a
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif text-3xl tracking-[0.1em] text-ivory hover:text-gold transition-colors duration-300"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>

            {/* Footer in mobile drawer */}
            <div className="absolute bottom-12 left-8 right-8 border-t border-gold/10 pt-6">
              <p className="text-[10px] tracking-[0.2em] text-ivory/50 uppercase">WRITER • FILMMAKER • ARTIVIST</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
