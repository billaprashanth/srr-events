"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const PETALS = [
  "M24 3c4 5 5 11 0 19-5-8-4-14 0-19Z",
  "M24 22c2-7 7-11 13-12-1 7-6 11-13 12Z",
  "M24 22c-2-7-7-11-13-12 1 7 6 11 13 12Z",
  "M24 22c5-3 11-4 18-2-5 4-11 5-18 2Z",
  "M24 22c-5-3-11-4-18-2 5 4 11 5 18 2Z",
];

/** Opening curtain: the BILLA Events lotus blooms, the name appears, then the curtain lifts. Shown once per visit. */
export default function Intro() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(true);

  useEffect(() => {
    const seen = reduce || sessionStorage.getItem("srr-intro");
    sessionStorage.setItem("srr-intro", "1");
    const t = setTimeout(() => setShow(false), seen ? 0 : 2300);
    return () => clearTimeout(t);
  }, [reduce]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-maroon-950"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }}
          onClick={() => setShow(false)}
          aria-hidden
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-[.08]"
            style={{ backgroundImage: "radial-gradient(#E6C677 1px, transparent 1px)", backgroundSize: "22px 22px" }}
          />
          <svg viewBox="0 0 48 32" className="h-24 w-36 text-gold-300 sm:h-32 sm:w-48" fill="none" stroke="currentColor" strokeWidth="1.1">
            {PETALS.map((d, i) => (
              <motion.path
                key={d}
                d={d}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease: "easeInOut" }}
              />
            ))}
            <motion.path d="M8 27h32" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.8 }} />
          </svg>
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.6em" }}
            animate={{ opacity: 1, letterSpacing: "0.24em" }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-5 font-serif text-3xl text-white sm:text-4xl"
          >
            BILLA EVENTS
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.2 }}
            className="mt-3 font-telugu-display text-2xl text-gold-300 sm:text-3xl"
          >
            శుభమస్తు
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
