"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { BRAND, waLink } from "@/lib/data";
import { WhatsAppIcon } from "./ui";

/** Always-visible Call and WhatsApp buttons: a bottom bar on phones, a floating pair on larger screens. */
export default function CallBar() {
  const [up, setUp] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setUp(true), 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <div className="h-[84px] md:hidden" aria-hidden />
      <motion.div
        initial={{ y: 120 }}
        animate={{ y: up ? 0 : 120 }}
        transition={{ type: "spring", stiffness: 120, damping: 18 }}
        className="fixed inset-x-0 bottom-0 z-[55] grid grid-cols-2 gap-2 border-t border-gold/40 bg-maroon-950/95 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden"
      >
        <a href={`tel:${BRAND.phoneRaw}`} className="flex min-h-[60px] items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-b from-gold-300 to-gold-500 text-maroon-950 active:scale-[.98]">
          <Phone className="h-6 w-6" strokeWidth={2.2} />
          <span className="flex flex-col leading-tight">
            <span className="font-telugu text-[17px] font-semibold">కాల్ చేయండి</span>
            <span className="text-[15px] font-bold">Call now</span>
          </span>
        </a>
        <a href={waLink("నమస్తే BILLA Events! Hi, I want to plan an event.")} target="_blank" rel="noreferrer" className="flex min-h-[60px] items-center justify-center gap-2.5 rounded-2xl bg-[#128C4A] text-white active:scale-[.98]">
          <WhatsAppIcon className="h-6 w-6" />
          <span className="flex flex-col leading-tight">
            <span className="font-telugu text-[17px] font-semibold">వాట్సాప్</span>
            <span className="text-[15px] font-bold">WhatsApp</span>
          </span>
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: up ? 1 : 0, scale: up ? 1 : 0.6 }}
        className="fixed bottom-6 right-6 z-[55] hidden flex-col items-end gap-3 md:flex"
      >
        <a
          href={waLink("నమస్తే BILLA Events! Hi, I want to plan an event.")}
          target="_blank"
          rel="noreferrer"
          className="group flex items-center gap-3 rounded-full bg-[#128C4A] py-3 pl-5 pr-3 text-white shadow-[0_18px_40px_-12px_rgba(18,140,74,.7)] transition hover:-translate-y-0.5"
        >
          <span className="text-[17px] font-semibold">WhatsApp · <span className="font-telugu">మాట్లాడండి</span></span>
          <span className="relative grid h-11 w-11 place-items-center rounded-full bg-white/15">
            <span className="absolute inset-0 animate-ping rounded-full bg-white/25" />
            <WhatsAppIcon className="h-6 w-6" />
          </span>
        </a>
      </motion.div>
    </>
  );
}
