"use client";

import { useEffect, useRef, useState } from "react";

/** Fades/rises children into view on scroll. Falls back to visible without IntersectionObserver. */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    let done = false;
    const reveal = () => {
      if (done) return;
      done = true;
      setShown(true);
      io.disconnect();
      window.removeEventListener("scroll", check);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) reveal();
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    // Also reveal anything already scrolled past (anchor jumps, fast flings skip the observer).
    const check = () => {
      if (el.getBoundingClientRect().top < window.innerHeight) reveal();
    };
    io.observe(el);
    window.addEventListener("scroll", check, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", check);
    };
  }, []);

  return (
    <Tag
      ref={ref as never}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none ${
        shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className}`}
    >
      {children}
    </Tag>
  );
}

/** Card with a soft gold light that follows the pointer. */
export function SpotlightCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      className={`group relative overflow-hidden rounded-3xl border border-line transition duration-300 hover:-translate-y-1 hover:border-champagne/35 ${className}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), rgba(227,201,156,0.14), transparent 65%)",
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}

/** Thin gold bar across the top showing scroll progress. */
export function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setP(h > 0 ? Math.min(1, window.scrollY / h) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div aria-hidden className="fixed inset-x-0 top-0 z-[35] h-[2px]">
      <div
        className="h-full origin-left bg-gradient-to-r from-gold via-champagne to-gold"
        style={{ transform: `scaleX(${p})` }}
      />
    </div>
  );
}

/** Wraps the hero: a gold glow follows the pointer, and children with data-depth drift with it. */
export function HeroStage({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType === "touch") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--gx", `${x * 100}%`);
    el.style.setProperty("--gy", `${y * 100}%`);
    el.style.setProperty("--tx", `${(x - 0.5) * 2}`);
    el.style.setProperty("--ty", `${(y - 0.5) * 2}`);
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--tx", "0");
    el.style.setProperty("--ty", "0");
  };
  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className={`relative ${className}`}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 transition-[background] duration-300"
        style={{
          background:
            "radial-gradient(520px circle at var(--gx, 80%) var(--gy, 25%), rgba(227,201,156,0.16), transparent 60%)",
        }}
      />
      {children}
    </div>
  );
}

/** Element that tilts slightly with the hero pointer position (reads --tx/--ty from HeroStage). */
export function Tilt({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`transition-transform duration-300 ease-out motion-reduce:transform-none ${className}`}
      style={{
        transform:
          "perspective(1200px) rotateY(calc(var(--tx, 0) * 6deg)) rotateX(calc(var(--ty, 0) * -5deg)) translate3d(calc(var(--tx, 0) * 6px), calc(var(--ty, 0) * 6px), 0)",
      }}
    >
      {children}
    </div>
  );
}
