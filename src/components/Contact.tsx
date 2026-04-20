"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone, Mail, Instagram, Clock, ExternalLink } from "lucide-react";

const contactItems = [
  {
    icon: MapPin,
    label: "Alamat",
    value: "Palmsville Residence, Blok AB No, RT.1/RW.2, Jagabaya III, Bandar Lampung 35122",
    link: "https://maps.google.com/?q=Palmsville+Residence+Bandar+Lampung",
  },
  {
    icon: Phone,
    label: "Telepon / WhatsApp",
    value: "089505329032",
    link: "https://wa.me/6289505329032",
  },
  {
    icon: Mail,
    label: "Email",
    value: "café.enpos@btiofficial.co.id",
    link: "mailto:café.enpos@btiofficial.co.id",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@enpos_energipositif",
    link: "https://www.instagram.com/enpos_energipositif/",
  },
  {
    icon: Clock,
    label: "Jam Operasional",
    value: "Senin – Minggu · Hubungi kami untuk info lebih lanjut",
    link: null,
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-24 md:py-32 bg-enpos-cream-dark overflow-hidden">
      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left */}
          <div>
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
                Kontak & Lokasi
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl md:text-5xl leading-tight mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Ayo{" "}
              <em className="text-enpos-green">berkunjung</em>{" "}
              ke Enpos
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-enpos-charcoal/60 leading-relaxed font-light mb-10"
              style={{ fontFamily: "var(--font-lato)" }}
            >
              Kami selalu senang menyambut Anda di Café Enpos. Datang, nikmati suasana, rasakan
              energi positif, dan jadikan ini tempat favorit Anda untuk berkarya dan pulih.
            </motion.p>

            {/* Contact list */}
            <ul className="space-y-5">
              {contactItems.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                  >
                    {item.link ? (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-4 group"
                      >
                        <div className="w-10 h-10 bg-enpos-green/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-enpos-green/20 transition-colors">
                          <Icon size={16} className="text-enpos-green" />
                        </div>
                        <div>
                          <span
                            className="text-xs text-enpos-charcoal/40 block mb-0.5 tracking-wide"
                            style={{ fontFamily: "var(--font-lato)" }}
                          >
                            {item.label}
                          </span>
                          <span
                            className="text-enpos-charcoal/80 text-sm group-hover:text-enpos-green transition-colors flex items-center gap-1"
                            style={{ fontFamily: "var(--font-lato)" }}
                          >
                            {item.value}
                            <ExternalLink size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                          </span>
                        </div>
                      </a>
                    ) : (
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-enpos-green/10 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Icon size={16} className="text-enpos-green" />
                        </div>
                        <div>
                          <span
                            className="text-xs text-enpos-charcoal/40 block mb-0.5 tracking-wide"
                            style={{ fontFamily: "var(--font-lato)" }}
                          >
                            {item.label}
                          </span>
                          <span
                            className="text-enpos-charcoal/80 text-sm"
                            style={{ fontFamily: "var(--font-lato)" }}
                          >
                            {item.value}
                          </span>
                        </div>
                      </div>
                    )}
                  </motion.li>
                );
              })}
            </ul>
          </div>

          {/* Right: Map + CTA card */}
          <div className="space-y-6">
            {/* Map placeholder */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="rounded-2xl overflow-hidden border border-enpos-green/10 h-72 bg-enpos-green-mist/30 relative"
            >
              <iframe
                title="Lokasi Café Enpos"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3972.0894637688066!2d105.28!3d-5.38!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sPalmsville+Residence+Bandar+Lampung!5e0!3m2!1sid!2sid!4v1620000000000!5m2!1sid!2sid"
                className="w-full h-full border-0"
                loading="lazy"
                allowFullScreen
              />
            </motion.div>

            {/* CTA Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="bg-enpos-green rounded-2xl p-8 text-white"
            >
              <p
                className="text-white/60 text-xs tracking-widest uppercase mb-2"
                style={{ fontFamily: "var(--font-lato)" }}
              >
                Bagian dari Grup
              </p>
              <h3
                className="text-2xl font-bold mb-2"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                PT. Bhakti Terang Indonesia
              </h3>
              <p
                className="text-white/70 text-sm font-light mb-6 leading-relaxed"
                style={{ fontFamily: "var(--font-lato)" }}
              >
                Café Enpos adalah bagian dari ekosistem BTI yang berkomitmen pada nilai-nilai positif,
                inklusi, dan keberlanjutan.
              </p>
              <a
                href="https://btiofficial.co.id"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 border border-white/20 text-white text-sm px-5 py-2.5 rounded-full transition-colors duration-200"
                style={{ fontFamily: "var(--font-lato)" }}
              >
                Kunjungi BTI
                <ExternalLink size={13} />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
