import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { WHATSAPP_URL, CONTACT_EMAIL, WHATSAPP_NUMBER } from "@/lib/site";

export function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = `Hola, soy ${data.get("nombre")} de ${data.get("empresa")}. ${data.get("mensaje")}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank");
    setSent(true);
  };

  return (
    <section id="contacto" className="relative py-24 sm:py-32 bg-primary text-white overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="container-x relative grid grid-cols-1 lg:grid-cols-5 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2"
        >
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-orange font-semibold">
            <span className="h-px w-8 bg-orange" /> Contacto
          </div>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold text-balance">
            Hablemos de tu próxima inversión
          </h2>
          <p className="mt-5 text-white/75 text-lg">
            Recibe información, planos y precios actualizados del proyecto.
          </p>

          <div className="mt-10 space-y-4">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-orange/60 hover:bg-white/10 transition">
              <div className="inline-flex size-11 items-center justify-center rounded-lg bg-orange text-white"><MessageCircle className="size-5" /></div>
              <div>
                <div className="text-xs uppercase tracking-wider text-white/60">WhatsApp</div>
                <div className="font-semibold">+51 990 816 215</div>
              </div>
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-orange/60 hover:bg-white/10 transition">
              <div className="inline-flex size-11 items-center justify-center rounded-lg bg-orange text-white"><Mail className="size-5" /></div>
              <div>
                <div className="text-xs uppercase tracking-wider text-white/60">Correo</div>
                <div className="font-semibold">{CONTACT_EMAIL}</div>
              </div>
            </a>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="inline-flex size-11 items-center justify-center rounded-lg bg-orange text-white"><MapPin className="size-5" /></div>
              <div>
                <div className="text-xs uppercase tracking-wider text-white/60">Ubicación</div>
                <div className="font-semibold">Chilca, Cañete — Perú</div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-3 rounded-2xl bg-white text-foreground p-8 sm:p-10 shadow-premium"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field name="nombre" label="Nombre" placeholder="Tu nombre" required />
            <Field name="empresa" label="Empresa" placeholder="Razón social" required />
            <Field name="correo" type="email" label="Correo" placeholder="empresa@correo.com" required />
            <Field name="telefono" type="tel" label="Teléfono" placeholder="+51 990 816 215" required />
          </div>
          <div className="mt-5">
            <label className="block text-sm font-semibold text-primary mb-2">Mensaje</label>
            <textarea
              name="mensaje"
              required
              rows={5}
              placeholder="Cuéntanos sobre tu proyecto o necesidad..."
              className="w-full rounded-lg border border-input bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange/40 focus:border-orange"
            />
          </div>
          <button
            type="submit"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-md bg-orange px-7 py-3.5 text-base font-semibold text-white shadow-orange-glow hover:bg-orange/90 hover:-translate-y-0.5 transition-all w-full sm:w-auto"
          >
            {sent ? "¡Enviado!" : "Solicitar Información"}
            <Send className="size-4" />
          </button>
          <p className="mt-4 text-xs text-muted-foreground">
            Al enviar serás redirigido a WhatsApp con tu mensaje listo.
          </p>
        </motion.form>
      </div>
    </section>
  );
}

function Field({ name, label, ...rest }: { name: string; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="block text-sm font-semibold text-primary mb-2">{label}</label>
      <input
        name={name}
        {...rest}
        className="w-full rounded-lg border border-input bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange/40 focus:border-orange"
      />
    </div>
  );
}
