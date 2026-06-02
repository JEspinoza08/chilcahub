import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  { q: "¿Qué tipo de empresas pueden adquirir un lote?", a: "Cualquier empresa que requiera operar en una zona industrial planificada: logística, manufactura, almacenamiento, distribución y servicios industriales." },
  { q: "¿Cuál es el metraje mínimo?", a: "El lote mínimo disponible es desde 400 m², con opciones de 600, 800 y 1000+ m²." },
  { q: "¿Cómo agendo una visita?", a: "Puedes coordinar una visita guiada por WhatsApp o completando el formulario de contacto. Nuestro equipo te confirmará fecha y hora." },
  { q: "¿Existen facilidades de pago?", a: "Sí. Manejamos esquemas de financiamiento directo y opciones flexibles según el perfil del comprador." },
  { q: "¿Cuál es la ubicación exacta?", a: "Chilca, provincia de Cañete, Lima — Perú. A pocos minutos de la Panamericana Sur." },
  { q: "¿La inversión es inmediata?", a: "Sí. Los lotes están disponibles para entrega inmediata con documentación en regla." },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 sm:py-32 bg-background">
      <div className="container-x max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-orange font-semibold">
            <span className="h-px w-8 bg-orange" /> Preguntas frecuentes <span className="h-px w-8 bg-orange" />
          </div>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold text-primary text-balance">
            Resolvemos tus dudas
          </h2>
        </motion.div>

        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className={`rounded-xl border bg-card overflow-hidden transition ${isOpen ? "border-orange/50 shadow-premium" : "border-border"}`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display font-semibold text-primary text-lg">{f.q}</span>
                  <span className={`shrink-0 inline-flex size-9 items-center justify-center rounded-full border transition ${isOpen ? "bg-orange border-orange text-white rotate-45" : "border-border text-primary"}`}>
                    <Plus className="size-4" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-muted-foreground leading-relaxed">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
