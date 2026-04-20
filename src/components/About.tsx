"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const missions = [
  "Menyajikan makanan dan minuman sehat",
  "Menyediakan layanan Kesehatan mental",
  "Membangun ruang kerja yang inspiratif",
  "Membangun ruang bicara yang terbuka",
  "Membangun ruang belajar yang kreatif",
  "Membuka ruang kerja inklusi",
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 md:py-32 bg-enpos-warm overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section label */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-6"
        >
          <div className="w-8 h-px bg-enpos-green" />
          <span
            className="text-enpos-green text-xs tracking-widest uppercase"
            style={{ fontFamily: "var(--font-lato)" }}
          >
            Tentang Kami
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left: Main story */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl md:text-5xl leading-tight mb-8"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Lebih dari sekadar{" "}
              <em className="text-enpos-green">tempat ngopi</em>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-enpos-charcoal/70 leading-relaxed mb-6 font-light"
              style={{ fontFamily: "var(--font-lato)" }}
            >
              Café Energi Positif (ENPOS) adalah usaha yang bergerak di bidang penjualan makanan dan
              minuman yang didirikan pada <strong className="font-normal text-enpos-green">1 Oktober 2021</strong> di
              Bandar Lampung.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-enpos-charcoal/70 leading-relaxed mb-8 font-light"
              style={{ fontFamily: "var(--font-lato)" }}
            >
              Enpos menyediakan makanan dan minuman herbal serta kopi yang mengusung konsep{" "}
              <strong className="font-semibold text-enpos-earth">garden to table</strong> dan{" "}
              <strong className="font-semibold text-enpos-earth">inclusion working space</strong> — ruang kerja
              inklusi yang memberdayakan pekerja disabilitas dan non-disabilitas secara setara.
            </motion.p>

            {/* Garden to table visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="bg-enpos-green-mist/40 border border-enpos-green/10 rounded-2xl p-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-enpos-green/15 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" fill="#2D6A4F" />
                  </svg>
                </div>
                <div>
                  <p
                    className="font-semibold text-enpos-green text-sm mb-1"
                    style={{ fontFamily: "var(--font-lato)" }}
                  >
                    Konsep Garden to Table
                  </p>
                  <p
                    className="text-enpos-charcoal/60 text-sm leading-relaxed font-light"
                    style={{ fontFamily: "var(--font-lato)" }}
                  >
                    Dari kebun langsung ke meja Anda. Bahan-bahan segar dan organik dipilih langsung
                    untuk memastikan kualitas dan manfaat kesehatan terbaik.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Visi + Misi */}
          <div className="space-y-10">
            {/* Visi */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <div className="absolute -left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-enpos-green to-transparent" />
              <span
                className="text-xs tracking-widest uppercase text-enpos-green/60 block mb-3"
                style={{ fontFamily: "var(--font-lato)" }}
              >
                Visi
              </span>
              <blockquote
                className="text-2xl md:text-3xl font-display leading-snug text-enpos-charcoal"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                <em>
                  "Menjadi rumah belajar memulai gaya hidup sehat fisik dan sehat mental."
                </em>
              </blockquote>
            </motion.div>

            {/* Misi */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.45 }}
            >
              <span
                className="text-xs tracking-widest uppercase text-enpos-green/60 block mb-5"
                style={{ fontFamily: "var(--font-lato)" }}
              >
                Misi
              </span>
              <ul className="space-y-3">
                {missions.map((m, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 15 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.5 + i * 0.08 }}
                    className="flex items-start gap-3"
                  >
                    <span className="w-5 h-5 rounded-full bg-enpos-green-pale/40 text-enpos-green text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-semibold">
                      {i + 1}
                    </span>
                    <span
                      className="text-enpos-charcoal/70 font-light leading-snug"
                      style={{ fontFamily: "var(--font-lato)" }}
                    >
                      {m}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
