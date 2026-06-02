import { motion } from "framer-motion";
import { MapPin, ExternalLink, Truck, Building2, Route } from "lucide-react";
import { GOOGLE_MAPS_URL } from "@/lib/site";

const points = [
  { icon: Route, text: "Panamericana Sur" },
  { icon: Building2, text: "Zona industrial de Chilca" },
  { icon: Truck, text: "Accesos logísticos" },
  { icon: MapPin, text: "Cercanía a Lima" },
];

export function Location() {
  return (
    <section id="ubicacion" className="relative py-24 sm:py-32 bg-muted">
      <div className="container-x grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-orange font-semibold">
            <span className="h-px w-8 bg-orange" /> Ubicación
          </div>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold text-primary text-balance">
            Ubicación estratégica para tu empresa
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            En el corazón del corredor industrial del sur, con accesos directos a las
            principales rutas logísticas del país.
          </p>

          <ul className="mt-8 space-y-4">
            {points.map((p) => (
              <li key={p.text} className="flex items-center gap-4 rounded-xl bg-card border border-border p-4 hover:border-orange/40 transition">
                <div className="inline-flex size-11 items-center justify-center rounded-lg bg-orange/10 text-orange">
                  <p.icon className="size-5" />
                </div>
                <span className="font-medium text-primary">{p.text}</span>
              </li>
            ))}
          </ul>

          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-orange transition-colors"
          >
            Ver en Google Maps
            <ExternalLink className="size-4" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-2xl overflow-hidden border border-border shadow-premium aspect-[4/3] lg:aspect-square bg-card"
        >
          <iframe
            title="Mapa Chilca"
            src="https://www.google.com/maps?q=Chilca,+Peru&output=embed"
            className="size-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-primary/10" />
        </motion.div>
      </div>
    </section>
  );
}
