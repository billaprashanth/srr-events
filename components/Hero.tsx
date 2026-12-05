"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Phone } from "lucide-react";
import { BRAND, HERO_SLIDES, opt, srcSet, waLink } from "@/lib/data";
import { WhatsAppIcon } from "./ui";
import Ticker from "./Ticker";

const PETALS = Array.from({ length: 14 }, (_, i) => ({
  left: (i * 53) % 100,
  delay: (i * 1.7) % 11,
  dur: 11 + ((i * 7) % 8),
  size: 10 + ((i * 5) % 10),
  hue: i % 3,
}));

export default function Hero() {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % HERO_SLIDES.length), 6500);
    return () => clearInterval(t);
  }, []);

  const word = { hidden: { opacity: 0, y: 40, rotateX: -40 }, show: { opacity: 1, y: 0, rotateX: 0 } };

  return (
    <section ref={ref} id="home" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-maroon-950">
      <motion.div className="absolute inset-0" style={{ y: imgY }}>
        <AnimatePresence initial={false}>
          <motion.div
            key={i}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
          >
            <img
              src={opt(HERO_SLIDES[i], 1920)}
              srcSet={srcSet(HERO_SLIDES[i])}
              sizes="100vw"
              alt="Decoration by BILLA Events"
              className="h-full w-full animate-kenburns object-cover"
              fetchPriority={i === 0 ? "high" : "auto"}
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-maroon-950 via-maroon-950/40 to-maroon-950/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/15 to-transparent" />
      </motion.div>

      {/* drifting marigold petals */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        {PETALS.map((p, k) => (
          <span
            key={k}
            className="petal absolute -top-8 block rounded-[60%_0_60%_0]"
            style={{
              left: `${p.left}%`,
              width: p.size,
              height: p.size * 0.8,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.dur}s`,
              background: ["#F09A2A", "#E6C677", "#D9534F"][p.hue],
            }}
          />
        ))}
      </div>

      <motion.div style={{ y: textY, opacity: fade }} className="shell relative z-10 mt-auto pb-10 pt-36 sm:pb-14">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="inline-flex items-center gap-3 rounded-full border border-gold/50 bg-black/35 px-5 py-2.5 text-[16px] font-semibold text-white backdrop-blur"
        >
          <span className="h-2 w-2 animate-twinkle rounded-full bg-gold-300" />
          <span className="font-telugu-display text-[22px] leading-none text-gold-300">శుభమస్తు</span>
          <span className="text-white/50">·</span>
          <span className="hidden sm:inline">Wedding &amp; Event Decorators</span>
          <span className="sm:hidden">Event Decorators</span>
        </motion.p>

        <motion.h1
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.12, delayChildren: 0.45 }}
          className="mt-6 [perspective:800px]"
        >
          <motion.span variants={word} transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }} className="block max-w-[20ch] font-telugu-display text-[clamp(2.3rem,6vw,4.6rem)] leading-[1.15] text-gold-300 drop-shadow-[0_6px_30px_rgba(0,0,0,.5)]">
            మీ ముహూర్తానికి, మా అలంకరణ
          </motion.span>
          <motion.span variants={word} transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }} className="h-display mt-2 block max-w-[14ch] text-[clamp(2.6rem,7.4vw,6.6rem)] !tracking-[-0.018em] text-white drop-shadow-[0_6px_30px_rgba(0,0,0,.45)]">
            Crafted for your <span className="font-serif font-normal italic text-gold-300">Muhurtham.</span>
          </motion.span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="mt-6 max-w-[52ch] text-[19px] leading-relaxed text-white/95 sm:text-[21px]"
        >
          Mandapams, haldi, receptions, entrances and birthdays, designed and built by our own crew in Kathlapur, Telangana.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-8 hidden flex-wrap gap-3 sm:flex sm:gap-4"
        >
          <a href={`tel:${BRAND.phoneRaw}`} className="btn-big bg-gradient-to-b from-gold-300 to-gold-500 text-maroon-950 shadow-[0_14px_34px_-12px_rgba(230,198,119,.8)]">
            <Phone className="h-6 w-6" strokeWidth={2.2} />
            <span className="flex flex-col items-start leading-tight">
              <span className="font-telugu text-[16px]">కాల్ చేయండి</span>
              <span>Call {BRAND.phone}</span>
            </span>
          </a>
          <a href={waLink("నమస్తే BILLA Events! Hi, I want to plan an event.")} target="_blank" rel="noreferrer" className="btn-big bg-[#128C4A] text-white">
            <WhatsAppIcon className="h-6 w-6" />
            <span className="flex flex-col items-start leading-tight">
              <span className="font-telugu text-[16px]">వాట్సాప్ లో మాట్లాడండి</span>
              <span>Chat on WhatsApp</span>
            </span>
          </a>
        </motion.div>

        <motion.a
          href="#trending"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="mt-9 inline-flex items-center gap-3 text-[18px] font-semibold text-white"
        >
          <span className="grid h-12 w-12 place-items-center rounded-full border border-gold/60 text-gold-300">
            <ArrowDown className="h-5 w-5 animate-bounce" />
          </span>
          <span>
            <span className="font-telugu text-gold-300">కొత్త డిజైన్లు చూడండి</span> · See new designs
          </span>
        </motion.a>

        <div className="mt-8 flex items-center gap-2">
          {HERO_SLIDES.map((s, k) => (
            <button
              key={s}
              onClick={() => setI(k)}
              aria-label={`Show photo ${k + 1}`}
              className="grid h-8 place-items-center"
            >
              <span className={`block h-1.5 rounded-full transition-all duration-500 ${k === i ? "w-12 bg-gold-300" : "w-6 bg-white/40 hover:bg-white/70"}`} />
            </button>
          ))}
        </div>
      </motion.div>

      <Ticker className="relative z-10 rounded-t-[28px] border-t border-gold/30" />
    </section>
  );
}
