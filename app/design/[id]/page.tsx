import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Phone } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { WhatsAppIcon } from "@/components/ui";
import { BRAND, PHOTOS, catLabel, catTe, designUrl, opt, photoTitle, srcSet, waLink } from "@/lib/data";

/** One page per design, so a WhatsApp message can carry a link that previews the photo. */
export function generateStaticParams() {
  return PHOTOS.map((p) => ({ id: p.id }));
}
export const dynamicParams = false;

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const p = PHOTOS.find((x) => x.id === id);
  if (!p) return {};
  const title = `${photoTitle(p)} · BILLA Events`;
  const description = `${catLabel(p.cat)} (${catTe(p.cat)}) decoration by BILLA Events, Kathlapur. Call ${BRAND.phone}.`;
  const h = Math.round((p.h * 640) / p.w);
  return {
    title,
    description,
    alternates: { canonical: `/design/${id}` },
    openGraph: { title, description, url: `/design/${id}`, type: "article", images: [{ url: `/og/${id}.jpg`, width: 640, height: h, alt: title }] },
    twitter: { card: "summary_large_image", images: [`/og/${id}.jpg`] },
  };
}

export default async function DesignPage({ params }: Props) {
  const { id } = await params;
  const p = PHOTOS.find((x) => x.id === id);
  if (!p) notFound();
  const title = photoTitle(p);
  return (
    <>
      <Nav base="/" />
      <main className="bg-maroon-950 pb-20 pt-32 text-white sm:pt-40">
        <div className="shell">
          <Link href={`/gallery?c=${p.cat}`} className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/25 px-5 text-[17px] font-semibold">
            <ArrowLeft className="h-5 w-5" /> <span className="font-telugu">మరిన్ని ఫోటోలు</span> · More photos
          </Link>
          <p className="mt-8 font-telugu-display text-[clamp(1.8rem,4vw,2.6rem)] text-gold-300">{catTe(p.cat)}</p>
          <h1 className="h-display mt-2 text-[clamp(2.2rem,5vw,4rem)]">{title}</h1>
          <div className="mt-8 overflow-hidden rounded-[24px] shadow-[0_0_0_1px_rgba(230,198,119,.4)]">
            <img src={opt(p.id, 1920)} srcSet={srcSet(p.id)} sizes="100vw" width={p.w} height={p.h} alt={`${catLabel(p.cat)} by BILLA Events`} className="h-auto w-full" />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={waLink(`నమస్తే BILLA Events! I want this design: ${title}\n${designUrl(p.id)}`)}
              target="_blank"
              rel="noreferrer"
              className="btn-big bg-[#128C4A] text-white"
            >
              <WhatsAppIcon className="h-6 w-6" />
              <span className="flex flex-col items-start leading-tight">
                <span className="font-telugu text-[16px]">ఈ డిజైన్ కావాలి</span>
                <span>I want this design</span>
              </span>
            </a>
            <a href={`tel:${BRAND.phoneRaw}`} className="btn-big bg-gradient-to-b from-gold-300 to-gold-500 text-maroon-950">
              <Phone className="h-6 w-6" />
              <span className="flex flex-col items-start leading-tight">
                <span className="font-telugu text-[16px]">కాల్ చేయండి</span>
                <span>Call {BRAND.phone}</span>
              </span>
            </a>
          </div>
        </div>
      </main>
      <Footer base="/" />
    </>
  );
}
