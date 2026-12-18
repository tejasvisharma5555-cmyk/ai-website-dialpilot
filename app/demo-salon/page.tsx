import type { Metadata } from "next";
import Link from "next/link";
import VoiceDemo from "@/components/VoiceDemo";
import { Reveal } from "@/components/interactive/Motion";
import { BeforeAfter, BookButton, OpenNow, ServiceMenu, Stylists } from "@/components/demo-salon/SalonInteractive";

export const metadata: Metadata = {
  title: "Luxe Hair Salon · Example website by DialPilot AI",
  description: "An example salon website built by DialPilot AI, with an AI receptionist that books appointments 24/7.",
  robots: { index: false, follow: true },
};

const ink = "text-[#2b1d17]";

export default function DemoSalon() {
  return (
    <div className={`min-h-screen bg-[#f8f1ea] ${ink} [color-scheme:light]`}>
      {/* Template banner */}
      <div className="bg-[#2b1d17] px-4 py-2.5 text-center text-xs text-[#f3e2d8]">
        Example website built by <span className="font-semibold text-white">DialPilot AI</span>. Luxe Hair Salon is a demo salon.{" "}
        <Link href="/#websites" className="font-semibold text-[#e6b9a9] underline underline-offset-2 hover:text-white">
          Get one for your salon →
        </Link>
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-30 border-b border-[#2b1d17]/10 bg-[#f8f1ea]/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <span className="font-serif text-2xl font-semibold tracking-wide">
            Luxe<span className="text-[#c98b7d]">.</span>
          </span>
          <nav className="hidden gap-8 text-sm md:flex">
            <a href="#menu" className="hover:text-[#c98b7d]">Menu</a>
            <a href="#results" className="hover:text-[#c98b7d]">Results</a>
            <a href="#team" className="hover:text-[#c98b7d]">Team</a>
            <a href="#visit" className="hover:text-[#c98b7d]">Visit</a>
          </nav>
          <BookButton className="!px-5 !py-2.5">Book now</BookButton>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div aria-hidden className="pointer-events-none absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-[#e8c9b5]/60 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-40 h-[420px] w-[420px] rounded-full bg-[#d7c2a0]/40 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
            <div className="animate-rise">
              <OpenNow />
              <h1 className="mt-6 font-serif text-[3.2rem] leading-[0.98] font-medium sm:text-7xl">
                Hair you&apos;ll love, <em className="text-[#c98b7d]">booked in seconds</em>
              </h1>
              <p className="mt-6 max-w-lg text-lg text-[#6b5248]">
                Cuts, color and balayage by stylists who listen. Book any time by talking to our receptionist, even at midnight.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <BookButton>🎙 Talk to book</BookButton>
                <a href="#menu" className="inline-flex items-center justify-center rounded-full border border-[#2b1d17]/25 px-6 py-3.5 text-sm font-semibold transition hover:bg-[#2b1d17]/5">
                  See prices
                </a>
              </div>
            </div>
            <div className="animate-rise relative mx-auto w-full max-w-md [animation-delay:150ms]">
              <div className="aspect-[4/5] rounded-t-[999px] rounded-b-[2.5rem] bg-[linear-gradient(160deg,#e8c9b5,#c98b7d_55%,#8f5f55)] p-3 shadow-[0_40px_90px_-30px_rgba(143,95,85,0.6)]">
                <div className="h-full w-full rounded-t-[999px] rounded-b-[2rem] bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.55),transparent_55%),linear-gradient(180deg,transparent_60%,rgba(43,29,23,0.35))]" />
              </div>
              <div className="absolute -bottom-6 -left-4 rounded-2xl bg-white p-4 shadow-xl sm:-left-10">
                <p className="text-xs text-[#7a6258]">Next opening</p>
                <p className="font-serif text-xl">Ask our AI receptionist</p>
                <p className="text-xs text-[#c98b7d]">Answers in seconds, 24/7</p>
              </div>
            </div>
          </div>
        </section>

        {/* Marquee */}
        <div className="overflow-hidden border-y border-[#2b1d17]/10 bg-white/60 py-4">
          <div className="animate-marquee flex w-max font-serif text-2xl whitespace-nowrap text-[#2b1d17]/70">
            {[0, 1].map((k) => (
              <div key={k} className="flex gap-10 pr-10" aria-hidden={k === 1}>
                {["Balayage", "✦", "Blowouts", "✦", "Highlights", "✦", "Root touch-ups", "✦", "Men's cuts", "✦", "Deep conditioning", "✦"].map((w, i) => (
                  <span key={i}>{w}</span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Menu */}
        <section id="menu" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
          <Reveal className="mb-10 max-w-xl">
            <p className="text-xs font-semibold tracking-[0.25em] text-[#c98b7d] uppercase">Menu</p>
            <h2 className="mt-3 font-serif text-5xl">Build your visit</h2>
            <p className="mt-3 text-[#6b5248]">Pick your services to see the time and starting price.</p>
          </Reveal>
          <Reveal delay={100}>
            <ServiceMenu />
          </Reveal>
        </section>

        {/* Results */}
        <section id="results" className="scroll-mt-20 bg-white py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
            <Reveal>
              <BeforeAfter />
            </Reveal>
            <Reveal delay={120}>
              <p className="text-xs font-semibold tracking-[0.25em] text-[#c98b7d] uppercase">Results</p>
              <h2 className="mt-3 font-serif text-5xl">Drag to see the glow-up</h2>
              <p className="mt-4 text-[#6b5248]">
                Your real before-and-after photos go here. Clients drag, compare, and book the look.
              </p>
              <BookButton variant="light" className="mt-8">
                Book a free color consult
              </BookButton>
            </Reveal>
          </div>
        </section>

        {/* Team */}
        <section id="team" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
          <Reveal className="mb-10">
            <p className="text-xs font-semibold tracking-[0.25em] text-[#c98b7d] uppercase">Team</p>
            <h2 className="mt-3 font-serif text-5xl">Meet your stylist</h2>
          </Reveal>
          <Reveal delay={100}>
            <Stylists />
          </Reveal>
        </section>

        {/* Visit */}
        <section id="visit" className="scroll-mt-20 px-4 pb-24 sm:px-6">
          <Reveal className="mx-auto grid max-w-6xl overflow-hidden rounded-[2.5rem] bg-[#2b1d17] text-[#f8f1ea] md:grid-cols-2">
            <div className="p-8 sm:p-12">
              <p className="text-xs font-semibold tracking-[0.25em] text-[#e6b9a9] uppercase">Visit us</p>
              <h2 className="mt-3 font-serif text-5xl">Hours</h2>
              <dl className="mt-6 space-y-2 text-[15px]">
                {[
                  ["Tuesday – Friday", "9 AM – 7 PM"],
                  ["Saturday", "9 AM – 6 PM"],
                  ["Sunday", "10 AM – 4 PM"],
                  ["Monday", "Closed"],
                ].map(([d, h]) => (
                  <div key={d} className="flex justify-between border-b border-white/10 pb-2">
                    <dt className="text-[#d9c7bd]">{d}</dt>
                    <dd>{h}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="flex flex-col justify-center bg-[linear-gradient(160deg,#c98b7d,#8f5f55)] p-8 sm:p-12">
              <p className="font-serif text-4xl leading-tight">Closed? Book anyway.</p>
              <p className="mt-3 text-white/85">Our receptionist answers every call and books you in, day or night.</p>
              <BookButton variant="dark" className="mt-8 self-start">
                🎙 Talk to our receptionist
              </BookButton>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-[#2b1d17]/10 px-4 py-10 text-center text-sm text-[#7a6258]">
        <p>
          Example website by <Link href="/" className="font-semibold text-[#2b1d17] underline underline-offset-2">DialPilot AI</Link>. Want a site like this,
          with an AI receptionist built in?{" "}
          <Link href="/#websites" className="font-semibold text-[#c98b7d] underline underline-offset-2">
            Let&apos;s talk
          </Link>
          .
        </p>
      </footer>

      <VoiceDemo />
    </div>
  );
}
