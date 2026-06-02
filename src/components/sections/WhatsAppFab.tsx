import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/site";

export function WhatsAppFab() {
  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: "spring" }}
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full bg-orange px-5 py-3.5 text-sm font-semibold text-white shadow-orange-glow hover:bg-orange/90 hover:-translate-y-0.5 transition-all"
      aria-label="WhatsApp"
    >
      <span className="relative flex size-3">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/60 opacity-75" />
        <span className="relative inline-flex size-3 rounded-full bg-white" />
      </span>
      <MessageCircle className="size-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </motion.a>
  );
}
