"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Coffee, Brain, Leaf } from "lucide-react";

const services = [
  {
    icon: Coffee,
    title: "Café & Kuliner",
    subtitle: "Food & Beverages",
    description:
      "Menu makanan dan minuman herbal berbasis bahan alami segar, kopi pilihan berkualitas tinggi, dan kudapan sehat yang lezat. Semua dibuat dengan cinta dan penuh nutrisi.",
    highlights: ["Minuman Herbal", "Kopi Pilihan", "Makanan Organik", "Garden to Table"],
    color: "bg-enpos-green",
    lightColor: "bg-enpos-green-mist/50",
    accentColor: "text-enpos-green",
  },
  {
    icon: Brain,
    title: "Konsultasi Psikolog",
    subtitle: "Mental Health Service",
    description:
      "Layanan konsultasi psikologi profesional untuk mendukung kesehatan mental Anda. Ruang aman untuk berbicara, didengar, dan bertumbuh secara emosional bersama tenaga ahli.",
    highlights: ["Sesi Konsultasi", "Ruang Aman", "Profesional Bersertifikat", "Terjadwal"],
    color: "bg-enpos-earth",
    lightColor: "bg-amber-50",
    accentColor: "text-enpos-earth",
  },
  {
    icon: Leaf,
    title: "Inclusion Working Space",
    subtitle: "Ruang Kerja Inklusi",
    description:
      "Co-working space inklusif yang terbuka untuk semua — termasuk pekerja disabilitas. Suasana nyaman, produktif, dan penuh inspirasi untuk bekerja dan berkolaborasi.",
    highlights: ["Akses Disabilitas", "Co-Working", "WiFi Cepat", "Atmosfer Inspiratif"],
    color: "bg-enpos-green-light",
    lightColor: "bg-teal-50",
    accentColor: "text-enpos-green-light",
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-24 md:py-32 bg-enpos-cream overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-16" ref={ref}>
          <motion.div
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
              Layanan Kami
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-5xl leading-tight"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Semua yang Anda butuhkan{" "}
            <em className="text-enpos-green">dalam satu atap</em>
          </motion.h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.2 + i * 0.12 }}
                whileHover={{ y: -6, transition: { duration: 0.3 } }}
                className={`${service.lightColor} rounded-2xl p-8 border border-white/60 cursor-default group`}
              >
                <div
                  className={`w-12 h-12 ${service.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="text-white" size={22} />
                </div>

                <span
                  className={`text-xs tracking-widest uppercase ${service.accentColor} font-light`}
                  style={{ fontFamily: "var(--font-lato)" }}
                >
                  {service.subtitle}
                </span>
                <h3
                  className="text-xl font-bold text-enpos-charcoal mt-1 mb-3"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {service.title}
                </h3>
                <p
                  className="text-enpos-charcoal/60 text-sm leading-relaxed font-light mb-6"
                  style={{ fontFamily: "var(--font-lato)" }}
                >
                  {service.description}
                </p>

                <ul className="space-y-2">
                  {service.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2 text-sm text-enpos-charcoal/70"
                      style={{ fontFamily: "var(--font-lato)" }}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${service.color}`} />
                      {h}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
