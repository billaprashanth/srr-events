"use client";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { Clock, Flower2, Landmark, Users } from "lucide-react";
import { CATEGORIES, PHOTOS, TRENDING } from "@/lib/data";
import { SectionTitle } from "./ui";
import Reveal from "./Reveal";

const POINTS = [
  { icon: Users, te: "సొంత బృందం", en: "Our own crew", text: "Every stage is designed and built by our own team, start to finish." },
  { icon: Landmark, te: "సొంత ఫంక్షన్ హాల్", en: "Our own venue", text: "SRR Garden Function Hall in Kathlapur, with halls and lawns for every guest." },
  { icon: Flower2, te: "తాజా పూలు", en: "Fresh flowers", text: "Jasmine, marigold and roses strung fresh for your day." },
  { icon: Clock, te: "సమయానికి సిద్ధం", en: "Ready on time", text: "Set up before the muhurtham, taken down after the celebration." },
];

function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{n}</span>;
}

export default function WhyUs() {
  const stats = [
    { n: PHOTOS.length, plus: false, te: "అలంకరణ ఫోటోలు", en: "décor photos in our gallery" },
    { n: CATEGORIES.length - 1, plus: false, te: "రకాల వేడుకలు", en: "kinds of celebrations" },
    { n: TRENDING.length, plus: false, te: "కొత్త డిజైన్లు", en: "new trending designs" },
  ];
  return (
    <section id="why" className="relative overflow-hidden bg-white pb-24 pt-24 sm:pb-28 sm:pt-28">
      <div className="shell">
        <Reveal>
          <SectionTitle te="బిల్లా ఈవెంట్స్ నే ఎందుకు?" center>
            Why families <span className="grad">choose BILLA</span>
          </SectionTitle>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {POINTS.map((p, i) => (
            <motion.div
              key={p.en}
              initial={{ opacity: 0, y: 40, rotate: -1.5 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.2, 0.7, 0.2, 1] }}
              whileHover={{ y: -6 }}
              className="rounded-3xl border border-gold/30 bg-ivory p-7 shadow-[0_24px_50px_-34px_rgba(122,20,38,.45)]"
            >
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-maroon-700 text-gold-300">
                <p.icon className="h-7 w-7" strokeWidth={1.7} />
              </span>
              <p className="mt-5 font-telugu-display text-[28px] leading-none text-maroon-700">{p.te}</p>
              <h3 className="mt-1 text-[23px] font-semibold tracking-tight">{p.en}</h3>
              <p className="mt-2 text-[18px] leading-relaxed text-ink/70">{p.text}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 grid gap-4 rounded-[28px] bg-maroon-900 p-8 text-center text-white sm:grid-cols-3 sm:p-10">
          {stats.map((s) => (
            <div key={s.en} className="py-2">
              <p className="font-serif text-[clamp(3rem,6vw,4.5rem)] leading-none text-gold-300">
                <Count to={s.n} />
                {s.plus && "+"}
              </p>
              <p className="mt-3 font-telugu text-[19px] text-gold-100">{s.te}</p>
              <p className="text-[17px] text-white/75">{s.en}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
