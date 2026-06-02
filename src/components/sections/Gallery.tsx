import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";

const items = [
  { src: g2, alt: "Vista aérea de lotes industriales", span: "md:col-span-2 md:row-span-2" },
  { src: g1, alt: "Nave industrial moderna", span: "" },
  { src: g3, alt: "Acceso principal del proyecto", span: "" },
  { src: g5, alt: "Interior de almacén logístico", span: "md:col-span-2" },
  { src: g4, alt: "Avances de construcción", span: "" },
  { src: g6, alt: "Vista panorámica del corredor industrial", span: "md:col-span-2" },
];

export function Gallery() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="galeria" className="relative py-24 sm:py-32 bg-background">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-orange font-semibold">
            <span className="h-px w-8 bg-orange" /> Galería
          </div>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold text-primary text-balance">
            El proyecto en imágenes
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-3 md:gap-4">
          {items.map((it, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              onClick={() => setActive(it.src)}
              className={`group relative overflow-hidden rounded-xl bg-muted ${it.span}`}
            >
              <img
                src={it.src}
                alt={it.alt}
                loading="lazy"
                className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/0 to-transparent opacity-0 group-hover:opacity-100 transition" />
              <div className="absolute bottom-3 left-4 right-4 text-left text-white text-sm font-medium opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition">
                {it.alt}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-6 cursor-zoom-out"
          >
            <button
              onClick={() => setActive(null)}
              className="absolute top-6 right-6 rounded-full bg-white/10 hover:bg-white/20 p-3 text-white"
              aria-label="Cerrar"
            >
              <X className="size-5" />
            </button>
            <motion.img
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              src={active}
              alt=""
              className="max-h-[85vh] max-w-[90vw] rounded-xl object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
