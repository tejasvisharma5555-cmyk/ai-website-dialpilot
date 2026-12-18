import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fraunces } from "next/font/google";
import VoiceDemo from "@/components/VoiceDemo";
import { Reveal } from "@/components/interactive/Motion";
import {
  Book,
  LookCarousel,
  LookPicker,
  MicIcon,
  OpenBadge,
  ServiceCards,
  ServiceMenu,
  SunClock,
  Team,
} from "@/components/demo-salon/FloridaSalon";
import { HOURS } from "@/lib/luxe-hours";
import heroImg from "@/public/demo-salon/fl-hero.jpg";
import flamingoImg from "@/public/demo-salon/fl-flamingo.jpg";
import miamiImg from "@/public/demo-salon/fl-miami.jpg";
import palmImg from "@/public/demo-salon/fl-palm.jpg";
import sunsetImg from "@/public/demo-salon/fl-sunset.jpg";
import studioImg from "@/public/demo-salon/studio.jpg";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Luxe Hair Salon Florida · Example website by DialPilot AI",
  description:
    "An example Florida hair salon website built by DialPilot AI, with an AI receptionist that answers and books appointments 24/7.",
  robots: { index: false, follow: true },
};

const Eyebrow = ({ children, light = false }: { children: React.ReactNode; light?: boolean }) => (
  <p className={`text-xs font-bold tracking-[0.3em] uppercase ${light ? "text-[#ffd2b8]" : "text-[#ff6f59]"}`}>{children}</p>
);

const DAYS: [string, string][] = [
  ["Mon", "Monday"],
  ["Tue", "Tuesday"],
  ["Wed", "Wednesday"],
  ["Thu", "Thursday"],
  ["Fri", "Friday"],
  ["Sat", "Saturday"],
  ["Sun", "Sunday"],
];
const fmt = (n: number) => `${((n + 11) % 12) + 1} ${n >= 12 ? "PM" : "AM"}`;

const FAQ = [
  ["Can I really book at midnight?", "Yes. Call or tap “Talk to book” any time. Our AI receptionist checks the live calendar and books you in, even when the salon is closed."],
  ["Can I change or cancel my appointment?", "Yes. Just call and tell the receptionist. It can reschedule or cancel for you in the same call."],
  ["How much does a color consultation cost?", "It’s free and takes about 15 minutes with Olivia. It’s the best place to start if you’re planning a big change."],
  ["Which stylist should I book?", "Emma does cuts, blowouts and men’s cuts. Olivia does color and highlights. Sophia does balayage and treatments. Not sure? The receptionist will match you."],
];

