"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Heart, Sprout, Package, Users } from "lucide-react";

const advantages = [
  {
    icon: Heart,
    title: "Sehat Mental & Fisik",
    desc: "Kami percaya bahwa tubuh dan pikiran yang sehat adalah fondasi kehidupan yang berkualitas. Setiap produk dan layanan kami dirancang untuk mendukung keseimbangan holistik ini.",
  },
  {
    icon: Sprout,
    title: "Peduli Lingkungan",
    desc: "Komitmen kami terhadap lingkungan tercermin dalam setiap aspek operasional — dari sumber bahan baku yang bertanggung jawab hingga pengelolaan limbah yang bijak.",
  },
  {
    icon: Package,
    title: "Produk Organik",
    desc: "Bahan-bahan kami dipilih dengan cermat dari sumber organik terpercaya. Tidak ada kompromi untuk kualitas — hanya yang terbaik untuk kesehatan Anda.",
  },
  {
    icon: Users,
    title: "Fokus Pelanggan",
    desc: "Setiap pengalaman di Café Enpos dirancang dengan sepenuh hati untuk Anda. Kami hadir untuk mendengar, melayani, dan menginspirasi setiap tamu yang datang.",
  },
];

export default function Keunggulan() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="keunggulan" className="py-24 md:py-32 bg-enpos-green relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute border border-white rounded-full"
            style={{
              width: `${40 + i * 25}px`,
              height: `${40 + i * 25}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10" ref={ref}>
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <div className="w-8 h-px bg-white/40" />
            <span
              className="text-white/60 text-xs tracking-widest uppercase"
              style={{ fontFamily: "var(--font-lato)" }}
            >
              Keunggulan
            </span>
            <div className="w-8 h-px bg-white/40" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-5xl text-white leading-tight"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Mengapa memilih <em>Enpos?</em>
          </motion.h2>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {advantages.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-7 text-center group hover:bg-white/15 transition-colors"
              >
                <div className="w-14 h-14 bg-white/15 rounded-full flex items-center justify-center mx-auto mb-5 group-hover:bg-white/25 transition-colors duration-300">
                  <Icon className="text-white" size={24} />
                </div>
                <h3
                  className="text-white font-semibold text-lg mb-3"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-white/60 text-sm leading-relaxed font-light"
                  style={{ fontFamily: "var(--font-lato)" }}
                >
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Marquee strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-16 overflow-hidden border-t border-white/10 pt-10"
        >
          <div className="flex gap-12 marquee-track whitespace-nowrap">
            {Array.from({ length: 2 }).map((_, idx) => (
              <div key={idx} className="flex gap-12 flex-shrink-0">
                {[
                  "Garden to Table",
                  "Produk Organik",
                  "Inklusi Sosial",
                  "Kesehatan Mental",
                  "Kopi Terbaik",
                  "Ramah Lingkungan",
                  "Ruang Positif",
                  "Komunitas Sehat",
                ].map((text) => (
                  <span
                    key={text}
                    className="text-white/30 text-sm tracking-widest uppercase flex items-center gap-4"
                    style={{ fontFamily: "var(--font-lato)" }}
                  >
                    {text}
                    <span className="w-1.5 h-1.5 bg-white/20 rounded-full" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
