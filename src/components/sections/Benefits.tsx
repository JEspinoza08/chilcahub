import { motion } from "framer-motion";
import { MapPin, Building2, TrendingUp, Layers, Lock, Network } from "lucide-react";

const benefits = [
  { icon: MapPin, title: "Ubicación estratégica", desc: "A minutos de la Panamericana Sur." },
  { icon: Building2, title: "Zona industrial consolidada", desc: "Entorno empresarial en crecimiento." },
  { icon: TrendingUp, title: "Mayor rentabilidad", desc: "Potencial de valorización a corto y mediano plazo." },
  { icon: Layers, title: "Flexibilidad", desc: "Espacios adaptables a diferentes industrias." },
  { icon: Lock, title: "Seguridad", desc: "Proyecto planificado, ordenado y formal." },
  { icon: Network, title: "Conectividad", desc: "Acceso rápido a Lima y rutas logísticas." },
];

export function Benefits() {
  return (
    <section id="beneficios" className="relative py-24 sm:py-32 bg-muted">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-orange font-semibold">
            <span className="h-px w-8 bg-orange" /> Ventajas
            <span className="h-px w-8 bg-orange" />
          </div>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold text-primary text-balance">
            ¿Por qué elegir Chilca Hub?
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Un proyecto pensado para empresas que valoran ubicación, infraestructura y proyección.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-2xl overflow-hidden shadow-premium">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group bg-card p-8 hover:bg-primary transition-colors duration-500"
            >
              <div className="inline-flex size-14 items-center justify-center rounded-xl bg-orange/10 text-orange group-hover:bg-orange group-hover:text-white transition">
                <b.icon className="size-7" />
              </div>
              <h3 className="mt-6 font-display text-xl font-bold text-primary group-hover:text-white transition">
                {b.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground group-hover:text-white/80 transition leading-relaxed">
                {b.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
