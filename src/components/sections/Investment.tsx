import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: 400, suffix: " m²", label: "Lote mínimo desde", prefix: "+" },
  { value: 25, suffix: " ha", label: "Extensión del proyecto", prefix: "+" },
  { value: 50, suffix: "", label: "Empresas en la zona", prefix: "+" },
  { value: 10, suffix: " años", label: "Desarrollo proyectado", prefix: "+" },
];

function Counter({ to, prefix = "", suffix = "" }: { to: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1800;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return <span ref={ref}>{prefix}{n}{suffix}</span>;
}

export function Investment() {
  return (
    <section className="relative py-24 sm:py-32 bg-primary text-white overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute -top-40 -right-40 size-[500px] rounded-full bg-orange/20 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 size-[400px] rounded-full bg-orange/10 blur-3xl" />

      <div className="container-x relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-orange font-semibold">
            <span className="h-px w-8 bg-orange" /> Inversión
          </div>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold text-balance">
            Invierte en una ubicación con{" "}
            <span className="text-orange">potencial de crecimiento</span>
          </h2>
          <p className="mt-5 text-lg text-white/75">
            Chilca se consolida como uno de los polos industriales más dinámicos del Perú.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-primary p-8 sm:p-10"
            >
              <div className="font-display text-4xl sm:text-5xl font-bold text-orange">
                <Counter to={s.value} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <div className="mt-3 text-sm uppercase tracking-wider text-white/70">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