export default function DemoSalon() {
  return (
    <div className={`${fraunces.variable} min-h-screen bg-[#fbf7f0] text-[#0b3640] [color-scheme:light]`}>
      {/* Template banner */}
      <div className="bg-[#0b3640] px-4 py-2.5 text-center text-xs text-[#cdeee6]">
        Example website built by <span className="font-semibold text-white">DialPilot AI</span>. Luxe Hair Salon Florida is a demo salon.{" "}
        <Link href="/#websites" className="font-semibold text-[#ffb38a] underline underline-offset-2 hover:text-white">
          Get one for your salon →
        </Link>
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-30 border-b border-[#0b3640]/10 bg-[#fbf7f0]/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#top" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[#ffb38a] to-[#ff6f59] text-white shadow-[0_8px_20px_-8px_rgba(255,111,89,0.9)]">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                <circle cx="12" cy="13" r="4" />
                <path d="M12 3v2M4.9 6.9l1.4 1.4M19.1 6.9l-1.4 1.4M3 17h18M6 21h12" />
              </svg>
            </span>
            <span className="leading-none">
              <span className="block font-display text-xl font-semibold">Luxe</span>
              <span className="block text-[10px] font-bold tracking-[0.3em] text-[#128a8a]">HAIR · FLORIDA</span>
            </span>
          </a>
          <nav className="hidden gap-7 text-sm font-medium md:flex">
            <a href="#services" className="hover:text-[#ff6f59]">Services</a>
            <a href="#prices" className="hover:text-[#ff6f59]">Prices</a>
            <a href="#look" className="hover:text-[#ff6f59]">Find your look</a>
            <a href="#team" className="hover:text-[#ff6f59]">Team</a>
            <a href="#hours" className="hover:text-[#ff6f59]">Hours</a>
          </nav>
          <Book className="!px-5 !py-2.5">Book now</Book>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div aria-hidden className="pointer-events-none absolute -top-32 right-[-10%] h-[560px] w-[560px] rounded-full bg-gradient-to-br from-[#ffd2b8] via-[#ffb38a]/70 to-transparent blur-2xl" />
          <div aria-hidden className="pointer-events-none absolute bottom-[-30%] left-[-15%] h-[480px] w-[480px] rounded-full bg-[#cdeee6]/70 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 pt-12 pb-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:pt-16">
            <div className="animate-rise">
              <OpenBadge />
              <h1 className="mt-6 font-display text-[3.1rem] leading-[1] font-medium tracking-tight sm:text-7xl">
                Sun-kissed hair.
                <br />
                <em className="bg-gradient-to-r from-[#ff6f59] to-[#f59e6b] bg-clip-text font-normal text-transparent">Booked in seconds.</em>
              </h1>
              <p className="mt-6 max-w-lg text-lg text-[#3d5f66]">
                Balayage, color and blowouts made for Florida sun and humidity. Call any time and our AI receptionist answers, finds your slot
                and books you in, day or night.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Book variant="coral">
                  <MicIcon /> Talk to book
                </Book>
                <a
                  href="#prices"
                  className="inline-flex items-center justify-center rounded-full border border-[#0b3640]/25 px-6 py-3.5 text-sm font-semibold transition hover:bg-[#0b3640]/5"
                >
                  See prices
                </a>
              </div>
              <div className="mt-10 inline-flex items-center gap-3 rounded-2xl bg-white/80 p-3 pr-5 shadow-sm ring-1 ring-[#0b3640]/5 backdrop-blur">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#0b3640] text-white">
                  <MicIcon />
                </span>
                <span className="text-sm">
                  <span className="block text-xs text-[#4f6f75]">Try saying</span>
                  <span className="font-semibold">“Can I get a balayage this Saturday?”</span>
                </span>
              </div>
            </div>

            <div className="animate-rise relative mx-auto w-full max-w-md [animation-delay:150ms]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[3rem] rounded-tr-[9rem] shadow-[0_50px_100px_-40px_rgba(11,54,64,0.55)]">
                <Image
                  src={heroImg}
                  alt="Woman with long, sun-kissed hair by the ocean"
                  fill
                  placeholder="blur"
                  loading="eager"
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 28rem, 90vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-4 w-36 rotate-[-6deg] overflow-hidden rounded-3xl bg-white p-2 shadow-xl sm:-left-12 sm:w-44">
                <div className="relative aspect-square overflow-hidden rounded-2xl">
                  <Image src={flamingoImg} alt="" fill placeholder="blur" sizes="176px" className="object-cover" />
                </div>
                <p className="px-1 pt-2 pb-1 text-center font-display text-sm italic">Pool days ready</p>
              </div>
              <div className="absolute top-8 -right-3 rounded-2xl bg-white/95 px-4 py-3 shadow-xl backdrop-blur sm:-right-8">
                <p className="text-[11px] font-semibold tracking-wide text-[#128a8a] uppercase">AI receptionist</p>
                <p className="font-display text-lg">Answers 24/7</p>
              </div>
            </div>
          </div>
          {/* wave */}
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="block h-12 w-full text-[#0b3640] sm:h-20" aria-hidden>
            <path fill="currentColor" d="M0 50 C 240 10, 480 90, 720 50 S 1200 10, 1440 50 V80 H0Z" />
          </svg>
        </section>

        {/* Made for Florida */}
        <section className="bg-[#0b3640] text-white">
          <div className="mx-auto max-w-6xl px-4 pt-10 pb-20 sm:px-6">
            <Reveal className="max-w-2xl">
              <Eyebrow light>Made for Florida hair</Eyebrow>
              <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">Sun, salt, humidity. We&apos;ve got you.</h2>
            </Reveal>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {[
                ["💧", "Humidity-proof blowouts", "Smooth, bouncy volume that still looks good after the walk to the car."],
                ["☀️", "Sun-smart color", "Color and gloss chosen to hold up to sun, salt and pool days."],
                ["🌴", "Beach-ready balayage", "Soft, lived-in brightness that grows out gracefully between visits."],
              ].map(([icon, t, d], i) => (
                <Reveal key={t} delay={i * 90} className="rounded-[2rem] bg-white/[0.06] p-7 ring-1 ring-white/10 transition hover:-translate-y-1 hover:bg-white/[0.1]">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#ff6f59]/20 text-2xl" aria-hidden>
                    {icon}
                  </span>
                  <p className="mt-5 font-display text-2xl">{t}</p>
                  <p className="mt-2 text-sm text-white/70">{d}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Miami strip with live sun clock */}
        <section className="relative overflow-hidden">
          <Image src={miamiImg} alt="Palm trees along a Florida beach" fill placeholder="blur" sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b3640]/90 via-[#0b3640]/60 to-[#0b3640]/20" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 sm:px-6 md:grid-cols-[1.1fr_0.9fr]">
            <Reveal className="text-white">
              <Eyebrow light>Always on</Eyebrow>
              <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">Florida hair, without the phone tag.</h2>
              <p className="mt-4 max-w-md text-white/80">
                Busy with a client? At the beach? Closed for the night? Our receptionist picks up every call and books straight into the calendar.
              </p>
              <Book variant="white" className="mt-8">
                <MicIcon /> Try it now
              </Book>
            </Reveal>
            <Reveal delay={120}>
              <SunClock />
            </Reveal>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-24 pb-10 sm:px-6">
          <Reveal className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-xl">
              <Eyebrow>Services</Eyebrow>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl">Everything your hair needs</h2>
            </div>
            <p className="max-w-sm text-[#3d5f66]">Tap a service to see its prices, then build your visit.</p>
          </Reveal>
          <Reveal delay={80}>
            <ServiceCards />
          </Reveal>
        </section>

        {/* Prices */}
        <section id="prices" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
          <Reveal className="mb-10 max-w-xl">
            <Eyebrow>Prices</Eyebrow>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">Build your visit</h2>
            <p className="mt-3 text-[#3d5f66]">Pick your services to see the time and starting price.</p>
          </Reveal>
          <Reveal delay={100}>
            <ServiceMenu />
          </Reveal>
        </section>

        {/* Find your look */}
        <section id="look" className="scroll-mt-20 bg-[#eaf6f3] py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="mb-10 max-w-xl">
              <Eyebrow>Find your look</Eyebrow>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl">What&apos;s your Florida look?</h2>
            </Reveal>
            <Reveal delay={80}>
              <LookPicker />
            </Reveal>
          </div>
        </section>

        {/* Lookbook */}
        <section className="mx-auto max-w-6xl overflow-hidden px-4 pt-20 sm:px-6">
          <Reveal className="max-w-xl">
            <Eyebrow>Lookbook</Eyebrow>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">Swipe for inspiration</h2>
          </Reveal>
          <Reveal delay={80}>
            <LookCarousel />
          </Reveal>
        </section>

        {/* Studio */}
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] rounded-bl-[8rem]">
                <Image src={palmImg} alt="Palm trees against a blue Florida sky" fill placeholder="blur" sizes="(min-width: 1024px) 30rem, 100vw" className="object-cover" />
              </div>
              <div className="absolute -right-3 -bottom-8 w-1/2 overflow-hidden rounded-[2rem] shadow-2xl ring-8 ring-[#fbf7f0] sm:-right-8">
                <div className="relative aspect-[4/3]">
                  <Image src={studioImg} alt="Bright salon studio" fill placeholder="blur" sizes="(min-width: 1024px) 18rem, 50vw" className="object-cover" />
                </div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <Eyebrow>The studio</Eyebrow>
              <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">Bright, breezy and made for you</h2>
              <p className="mt-5 text-[#3d5f66]">
                Every visit starts with a real conversation about your hair. Then sit back with a cool drink, a relaxing wash and a stylist who
                takes their time.
              </p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {["Consultation before every service", "Professional-grade color & care", "Free color consult", "Rebook by voice, any hour"].map((x) => (
                  <li key={x} className="flex items-center gap-3 rounded-2xl bg-white p-4 text-sm font-medium shadow-sm">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#128a8a] text-xs text-white">✓</span>
                    {x}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* Team */}
        <section id="team" className="scroll-mt-20 bg-white py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <Eyebrow>Team</Eyebrow>
                <h2 className="mt-3 font-display text-4xl sm:text-5xl">Meet your stylist</h2>
              </div>
              <p className="max-w-sm text-[#3d5f66]">Hover or tap a stylist to see what they do best.</p>
            </Reveal>
            <Reveal delay={100}>
              <Team />
            </Reveal>
          </div>
        </section>

        {/* Hours */}
        <section id="hours" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
            <Reveal>
              <Eyebrow>Hours</Eyebrow>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl">Open 6 days. <span className="whitespace-nowrap">Booking 7.</span></h2>
              <p className="mt-4 max-w-md text-[#3d5f66]">
                The salon keeps regular hours. Our AI receptionist never clocks out, so you can book any day, any time.
              </p>
              <div className="mt-6 flex flex-wrap gap-4 text-xs font-semibold">
                <span className="flex items-center gap-2">
                  <span className="h-3 w-6 rounded-full bg-[#ff6f59]" /> Salon open
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-3 w-6 rounded-full bg-[#cdeee6]" /> AI receptionist
                </span>
              </div>
            </Reveal>
            <Reveal delay={100} className="rounded-[2rem] bg-white p-5 shadow-[0_30px_80px_-40px_rgba(11,54,64,0.35)] sm:p-7">
              <ul className="space-y-3">
                {DAYS.map(([k, label]) => {
                  const h = HOURS[k];
                  return (
                    <li key={k} className="grid grid-cols-[5.5rem_1fr] items-center gap-3 text-sm sm:grid-cols-[6.5rem_1fr_7.5rem]">
                      <span className="font-semibold">{label}</span>
                      <span className="relative h-4 overflow-hidden rounded-full bg-[#cdeee6]">
                        {h && (
                          <span
                            className="absolute inset-y-0 rounded-full bg-[#ff6f59]"
                            style={{ left: `${(h[0] / 24) * 100}%`, width: `${((h[1] - h[0]) / 24) * 100}%` }}
                          />
                        )}
                      </span>
                      <span className="col-start-2 -mt-2 text-xs text-[#4f6f75] sm:col-start-auto sm:mt-0 sm:text-right sm:text-sm">
                        {h ? `${fmt(h[0])} – ${fmt(h[1])}` : "Closed · AI books"}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-3 grid grid-cols-[5.5rem_1fr] text-[10px] text-[#4f6f75] sm:grid-cols-[6.5rem_1fr_7.5rem]">
                <span />
                <span className="flex justify-between">
                  <span>12a</span>
                  <span>6a</span>
                  <span>12p</span>
                  <span>6p</span>
                  <span>12a</span>
                </span>
              </div>
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-3xl px-4 pb-20 sm:px-6">
          <Reveal className="mb-8 text-center">
            <Eyebrow>Questions</Eyebrow>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">Good to know</h2>
          </Reveal>
          <div className="space-y-3">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group rounded-3xl bg-white px-6 py-5 shadow-sm open:shadow-md">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                  {q}
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#eaf6f3] text-lg transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm text-[#3d5f66]">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-4 pb-24 sm:px-6">
          <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem]">
            <Image src={sunsetImg} alt="Sunset over a Florida beach" fill placeholder="blur" sizes="(min-width: 1152px) 72rem, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b3640]/85 via-[#0b3640]/45 to-transparent" />
            <div className="relative max-w-xl p-8 py-16 text-white sm:p-14">
              <h2 className="font-display text-4xl leading-tight sm:text-5xl">Closed? Book anyway.</h2>
              <p className="mt-3 text-white/85">Our receptionist answers every call and books you in, day or night.</p>
              <Book variant="coral" className="mt-8">
                <MicIcon /> Talk to our receptionist
              </Book>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="bg-[#0b3640] text-[#cdeee6]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-3xl font-semibold text-white">Luxe Hair Salon</p>
            <p className="mt-1 text-xs font-bold tracking-[0.3em] text-[#ffb38a]">FLORIDA</p>
            <p className="mt-4 max-w-xs text-sm text-white/70">Cuts, color and balayage. Book any time with our AI receptionist.</p>
            <Book variant="coral" className="mt-6 !py-3">
              <MicIcon /> Book now
            </Book>
          </div>
          <div>
            <p className="text-xs font-bold tracking-[0.25em] text-[#ffb38a] uppercase">Explore</p>
            <ul className="mt-4 space-y-2 text-sm">
              {[
                ["#services", "Services"],
                ["#prices", "Prices"],
                ["#look", "Find your look"],
                ["#team", "Team"],
              ].map(([h, l]) => (
                <li key={h}>
                  <a href={h} className="hover:text-white">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-bold tracking-[0.25em] text-[#ffb38a] uppercase">Hours (Florida time)</p>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              <li>Tuesday – Friday: 9 AM – 7 PM</li>
              <li>Saturday: 9 AM – 6 PM</li>
              <li>Sunday: 10 AM – 4 PM</li>
              <li>Monday: Closed</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 px-4 py-6 text-center text-xs text-white/60">
          Example website by{" "}
          <Link href="/" className="font-semibold text-white underline underline-offset-2">
            DialPilot AI
          </Link>
          . Demo salon: names and stock photos (from Unsplash) are placeholders.{" "}
          <Link href="/#websites" className="font-semibold text-[#ffb38a] underline underline-offset-2">
            Get a site like this
          </Link>
        </div>
      </footer>

      <VoiceDemo />
    </div>
  );
}
