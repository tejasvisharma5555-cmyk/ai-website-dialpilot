import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy | DialPilot AI",
  description: "How DialPilot AI collects, uses and protects your information.",
  alternates: { canonical: "/privacy" },
};

const updated = "13 December 2026";

function H({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-10 mb-3 font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-champagne">{children}</h2>;
}

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 text-[15px] leading-relaxed text-mist sm:px-6">
      <a href="/" className="text-sm text-gold hover:text-champagne">← Back to DialPilot AI</a>
      <h1 className="mt-6 font-[family-name:var(--font-cormorant)] text-4xl font-semibold text-cream sm:text-5xl">Privacy Policy</h1>
      <p className="mt-3 text-sm">Last updated: {updated}</p>

      <p className="mt-8">
        DialPilot AI (&ldquo;we&rdquo;, &ldquo;us&rdquo;) provides AI voice receptionists for salons. This policy explains what
        information we collect when you visit dialpilotai.com, call our demo line, contact us, or fill in one of our forms
        (including forms on Facebook and Instagram), and how we use it.
      </p>

      <H>Information we collect</H>
      <ul className="list-disc space-y-2 pl-5">
        <li><b className="text-cream">Details you give us:</b> your name, salon name, phone number, email address, city, and anything else you enter in a form or tell us on a call, message or email.</li>
        <li><b className="text-cream">Calls to our AI demo line:</b> when you call +1 561 209 5463 you are speaking with an AI, not a person. The call may be recorded and transcribed so we can run and improve the demo.</li>
        <li><b className="text-cream">Website usage:</b> basic technical data such as browser type, pages viewed and approximate location, collected by our hosting provider and any analytics tools we use.</li>
      </ul>

      <H>How we use it</H>
      <ul className="list-disc space-y-2 pl-5">
        <li>To contact you about the AI receptionist you asked about, by phone, text message or email.</li>
        <li>To book and run demos, pilots and calls with you.</li>
        <li>To set up and provide our service if you become a client.</li>
        <li>To improve our website, ads and product.</li>
      </ul>
      <p className="mt-4">
        If you submit a form, you agree that we may call or text you at the number you gave about your enquiry. Message and
        data rates may apply. You can reply STOP to any text, or tell us on a call, and we will stop contacting you.
      </p>

      <H>Who we share it with</H>
      <p>
        We do not sell your information. We share it only with service providers that help us run our business, such as our
        website host, phone and calling providers, AI voice platform, email and scheduling tools, and Meta (Facebook and
        Instagram) when you use a form on their platforms. Each uses it only to provide their service to us. We may also
        disclose information if the law requires it.
      </p>

      <H>How long we keep it</H>
      <p>We keep your information for as long as we need it for the purposes above, then delete it. You can ask us to delete it sooner at any time.</p>

      <H>Your rights</H>
      <p>
        Depending on where you live (for example California or the UK), you may have the right to access, correct or delete
        your information, or to object to how we use it. To make a request, email us at{" "}
        <a className="text-gold hover:text-champagne" href={`mailto:${site.email}`}>{site.email}</a>. We will reply within 30 days.
      </p>

      <H>Security</H>
      <p>We use reasonable measures to protect your information, but no method of transmission or storage is completely secure.</p>

      <H>Children</H>
      <p>Our service is for businesses. We do not knowingly collect information from anyone under 18.</p>

      <H>Changes</H>
      <p>We may update this policy. The date at the top shows when it last changed.</p>

      <H>Contact us</H>
      <p>
        DialPilot AI<br />
        Email: <a className="text-gold hover:text-champagne" href={`mailto:${site.email}`}>{site.email}</a><br />
        Phone: <a className="text-gold hover:text-champagne" href={site.phoneHref}>{site.phoneDisplay}</a>
      </p>
    </main>
  );
}
