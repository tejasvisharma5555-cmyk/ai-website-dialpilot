"use client";

import { ChatIcon, MicIcon } from "../icons";

/** A "thing to try" prompt that opens the live voice demo when clicked. */
export default function TryChip({ text }: { text: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("dialpilot:open-demo"))}
      className="group flex w-full items-center gap-3 rounded-2xl border border-line bg-navy/40 px-4 py-3.5 text-left font-serif text-xl transition hover:-translate-y-0.5 hover:border-champagne/50 hover:bg-navy/70"
    >
      <ChatIcon className="h-4 w-4 shrink-0 text-gold group-hover:hidden" />
      <MicIcon className="hidden h-4 w-4 shrink-0 text-champagne group-hover:block" />
      <span className="flex-1">{text}</span>
      <span className="font-sans text-[11px] font-semibold tracking-wide text-champagne opacity-0 transition group-hover:opacity-100">
        Ask Sophia →
      </span>
    </button>
  );
}
