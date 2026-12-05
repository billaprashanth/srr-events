"use client";
import { useState } from "react";
import { MapPin, Phone, Send } from "lucide-react";
import { BRAND, designUrl, waLink } from "@/lib/data";
import { usePlan } from "@/lib/plan";
import { SectionTitle, WhatsAppIcon } from "./ui";
import Reveal from "./Reveal";

const EVENTS = [
  "పెళ్లి · Wedding",
  "రిసెప్షన్ · Reception",
  "హల్దీ / మంగళస్నానం · Haldi",
  "నిశ్చితార్థం · Engagement",
  "పుట్టినరోజు · Birthday",
  "బారసాల / ఉయ్యాల · Cradle ceremony",
  "గృహప్రవేశం · House warming",
  "ఇతర · Other",
];

export function buildMessage(
  f: Record<string, string>,
  items: { title: string; kind: string; image?: string }[],
) {
  const lines = [
    "Hi BILLA Events! I'd like to plan an event.",
    "",
    f.name && `Name: ${f.name}`,
    f.phone && `Phone: ${f.phone}`,
    f.event && `Event: ${f.event}`,
    f.date && `Date: ${f.date}`,
    f.venue && `Venue: ${f.venue}`,
    f.guests && `Guests: ${f.guests}`,
    items.length > 0 && "",
    items.length > 0 && "From my plan on your website:",
    ...items.flatMap((x, i) => [
      `${i + 1}. ${x.title} (${x.kind})`,
      ...(x.image ? [`   Photo: ${designUrl(x.image)}`] : []),
    ]),
    f.note && "",
    f.note && `Note: ${f.note}`,
  ];
  return lines
    .filter((l) => l !== false && l !== undefined && l !== null)
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export default function Contact() {
  const { items } = usePlan();
  const [f, setF] = useState<Record<string, string>>({ event: EVENTS[0] });
  const set =
    (k: string) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) =>
      setF((p) => ({ ...p, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(waLink(buildMessage(f, items)), "_blank", "noopener");
  };

  const field =
    "w-full min-h-[60px] rounded-2xl border-2 border-ink/15 bg-white px-5 py-4 text-[18px] outline-none transition placeholder:text-ink/35 focus:border-gold focus:ring-4 focus:ring-gold/15";

  return (
    <section
      id="contact"
      className="relative bg-white pb-20 pt-28 sm:pb-28 sm:pt-32"
    >
      <div className="shell grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div>
          <Reveal>
            <SectionTitle te="మీ వేడుకను ప్లాన్ చేద్దాం">
              Let&apos;s plan your <span className="grad">celebration.</span>
            </SectionTitle>
          </Reveal>
          <p className="mt-5 max-w-[46ch] text-[19px] text-ink/70">
            Easiest way: just call us. Or fill in the date and the venue below, and WhatsApp opens with everything already written.
          </p>

          <form onSubmit={submit} className="mt-9 grid gap-3.5 sm:grid-cols-2">
            <input
              required
              className={field}
              placeholder="పేరు · Your name"
              value={f.name || ""}
              onChange={set("name")}
              autoComplete="name"
            />
            <input
              required
              className={field}
              placeholder="ఫోన్ నంబర్ · Phone number"
              inputMode="tel"
              value={f.phone || ""}
              onChange={set("phone")}
              autoComplete="tel"
            />
            <select
              className={field}
              value={f.event}
              onChange={set("event")}
              aria-label="Event type"
            >
              {EVENTS.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
            <input
              className={field}
              type="date"
              value={f.date || ""}
              onChange={set("date")}
              aria-label="Event date"
            />
            <input
              className={field}
              placeholder="ఊరు / వేదిక · Venue or town"
              value={f.venue || ""}
              onChange={set("venue")}
            />
            <input
              className={field}
              placeholder="అతిథులు · Approx. guests"
              inputMode="numeric"
              value={f.guests || ""}
              onChange={set("guests")}
            />
            <textarea
              className={`${field} min-h-[110px] sm:col-span-2`}
              placeholder="ఇంకా ఏమైనా? · Colours, flowers, a design you liked…"
              value={f.note || ""}
              onChange={set("note")}
            />
            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button type="submit" className="btn-big bg-[#128C4A] text-white">
                <Send className="h-6 w-6" />
                <span className="flex flex-col items-start leading-tight">
                  <span className="font-telugu text-[16px]">వాట్సాప్ లో పంపండి</span>
                  <span>Send on WhatsApp</span>
                </span>
              </button>
              {items.length > 0 && (
                <span className="text-[17px] text-ink/65">
                  + {items.length} item{items.length > 1 ? "s" : ""} from your
                  plan
                </span>
              )}
            </div>
          </form>
        </div>

        <div className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="group rounded-3xl bg-maroon-800 p-6 text-white transition hover:bg-maroon-700"
            >
              <Phone className="h-6 w-6 text-gold-300" />
              <p className="mt-6 font-telugu text-[18px] text-gold-300">కాల్ చేయండి</p>
              <p className="text-[16px] text-white/75">Call {BRAND.owner}</p>
              <p className="mt-1 text-[26px] font-semibold tracking-tight">
                {BRAND.phone}
              </p>
            </a>
            <a
              href={waLink("Hi BILLA Events!")}
              target="_blank"
              rel="noreferrer"
              className="rounded-3xl bg-[#128C4A] p-6 text-white transition hover:brightness-110"
            >
              <WhatsAppIcon className="h-6 w-6" />
              <p className="mt-6 font-telugu text-[18px]">వాట్సాప్</p>
              <p className="text-[16px] text-white/80">WhatsApp</p>
              <p className="mt-1 text-[26px] font-semibold tracking-tight">
                Chat with us
              </p>
            </a>
          </div>
          <div className="overflow-hidden rounded-3xl border border-ink/10">
            <iframe
              title="BILLA Events location map"
              src={`https://www.google.com/maps?q=${encodeURIComponent(BRAND.mapQuery)}&output=embed`}
              className="h-[300px] w-full border-0 grayscale-[.3] lg:h-[340px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="flex items-start gap-3 bg-ivory p-5">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-maroon-700" />
              <div>
                <p className="font-semibold">BILLA Events</p>
                <p className="text-ink/60">{BRAND.address}</p>
                <a
                  className="mt-3 inline-flex min-h-[48px] items-center rounded-full bg-maroon-700 px-5 text-[17px] font-semibold text-white"
                  target="_blank"
                  rel="noreferrer"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BRAND.mapQuery)}`}
                >
                  దారి చూపించు · Get directions →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
