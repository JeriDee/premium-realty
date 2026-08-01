"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SocialIcon } from "@/components/SocialIcons";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { site } from "@/data/site";

export default function WhatsAppButton() {
  const [mounted, setMounted] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 1200);
    return () => clearTimeout(t);
  }, []);

  const href = buildWhatsAppLink(site.whatsappNumber, site.whatsappMessage);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6, y: 20 }}
      animate={
        mounted
          ? { opacity: 1, scale: 1, y: 0 }
          : { opacity: 0, scale: 0.6, y: 20 }
      }
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="fixed bottom-5 left-5 z-40 sm:bottom-7 sm:left-7"
    >
      <div className="relative">
        <AnimatePresence>
          {showTooltip && (
            <motion.div
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              transition={{ duration: 0.25 }}
              className="absolute bottom-1/2 left-14 mb-0 translate-y-1/2 whitespace-nowrap rounded-sm bg-ink px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-lg"
            >
              Chat with us
              <span className="absolute -left-1 top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 bg-ink" />
            </motion.div>
          )}
        </AnimatePresence>

        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
          className="group relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.6)] transition-transform duration-300 hover:scale-105"
        >
          {/* Pulsing ring */}
          <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/40" />
          <SocialIcon name="whatsapp" className="h-7 w-7" />
        </a>
      </div>
    </motion.div>
  );
}
