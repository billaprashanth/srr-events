"use client";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Expand, Sparkles } from "lucide-react";
import { PHOTOS, TRENDING, designUrl, opt, srcSet, waLink } from "@/lib/data";
import { Muggu, SectionTitle, WhatsAppIcon } from "./ui";
import Lightbox from "./Lightbox";
import Reveal from "./Reveal";

const LIST = TRENDING.map((t) => PHOTOS.find((p) => p.id === t.id)!);

function Card({ k, onOpen }: { k: number; onOpen: () => void }) {
  const t = TRENDING[k];
  const p = LIST[k];
  const big = k === 0;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1, 1.04]);

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 60, clipPath: "inset(12% 6% 0% 6% round 28px)" }}
      whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0% round 28px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1, delay: big ? 0 : (k % 2) * 0.12, ease: [0.2, 0.7, 0.2, 1] }}
      className={`group relative flex flex-col overflow-hidden rounded-[28px] bg-maroon-900 shadow-[0_0_0_1px_rgba(230,198,119,.35)] transition-shadow duration-500 hover:shadow-[0_0_0_2px_#E6C677,0_40px_80px_-30px_rgba(230,198,119,.45)] ${
        big ? "md:col-span-2" : ""
      }`}
    >
      <button onClick={onOpen} className={`relative block overflow-hidden ${big ? "aspect-[16/10] md:aspect-[2/1]" : "aspect-[2/1]"}`} aria-label={`View ${t.en} large`}>
        <motion.img
          style={{ scale, transformOrigin: "50% 100%", objectPosition: "50% 100%" }}
          src={opt(t.id, 1080)}
          srcSet={srcSet(t.id)}
          sizes={big ? "(min-width: 768px) 92vw, 100vw" : "(min-width: 768px) 46vw, 100vw"}
          alt={`${t.en} backdrop decoration by BILLA Events`}
          width={p.w}
          height={p.h}
          loading={big ? "eager" : "lazy"}
          className="h-full w-full object-cover"
        />
        {/* gold sheen sweep on hover */}
        <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 transition-all duration-1000 group-hover:left-[120%] group-hover:opacity-100" />
        <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-gold-300 to-gold-500 px-4 py-1.5 text-[15px] font-bold text-maroon-950 shadow-lg">
          <Sparkles className="h-4 w-4" />
          <span className="font-telugu">కొత్తది</span> · NEW
        </span>
        <span className="absolute bottom-4 right-4 hidden items-center gap-2 rounded-full bg-black/55 px-4 py-2 text-[15px] font-semibold text-white backdrop-blur sm:inline-flex">
          <Expand className="h-4 w-4" /> <span className="font-telugu">పెద్దగా చూడండి</span> · View large
        </span>
      </button>

      <div className="flex flex-1 flex-col gap-4 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-7">
        <div>
          <p className="font-telugu-display text-[30px] leading-tight text-gold-300 sm:text-[34px]">{t.te}</p>
          <h3 className="mt-0.5 text-[24px] font-semibold tracking-tight text-white sm:text-[26px]">{t.en}</h3>
          <p className="mt-1.5 text-[17px] text-white/70">{t.note}</p>
        </div>
        <a
          href={waLink(`నమస్తే BILLA Events! I want this design from your website: ${t.en} (${t.te}). Please share details and price.\n${designUrl(t.id)}`)}
          target="_blank"
          rel="noreferrer"
          className="btn-big shrink-0 justify-center bg-[#128C4A] text-white hover:brightness-110"
        >
          <WhatsAppIcon className="h-6 w-6" />
          <span className="flex flex-col items-start leading-tight">
            <span className="font-telugu text-[16px]">ఈ డిజైన్ కావాలి</span>
            <span>I want this design</span>
          </span>
        </a>
      </div>
    </motion.article>
  );
}

export default function Trending() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="trending" className="relative overflow-hidden bg-maroon-950 pb-24 pt-24 text-white sm:pb-32 sm:pt-32">
      <div
        className="pointer-events-none absolute inset-0 opacity-[.07]"
        style={{ backgroundImage: "radial-gradient(#E6C677 1px, transparent 1px)", backgroundSize: "24px 24px" }}
        aria-hidden
      />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-gold-500/20 blur-[120px]" aria-hidden />
      <div className="shell relative">
        <Reveal>
          <SectionTitle te="ఈ సీజన్ ట్రెండింగ్ డిజైన్లు" light center>
            Trending <span className="font-serif font-normal italic text-gold-300">Backdrops</span>
          </SectionTitle>
          <p className="mx-auto mt-5 max-w-[50ch] text-center text-[19px] leading-relaxed text-white/80">
            The backdrops every family is asking for this season. Like one? Tap <b className="text-white">&ldquo;I want this design&rdquo;</b> and WhatsApp opens with the design name already written.
          </p>
          <Muggu className="mt-8" />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 md:gap-8">
          {TRENDING.map((t, k) => (
            <Card key={t.id} k={k} onOpen={() => setOpen(k)} />
          ))}
        </div>
      </div>
      <Lightbox list={LIST} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
    </section>
  );
}
