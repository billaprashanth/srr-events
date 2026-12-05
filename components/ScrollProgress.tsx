"use client";
import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  return <motion.div className="fixed inset-x-0 top-0 z-[65] h-[3px] origin-left bg-gradient-to-r from-maroon-700 via-gold-400 to-marigold" style={{ scaleX: x }} aria-hidden />;
}
