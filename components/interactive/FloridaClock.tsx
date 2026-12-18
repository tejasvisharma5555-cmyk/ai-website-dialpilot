"use client";

import { useEffect, useState } from "react";

// Typical salon hours used for the "are salons open right now?" line (Florida / US Eastern time).
const OPEN_HOUR = 9;
const CLOSE_HOUR = 19;

function floridaNow() {
  const now = new Date();
  const time = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    hour: "numeric",
    minute: "2-digit",
  }).format(now);
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    hour: "numeric",
    hourCycle: "h23",
    weekday: "short",
  }).formatToParts(now);
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 12);
  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "";
  const closed = weekday === "Mon" || hour < OPEN_HOUR || hour >= CLOSE_HOUR;
  return { time, closed };
}

export default function FloridaClock() {
  const [state, setState] = useState<{ time: string; closed: boolean } | null>(null);

  useEffect(() => {
    const tick = () => setState(floridaNow());
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="inline-flex min-h-9 items-center gap-3 rounded-full border border-line bg-ink-2/70 py-1.5 pr-4 pl-2 text-xs text-mist backdrop-blur">
      <span
        className={`grid h-6 w-6 place-items-center rounded-full ${
          state?.closed ? "bg-rose/15 text-rose" : "bg-emerald-400/15 text-emerald-300"
        }`}
        aria-hidden
      >
        <span className={`h-2 w-2 rounded-full ${state?.closed ? "bg-rose" : "bg-emerald-400"}`} />
      </span>
      {state ? (
        <span>
          <span className="font-semibold text-cream">{state.time}</span> in Florida.{" "}
          {state.closed ? (
            <>Most front desks are closed. <span className="text-champagne">Sophia isn&apos;t.</span></>
          ) : (
            <>Your stylists are busy. <span className="text-champagne">Sophia picks up.</span></>
          )}
        </span>
      ) : (
        <span>Florida time · checking…</span>
      )}
    </div>
  );
}
