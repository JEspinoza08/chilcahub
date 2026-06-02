import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, MessageCircle } from "lucide-react";
import hero from "@/assets/hero-aerial.jpg";
import { WHATSAPP_URL } from "@/lib/site";

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen w-full overflow-hidden flex items-center">
      <div className="absolute inset-0">
        <img
          src={hero}
          alt="Vista aérea del proyecto industrial Chilca Hub"
          className="size-full object-cover scale-105"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="absolute inset-0 bg-grid opacity-30" />
      </div>

      <div className="container-x relative z-10 pt-28 pb-24 text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-orange/10 backdrop-blur-sm px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-orange-soft"
        >
          <span className="size-1.5 rounded-full bg-orange animate-pulse" />
          Proyecto Industrial en Chilca
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-6 max-w-5xl font-display font-bold text-balance text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05]"
        >
          Espacios industriales para empresas que{" "}
          <span className="text-orange">piensan en grande</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-6 max-w-2xl text-lg sm:text-xl text-white/85 leading-relaxed"
        >
          Lotes industriales desde 400 m² dentro de un proyecto estratégicamente
          ubicado en Chilca, la zona de mayor crecimiento empresarial del Perú.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-md bg-orange px-7 py-3.5 text-base font-semibold text-white shadow-orange-glow hover:bg-orange/90 hover:-translate-y-0.5 transition-all"
          >
            <MessageCircle className="size-5" />
            Agendar Visita
            <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/5 backdrop-blur px-7 py-3.5 text-base font-semibold text-white hover:bg-white/15 transition-all"
          >
            Solicitar Información
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-16 grid max-w-3xl grid-cols-3 gap-6 sm:gap-10 border-t border-white/15 pt-8"
        >
          {[
            { k: "400 m²", v: "Lote mínimo" },
            { k: "5 min", v: "Panamericana Sur" },
            { k: "100%", v: "Habilitado" },
          ].map((s) => (
            <div key={s.v}>
              <div className="font-display text-2xl sm:text-3xl font-bold text-white">{s.k}</div>
              <div className="text-xs uppercase tracking-wider text-white/60 mt-1">{s.v}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#proyecto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ y: { repeat: Infinity, duration: 2 }, opacity: { delay: 1.2 } }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/70 hover:text-white"
        aria-label="Scroll"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ChevronDown className="size-5" />
      </motion.a>
    </section>
  );
}
