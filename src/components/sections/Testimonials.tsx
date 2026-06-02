import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  { name: "Próximamente", company: "Empresa cliente", text: "Espacio reservado para testimonios reales de empresas operando en Chilca Hub." },
  { name: "Próximamente", company: "Empresa cliente", text: "Espacio reservado para testimonios reales de empresas operando en Chilca Hub." },
  { name: "Próximamente", company: "Empresa cliente", text: "Espacio reservado para testimonios reales de empresas operando en Chilca Hub." },
];

export function Testimonials() {
  return (
    <section className="py-24 sm:py-32 bg-muted">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-orange font-semibold">
            <span className="h-px w-8 bg-orange" /> Testimonios <span className="h-px w-8 bg-orange" />
          </div>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold text-primary text-balance">
            Empresas que confían en el proyecto
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative rounded-2xl bg-card border border-border p-8 shadow-sm hover:shadow-premium hover:-translate-y-1 transition-all"
            >
              <Quote className="size-10 text-orange/30" />
              <p className="mt-4 text-foreground leading-relaxed">{t.text}</p>
              <div className="mt-6 pt-6 border-t border-border">
                <div className="font-display font-bold text-primary">{t.name}</div>
                <div className="text-sm text-muted-foreground">{t.company}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
