import { TICKER } from "@/lib/data";

export default function Ticker({ className = "" }: { className?: string }) {
  const row = (
    <div className="flex shrink-0 items-center">
      {TICKER.map(([en, te, line]) => (
        <span key={en} className="flex items-center whitespace-nowrap px-5 text-[17px] sm:text-[19px]">
          <span className="mr-4 text-[12px] text-gold-300">◆</span>
          <b className="mr-2 font-telugu text-gold-300">{te}</b>
          <b className="mr-3 font-bold text-white">{en}</b>
          <span className="text-white/75">{line}</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`relative overflow-hidden bg-maroon-950 py-4 ${className}`} aria-hidden>
      <div className="flex w-max animate-marquee">
        {row}
        {row}
      </div>
    </div>
  );
}
