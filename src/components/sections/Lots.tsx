import { motion } from "framer-motion";
import { ArrowUpRight, Maximize2 } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/site";

const lots = [
  { size: "400 m²", tag: "Compacto", desc: "Ideal para operaciones logísticas o talleres especializados." },
  { size: "600 m²", tag: "Estándar", desc: "Espacio óptimo para producción ligera y almacenamiento." },
  { size: "800 m²", tag: "Premium", desc: "Configuraciones mixtas: producción + oficinas + patio." },
  { size: "1000+ m²", tag: "Corporativo", desc: "Para empresas que requieren naves de gran escala." },
];

export function Lots() {
  return (
    <section id="lotes" className="relative py-24 sm:py-32 bg-background">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-orange font-semibold">
            <span className="h-px w-8 bg-orange" /> Lotes Disponibles
          </div>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold text-primary text-balance">
            Espacios diseñados para crecer
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Elige el formato que se adapta a tu operación. Todos los lotes con
            accesos pavimentados y servicios planificados.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {lots.map((lot, i) => (
            <motion.div
              key={lot.size}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative flex flex-col rounded-2xl border border-border bg-card overflow-hidden hover:-translate-y-2 hover:shadow-premium transition-all duration-500"
            >
              <div className="relative h-44 bg-gradient-to-br from-primary to-navy-deep overflow-hidden">
                <div className="absolute inset-0 bg-grid opacity-40" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Maximize2 className="size-20 text-orange/30 group-hover:scale-110 group-hover:text-orange/60 transition-transform duration-500" />
                </div>
                <span className="absolute top-4 left-4 rounded-full bg-orange px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                  {lot.tag}
                </span>
              </div>
              <div className="flex flex-col flex-1 p-6">
                <div className="font-display text-4xl font-bold text-primary">{lot.size}</div>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">{lot.desc}</p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center justify-between gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-white hover:bg-orange transition-colors"
                >
                  Consultar
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
