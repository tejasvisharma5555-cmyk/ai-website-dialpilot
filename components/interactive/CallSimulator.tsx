"use client";

import { useEffect, useRef, useState } from "react";

type Step =
  | { who: "caller" | "sophia"; text: string }
  | { who: "action"; text: string };

type Scenario = { id: string; label: string; time: string; steps: Step[] };

// Scripted replays based on how the live demo agent behaves (Luxe Hair Salon menu and hours).
const SCENARIOS: Scenario[] = [
  {
    id: "book",
    label: "Price + booking",
    time: "Wed 2:14 PM",
    steps: [
      { who: "sophia", text: "Hi, Luxe Hair Salon, this is Sophia. How can I help?" },
      { who: "caller", text: "How much is a blowout? Could I come Saturday?" },
      { who: "action", text: "Checking Emma's calendar for Saturday" },
      { who: "sophia", text: "Blowouts start at $45. I have 1:30 or 3:15 on Saturday." },
      { who: "caller", text: "3:15 works." },
      { who: "sophia", text: "Can I get your name, mobile, and email?" },
      { who: "caller", text: "Maria Lopez, 305 555 0142, maria@example.com." },
      { who: "sophia", text: "Blowout with Emma, Saturday 3:15, right?" },
      { who: "caller", text: "Yes." },
      { who: "action", text: "Booked · confirmation email sent" },
      { who: "sophia", text: "You're all set. Anything else?" },
    ],
  },
  {
    id: "after",
    label: "After hours",
    time: "Mon 9:42 PM",
    steps: [
      { who: "sophia", text: "Hi, Luxe Hair Salon, this is Sophia. How can I help?" },
      { who: "caller", text: "Are you open Sunday? And do you do highlights?" },
      { who: "sophia", text: "We're open Sundays 10 to 4, and yes, full highlights start at $200." },
      { who: "caller", text: "Can I book highlights for Tuesday morning?" },
      { who: "action", text: "Checking Olivia's calendar for Tuesday" },
      { who: "sophia", text: "Olivia has 9:00 or 10:30 on Tuesday." },
      { who: "caller", text: "10:30, please." },
      { who: "action", text: "Booked while the salon was closed" },
      { who: "sophia", text: "You're all set for Tuesday at 10:30. Anything else?" },
    ],
  },
  {
    id: "move",
    label: "Reschedule",
    time: "Thu 8:05 AM",
    steps: [
      { who: "sophia", text: "Hi, Luxe Hair Salon, this is Sophia. How can I help?" },
      { who: "caller", text: "I need to move my color appointment." },
      { who: "sophia", text: "Sure, what email is the booking under?" },
      { who: "caller", text: "jen@example.com" },
      { who: "action", text: "Found: root touch-up, today 11:00" },
      { who: "sophia", text: "Your root touch-up today at 11?" },
      { who: "caller", text: "Yes, can I do Friday afternoon instead?" },
      { who: "action", text: "Checking Olivia's calendar for Friday" },
      { who: "sophia", text: "Friday I have 2:00 or 4:30." },
      { who: "caller", text: "2 is perfect." },
      { who: "action", text: "Rescheduled · today's slot freed up" },
      { who: "sophia", text: "Done, you're moved to Friday at 2. Anything else?" },
    ],
  },
  {
    id: "message",
    label: "Special request",
    time: "Sat 11:30 AM",
    steps: [
      { who: "sophia", text: "Hi, Luxe Hair Salon, this is Sophia. How can I help?" },
      { who: "caller", text: "I'm planning hair for a bridal party of six." },
      { who: "sophia", text: "Congratulations! Can I get your name, number, and the wedding date for the team?" },
      { who: "caller", text: "Ana, 786 555 0199, June 14th." },
      { who: "action", text: "Message saved · flagged for the salon team" },
      { who: "sophia", text: "Thank you, Ana. The team will follow up within one business day." },
    ],
  },
];

