import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import VoiceDemo from "@/components/VoiceDemo";
import { Reveal } from "@/components/interactive/Motion";
import { BookButton, Lookbook, OpenNow, ServiceCards, ServiceMenu, Stylists } from "@/components/demo-salon/SalonInteractive";
import heroImg from "@/public/demo-salon/hero.jpg";
import studioImg from "@/public/demo-salon/studio.jpg";
import studio2Img from "@/public/demo-salon/studio-2.jpg";
import washImg from "@/public/demo-salon/wash.jpg";
import interiorImg from "@/public/demo-salon/interior.jpg";

export const metadata: Metadata = {
  title: "Luxe Hair Salon · Example website by DialPilot AI",
  description: "An example salon website built by DialPilot AI, with an AI receptionist that books appointments 24/7.",
  robots: { index: false, follow: true },
};

const Eyebrow = ({ children, light = false }: { children: React.ReactNode; light?: boolean }) => (
  <p className={`flex items-center gap-3 text-xs font-semibold tracking-[0.3em] uppercase ${light ? "text-[#e6b9a9]" : "text-[#c98b7d]"}`}>
    <span className={`h-px w-8 ${light ? "bg-[#e6b9a9]" : "bg-[#c98b7d]"}`} />
    {children}
  </p>
);

const HOURS = [
  ["Tuesday – Friday", "9 AM – 7 PM"],
  ["Saturday", "9 AM – 6 PM"],
  ["Sunday", "10 AM – 4 PM"],
  ["Monday", "Closed"],
];

