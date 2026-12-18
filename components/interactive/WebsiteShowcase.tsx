"use client";

import { useState } from "react";

type Spot = { id: string; x: number; y: number; title: string; body: string };

// Conversion elements we build into every salon site (positions are % of the mock frame).
const SPOTS: Spot[] = [
  { id: "book", x: 79, y: 11, title: "“Book now” always in reach", body: "A sticky button on every page, so a visitor is one tap from a booking." },
  { id: "hero", x: 30, y: 36, title: "A headline that sells", body: "Clear promise, real photos of your work, and your best offer above the fold." },
  { id: "menu", x: 26, y: 72, title: "Prices people can see", body: "Your service menu with prices, so clients stop calling just to ask." },
  { id: "ai", x: 84, y: 82, title: "AI receptionist built in", body: "Visitors can talk to your AI receptionist right on the site, day or night." },
  { id: "speed", x: 60, y: 54, title: "Fast on every phone", body: "Most clients find you on their phone. We build mobile-first and keep it quick." },
];

export default function WebsiteShowcase() {
  const [active, setActive] = useState(SPOTS[0].id);
  const [view, setView] = useState<"desktop" | "phone">("desktop");
  const spot = SPOTS.find((s) => s.id === active)!;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
      <div>
        <div className="mb-4 flex items-center justify-between">
          <p className="text-xs text-mist">Tap the gold dots to see what makes it convert.</p>
          <div className="inline-flex rounded-full border border-line bg-ink p-1 text-xs font-semibold">
            {(["desktop", "phone"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                aria-pressed={view === v}
                className={`rounded-full px-3 py-1.5 capitalize transition ${view === v ? "bg-champagne text-ink" : "text-mist hover:text-cream"}`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        {/* Mock salon website */}
        <div
          className={`relative mx-auto overflow-hidden border border-champagne/25 bg-cream text-ink shadow-[0_40px_100px_-30px_rgba(201,166,107,0.35)] transition-all duration-500 ${
            view === "desktop" ? "aspect-[16/11] w-full rounded-2xl" : "aspect-[9/17] w-[260px] rounded-[2.2rem] border-[6px] border-ink"
          }`}
        >
          {view === "desktop" && (
            <div className="flex h-6 items-center gap-1.5 bg-ink-2 px-3">
              {["#e88", "#ec6", "#7c8"].map((c) => (
                <span key={c} className="h-2 w-2 rounded-full" style={{ background: c }} />
              ))}
              <span className="ml-3 h-3 flex-1 rounded bg-white/10" />
            </div>
          )}
          <div className="relative h-full p-[6%] pt-[4%]">
            {/* nav */}
            <div className="flex items-center justify-between">
              <span className="font-serif text-[clamp(10px,2vw,18px)] font-semibold">Your Salon</span>
              <span className="rounded-full bg-ink px-[1.2em] py-[0.5em] text-[clamp(7px,1.1vw,11px)] font-semibold text-cream">Book now</span>
            </div>
            {/* hero */}
            <div className={`mt-[6%] grid gap-[4%] ${view === "desktop" ? "grid-cols-[1.1fr_0.9fr]" : "grid-cols-1"}`}>
              <div>
                <p className="font-serif text-[clamp(14px,3.2vw,32px)] leading-[1.05]">Hair you&apos;ll love, booked in seconds</p>
                <div className="mt-[6%] flex gap-2">
                  <span className="rounded-full bg-gold-deep px-[1.2em] py-[0.6em] text-[clamp(7px,1vw,11px)] font-semibold text-cream">Book a visit</span>
                  <span className="rounded-full border border-ink/20 px-[1.2em] py-[0.6em] text-[clamp(7px,1vw,11px)] font-semibold">See prices</span>
                </div>
              </div>
              <div className={`rounded-xl bg-[linear-gradient(160deg,#1b2b4f,#12203d)] ${view === "desktop" ? "aspect-[4/3]" : "aspect-[16/10]"}`}>
                <div className="h-full w-full rounded-xl bg-[radial-gradient(circle_at_70%_30%,rgba(227,201,156,0.35),transparent_60%)]" />
              </div>
            </div>
            {/* menu */}
            <div className="mt-[6%] space-y-[2%]">
              {[
                ["Cut & style", "$65"],
                ["Blowout", "$45"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between border-b border-ink/10 pb-[1%] text-[clamp(8px,1.2vw,13px)]">
                  <span>{k}</span>
                  <span className="font-semibold text-gold-deep">{v}</span>
                </div>
              ))}
            </div>
            {/* AI chip */}
            <span className="absolute right-[5%] bottom-[9%] flex items-center gap-1 rounded-full bg-ink shadow-lg px-[1em] py-[0.6em] text-[clamp(7px,1vw,11px)] font-semibold text-champagne">
              🎙 Talk to us
            </span>

            {/* hotspots */}
            {SPOTS.map((s) => (
              <button
                key={s.id}
                onClick={() => setActive(s.id)}
                onMouseEnter={() => setActive(s.id)}
                aria-label={s.title}
                aria-pressed={active === s.id}
                className="absolute z-10 -translate-x-1/2 -translate-y-1/2 p-2"
                style={{ left: `${s.x}%`, top: `${s.y}%` }}
              >
                <span className="relative flex h-5 w-5 items-center justify-center">
                  <span className="absolute inset-0 animate-ping rounded-full bg-gold/60" />
                  <span
                    className={`relative h-4 w-4 rounded-full border-2 border-cream bg-gold shadow-lg transition ${
                      active === s.id ? "scale-125 bg-gold-deep" : ""
                    }`}
                  />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Explanation panel */}
      <div className="space-y-3">
        {SPOTS.map((s) => (
          <button
            key={s.id}
            onClick={() => setActive(s.id)}
            className={`block w-full rounded-2xl border p-4 text-left transition ${
              active === s.id ? "border-champagne/50 bg-champagne/[0.07]" : "border-line hover:border-champagne/30"
            }`}
          >
            <span className={`font-semibold ${active === s.id ? "text-champagne" : "text-cream"}`}>{s.title}</span>
            {active === s.id && <span className="animate-rise mt-1 block text-sm leading-relaxed text-mist">{s.body}</span>}
          </button>
        ))}
        <p className="sr-only" aria-live="polite">
          {spot.title}: {spot.body}
        </p>
      </div>
    </div>
  );
}
