"use client";

import { motion } from "framer-motion";

const footerLinks = [
  { label: "Tentang", href: "#about" },
  { label: "Layanan", href: "#services" },
  { label: "Keunggulan", href: "#keunggulan" },
  { label: "Galeri", href: "#gallery" },
  { label: "Kontak", href: "#contact" },
];

export default function Footer() {
  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-enpos-charcoal text-white py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-enpos-green rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold" style={{ fontFamily: "var(--font-playfair)" }}>E</span>
              </div>
              <span className="font-display text-xl text-white" style={{ fontFamily: "var(--font-playfair)" }}>
                enpos
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed font-light" style={{ fontFamily: "var(--font-lato)" }}>
              Energi Positif dari alam ke meja Anda. Rumah belajar gaya hidup sehat fisik dan mental di Bandar Lampung.
            </p>
            <div className="flex gap-3 mt-5">
              <a
                href="https://www.instagram.com/enpos_energipositif/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-enpos-green transition-colors duration-200"
                aria-label="Instagram"
              >
                <svg width="15" height="15" fill="white" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <p className="text-white/50 text-xs tracking-widest uppercase mb-5" style={{ fontFamily: "var(--font-lato)" }}>
              Navigasi
            </p>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className="text-white/60 text-sm hover:text-enpos-green-pale transition-colors font-light"
                    style={{ fontFamily: "var(--font-lato)" }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white/50 text-xs tracking-widest uppercase mb-5" style={{ fontFamily: "var(--font-lato)" }}>
              Hubungi Kami
            </p>
            <div className="space-y-3">
              <p className="text-white/60 text-sm font-light leading-relaxed" style={{ fontFamily: "var(--font-lato)" }}>
                Palmsville Residence, Blok AB No,<br />
                Jagabaya III, Bandar Lampung 35122
              </p>
              <a href="https://wa.me/6289505329032" className="text-enpos-green-pale text-sm hover:text-enpos-green-pale/80 transition-colors block" style={{ fontFamily: "var(--font-lato)" }}>
                089505329032
              </a>
              <a href="mailto:café.enpos@btiofficial.co.id" className="text-white/60 text-sm hover:text-enpos-green-pale transition-colors block" style={{ fontFamily: "var(--font-lato)" }}>
                café.enpos@btiofficial.co.id
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs font-light" style={{ fontFamily: "var(--font-lato)" }}>
            © {new Date().getFullYear()} Café Enpos – Energi Positif. Bagian dari PT. Bhakti Terang Indonesia.
          </p>
          <a
            href="https://btiofficial.co.id"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/30 text-xs hover:text-enpos-green-pale transition-colors"
            style={{ fontFamily: "var(--font-lato)" }}
          >
            btiofficial.co.id →
          </a>
        </div>
      </div>
    </footer>
  );
}
