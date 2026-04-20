"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

// Using placeholder images from Unsplash (cafe/herbal themed)
const galleryItems = [
  {
    url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
    alt: "Kopi herbal Café Enpos",
    label: "Kopi & Minuman",
    span: "col-span-2",
  },
  {
    url: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&q=80",
    alt: "Suasana café inklusi",
    label: "Ruang Kerja Inklusi",
    span: "col-span-1",
  },
  {
    url: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80",
    alt: "Makanan herbal organik",
    label: "Menu Organik",
    span: "col-span-1",
  },
  {
    url: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=600&q=80",
    alt: "Atmosfer café",
    label: "Atmosfer Nyaman",
    span: "col-span-1",
  },
  {
    url: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&q=80",
    alt: "Minuman segar herbal",
    label: "Minuman Segar",
    span: "col-span-2",
  },
];

export default function Gallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="gallery" className="py-24 md:py-32 bg-enpos-warm overflow-hidden">
      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="w-8 h-px bg-enpos-green" />
              <span
                className="text-enpos-green text-xs tracking-widest uppercase"
                style={{ fontFamily: "var(--font-lato)" }}
              >
                Galeri
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl md:text-5xl leading-tight"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Sekilas <em className="text-enpos-green">Enpos</em>
            </motion.h2>
          </div>
          <motion.a
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            href="https://www.instagram.com/enpos_energipositif/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-enpos-green border border-enpos-green/30 px-5 py-2.5 rounded-full text-sm hover:bg-enpos-green hover:text-white transition-all duration-300 self-start md:self-auto"
            style={{ fontFamily: "var(--font-lato)" }}
          >
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            Lihat Instagram
          </motion.a>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-3 gap-4 auto-rows-[200px]">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.alt}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.1 }}
              className={`relative overflow-hidden rounded-2xl group cursor-pointer ${item.span}`}
            >
              <img
                src={item.url}
                alt={item.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-5">
                <span
                  className="text-white text-sm font-light tracking-wide"
                  style={{ fontFamily: "var(--font-lato)" }}
                >
                  {item.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
