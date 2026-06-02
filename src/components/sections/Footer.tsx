import { Mail, MessageCircle, Instagram, Facebook, Linkedin } from "lucide-react";
import { NAV_LINKS, WHATSAPP_URL, CONTACT_EMAIL } from "@/lib/site";
import logo from "@/assets/chilca-hub-logo.png";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-white/80 border-t border-white/5">
      <div className="container-x py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Chilca Hub" className="size-12 rounded-lg" width={48} height={48} />
            <div>
              <div className="font-display font-bold text-white text-lg">CHILCA HUB</div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-orange">Industrial Park</div>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-relaxed">
            Proyecto industrial premium en Chilca, Perú. Lotes desde 400 m² para
            empresas que buscan operar, invertir y crecer estratégicamente.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {[Instagram, Facebook, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="inline-flex size-10 items-center justify-center rounded-lg bg-white/5 hover:bg-orange hover:text-white border border-white/10 transition">
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <div className="font-display font-bold text-white mb-4 text-sm uppercase tracking-wider">Menú</div>
          <ul className="space-y-2 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="hover:text-orange transition">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="font-display font-bold text-white mb-4 text-sm uppercase tracking-wider">Contacto</div>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-orange transition">
                <MessageCircle className="size-4" /> +51 990 816 215
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-2 hover:text-orange transition">
                <Mail className="size-4" /> {CONTACT_EMAIL}
              </a>
            </li>
            <li className="text-white/60">Chilca, Cañete — Perú</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="container-x py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <div>© {new Date().getFullYear()} Chilca Hub. Todos los derechos reservados.</div>
          <div>Proyecto Industrial · Chilca, Perú</div>
        </div>
      </div>
    </footer>
  );
}
