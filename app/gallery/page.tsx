import { Suspense } from "react";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import GalleryGrid from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery · గ్యాలరీ · BILLA Events",
  description: "Real wedding mandapams, reception stages, haldi setups, entrances, birthday and cradle ceremony décor by BILLA Events, Kathlapur.",
};

export default function GalleryPage() {
  return (
    <>
      <Nav base="/" />
      <main className="bg-white">
        <div className="bg-maroon-950 pb-16 pt-36 text-white sm:pt-44">
          <div className="shell">
            <p className="font-telugu-display text-[clamp(1.8rem,4vw,2.6rem)] text-gold-300">మా అలంకరణల గ్యాలరీ</p>
            <h1 className="h-display mt-2 text-[clamp(2.8rem,8vw,7rem)]">
              Our <span className="font-serif font-normal italic text-gold-300">Gallery.</span>
            </h1>
            <p className="mt-5 max-w-[52ch] text-[19px] text-white/85">Every photo here is a setup our crew built. Pick a type below, then tap any photo to see it large and ask us about it on WhatsApp.</p>
          </div>
        </div>
        <Suspense>
          <GalleryGrid />
        </Suspense>
      </main>
      <Footer base="/" />
    </>
  );
}