export default function DemoSalon() {
  return (
    <div className="min-h-screen bg-[#f8f1ea] text-[#2b1d17] [color-scheme:light]">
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
          <a href="#top" className="font-serif text-2xl font-semibold tracking-[0.08em]">
            LUXE<span className="text-[#c98b7d]">.</span>
            <span className="ml-2 hidden text-[10px] font-sans font-semibold tracking-[0.35em] text-[#7a6258] sm:inline">HAIR SALON</span>
          </a>
          <nav className="hidden gap-8 text-sm md:flex">
            <a href="#services" className="hover:text-[#c98b7d]">Services</a>
            <a href="#menu" className="hover:text-[#c98b7d]">Prices</a>
            <a href="#lookbook" className="hover:text-[#c98b7d]">Lookbook</a>
            <a href="#team" className="hover:text-[#c98b7d]">Team</a>
            <a href="#visit" className="hover:text-[#c98b7d]">Visit</a>
          </nav>
          <BookButton className="!px-5 !py-2.5">Book now</BookButton>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div aria-hidden className="pointer-events-none absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-[#e8c9b5]/60 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-40 h-[420px] w-[420px] rounded-full bg-[#d7c2a0]/40 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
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
              <ul className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-[#2b1d17]/10 pt-6 text-sm">
                {[
                  ["Open", "6 days a week"],
                  ["Free", "color consult"],
                  ["24/7", "booking by voice"],
                ].map(([a, b]) => (
                  <li key={b}>
                    <span className="block font-serif text-3xl">{a}</span>
                    <span className="text-[#7a6258]">{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="animate-rise relative mx-auto w-full max-w-md [animation-delay:150ms]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2.5rem] shadow-[0_40px_90px_-30px_rgba(143,95,85,0.65)] ring-8 ring-white/70">
                <Image src={heroImg} alt="Client with glossy, freshly styled hair" fill placeholder="blur" loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 28rem, 90vw" className="object-cover" />
              </div>
              <div className="absolute top-10 -right-3 hidden h-32 w-32 overflow-hidden rounded-full shadow-xl ring-4 ring-white sm:block lg:-right-10">
                <Image src={interiorImg} alt="Inside the salon" fill placeholder="blur" sizes="128px" className="object-cover" />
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

        {/* Services */}
        <section id="services" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-20 sm:px-6">
          <Reveal className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-xl">
              <Eyebrow>Services</Eyebrow>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl">Everything your hair needs</h2>
            </div>
            <p className="max-w-sm text-[#6b5248]">Tap a service to jump to its prices, then build your visit.</p>
          </Reveal>
          <Reveal delay={80}>
            <ServiceCards />
          </Reveal>
        </section>

        {/* Menu */}
        <section id="menu" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
          <Reveal className="mb-10 max-w-xl">
            <Eyebrow>Prices</Eyebrow>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl">Build your visit</h2>
            <p className="mt-3 text-[#6b5248]">Pick your services to see the time and starting price.</p>
          </Reveal>
          <Reveal delay={100}>
            <ServiceMenu />
          </Reveal>
        </section>

        {/* Studio */}
        <section className="relative bg-[#2b1d17] text-[#f8f1ea]">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.15fr_0.85fr]">
            <Reveal className="relative">
              <div className="relative aspect-[16/11] overflow-hidden rounded-[2rem]">
                <Image src={studioImg} alt="Bright salon studio with styling stations" fill placeholder="blur" sizes="(min-width: 1024px) 40rem, 100vw" className="object-cover" />
              </div>
              <div className="absolute -right-4 -bottom-8 hidden aspect-[4/5] w-44 overflow-hidden rounded-3xl shadow-2xl ring-4 ring-[#2b1d17] md:block lg:-right-10">
                <Image src={washImg} alt="Relaxing hair wash" fill placeholder="blur" sizes="176px" className="object-cover" />
              </div>
            </Reveal>
            <Reveal delay={120}>
              <Eyebrow light>The studio</Eyebrow>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl leading-tight">A calm, light-filled space made for you</h2>
              <p className="mt-5 text-[#d9c7bd]">
                Every visit starts with a real conversation about your hair. Then sit back with a warm wash, a fresh cup of coffee, and a
                stylist who takes their time.
              </p>
              <ul className="mt-8 space-y-3 text-sm text-[#e6d5cb]">
                {["Consultation before every service", "Professional-grade color and care", "Easy rebooking by voice, any hour"].map((x) => (
                  <li key={x} className="flex items-center gap-3">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-[#c98b7d] text-xs text-white">✓</span>
                    {x}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* Lookbook */}
        <section id="lookbook" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
          <Reveal className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-xl">
              <Eyebrow>Lookbook</Eyebrow>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl">Find your next look</h2>
            </div>
            <p className="max-w-sm text-[#6b5248]">Tap any photo to see it up close and book the look in one tap.</p>
          </Reveal>
          <Reveal delay={80}>
            <Lookbook />
          </Reveal>
        </section>

        {/* Team */}
        <section id="team" className="scroll-mt-20 bg-white py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="mb-10">
              <Eyebrow>Team</Eyebrow>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl">Meet your stylist</h2>
            </Reveal>
            <Reveal delay={100}>
              <Stylists />
            </Reveal>
          </div>
        </section>

        {/* Visit */}
        <section id="visit" className="scroll-mt-20 px-4 py-24 sm:px-6">
          <Reveal className="mx-auto grid max-w-6xl overflow-hidden rounded-[2.5rem] bg-[#2b1d17] text-[#f8f1ea] md:grid-cols-2">
            <div className="p-8 sm:p-12">
              <Eyebrow light>Visit us</Eyebrow>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl">Hours</h2>
              <dl className="mt-6 space-y-2 text-[15px]">
                {HOURS.map(([d, h]) => (
                  <div key={d} className="flex justify-between border-b border-white/10 pb-2">
                    <dt className="text-[#d9c7bd]">{d}</dt>
                    <dd>{h}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="relative flex min-h-[22rem] flex-col justify-end overflow-hidden p-8 sm:p-12">
              <Image src={studio2Img} alt="" fill placeholder="blur" sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              <span className="absolute inset-0 bg-gradient-to-t from-[#2b1d17]/95 via-[#5b372d]/60 to-[#c98b7d]/30" />
              <div className="relative">
                <p className="font-serif text-4xl leading-tight">Closed? Book anyway.</p>
                <p className="mt-3 text-white/85">Our receptionist answers every call and books you in, day or night.</p>
                <BookButton variant="rose" className="mt-8">
                  🎙 Talk to our receptionist
                </BookButton>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-[#2b1d17]/10 bg-[#f3e9e1]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-serif text-3xl font-semibold tracking-[0.08em]">
              LUXE<span className="text-[#c98b7d]">.</span>
            </p>
            <p className="mt-3 max-w-xs text-sm text-[#6b5248]">Cuts, color and balayage. Book any time with our AI receptionist.</p>
            <BookButton className="mt-6 !py-3">🎙 Book now</BookButton>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.25em] text-[#c98b7d] uppercase">Explore</p>
            <ul className="mt-4 space-y-2 text-sm">
              {[
                ["#services", "Services"],
                ["#menu", "Prices"],
                ["#lookbook", "Lookbook"],
                ["#team", "Team"],
              ].map(([h, l]) => (
                <li key={h}>
                  <a href={h} className="hover:text-[#c98b7d]">{l}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.25em] text-[#c98b7d] uppercase">Hours</p>
            <ul className="mt-4 space-y-2 text-sm text-[#6b5248]">
              {HOURS.map(([d, h]) => (
                <li key={d}>
                  {d}: {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-[#2b1d17]/10 px-4 py-6 text-center text-xs text-[#7a6258]">
          Example website by{" "}
          <Link href="/" className="font-semibold text-[#2b1d17] underline underline-offset-2">
            DialPilot AI
          </Link>
          . Demo salon: names and stock photos (from Unsplash) are placeholders.{" "}
          <Link href="/#websites" className="font-semibold text-[#c98b7d] underline underline-offset-2">
            Get a site like this
          </Link>
        </div>
      </footer>

      <VoiceDemo />
    </div>
  );
}
