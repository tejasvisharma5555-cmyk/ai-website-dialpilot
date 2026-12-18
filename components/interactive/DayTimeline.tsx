"use client";

import { useState } from "react";

type Call = {
  t: number; // hour of day, e.g. 14.5 = 2:30 PM
  ask: string;
  why: "before" | "busy" | "after" | null; // why a normal salon would miss it (null = desk answers)
  sophia: string; // what the AI receptionist does
};

// An illustrative Saturday at a busy salon (open 9 AM–7 PM).
const CALLS: Call[] = [
  { t: 8.4, ask: "How much is balayage?", why: "before", sophia: "Quoted “from $225” and offered a consultation" },
  { t: 9.7, ask: "Blowout this Saturday?", why: "busy", sophia: "Checked the calendar and booked 3:15 PM" },
  { t: 11.2, ask: "Are you open Sunday?", why: null, sophia: "Answered: Sundays 10 AM–4 PM" },
  { t: 12.6, ask: "Men’s cut today?", why: "busy", sophia: "Booked the 4:30 PM slot with Emma" },
  { t: 14.2, ask: "Move my color to Friday", why: "busy", sophia: "Found the booking and rescheduled it" },
  { t: 16.1, ask: "Where do I park?", why: null, sophia: "Answered, then offered to book" },
  { t: 17.6, ask: "Bridal party of six", why: "busy", sophia: "Took a message and flagged it for the team" },
  { t: 19.5, ask: "Book highlights", why: "after", sophia: "Booked Tuesday 10 AM with Olivia" },
  { t: 20.8, ask: "Cancel tomorrow’s cut", why: "after", sophia: "Offered to move it, then cancelled" },
  { t: 21.6, ask: "Price of a root touch-up?", why: "after", sophia: "Quoted “from $85” and booked it" },
];

const START = 8;
const END = 22;

function fmt(t: number) {
  const h = Math.floor(t);
  const m = Math.round((t - h) * 60);
  const hh = ((h + 11) % 12) + 1;
  return `${hh}:${m.toString().padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
}

const WHY: Record<NonNullable<Call["why"]>, string> = {
  before: "Before opening, so it went to voicemail",
  busy: "Every stylist had their hands full",
  after: "After closing, so nobody picked up",
};

export default function DayTimeline() {
  const [withAI, setWithAI] = useState(false);
  const [active, setActive] = useState(1);
  const missed = CALLS.filter((c) => c.why).length;
  const call = CALLS[active];
  const isMissed = !withAI && call.why !== null;

  return (
    <div className="rounded-[2rem] border border-line bg-ink-2/60 p-5 sm:p-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-champagne">An illustrative Saturday</p>
          <p className="mt-1 text-sm text-mist">Tap any call to see what happened.</p>
        </div>
        <div role="tablist" aria-label="Compare" className="inline-flex rounded-full border border-line bg-ink p-1 text-sm font-semibold">
          {[
            [false, "Without DialPilot"],
            [true, "With DialPilot"],
          ].map(([v, label]) => (
            <button
              key={String(v)}
              role="tab"
              aria-selected={withAI === v}
              onClick={() => setWithAI(v as boolean)}
              className={`rounded-full px-4 py-2 transition ${
                withAI === v ? "bg-champagne text-ink shadow" : "text-mist hover:text-cream"
              }`}
            >
              {label as string}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div className="relative mt-10 mb-4 h-24">
        {/* opening-hours band */}
        <div
          className="absolute top-1/2 h-10 -translate-y-1/2 rounded-xl bg-champagne/[0.06] ring-1 ring-champagne/10"
          style={{ left: `${((9 - START) / (END - START)) * 100}%`, width: `${((19 - 9) / (END - START)) * 100}%` }}
        />
        <div className="absolute inset-x-0 top-1/2 h-px bg-line" />
        {CALLS.map((c, i) => {
          const miss = !withAI && c.why !== null;
          return (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`${fmt(c.t)}: ${c.ask}`}
              aria-pressed={active === i}
              className="group absolute top-1/2 -translate-x-1/2 -translate-y-1/2 p-2"
              style={{ left: `${((c.t - START) / (END - START)) * 100}%` }}
            >
              <span
                className={`block rounded-full transition-all duration-500 ${
                  miss ? "bg-rose shadow-[0_0_0_4px_rgba(216,167,160,0.15)]" : "bg-champagne shadow-[0_0_0_4px_rgba(227,201,156,0.15)]"
                } ${active === i ? "h-5 w-5 ring-2 ring-cream" : "h-3.5 w-3.5 group-hover:h-4.5 group-hover:w-4.5"}`}
              />
            </button>
          );
        })}
        <div className="absolute inset-x-0 bottom-0 flex justify-between text-[10px] tracking-wider text-mist/70 uppercase">
          <span>8 AM</span>
          <span className="hidden sm:inline">Open 9–7</span>
          <span>10 PM</span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-stretch">
        <div
          key={`${active}-${withAI}`}
          className={`animate-rise rounded-2xl border p-5 ${isMissed ? "border-rose/30 bg-rose/[0.06]" : "border-champagne/25 bg-champagne/[0.05]"}`}
        >
          <p className="text-xs text-mist">{fmt(call.t)} · incoming call</p>
          <p className="mt-1 font-serif text-2xl">“{call.ask}”</p>
          <p className={`mt-3 text-sm font-semibold ${isMissed ? "text-rose" : "text-champagne"}`}>
            {isMissed ? `Missed. ${WHY[call.why!]}.` : withAI ? `Sophia: ${call.sophia}.` : "Answered by the front desk."}
          </p>
        </div>
        <div className="flex items-center gap-4 rounded-2xl border border-line px-6 py-5 md:flex-col md:justify-center md:text-center">
          <span className={`font-serif text-5xl leading-none transition-colors ${withAI ? "text-champagne" : "text-rose"}`}>
            {withAI ? 0 : missed}
          </span>
          <span className="text-sm text-mist">
            of {CALLS.length} calls
            <br />
            missed
          </span>
        </div>
      </div>
    </div>
  );
}
