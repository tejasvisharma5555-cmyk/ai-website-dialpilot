"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { HOURS } from "@/lib/luxe-hours";
import cutsImg from "@/public/demo-salon/cuts.jpg";
import colorImg from "@/public/demo-salon/color.jpg";
import treatImg from "@/public/demo-salon/treatments.jpg";
import emmaImg from "@/public/demo-salon/emma.jpg";
import oliviaImg from "@/public/demo-salon/olivia.jpg";
import sophiaImg from "@/public/demo-salon/sophia.jpg";
import beachWaves from "@/public/demo-salon/fl-beach-waves.jpg";
import livedIn from "@/public/demo-salon/fl-lived-in.jpg";
import sunnyBob from "@/public/demo-salon/fl-sunny-bob.jpg";
import copper from "@/public/demo-salon/fl-copper.jpg";
import bronde from "@/public/demo-salon/fl-bronde.jpg";
import vivid from "@/public/demo-salon/fl-vivid.jpg";
import updo from "@/public/demo-salon/fl-updo.jpg";

const openReceptionist = () => window.dispatchEvent(new Event("dialpilot:open-demo"));

/* ---------------- Book button ---------------- */

export function Book({
  children,
  variant = "ocean",
  className = "",
}: {
  children: React.ReactNode;
  variant?: "ocean" | "coral" | "ghost" | "white";
  className?: string;
}) {
  const v = {
    ocean: "bg-[#0b3640] text-white hover:bg-[#0f4855]",
    coral: "bg-[#ff6f59] text-white hover:bg-[#f45b44] shadow-[0_14px_30px_-12px_rgba(255,111,89,0.8)]",
    ghost: "border border-[#0b3640]/25 text-[#0b3640] hover:bg-[#0b3640]/5",
    white: "bg-white text-[#0b3640] hover:bg-[#fff4ec]",
  }[variant];
  return (
    <button
      type="button"
      onClick={openReceptionist}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition hover:-translate-y-0.5 ${v} ${className}`}
    >
      {children}
    </button>
  );
}

export function MicIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className} aria-hidden>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
    </svg>
  );
}

/* ---------------- Florida time + sun arc ---------------- */

const fmtH = (n: number) => `${((n + 11) % 12) + 1} ${n >= 12 ? "PM" : "AM"}`;

function useFloridaNow() {
  const [now, setNow] = useState<{ wd: string; h: number; label: string } | null>(null);
  useEffect(() => {
    const tick = () => {
      const d = new Date();
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        weekday: "short",
        hour: "numeric",
        minute: "numeric",
        hourCycle: "h23",
      }).formatToParts(d);
      const get = (t: string) => parts.find((p) => p.type === t)!.value;
      const h = Number(get("hour")) + Number(get("minute")) / 60;
      const label = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour: "numeric", minute: "2-digit" }).format(d);
      setNow({ wd: get("weekday"), h, label });
    };
    tick();
    const id = window.setInterval(tick, 20000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

export function OpenBadge({ dark = false }: { dark?: boolean }) {
  const now = useFloridaNow();
  const hrs = now ? HOURS[now.wd] : null;
  const open = !!now && !!hrs && now.h >= hrs[0] && now.h < hrs[1];
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold backdrop-blur ${
        dark ? "bg-white/15 text-white" : "bg-white/80 text-[#0b3640] shadow-sm"
      }`}
    >
      <span className="relative flex h-2 w-2">
        <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${open ? "bg-emerald-400" : "bg-[#ff6f59]"}`} />
        <span className={`relative inline-flex h-2 w-2 rounded-full ${open ? "bg-emerald-500" : "bg-[#ff6f59]"}`} />
      </span>
      {!now ? "Checking Florida time…" : open ? `Open now · until ${fmtH(hrs![1])}` : "Closed now · our AI receptionist books 24/7"}
    </span>
  );
}

/** A sun travelling across the sky, positioned by the real time in Florida. */
export function SunClock() {
  const now = useFloridaNow();
  const t = now ? Math.min(1, Math.max(0, (now.h - 6) / 14)) : 0.4; // 6 AM → 8 PM
  const day = !!now && now.h >= 6 && now.h < 20;
  const hrs = now ? HOURS[now.wd] : null;
  const open = !!now && !!hrs && now.h >= hrs[0] && now.h < hrs[1];
  const x = 20 + t * 260;
  const y = 130 - Math.sin(t * Math.PI) * 105;
  return (
    <div className="rounded-[2rem] bg-white/10 p-6 text-white ring-1 ring-white/20 backdrop-blur-md">
      <p className="text-xs font-semibold tracking-[0.25em] text-[#ffd2b8] uppercase">Right now in Florida</p>
      <p className="mt-1 font-display text-5xl tabular-nums">{now ? now.label : "—"}</p>
      <svg viewBox="0 0 300 150" className="mt-3 w-full" aria-hidden>
        <path d="M20 130 Q150 -80 280 130" fill="none" stroke="rgba(255,255,255,0.35)" strokeDasharray="4 6" strokeWidth="2" />
        <line x1="0" y1="130" x2="300" y2="130" stroke="rgba(255,255,255,0.35)" />
        {day ? (
          <g>
            <circle cx={x} cy={y} r="22" fill="#ffb38a" opacity="0.35" />
            <circle cx={x} cy={y} r="13" fill="#ffd2b8" />
          </g>
        ) : (
          <g>
            <circle cx="150" cy="45" r="13" fill="#e9eef7" />
            <circle cx="157" cy="40" r="11" fill="#0b3640" opacity="0.85" />
          </g>
        )}
      </svg>
      <div className="mt-2 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-2xl bg-white/10 p-3">
          <p className="text-white/70">Salon</p>
          <p className="font-semibold">{now ? (open ? `Open till ${fmtH(hrs![1])}` : "Closed") : "…"}</p>
        </div>
        <div className="rounded-2xl bg-[#ff6f59]/90 p-3">
          <p className="text-white/80">AI receptionist</p>
          <p className="font-semibold">Answering now</p>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Services: photo cards + build-your-visit menu ---------------- */

type Service = { name: string; price: number; mins: number; who: string; from?: boolean };
const MENU: Record<string, Service[]> = {
  Cuts: [
    { name: "Women’s cut & style", price: 65, mins: 60, who: "Emma", from: true },
    { name: "Men’s haircut", price: 35, mins: 30, who: "Emma", from: true },
    { name: "Blowout", price: 45, mins: 45, who: "Emma", from: true },
  ],
  Color: [
    { name: "Color consultation", price: 0, mins: 15, who: "Olivia" },
    { name: "Root touch-up", price: 85, mins: 90, who: "Olivia", from: true },
    { name: "All-over color", price: 120, mins: 120, who: "Olivia", from: true },
    { name: "Partial highlights", price: 150, mins: 150, who: "Olivia", from: true },
    { name: "Full highlights", price: 200, mins: 180, who: "Olivia", from: true },
  ],
  Treatments: [
    { name: "Balayage", price: 225, mins: 180, who: "Sophia", from: true },
    { name: "Deep conditioning", price: 40, mins: 30, who: "Sophia", from: true },
  ],
};
type Tab = keyof typeof MENU;

const CATS: { tab: Tab; img: StaticImageData; blurb: string; from: number }[] = [
  { tab: "Cuts", img: cutsImg, blurb: "Cuts, men’s cuts and humidity-proof blowouts.", from: 35 },
  { tab: "Color", img: colorImg, blurb: "Root touch-ups, all-over color and highlights.", from: 85 },
  { tab: "Treatments", img: treatImg, blurb: "Beach-ready balayage and deep conditioning.", from: 40 },
];

export function ServiceCards() {
  const go = (t: string) => {
    window.dispatchEvent(new CustomEvent("luxe:tab", { detail: t }));
    document.getElementById("prices")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {CATS.map((c, i) => (
        <button
          key={c.tab}
          onClick={() => go(c.tab)}
          className={`group relative overflow-hidden rounded-[2.25rem] text-left ${i === 1 ? "md:translate-y-10" : ""} aspect-[4/5]`}
        >
          <Image
            src={c.img}
            alt={`${c.tab} at Luxe Hair Salon`}
            fill
            placeholder="blur"
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-[#0b3640]/90 via-[#0b3640]/15 to-transparent" />
          <span className="absolute top-5 left-5 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-[#0b3640]">from ${c.from}</span>
          <span className="absolute inset-x-0 bottom-0 p-6 text-white">
            <span className="block font-display text-4xl">{c.tab}</span>
            <span className="mt-1 block text-sm text-white/80">{c.blurb}</span>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#ffd2b8] transition group-hover:gap-3">
              See prices <span aria-hidden>→</span>
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}

export function ServiceMenu() {
  const [tab, setTab] = useState<Tab>("Cuts");
  const [picked, setPicked] = useState<string[]>([]);
  const chosen = Object.values(MENU)
    .flat()
    .filter((s) => picked.includes(s.name));
  const total = chosen.reduce((a, s) => a + s.price, 0);
  const mins = chosen.reduce((a, s) => a + s.mins, 0);
  const toggle = (n: string) => setPicked((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]));
  useEffect(() => {
    const on = (e: Event) => {
      const t = (e as CustomEvent<string>).detail;
      if (t in MENU) setTab(t as Tab);
    };
    window.addEventListener("luxe:tab", on);
    return () => window.removeEventListener("luxe:tab", on);
  }, []);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
      <div className="rounded-[2.25rem] bg-white p-5 shadow-[0_30px_80px_-40px_rgba(11,54,64,0.35)] sm:p-8">
        <div className="inline-flex rounded-full bg-[#eaf6f3] p-1">
          {(Object.keys(MENU) as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              aria-pressed={tab === t}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition sm:px-5 ${
                tab === t ? "bg-[#0b3640] text-white shadow" : "text-[#0b3640] hover:bg-white"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <ul key={tab} className="mt-6 divide-y divide-[#0b3640]/10">
          {MENU[tab].map((s, i) => {
            const on = picked.includes(s.name);
            return (
              <li key={s.name} className="animate-rise" style={{ animationDelay: `${i * 60}ms` }}>
                <button onClick={() => toggle(s.name)} aria-pressed={on} className="group flex w-full items-center gap-4 py-4 text-left">
                  <span
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 text-xs transition ${
                      on ? "border-[#128a8a] bg-[#128a8a] text-white" : "border-[#0b3640]/20 text-[#0b3640] group-hover:border-[#128a8a]"
                    }`}
                  >
                    {on ? "✓" : "+"}
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold text-[#0b3640]">{s.name}</span>
                    <span className="text-xs text-[#4f6f75]">
                      {s.mins} min · with {s.who}
                    </span>
                  </span>
                  <span className="font-display text-xl text-[#0b3640]">{s.price === 0 ? "Free" : `${s.from ? "from " : ""}$${s.price}`}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="relative flex flex-col overflow-hidden rounded-[2.25rem] bg-[#0b3640] p-6 text-white sm:p-8 lg:sticky lg:top-24 lg:self-start">
        <span aria-hidden className="absolute -top-16 -right-16 h-44 w-44 rounded-full bg-[#ff6f59]/40 blur-2xl" />
        <p className="relative text-xs font-semibold tracking-[0.2em] text-[#9fe0d6] uppercase">Your visit</p>
        {chosen.length === 0 ? (
          <p className="relative mt-4 text-sm text-white/70">Tap services to build your visit. We&apos;ll show the time and starting price.</p>
        ) : (
          <ul className="relative mt-4 space-y-2 text-sm">
            {chosen.map((s) => (
              <li key={s.name} className="animate-rise flex justify-between gap-3">
                <span>{s.name}</span>
                <button onClick={() => toggle(s.name)} className="text-[#9fe0d6] hover:text-white" aria-label={`Remove ${s.name}`}>
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
        <div className="relative my-5 h-px bg-white/15" />
        <div className="relative flex items-end justify-between">
          <span className="text-sm text-white/70">
            About {Math.floor(mins / 60) > 0 ? `${Math.floor(mins / 60)}h ` : ""}
            {mins % 60 ? `${mins % 60}m` : mins ? "" : "0m"}
          </span>
          <span className="font-display text-4xl tabular-nums">{total ? `from $${total}` : "$0"}</span>
        </div>
        <Book variant="coral" className="relative mt-6 w-full">
          <MicIcon /> Book this by voice
        </Book>
        <p className="relative mt-3 text-center text-[11px] text-white/55">Our AI receptionist answers instantly, day or night.</p>
      </div>
    </div>
  );
}

/* ---------------- "Find your Florida look" picker ---------------- */

const VIBES = [
  { key: "beach", label: "Beach days", emoji: "🌊", look: "Sun-kissed balayage", service: "Balayage", price: "from $225", who: "Sophia", img: beachWaves, why: "Soft, hand-painted brightness that grows out with no harsh lines. Made for salt, sun and long weekends." },
  { key: "night", label: "Date night", emoji: "🌙", look: "Glossy blowout", service: "Blowout", price: "from $45", who: "Emma", img: bronde, why: "Smooth, bouncy volume that holds up in the humidity, from dinner to the rooftop." },
  { key: "easy", label: "Wash & go", emoji: "☀️", look: "Easy everyday cut", service: "Women’s cut & style", price: "from $65", who: "Emma", img: sunnyBob, why: "A shape that air-dries well, so mornings take minutes, not an hour." },
  { key: "bold", label: "Make a statement", emoji: "🦩", look: "Bold all-over color", service: "All-over color", price: "from $120", who: "Olivia", img: vivid, why: "Go bright. Start with a free color consult and leave with something unforgettable." },
] as const;

export function LookPicker() {
  const [k, setK] = useState<(typeof VIBES)[number]["key"]>("beach");
  const v = VIBES.find((x) => x.key === k)!;
  return (
    <div className="grid items-stretch gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="flex flex-col">
        <p className="text-sm font-semibold text-[#0b3640]">What does your week look like?</p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {VIBES.map((x) => (
            <button
              key={x.key}
              onClick={() => setK(x.key)}
              aria-pressed={k === x.key}
              className={`rounded-3xl border p-4 text-left transition ${
                k === x.key
                  ? "border-[#0b3640] bg-[#0b3640] text-white shadow-lg"
                  : "border-[#0b3640]/15 bg-white text-[#0b3640] hover:-translate-y-0.5 hover:border-[#0b3640]/40"
              }`}
            >
              <span className="text-2xl" aria-hidden>
                {x.emoji}
              </span>
              <span className="mt-2 block font-semibold">{x.label}</span>
            </button>
          ))}
        </div>
        <p className="mt-5 text-xs text-[#4f6f75]">Not sure? Our receptionist can help you choose and book in one call.</p>
      </div>
      <div key={v.key} className="animate-rise grid overflow-hidden rounded-[2.25rem] bg-white shadow-[0_30px_80px_-40px_rgba(11,54,64,0.45)] sm:grid-cols-2">
        <div className="relative aspect-[4/5] sm:aspect-auto sm:min-h-[22rem]">
          <Image src={v.img} alt={v.look} fill placeholder="blur" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col p-6 sm:p-7">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#ff6f59] uppercase">Your Florida look</p>
          <p className="mt-2 font-display text-3xl leading-tight text-[#0b3640]">{v.look}</p>
          <p className="mt-3 text-sm text-[#4f6f75]">{v.why}</p>
          <dl className="mt-5 space-y-2 text-sm">
            <div className="flex justify-between border-b border-[#0b3640]/10 pb-2">
              <dt className="text-[#4f6f75]">Service</dt>
              <dd className="font-semibold text-[#0b3640]">{v.service}</dd>
            </div>
            <div className="flex justify-between border-b border-[#0b3640]/10 pb-2">
              <dt className="text-[#4f6f75]">Price</dt>
              <dd className="font-semibold text-[#0b3640]">{v.price}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#4f6f75]">Stylist</dt>
              <dd className="font-semibold text-[#0b3640]">{v.who}</dd>
            </div>
          </dl>
          <Book variant="coral" className="mt-auto w-full !mt-6">
            <MicIcon /> Book this look
          </Book>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Lookbook carousel ---------------- */

const LOOKS: { img: StaticImageData; name: string; service: string }[] = [
  { img: beachWaves, name: "Beach waves", service: "Balayage" },
  { img: livedIn, name: "Lived-in blonde", service: "Partial highlights" },
  { img: copper, name: "Sunset copper", service: "All-over color" },
  { img: updo, name: "Easy updo", service: "Cut & style" },
  { img: sunnyBob, name: "Sunny bob", service: "Women’s cut & style" },
  { img: vivid, name: "Neon lagoon", service: "All-over color" },
  { img: bronde, name: "Soft bronde", service: "Root touch-up" },
];

export function LookCarousel() {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 600), behavior: "smooth" });
  };
  return (
    <div>
      <div className="mb-6 flex justify-end gap-2">
        <button onClick={() => scroll(-1)} aria-label="Previous looks" className="grid h-12 w-12 place-items-center rounded-full border border-[#0b3640]/20 text-[#0b3640] transition hover:bg-[#0b3640] hover:text-white">
          ←
        </button>
        <button onClick={() => scroll(1)} aria-label="Next looks" className="grid h-12 w-12 place-items-center rounded-full border border-[#0b3640]/20 text-[#0b3640] transition hover:bg-[#0b3640] hover:text-white">
          →
        </button>
      </div>
      <div
        ref={ref}
        className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-4 [scrollbar-width:none] sm:-mx-6 sm:px-6 [&::-webkit-scrollbar]:hidden"
      >
        {LOOKS.map((l) => (
          <figure key={l.name} className="group relative aspect-[4/5] w-[72%] shrink-0 snap-start overflow-hidden rounded-[2rem] sm:w-[42%] lg:w-[30%]">
            <Image src={l.img} alt={`${l.name}, ${l.service}`} fill placeholder="blur" sizes="(min-width: 1024px) 30vw, (min-width: 640px) 42vw, 72vw" className="object-cover transition duration-700 group-hover:scale-105" />
            <span className="absolute inset-0 bg-gradient-to-t from-[#0b3640]/80 via-transparent to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
              <span>
                <span className="block font-display text-2xl">{l.name}</span>
                <span className="text-xs text-white/80">{l.service}</span>
              </span>
              <button onClick={openReceptionist} className="shrink-0 rounded-full bg-white/90 px-3.5 py-2 text-xs font-bold text-[#0b3640] transition hover:bg-white">
                Book
              </button>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Team ---------------- */

const TEAM = [
  { name: "Emma", role: "Cuts & styling", img: emmaImg, does: ["Women’s cut & style", "Men’s haircut", "Blowout"] },
  { name: "Olivia", role: "Color & highlights", img: oliviaImg, does: ["Root touch-up", "All-over color", "Highlights", "Free color consult"] },
  { name: "Sophia", role: "Balayage & treatments", img: sophiaImg, does: ["Balayage", "Deep conditioning"] },
];

export function Team() {
  return (
    <div className="grid gap-6 sm:grid-cols-3">
      {TEAM.map((t) => (
        <article key={t.name} className="group">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-[#eaf6f3]">
            <Image src={t.img} alt={`${t.name}, ${t.role}`} fill placeholder="blur" sizes="(min-width: 640px) 33vw, 100vw" className="object-cover object-top transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-x-3 bottom-3 rounded-3xl bg-white/95 p-4 shadow-lg sm:translate-y-4 sm:opacity-0 backdrop-blur transition duration-300 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100">
              <ul className="space-y-1 text-sm text-[#0b3640]">
                {t.does.map((d) => (
                  <li key={d}>✦ {d}</li>
                ))}
              </ul>
              <button onClick={openReceptionist} className="mt-3 w-full rounded-full bg-[#ff6f59] py-2.5 text-sm font-semibold text-white">
                Book with {t.name}
              </button>
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <p className="font-display text-3xl text-[#0b3640]">{t.name}</p>
            <p className="text-sm text-[#4f6f75]">{t.role}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