export default function CallSimulator() {
  const [scenario, setScenario] = useState(SCENARIOS[0]);
  const [count, setCount] = useState(0);
  const [typing, setTyping] = useState(false);
  const [started, setStarted] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  // Start playing the first time the simulator scrolls into view.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setStarted(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setStarted(true), io.disconnect()), {
      threshold: 0.35,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setCount(scenario.steps.length);
      return;
    }
    if (count >= scenario.steps.length) {
      setTyping(false);
      return;
    }
    const next = scenario.steps[count];
    const pause = next.who === "action" ? 700 : Math.min(1900, 650 + next.text.length * 18);
    setTyping(next.who !== "action");
    const id = window.setTimeout(() => {
      setTyping(false);
      setCount((c) => c + 1);
    }, pause);
    return () => window.clearTimeout(id);
  }, [count, scenario, started]);

  useEffect(() => {
    const box = boxRef.current;
    if (box) box.scrollTo({ top: box.scrollHeight, behavior: "smooth" });
  }, [count, typing]);

  const pick = (s: Scenario) => {
    setScenario(s);
    setCount(0);
    setStarted(true);
  };

  const shown = scenario.steps.slice(0, count);
  const actions = shown.filter((s) => s.who === "action");
  const done = count >= scenario.steps.length;
  const nextWho = scenario.steps[count]?.who;

  return (
    <div ref={rootRef} className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
      <div className="overflow-hidden rounded-[2rem] border border-line bg-ink-2/80">
        <div className="flex flex-wrap gap-2 border-b border-line p-4">
          {SCENARIOS.map((s) => (
            <button
              key={s.id}
              onClick={() => pick(s)}
              aria-pressed={scenario.id === s.id}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                scenario.id === s.id
                  ? "bg-champagne text-ink"
                  : "border border-line text-mist hover:border-champagne/40 hover:text-cream"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="flex items-center justify-between px-5 pt-4 text-xs text-mist">
          <span className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              {!done && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />}
              <span className={`relative inline-flex h-2 w-2 rounded-full ${done ? "bg-mist" : "bg-emerald-400"}`} />
            </span>
            {done ? "Call ended" : "Live call"} · {scenario.time}
          </span>
          <button onClick={() => pick(scenario)} className="font-semibold text-champagne hover:text-cream">
            ↻ Replay
          </button>
        </div>
        <div ref={boxRef} className="h-[380px] space-y-3 overflow-y-auto scroll-smooth px-5 py-4 [mask-image:linear-gradient(to_bottom,transparent,black_28px)]" aria-live="polite">
          {shown.map((s, i) =>
            s.who === "action" ? (
              <div key={i} className="animate-rise flex justify-center">
                <span className="rounded-full border border-champagne/25 bg-champagne/10 px-3 py-1 text-[11px] font-semibold text-champagne">
                  ⚙ {s.text}
                </span>
              </div>
            ) : (
              <div key={i} className={`animate-rise flex ${s.who === "caller" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-[15px] leading-snug ${
                    s.who === "caller"
                      ? "rounded-br-sm bg-navy-2 text-cream"
                      : "rounded-bl-sm border border-champagne/20 bg-cream text-ink"
                  }`}
                >
                  <span className={`mb-0.5 block text-[10px] font-bold tracking-wider uppercase ${s.who === "caller" ? "text-mist" : "text-gold-deep"}`}>
                    {s.who === "caller" ? "Caller" : "Sophia · AI"}
                  </span>
                  {s.text}
                </div>
              </div>
            )
          )}
          {typing && (
            <div className={`flex ${nextWho === "caller" ? "justify-end" : "justify-start"}`}>
              <span className="flex gap-1 rounded-2xl bg-navy/70 px-4 py-3" aria-label="typing">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-mist" style={{ animationDelay: `${d * 0.15}s` }} />
                ))}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col rounded-[2rem] border border-line bg-[linear-gradient(160deg,#16244a,#0d1526)] p-6">
        <p className="text-sm font-semibold text-champagne">Behind the scenes</p>
        <p className="mt-1 text-xs text-mist">What happens in your systems while she talks.</p>
        <ol className="mt-5 space-y-3">
          {actions.length === 0 && <li className="text-sm text-mist/70">Waiting for the caller…</li>}
          {actions.map((a, i) => (
            <li key={i} className="animate-rise flex gap-3 text-sm">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-champagne text-[10px] font-bold text-ink">
                {i + 1}
              </span>
              {a.text}
            </li>
          ))}
        </ol>
        {done && (
          <div className="animate-rise mt-auto pt-6">
            <p className="rounded-2xl border border-line bg-ink/50 p-4 text-xs leading-relaxed text-mist">
              Call summary logged for the salon. No hold music, no voicemail.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
