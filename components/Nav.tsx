"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ClipboardList, Menu, Phone, X } from "lucide-react";
import { BRAND } from "@/lib/data";
import { Logo } from "./ui";
import { usePlan } from "@/lib/plan";

const LINKS = [
  ["Home", "హోమ్", "home"],
  ["Trending", "ట్రెండింగ్", "trending"],
  ["What we do", "అలంకరణలు", "celebrations"],
  ["Weddings", "పెళ్లి", "weddings"],
  ["Contact", "సంప్రదించండి", "contact"],
] as const;

export default function Nav({ base = "" }: { base?: string }) {
  const { items, setOpen } = usePlan();
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    LINKS.forEach(([, , id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
        <nav
          className={`mx-auto flex max-w-[1400px] items-center justify-between rounded-full border py-2 pl-5 pr-2 backdrop-blur-xl transition-all duration-500 sm:pl-8 ${
            scrolled
              ? "border-gold/50 bg-maroon-900/85 shadow-[0_18px_50px_-20px_rgba(36,5,9,.8)]"
              : "border-gold/40 bg-maroon-950/35"
          }`}
        >
          <a href={`${base}#home`} aria-label="BILLA Events home" className="shrink-0">
            <Logo />
          </a>

          <ul className="hidden items-center gap-1 xl:flex">
            {LINKS.map(([label, te, id]) => (
              <li key={id}>
                <a
                  href={`${base}#${id}`}
                  className={`flex flex-col items-center rounded-full px-5 py-1.5 leading-tight transition-colors ${
                    active === id && !base ? "bg-gradient-to-b from-gold-300 to-gold-500 text-maroon-950 shadow-inner" : "text-white/85 hover:text-white"
                  }`}
                >
                  <span className="font-telugu text-[14px]">{te}</span>
                  <span className="text-[16px] font-semibold">{label}</span>
                </a>
              </li>
            ))}
            <li>
              <a href="/gallery" className="flex flex-col items-center rounded-full px-5 py-1.5 leading-tight text-white/85 transition-colors hover:text-white">
                <span className="font-telugu text-[14px]">గ్యాలరీ</span>
                <span className="text-[16px] font-semibold">Gallery</span>
              </a>
            </li>
          </ul>

          <div className="flex items-center gap-2">
            <button onClick={() => setOpen(true)} className="relative grid h-12 w-12 place-items-center rounded-full border border-white/25 text-white transition hover:border-gold" aria-label="Open my event plan">
              <ClipboardList className="h-5 w-5" />
              {items.length > 0 && <Badge n={items.length} />}
            </button>
            <a href={`tel:${BRAND.phoneRaw}`} className="hidden items-center gap-3 rounded-full bg-gradient-to-b from-gold-300 to-gold-500 py-2 pl-4 pr-5 font-bold text-maroon-950 shadow-[inset_0_0_0_1.5px_rgba(255,255,255,.4)] transition hover:brightness-105 md:flex">
              <Phone className="h-5 w-5" strokeWidth={2.4} />
              <span className="flex flex-col leading-tight">
                <span className="font-telugu text-[13px]">కాల్ చేయండి</span>
                <span className="text-[16px]">{BRAND.phone}</span>
              </span>
            </a>
            <button onClick={() => setMenu(true)} className="flex h-12 items-center gap-2 rounded-full bg-white px-4 font-bold text-maroon-800 xl:hidden" aria-label="Open menu">
              <Menu className="h-6 w-6" />
              <span className="text-[16px]">Menu</span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menu && (
          <motion.div
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.55, ease: [0.7, 0, 0.2, 1] }}
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-maroon-950 px-6 pb-8 pt-6 xl:hidden"
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button onClick={() => setMenu(false)} className="flex h-12 items-center gap-2 rounded-full bg-white px-4 font-bold text-maroon-800" aria-label="Close menu">
                <X className="h-6 w-6" /> Close
              </button>
            </div>
            <ul className="mt-8 flex flex-col">
              {[...LINKS, ["Gallery", "గ్యాలరీ", "gallery"] as const].map(([label, te, id], i) => (
                <motion.li key={id} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + 0.06 * i }}>
                  <a
                    onClick={() => setMenu(false)}
                    href={id === "gallery" ? "/gallery" : `${base}#${id}`}
                    className="flex items-center gap-4 border-b border-white/10 py-4 text-white"
                  >
                    <span className="font-serif text-lg italic text-gold-300">0{i + 1}</span>
                    <span className="flex flex-col leading-tight">
                      <span className="font-telugu text-[20px] text-gold-300">{te}</span>
                      <span className="text-[28px] font-semibold tracking-tight">{label}</span>
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <a href={`tel:${BRAND.phoneRaw}`} className="btn-big mt-8 justify-center bg-gradient-to-b from-gold-300 to-gold-500 text-maroon-950">
              <Phone className="h-6 w-6" />
              <span className="flex flex-col items-start leading-tight">
                <span className="font-telugu text-[16px]">కాల్ చేయండి</span>
                <span>Call {BRAND.phone}</span>
              </span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Badge({ n }: { n: number }) {
  return (
    <span className="absolute -right-1 -top-1 grid h-6 min-w-6 place-items-center rounded-full bg-gold-300 px-1 text-[13px] font-bold text-maroon-950">
      {n}
    </span>
  );
}
