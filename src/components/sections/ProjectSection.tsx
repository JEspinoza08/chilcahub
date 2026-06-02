import { motion } from "framer-motion";
import { Ruler, MapPin, Route, Factory, TrendingUp, ShieldCheck } from "lucide-react";

const items = [
  { icon: Ruler, title: "Lotes desde 400 m²", desc: "Metrajes flexibles para distintos formatos de operación." },
  { icon: MapPin, title: "Ubicación estratégica", desc: "En el corazón del corredor industrial de Chilca." },
  { icon: Route, title: "Accesos principales", desc: "Conectividad directa con la Panamericana Sur." },
  { icon: Factory, title: "Infraestructura moderna", desc: "Vías pavimentadas, energía y planificación integral." },
  { icon: TrendingUp, title: "Crecimiento empresarial", desc: "Zona con alta plusvalía y expansión sostenida." },
  { icon: ShieldCheck, title: "Inversión segura", desc: "Proyecto formal con respaldo y trazabilidad." },
];

export function ProjectSection() {
  return (
    <section id="proyecto" className="relative py-24 sm:py-32 bg-background">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-orange font-semibold">
            <span className="h-px w-8 bg-orange" /> El Proyecto
          </div>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold text-primary text-balance">
            ¿Qué es Chilca Hub?
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Chilca Hub es un proyecto industrial diseñado para empresas que buscan
            operar, expandirse o invertir en una de las zonas con mayor crecimiento
            empresarial del Perú. Un entorno planificado, conectado y pensado para
            escalar.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative rounded-xl border border-border bg-card p-7 hover:border-orange/50 hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-premium"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-orange to-orange-soft opacity-0 group-hover:opacity-100 transition rounded-t-xl" />
              <div className="inline-flex size-12 items-center justify-center rounded-lg bg-primary/5 text-primary group-hover:bg-orange group-hover:text-white transition-colors">
                <it.icon className="size-6" />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-primary">{it.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{it.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
