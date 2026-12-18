"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import cutsImg from "@/public/demo-salon/cuts.jpg";
import colorImg from "@/public/demo-salon/color.jpg";
import treatImg from "@/public/demo-salon/treatments.jpg";
import look1 from "@/public/demo-salon/look-1.jpg";
import look2 from "@/public/demo-salon/look-2.jpg";
import look3 from "@/public/demo-salon/look-3.jpg";
import look4 from "@/public/demo-salon/look-4.jpg";
import look5 from "@/public/demo-salon/look-5.jpg";
import look6 from "@/public/demo-salon/look-6.jpg";
import emmaImg from "@/public/demo-salon/emma.jpg";
import oliviaImg from "@/public/demo-salon/olivia.jpg";
import sophiaImg from "@/public/demo-salon/sophia.jpg";

const openSophia = () => window.dispatchEvent(new Event("dialpilot:open-demo"));

/* ---------------- Book button (opens the AI receptionist) ---------------- */

export function BookButton({
  children,
  variant = "dark",
  className = "",
}: {
  children: React.ReactNode;
  variant?: "dark" | "light" | "rose";
  className?: string;
}) {
  const styles = {
    dark: "bg-[#2b1d17] text-[#f8f1ea] hover:bg-[#3d2a21]",
    light: "border border-[#2b1d17]/25 text-[#2b1d17] hover:bg-[#2b1d17]/5",
    rose: "bg-[#c98b7d] text-white hover:bg-[#b97a6c]",
  }[variant];
  return (
    <button
      type="button"
      onClick={openSophia}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition hover:-translate-y-0.5 ${styles} ${className}`}
    >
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
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        weekday: "short",
        hour: "numeric",
        minute: "numeric",
        hourCycle: "h23",
      }).formatToParts(new Date());
      const wd = parts.find((p) => p.type === "weekday")!.value;
      const h =
        Number(parts.find((p) => p.type === "hour")!.value) +
        Number(parts.find((p) => p.type === "minute")!.value) / 60;
      const hrs = HOURS[wd];
      const open = !!hrs && h >= hrs[0] && h < hrs[1];
      const fmt = (n: number) =>
        `${((n + 11) % 12) + 1} ${n >= 12 ? "PM" : "AM"}`;
      setTxt({
        open,
        line: open
          ? `Open now · until ${fmt(hrs![1])}`
          : "Closed now · our AI receptionist still books 24/7",
      });
    };
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 text-xs font-semibold text-[#2b1d17] shadow-sm backdrop-blur">
      <span
        className={`h-2 w-2 rounded-full ${txt?.open ? "bg-emerald-500" : "bg-[#c98b7d]"}`}
      />
      {txt ? txt.line : "Checking hours…"}
    </span>
  );
}

/* ---------------- Service menu + "build your visit" ---------------- */

type Service = {
  name: string;
  price: number;
  mins: number;
  who: string;
  from?: boolean;
};
const MENU: Record<string, Service[]> = {
  Cuts: [
    {
      name: "Women’s cut & style",
      price: 65,
      mins: 60,
      who: "Emma",
      from: true,
    },
    { name: "Men’s haircut", price: 35, mins: 30, who: "Emma", from: true },
    { name: "Blowout", price: 45, mins: 45, who: "Emma", from: true },
  ],
  Color: [
    { name: "Color consultation", price: 0, mins: 15, who: "Olivia" },
    { name: "Root touch-up", price: 85, mins: 90, who: "Olivia", from: true },
    {
      name: "All-over color",
      price: 120,
      mins: 120,
      who: "Olivia",
      from: true,
    },
    {
      name: "Partial highlights",
      price: 150,
      mins: 150,
      who: "Olivia",
      from: true,
    },
    {
      name: "Full highlights",
      price: 200,
      mins: 180,
      who: "Olivia",
      from: true,
    },
  ],
  Treatments: [
    { name: "Balayage", price: 225, mins: 180, who: "Sophia", from: true },
    {
      name: "Deep conditioning",
      price: 40,
      mins: 30,
      who: "Sophia",
      from: true,
    },
  ],
};

export function ServiceMenu() {
  const [tab, setTab] = useState<keyof typeof MENU>("Cuts");
  const [picked, setPicked] = useState<string[]>([]);
  const all = Object.values(MENU).flat();
  const chosen = all.filter((s) => picked.includes(s.name));
  const total = chosen.reduce((a, s) => a + s.price, 0);
  const mins = chosen.reduce((a, s) => a + s.mins, 0);
  const toggle = (n: string) =>
    setPicked((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]));
  useEffect(() => {
    const on = (e: Event) => {
      const t = (e as CustomEvent<string>).detail;
      if (t in MENU) setTab(t as keyof typeof MENU);
    };
    window.addEventListener("luxe:tab", on);
    return () => window.removeEventListener("luxe:tab", on);
  }, []);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
      <div className="rounded-[2rem] bg-white p-5 shadow-[0_30px_80px_-40px_rgba(43,29,23,0.35)] sm:p-8">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(MENU) as (keyof typeof MENU)[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              aria-pressed={tab === t}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${tab === t ? "bg-[#2b1d17] text-white" : "bg-[#f3e9e1] text-[#2b1d17] hover:bg-[#ecdcd0]"}`}
            >
              {t}
            </button>
          ))}
        </div>
        <ul key={tab} className="mt-6 divide-y divide-[#2b1d17]/10">
          {MENU[tab].map((s, i) => {
            const on = picked.includes(s.name);
            return (
              <li
                key={s.name}
                className="animate-rise"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <button
                  onClick={() => toggle(s.name)}
                  aria-pressed={on}
                  className="group flex w-full items-center gap-4 py-4 text-left"
                >
                  <span
                    className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 text-xs transition ${on ? "border-[#c98b7d] bg-[#c98b7d] text-white" : "border-[#2b1d17]/25 group-hover:border-[#c98b7d]"}`}
                  >
                    {on ? "✓" : "+"}
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold text-[#2b1d17]">
                      {s.name}
                    </span>
                    <span className="text-xs text-[#7a6258]">
                      {s.mins} min · with {s.who}
                    </span>
                  </span>
                  <span className="font-serif text-xl text-[#2b1d17]">
                    {s.price === 0
                      ? "Free"
                      : `${s.from ? "from " : ""}$${s.price}`}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex flex-col rounded-[2rem] bg-[#2b1d17] p-6 text-[#f8f1ea] sm:p-8 lg:sticky lg:top-6 lg:self-start">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#e6b9a9] uppercase">
          Your visit
        </p>
        {chosen.length === 0 ? (
          <p className="mt-4 text-sm text-[#d9c7bd]">
            Tap services to build your visit. We&apos;ll show the time and
            starting price.
          </p>
        ) : (
          <ul className="mt-4 space-y-2 text-sm">
            {chosen.map((s) => (
              <li
                key={s.name}
                className="animate-rise flex justify-between gap-3"
              >
                <span>{s.name}</span>
                <button
                  onClick={() => toggle(s.name)}
                  className="text-[#e6b9a9] hover:text-white"
                  aria-label={`Remove ${s.name}`}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
        <div className="my-5 h-px bg-white/15" />
        <div className="flex items-end justify-between">
          <span className="text-sm text-[#d9c7bd]">
            About{" "}
            {Math.floor(mins / 60) > 0 ? `${Math.floor(mins / 60)}h ` : ""}
            {mins % 60 ? `${mins % 60}m` : mins ? "" : "0m"}
          </span>
          <span className="font-serif text-4xl tabular-nums">
            {total ? `from $${total}` : "$0"}
          </span>
        </div>
        <BookButton variant="rose" className="mt-6 w-full">
          🎙 Book this by voice
        </BookButton>
        <p className="mt-3 text-center text-[11px] text-[#bfa79b]">
          Our AI receptionist answers instantly, day or night.
        </p>
      </div>
    </div>
  );
}

/* ---------------- Service category photo cards ---------------- */

const CATS: {
  tab: keyof typeof MENU;
  img: StaticImageData;
  blurb: string;
  from: number;
}[] = [
  {
    tab: "Cuts",
    img: cutsImg,
    blurb: "Precision cuts, blowouts and men’s cuts.",
    from: 35,
  },
  {
    tab: "Color",
    img: colorImg,
    blurb: "Root touch-ups, all-over color and highlights.",
    from: 85,
  },
  {
    tab: "Treatments",
    img: treatImg,
    blurb: "Hand-painted balayage and deep conditioning.",
    from: 40,
  },
];

export function ServiceCards() {
  const go = (t: string) => {
    window.dispatchEvent(new CustomEvent("luxe:tab", { detail: t }));
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {CATS.map((c) => (
        <button
          key={c.tab}
          onClick={() => go(c.tab)}
          className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] text-left"
        >
          <Image
            src={c.img}
            alt={`${c.tab} at Luxe Hair Salon`}
            fill
            placeholder="blur"
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-[#2b1d17]/85 via-[#2b1d17]/20 to-transparent" />
          <span className="absolute inset-x-0 bottom-0 p-6 text-white">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#f1c9bc] uppercase">
              From ${c.from}
            </span>
            <span className="mt-1 block font-serif text-4xl">{c.tab}</span>
            <span className="mt-1 block text-sm text-white/80">{c.blurb}</span>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white/90 transition group-hover:gap-3">
              See prices <span aria-hidden>→</span>
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}

/* ---------------- Lookbook with lightbox ---------------- */

const LOOKS: {
  img: StaticImageData;
  name: string;
  service: string;
  tall?: boolean;
}[] = [
  { img: look1, name: "Honey waves", service: "Balayage", tall: true },
  { img: look2, name: "Lavender gloss", service: "All-over color" },
  { img: look3, name: "Glossy blowout", service: "Blowout", tall: true },
  { img: look4, name: "Soft updo", service: "Cut & style" },
  { img: look5, name: "Copper bob", service: "Cut & color", tall: true },
  { img: look6, name: "Defined curls", service: "Deep conditioning" },
];

export function Lookbook() {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight")
        setOpen((o) => (o === null ? o : (o + 1) % LOOKS.length));
      if (e.key === "ArrowLeft")
        setOpen((o) =>
          o === null ? o : (o + LOOKS.length - 1) % LOOKS.length,
        );
    };
    window.addEventListener("keydown", k);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = prev;
    };
  }, [open]);
  const cur = open === null ? null : LOOKS[open];
  return (
    <>
      <div className="columns-2 gap-4 md:columns-3 [&>*]:mb-4">
        {LOOKS.map((l, i) => (
          <button
            key={l.name}
            onClick={() => setOpen(i)}
            className={`group relative block w-full overflow-hidden rounded-3xl break-inside-avoid ${l.tall ? "aspect-[4/5]" : "aspect-square"}`}
            aria-label={`View ${l.name}`}
          >
            <Image
              src={l.img}
              alt={`${l.name}, ${l.service}`}
              fill
              placeholder="blur"
              sizes="(min-width: 768px) 33vw, 50vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-[#2b1d17]/75 to-transparent opacity-0 transition group-hover:opacity-100" />
            <span className="absolute inset-x-0 bottom-0 translate-y-3 p-4 text-left text-white opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
              <span className="block font-serif text-2xl">{l.name}</span>
              <span className="text-xs text-white/80">{l.service}</span>
            </span>
          </button>
        ))}
      </div>
      {cur &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={cur.name}
            className="fixed inset-0 z-[60] grid place-items-center bg-[#1a110d]/85 p-4 backdrop-blur-sm"
            onClick={() => setOpen(null)}
          >
            <div
              className="animate-rise grid w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-[2rem] bg-[#f8f1ea] md:grid-cols-[1.2fr_0.8fr]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[520px]">
                <Image
                  src={cur.img}
                  alt={`${cur.name}, ${cur.service}`}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 768px) 55vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col p-7 text-[#2b1d17]">
                <p className="text-xs font-semibold tracking-[0.25em] text-[#c98b7d] uppercase">
                  {cur.service}
                </p>
                <p className="mt-2 font-serif text-4xl">{cur.name}</p>
                <p className="mt-3 text-sm text-[#6b5248]">
                  Love this look? Tell our receptionist and we&apos;ll match you
                  with the right stylist and time.
                </p>
                <span
                  className="mt-6 self-start"
                  onClickCapture={() => setOpen(null)}
                >
                  <BookButton>🎙 Book this look</BookButton>
                </span>
                <div className="mt-auto flex gap-2 pt-8">
                  <button
                    onClick={() =>
                      setOpen(
                        (o) => ((o ?? 0) + LOOKS.length - 1) % LOOKS.length,
                      )
                    }
                    className="grid h-11 w-11 place-items-center rounded-full border border-[#2b1d17]/20 hover:bg-[#2b1d17]/5"
                    aria-label="Previous look"
                  >
                    ←
                  </button>
                  <button
                    onClick={() =>
                      setOpen((o) => ((o ?? 0) + 1) % LOOKS.length)
                    }
                    className="grid h-11 w-11 place-items-center rounded-full border border-[#2b1d17]/20 hover:bg-[#2b1d17]/5"
                    aria-label="Next look"
                  >
                    →
                  </button>
                  <button
                    onClick={() => setOpen(null)}
                    className="ml-auto rounded-full px-4 text-sm font-semibold hover:bg-[#2b1d17]/5"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

/* ---------------- Stylist flip cards ---------------- */

const TEAM = [
  {
    name: "Emma",
    role: "Cuts & styling",
    img: emmaImg,
    does: ["Women’s cut & style", "Men’s haircut", "Blowout"],
  },
  {
    name: "Olivia",
    role: "Color & highlights",
    img: oliviaImg,
    does: [
      "Root touch-up",
      "All-over color",
      "Highlights",
      "Free color consult",
    ],
  },
  {
    name: "Sophia",
    role: "Balayage & treatments",
    img: sophiaImg,
    does: ["Balayage", "Deep conditioning"],
  },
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
            className="group h-[26rem] text-left [perspective:1200px]"
            aria-label={`${t.name}, ${t.role}`}
          >
            <div
              className={`relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] ${f ? "[transform:rotateY(180deg)]" : ""}`}
            >
              <div className="absolute inset-0 overflow-hidden rounded-[2rem] [backface-visibility:hidden]">
                <Image
                  src={t.img}
                  alt={`${t.name}, ${t.role}`}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover object-top"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[#2b1d17]/80 via-transparent to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-6">
                  <span className="block font-serif text-4xl text-white">
                    {t.name}
                  </span>
                  <span className="block text-sm font-semibold text-white/85">
                    {t.role}
                  </span>
                  <span className="mt-3 block text-xs text-white/70">
                    Tap to see services →
                  </span>
                </span>
              </div>
              <div className="absolute inset-0 flex flex-col rounded-[2rem] bg-[#2b1d17] p-7 text-[#f8f1ea] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <span className="relative h-16 w-16 overflow-hidden rounded-full ring-2 ring-[#c98b7d]">
                  <Image
                    src={t.img}
                    alt=""
                    fill
                    sizes="64px"
                    className="object-cover object-top"
                  />
                </span>
                <p className="mt-4 font-serif text-3xl">
                  {t.name}&apos;s chair
                </p>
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
