import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";
import { NAV_LINKS, WHATSAPP_URL } from "@/lib/site";
import logo from "@/assets/chilca-hub-logo.png";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-navy/90 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.25)]"
          : "bg-navy/70 backdrop-blur-md border-b border-white/5"
      }`}
    >
      <div className="container-x flex h-20 items-center justify-between">
        <a href="#inicio" className="flex items-center gap-3 group">
          <div className="size-11 rounded-lg overflow-hidden ring-1 ring-white/10 group-hover:ring-orange/60 transition">
            <img src={logo} alt="Chilca Hub" className="size-full object-cover" width={44} height={44} />
          </div>
          <div className="leading-tight">
            <div className="font-display font-bold tracking-tight text-white">CHILCA HUB</div>
            <div className="text-[10px] uppercase tracking-[0.22em] text-orange/90">Industrial Park</div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="px-3 py-2 text-sm font-medium text-white/80 hover:text-white transition-colors relative after:absolute after:left-3 after:right-3 after:bottom-1 after:h-px after:bg-orange after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-orange px-5 py-2.5 text-sm font-semibold text-white shadow-orange-glow hover:bg-orange/90 hover:-translate-y-0.5 transition-all"
          >
            <MessageCircle className="size-4" />
            Agendar Visita
          </a>
        </div>

        <button
          aria-label="Abrir menú"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden rounded-md p-2 text-white hover:bg-white/10"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden bg-navy-deep/95 backdrop-blur-xl border-t border-white/10"
          >
            <div className="container-x py-4 flex flex-col">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className="py-3 text-base text-white/90 border-b border-white/5"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-md bg-orange px-5 py-3 text-sm font-semibold text-white"
              >
                <MessageCircle className="size-4" />
                Agendar Visita
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
