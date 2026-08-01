"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, X, Send, Sparkles } from "lucide-react";
import { site } from "@/data/site";

/* ════════════════════════════════════════════════════════════════════════
   CHATBASE WIDGET — INTEGRATED
   ────────────────────────────────────────────────────────────────────────
   This component is loaded globally from /app/layout.tsx so the AI
   assistant is available on every page.

   The live chatbot is configured in /data/site.ts → `chatbaseWidgetId`.

   To swap in a different Chatbase bot:
     1. Create / open a bot at https://www.chatbase.co (train it on your
        content).
     2. Copy its widget ID (Settings → Widget → "Chatbot Id").
     3. Paste it over `chatbaseWidgetId` in /data/site.ts.

   The panel renders the official Chatbase chatbot iframe automatically.
   If you prefer the script-tag embed instead, paste the full embed script
   in the `activateChatbase` function and the panel will use it.
   ════════════════════════════════════════════════════════════════════════ */

const CHATBASE_ENABLED = true;
const CHATBASE_ID = site.chatbaseWidgetId;

function activateChatbase() {
  // ─────────────────────────────────────────────────────────────────────
  //  Alternative — Official embed script:
  //
  //  Paste the full script Chatbase gives you here, e.g.:
  //
  //  (function(){ ... })();   ← from Chatbase → Settings → Embed Script
  //
  //  Default: when CHATBASE_ENABLED is true and CHATBASE_ID is set, the
  //  panel below renders <iframe src="https://www.chatbase.co/chatbot-iframe/{ID}">
  //  automatically — no extra code needed.
  // ─────────────────────────────────────────────────────────────────────
}

interface ChatbaseWidgetProps {
  /** Override the widget id via props (defaults to data/site.ts). */
  widgetId?: string;
}

export default function ChatbaseWidget({ widgetId = CHATBASE_ID }: ChatbaseWidgetProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 1800);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (CHATBASE_ENABLED && widgetId) activateChatbase();
  }, [widgetId]);

  const showAssistant = CHATBASE_ENABLED && widgetId && !widgetId.startsWith("REPLACE");

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6, y: 20 }}
      animate={
        mounted
          ? { opacity: 1, scale: 1, y: 0 }
          : { opacity: 0, scale: 0.6, y: 20 }
      }
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="fixed bottom-5 right-5 z-40 sm:bottom-7 sm:right-7"
    >
      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-20 right-0 w-[min(90vw,22rem)] origin-bottom-right overflow-hidden rounded-lg border border-line bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-primary px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-gold text-ink">
                  <Bot className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    {site.name} Assistant
                  </p>
                  <p className="flex items-center gap-1.5 text-[11px] text-white/60">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Online
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="grid h-8 w-8 place-items-center rounded-sm text-white/70 transition-colors hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex min-h-[16rem] flex-col bg-cream/60 p-5">
              <div className="max-w-[85%] rounded-lg rounded-tl-none bg-white p-4 text-sm leading-relaxed text-ink shadow-sm">
                {showAssistant ? (
                  <>
                    <p className="font-semibold text-primary">
                      Chatbase assistant active.
                    </p>
                    <p className="mt-1 text-muted">
                      The chat interface below is live.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="flex items-center gap-1.5 font-semibold text-primary">
                      <Sparkles className="h-4 w-4 text-gold" />
                      Coming soon
                    </p>
                    <p className="mt-1.5 text-muted">
                      Our AI concierge is being prepared. Meanwhile, reach us
                      directly or drop a message anytime.
                    </p>
                  </>
                )}
              </div>

              {showAssistant && (
                <iframe
                  src={`https://www.chatbase.co/chatbot-iframe/${widgetId}`}
                  title="Chatbase assistant"
                  className="mt-3 min-h-[12rem] flex-1 rounded-lg border border-line bg-white"
                />
              )}
            </div>

            {/* Input (fallback only) */}
            {!showAssistant && (
              <div className="border-t border-line bg-white px-4 py-3">
                <a
                  href={`mailto:${site.email}?subject=Enquiry via website`}
                  className="flex items-center gap-2.5 rounded-sm border border-line px-4 py-3 text-sm text-muted transition-colors hover:border-gold"
                >
                  <Send className="h-4 w-4 text-gold" />
                  Email {site.name}
                </a>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close AI assistant" : "Open AI assistant"}
        className="relative grid h-14 w-14 place-items-center rounded-full bg-primary text-white shadow-[0_12px_30px_-8px_rgba(16,47,33,0.7)] transition-transform duration-300 hover:scale-105"
      >
        {open ? (
          <X className="h-6 w-6" />
        ) : (
          <Bot className="h-6 w-6" />
        )}
        {!open && (
          <span className="absolute -right-0.5 -top-0.5 grid h-4 w-4 place-items-center rounded-full bg-gold text-[9px] font-bold text-ink">
            ✦
          </span>
        )}
      </button>
    </motion.div>
  );
}
