"use client";

import { useEffect, useRef, useState } from "react";

const openSophia = () => window.dispatchEvent(new Event("dialpilot:open-demo"));

/* ---------------- Book button (opens the AI receptionist) ---------------- */

export function BookButton({ children, variant = "dark", className = "" }: { children: React.ReactNode; variant?: "dark" | "light" | "rose"; className?: string }) {
  const styles = {
    dark: "bg-[#2b1d17] text-[#f8f1ea] hover:bg-[#3d2a21]",
    light: "border border-[#2b1d17]/25 text-[#2b1d17] hover:bg-[#2b1d17]/5",
    rose: "bg-[#c98b7d] text-white hover:bg-[#b97a6c]",
  }[variant];
  return (
    <button type="button" onClick={openSophia} className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition hover:-translate-y-0.5 ${styles} ${className}`}>
      {children}
    </button>
  );
}

/* ---------------- Live open / closed badge (US Eastern time) ---------------- */

const HOURS: Record<string, [number, number] | null> = {
  Mon: null,
  Tue: [9, 19],
  Wed: [9, 19],
  Thu: [9, 19],
  Fri: [9, 19],
  Sat: [9, 18],
  Sun: [10, 16],
};

export function OpenNow() {
  const [txt, setTxt] = useState<{ open: boolean; line: string } | null>(null);
  useEffect(() => {
    const tick = () => {
      const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(new Date());
      const wd = parts.find((p) => p.type === "weekday")!.value;
      const h = Number(parts.find((p) => p.type === "hour")!.value) + Number(parts.find((p) => p.type === "minute")!.value) / 60;
      const hrs = HOURS[wd];
      const open = !!hrs && h >= hrs[0] && h < hrs[1];
      const fmt = (n: number) => `${((n + 11) % 12) + 1} ${n >= 12 ? "PM" : "AM"}`;
      setTxt({
        open,
        line: open ? `Open now · until ${fmt(hrs![1])}` : "Closed now · our AI receptionist still books 24/7",
      });
    };
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 text-xs font-semibold text-[#2b1d17] shadow-sm backdrop-blur">
      <span className={`h-2 w-2 rounded-full ${txt?.open ? "bg-emerald-500" : "bg-[#c98b7d]"}`} />
      {txt ? txt.line : "Checking hours…"}
    </span>
  );
}

/* ---------------- Service menu + "build your visit" ---------------- */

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

export function ServiceMenu() {
  const [tab, setTab] = useState<keyof typeof MENU>("Cuts");
  const [picked, setPicked] = useState<string[]>([]);
  const all = Object.values(MENU).flat();
  const chosen = all.filter((s) => picked.includes(s.name));
  const total = chosen.reduce((a, s) => a + s.price, 0);
  const mins = chosen.reduce((a, s) => a + s.mins, 0);
  const toggle = (n: string) => setPicked((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]));

  return (
    <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
      <div className="rounded-[2rem] bg-white p-5 shadow-[0_30px_80px_-40px_rgba(43,29,23,0.35)] sm:p-8">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(MENU) as (keyof typeof MENU)[]).map((t) => (
            <button key={t} onClick={() => setTab(t)} aria-pressed={tab === t} className={`rounded-full px-5 py-2 text-sm font-semibold transition ${tab === t ? "bg-[#2b1d17] text-white" : "bg-[#f3e9e1] text-[#2b1d17] hover:bg-[#ecdcd0]"}`}>
              {t}
            </button>
          ))}
        </div>
        <ul key={tab} className="mt-6 divide-y divide-[#2b1d17]/10">
          {MENU[tab].map((s, i) => {
            const on = picked.includes(s.name);
            return (
              <li key={s.name} className="animate-rise" style={{ animationDelay: `${i * 60}ms` }}>
                <button onClick={() => toggle(s.name)} aria-pressed={on} className="group flex w-full items-center gap-4 py-4 text-left">
                  <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 text-xs transition ${on ? "border-[#c98b7d] bg-[#c98b7d] text-white" : "border-[#2b1d17]/25 group-hover:border-[#c98b7d]"}`}>
                    {on ? "✓" : "+"}
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold text-[#2b1d17]">{s.name}</span>
                    <span className="text-xs text-[#7a6258]">{s.mins} min · with {s.who}</span>
                  </span>
                  <span className="font-serif text-xl text-[#2b1d17]">{s.price === 0 ? "Free" : `${s.from ? "from " : ""}$${s.price}`}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex flex-col rounded-[2rem] bg-[#2b1d17] p-6 text-[#f8f1ea] sm:p-8 lg:sticky lg:top-6 lg:self-start">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#e6b9a9] uppercase">Your visit</p>
        {chosen.length === 0 ? (
          <p className="mt-4 text-sm text-[#d9c7bd]">Tap services to build your visit. We&apos;ll show the time and starting price.</p>
        ) : (
          <ul className="mt-4 space-y-2 text-sm">
            {chosen.map((s) => (
              <li key={s.name} className="animate-rise flex justify-between gap-3">
                <span>{s.name}</span>
                <button onClick={() => toggle(s.name)} className="text-[#e6b9a9] hover:text-white" aria-label={`Remove ${s.name}`}>
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
        <div className="my-5 h-px bg-white/15" />
        <div className="flex items-end justify-between">
          <span className="text-sm text-[#d9c7bd]">
            About {Math.floor(mins / 60) > 0 ? `${Math.floor(mins / 60)}h ` : ""}
            {mins % 60 ? `${mins % 60}m` : mins ? "" : "0m"}
          </span>
          <span className="font-serif text-4xl tabular-nums">{total ? `from $${total}` : "$0"}</span>
        </div>
        <BookButton variant="rose" className="mt-6 w-full">
          🎙 Book this by voice
        </BookButton>
        <p className="mt-3 text-center text-[11px] text-[#bfa79b]">Our AI receptionist answers instantly, day or night.</p>
      </div>
    </div>
  );
}

/* ---------------- Before / after slider ---------------- */

export function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const move = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  };
  return (
    <div
      ref={ref}
      className="relative aspect-[4/3] w-full cursor-ew-resize touch-none overflow-hidden rounded-[2rem] select-none"
      onPointerDown={(e) => {
        (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
        move(e.clientX);
      }}
      onPointerMove={(e) => e.buttons && move(e.clientX)}
    >
      {/* after */}
      <div className="absolute inset-0 bg-[linear-gradient(115deg,#f6e7c8_0%,#e9cf9f_30%,#d8b27a_55%,#f3e2c3_75%,#caa06a_100%)]">
        <div className="absolute inset-0 bg-[repeating-linear-gradient(100deg,transparent_0_14px,rgba(255,255,255,0.18)_14px_16px)]" />
        <span className="absolute right-4 bottom-4 rounded-full bg-white/80 px-3 py-1 text-xs font-bold text-[#2b1d17]">After · soft balayage</span>
      </div>
      {/* before */}
      <div className="absolute inset-0 bg-[linear-gradient(115deg,#5a3d2b_0%,#6e4a33_40%,#8a5a3a_70%,#5d3f2c_100%)]" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <div className="absolute inset-0 bg-[repeating-linear-gradient(100deg,transparent_0_14px,rgba(255,255,255,0.06)_14px_16px)]" />
        <span className="absolute bottom-4 left-4 rounded-full bg-black/50 px-3 py-1 text-xs font-bold text-white">Before</span>
      </div>
      <div className="absolute inset-y-0 w-0.5 bg-white shadow" style={{ left: `${pos}%` }}>
        <span className="absolute top-1/2 left-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-sm font-bold text-[#2b1d17] shadow-lg">⇆</span>
      </div>
      <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label="Compare before and after" className="absolute inset-0 opacity-0" />
    </div>
  );
}

/* ---------------- Stylist flip cards ---------------- */

const TEAM = [
  { name: "Emma", role: "Cuts & styling", tone: "from-[#e8c9b5] to-[#c98b7d]", does: ["Women’s cut & style", "Men’s haircut", "Blowout"] },
  { name: "Olivia", role: "Color & highlights", tone: "from-[#d7c2a0] to-[#a88452]", does: ["Root touch-up", "All-over color", "Highlights", "Free color consult"] },
  { name: "Sophia", role: "Balayage & treatments", tone: "from-[#c9b6c9] to-[#8f6f8f]", does: ["Balayage", "Deep conditioning"] },
];

export function Stylists() {
  const [flipped, setFlipped] = useState<string | null>(null);
  return (
    <div className="grid gap-5 sm:grid-cols-3">
      {TEAM.map((t) => {
        const f = flipped === t.name;
        return (
          <button
            key={t.name}
            onClick={() => setFlipped(f ? null : t.name)}
            onMouseEnter={() => setFlipped(t.name)}
            onMouseLeave={() => setFlipped(null)}
            className="group h-80 text-left [perspective:1200px]"
            aria-label={`${t.name}, ${t.role}`}
          >
            <div className={`relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] ${f ? "[transform:rotateY(180deg)]" : ""}`}>
              <div className={`absolute inset-0 flex flex-col justify-end rounded-[2rem] bg-gradient-to-br ${t.tone} p-6 [backface-visibility:hidden]`}>
                <span className="absolute top-6 left-6 grid h-16 w-16 place-items-center rounded-full bg-white/30 font-serif text-3xl text-white">{t.name[0]}</span>
                <p className="font-serif text-4xl text-white">{t.name}</p>
                <p className="text-sm font-semibold text-white/85">{t.role}</p>
                <p className="mt-3 text-xs text-white/70">Tap to see services →</p>
              </div>
              <div className="absolute inset-0 flex flex-col rounded-[2rem] bg-[#2b1d17] p-6 text-[#f8f1ea] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <p className="font-serif text-3xl">{t.name}&apos;s chair</p>
                <ul className="mt-4 space-y-2 text-sm text-[#e6d5cb]">
                  {t.does.map((d) => (
                    <li key={d}>✦ {d}</li>
                  ))}
                </ul>
                <span
                  role="link"
                  tabIndex={0}
                  onClick={(e) => {
                    e.stopPropagation();
                    openSophia();
                  }}
                  onKeyDown={(e) => e.key === "Enter" && openSophia()}
                  className="mt-auto rounded-full bg-[#c98b7d] px-4 py-2.5 text-center text-sm font-semibold text-white"
                >
                  Book with {t.name}
                </span>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
