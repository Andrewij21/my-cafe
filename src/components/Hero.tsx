"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-enpos-warm"
    >
      {/* Background decorative blobs */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-enpos-green-mist/60 rounded-full blob opacity-70" />
      <div
        className="absolute bottom-32 left-0 w-96 h-96 bg-enpos-cream-dark/80 rounded-full blob opacity-60"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="absolute top-1/3 left-1/4 w-48 h-48 bg-enpos-green-pale/20 rounded-full blob"
        style={{ animationDelay: "4s" }}
      />

      {/* Floating botanical illustrations */}
      <div className="absolute top-24 left-8 opacity-20 float-leaf" style={{ animationDelay: "0s" }}>
        <svg width="60" height="80" viewBox="0 0 60 80" fill="none">
          <path d="M30 5 C10 20 5 50 30 75 C55 50 50 20 30 5Z" fill="#2D6A4F" />
          <line x1="30" y1="75" x2="30" y2="5" stroke="#1A3D2B" strokeWidth="1.5" />
          <line x1="30" y1="30" x2="18" y2="22" stroke="#1A3D2B" strokeWidth="1" />
          <line x1="30" y1="40" x2="42" y2="32" stroke="#1A3D2B" strokeWidth="1" />
          <line x1="30" y1="50" x2="20" y2="44" stroke="#1A3D2B" strokeWidth="1" />
        </svg>
      </div>
      <div
        className="absolute top-40 right-16 opacity-15 float-leaf"
        style={{ animationDelay: "1.5s" }}
      >
        <svg width="40" height="55" viewBox="0 0 40 55" fill="none">
          <path d="M20 3 C5 15 3 38 20 52 C37 38 35 15 20 3Z" fill="#40916C" />
          <line x1="20" y1="52" x2="20" y2="3" stroke="#2D6A4F" strokeWidth="1.5" />
        </svg>
      </div>
      <div
        className="absolute bottom-40 right-20 opacity-10 float-leaf"
        style={{ animationDelay: "3s" }}
      >
        <svg width="80" height="50" viewBox="0 0 80 50" fill="none">
          <path d="M5 25 C20 5 60 5 75 25 C60 45 20 45 5 25Z" fill="#74C69D" />
          <line x1="5" y1="25" x2="75" y2="25" stroke="#40916C" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Tagline badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="inline-flex items-center gap-2 bg-enpos-green/10 border border-enpos-green/20 text-enpos-green text-xs tracking-widest uppercase px-4 py-2 rounded-full mb-8"
          style={{ fontFamily: "var(--font-lato)" }}
        >
          <span className="w-1.5 h-1.5 bg-enpos-green rounded-full animate-pulse" />
          Berdiri sejak 1 Oktober 2021 · Bandar Lampung
        </motion.div>

        {/* Script accent */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="text-enpos-earth-light text-2xl md:text-3xl mb-2"
          style={{ fontFamily: "var(--font-dancing)" }}
        >
          Selamat datang di
        </motion.p>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-6xl md:text-8xl lg:text-9xl leading-none mb-6"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          <span className="text-enpos-green">Café</span>
          <br />
          <em className="text-enpos-charcoal">Enpos</em>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75 }}
          className="text-enpos-charcoal/60 text-lg md:text-xl font-light max-w-xl mx-auto leading-relaxed"
          style={{ fontFamily: "var(--font-lato)" }}
        >
          Energi Positif dari alam ke meja Anda. Tempat minum, belajar, tumbuh, dan pulih — bersama.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.95 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
        >
          <button
            onClick={() => document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })}
            className="bg-enpos-green text-white px-8 py-3.5 rounded-full font-light tracking-wide hover:bg-enpos-green-light transition-all duration-300 hover:shadow-lg hover:shadow-enpos-green/25 hover:-translate-y-0.5"
            style={{ fontFamily: "var(--font-lato)" }}
          >
            Lihat Layanan Kami
          </button>
          <button
            onClick={() => document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })}
            className="border border-enpos-charcoal/20 text-enpos-charcoal/70 px-8 py-3.5 rounded-full font-light tracking-wide hover:border-enpos-green hover:text-enpos-green transition-all duration-300"
            style={{ fontFamily: "var(--font-lato)" }}
          >
            Cerita Kami
          </button>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1.2 }}
          className="flex items-center justify-center gap-10 mt-16 pt-10 border-t border-enpos-green-mist/50"
        >
          {[
            { value: "2021", label: "Tahun Berdiri" },
            { value: "2+", label: "Layanan Bisnis" },
            { value: "100%", label: "Produk Sehat" },
            { value: "Inklusi", label: "Ruang Kerja" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p
                className="text-xl md:text-2xl font-bold text-enpos-green"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {stat.value}
              </p>
              <p
                className="text-xs text-enpos-charcoal/50 tracking-wide mt-0.5"
                style={{ fontFamily: "var(--font-lato)" }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToAbout}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1.5, duration: 0.5 },
          y: { repeat: Infinity, duration: 2, ease: "easeInOut" },
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-enpos-charcoal/30 hover:text-enpos-green transition-colors"
        aria-label="Scroll down"
      >
        <ArrowDown size={24} />
      </motion.button>
    </section>
  );
}
