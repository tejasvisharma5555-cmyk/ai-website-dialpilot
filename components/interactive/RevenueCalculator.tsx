"use client";

import { useEffect, useRef, useState } from "react";

function useTweened(value: number, ms = 450) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const step = (now: number) => {
      const k = Math.min(1, (now - start) / ms);
      const eased = 1 - Math.pow(1 - k, 3);
      const v = a + (value - a) * eased;
      setShown(v);
      if (k < 1) raf = requestAnimationFrame(step);
      else from.current = value;
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      from.current = value;
    };
  }, [value, ms]);
  return shown;
}

const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  display,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  display: string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-4">
        <span className="text-sm text-mist">{label}</span>
        <span className="font-serif text-2xl text-cream">{display}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="dp-range mt-3 w-full"
        style={{ "--pct": `${pct}%` } as React.CSSProperties}
      />
    </label>
  );
}

export default function RevenueCalculator() {
  const [missed, setMissed] = useState(10);
  const [ticket, setTicket] = useState(75);
  const [rate, setRate] = useState(50);

  const monthly = missed * (52 / 12) * (rate / 100) * ticket;
  const shownMonthly = useTweened(monthly);
  const shownYearly = useTweened(monthly * 12);

  return (
    <div className="grid overflow-hidden rounded-[2rem] border border-line lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-8 bg-ink-2/70 p-6 sm:p-10">
        <Slider
          label="Calls you miss in a week"
          value={missed}
          min={0}
          max={60}
          step={1}
          onChange={setMissed}
          display={`${missed}`}
        />
        <Slider
          label="Average booking value"
          value={ticket}
          min={20}
          max={300}
          step={5}
          onChange={setTicket}
          display={money(ticket)}
        />
        <Slider
          label="Missed callers who would have booked"
          value={rate}
          min={10}
          max={100}
          step={5}
          onChange={setRate}
          display={`${rate}%`}
        />
        <p className="text-xs text-mist/80">Your numbers, not ours. Drag the sliders to match your salon.</p>
      </div>
      <div className="relative flex flex-col justify-center bg-[linear-gradient(160deg,#1b2b4f,#0d1526)] p-6 sm:p-10">
        <div aria-hidden className="absolute -top-20 -right-20 h-56 w-56 rounded-full bg-champagne/10 blur-3xl" />
        <p className="relative text-sm font-semibold text-champagne">Bookings walking out the door</p>
        <p className="relative mt-3 font-serif text-6xl leading-none tabular-nums sm:text-7xl" aria-live="polite">
          {money(shownMonthly)}
        </p>
        <p className="relative mt-2 text-mist">per month</p>
        <div className="hairline relative my-6" />
        <p className="relative text-mist">
          That&apos;s <span className="font-semibold text-cream tabular-nums">{money(shownYearly)}</span> a year in
          bookings that went to another salon.
        </p>
      </div>
    </div>
  );
}
