"use client";
import Link from "next/link";
import { useState } from "react";
const TABS = [
  { k: "Marketing Teams", h: "Campaigns without chaos", bg: "bg-sand", items: [["Anchored in brand context", "Launch knowing every campaign is grounded in your brand standards and audience."], ["Hand over the first draft", "Describe the brief and get structured, on-brand options ready for review."], ["Every campaign starts smarter", "Reuse winning phrasing from your library so each piece builds on the last."]], href: "/solutions#marketing" },
  { k: "IT Teams", h: "Governed AI, no shadow tools", bg: "bg-[#c9d6ff]", items: [["Central rules, one source of truth", "Brand and compliance rules live in one place instead of scattered prompts."], ["Private by design", "Your content is isolated to your account behind row-level security."], ["Usage you can see", "Credits and generation history make adoption measurable."]], href: "/solutions#it" },
  { k: "Creative Teams", h: "Scale ideas, keep the craft", bg: "bg-[#ffc2d4]", items: [["Variations without the grind", "Spin headline sets and alternates from one idea, then pick what sings."], ["Voice stays intact", "Guardrails keep the tone consistent across every writer and channel."], ["Less review ping-pong", "Brand check flags problems before a draft reaches the approver."]], href: "/solutions#creative" },
];
export default function SolutionsTabs() {
  const [i, setI] = useState(0); const t = TABS[i];
  return (
    <section className="container-x py-16 md:py-24">
      <div className="text-center"><div className="eyebrow">Solutions</div><h2 className="h-display mt-5 text-[38px] md:text-[56px]">Aligned teams.<br />Measurable marketing impact.</h2></div>
      <div className="mt-12 flex gap-8 overflow-x-auto border-b border-black/10 md:justify-center md:gap-14">
        {TABS.map((x, n) => <button key={x.k} onClick={() => setI(n)} className={`whitespace-nowrap border-b-2 pb-4 text-[18px] ${n === i ? "border-ink text-ink" : "border-transparent text-ink/45 hover:text-ink"}`}>{x.k}</button>)}
      </div>
      <div className="mt-10 grid overflow-hidden rounded-sm md:grid-cols-2">
        <div className="bg-mist p-8 md:p-14">
          <h3 className="text-[30px] font-normal">{t.h}</h3>
          <div className="mt-8 space-y-6">{t.items.map(([a, b]) => <div key={a}><div className="text-[18px] font-medium">{a}</div><div className="text-[17px] leading-snug text-ink/80">{b}</div></div>)}</div>
          <Link href={t.href} className="btn-ghost mt-10 inline-block text-[18px] font-medium">Explore more ›</Link>
        </div>
        <div className={`relative min-h-[360px] ${t.bg} p-8`}>
          <div className="absolute left-[8%] top-[12%] w-[44%] rounded-lg bg-black p-4 text-white shadow-xl"><div className="text-2xl font-bold">strata</div><div className="mt-3 text-[26px] font-extrabold leading-none">MOVE.<br />EVOLVE.<br />THRIVE.</div><div className="mt-4 inline-block bg-lime-300 px-3 py-1 text-xs font-semibold text-black">SHOP NOW</div></div>
          <div className="absolute left-[34%] top-[6%] rounded bg-white/90 px-4 py-2 text-lg font-medium text-teal-700 shadow">Ad Agent</div>
          <div className="absolute right-[6%] top-[22%] h-[60%] w-[34%] rounded-lg bg-white p-3 shadow-xl"><div className="h-1/2 rounded bg-gradient-to-br from-stone-400 to-stone-600" /><div className="mt-2 space-y-1"><div className="h-1.5 rounded bg-black/15" /><div className="h-1.5 w-4/5 rounded bg-black/15" /><div className="h-1.5 w-3/5 rounded bg-black/15" /></div></div>
          <div className="absolute bottom-6 left-[14%] rounded bg-white px-3 py-2 text-sm font-medium text-pink-600 shadow">Brand Manager</div>
        </div>
      </div>
    </section>
  );
}
