"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Beranda", href: "#hero" },
  { label: "Tentang", href: "#about" },
  { label: "Layanan", href: "#services" },
  { label: "Keunggulan", href: "#keunggulan" },
  { label: "Galeri", href: "#gallery" },
  { label: "Kontak", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-enpos-warm/95 backdrop-blur-md shadow-sm border-b border-enpos-green-mist/50"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            onClick={() => handleNav("#hero")}
            className="flex items-center gap-2 group"
          >
            <div className="w-8 h-8 bg-enpos-green rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="text-white text-xs font-bold font-display">E</span>
            </div>
            <span
              className="font-display font-bold text-xl text-enpos-green"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              enpos
            </span>
            <span
              className="text-enpos-earth-light text-xs font-light tracking-widest uppercase hidden sm:block"
              style={{ fontFamily: "var(--font-lato)" }}
            >
              Energi Positif
            </span>
          </button>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNav(link.href)}
                  className="text-sm font-light tracking-wide text-enpos-charcoal/70 hover:text-enpos-green transition-colors duration-200 relative group"
                  style={{ fontFamily: "var(--font-lato)" }}
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-enpos-green group-hover:w-full transition-all duration-300" />
                </button>
              </li>
            ))}
          </ul>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleNav("#contact")}
              className="hidden md:block bg-enpos-green text-white text-sm px-5 py-2 rounded-full hover:bg-enpos-green-light transition-colors duration-200 font-light tracking-wide"
              style={{ fontFamily: "var(--font-lato)" }}
            >
              Kunjungi Kami
            </button>
            <button
              className="md:hidden text-enpos-charcoal"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-enpos-warm pt-20 px-6"
          >
            <ul className="flex flex-col gap-6 mt-8">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <button
                    onClick={() => handleNav(link.href)}
                    className="text-2xl font-display text-enpos-charcoal hover:text-enpos-green transition-colors"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {link.label}
                  </button>
                </motion.li>
              ))}
            </ul>
            <div className="mt-10 border-t border-enpos-green-mist pt-6">
              <p
                className="text-sm text-enpos-charcoal/50 font-light"
                style={{ fontFamily: "var(--font-lato)" }}
              >
                Palmsville Residence, Bandar Lampung
              </p>
              <p className="text-sm text-enpos-green mt-1" style={{ fontFamily: "var(--font-lato)" }}>
                089505329032
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
