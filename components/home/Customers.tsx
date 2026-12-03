"use client";
import { useState } from "react";
const Q = [
  { q: "StyleLock lets us turn product data into retailer-ready copy that actually sounds like us, with far less review back and forth.", n: "Sample Customer Quote", r: "Digital Shelf Lead, Arcadia", c: "from-[#c9a14a] to-[#7a5a1e]" },
  { q: "The brand check changed how our agency works. Drafts arrive pre-flagged, so approvals take minutes instead of days.", n: "Sample Customer Quote", r: "Head of Content, Brightpath", c: "from-[#7aa6c9] to-[#1e4a7a]" },
  { q: "One shared voice across every writer and channel. That consistency is what we were missing at scale.", n: "Sample Customer Quote", r: "VP Marketing, Meridian", c: "from-[#c97a9c] to-[#7a1e4a]" },
];
export default function Customers() {
  const [i, setI] = useState(0); const x = Q[i];
  return (
    <section className="py-16 md:py-24">
      <div className="container-x text-center"><div className="eyebrow">Our customers</div><h2 className="h-display mt-5 text-[38px] md:text-[56px]">Why leading brands<br />choose StyleLock</h2></div>
      <div className="container-x mt-8 flex justify-end gap-3">
        <button aria-label="Previous" onClick={() => setI((i + Q.length - 1) % Q.length)} className="h-12 w-12 rounded-full bg-mist text-xl hover:bg-black/10">←</button>
        <button aria-label="Next" onClick={() => setI((i + 1) % Q.length)} className="h-12 w-12 rounded-full bg-mist text-xl hover:bg-black/10">→</button>
      </div>
      <div className="container-x mt-6">
        <div key={i} className="rise grid overflow-hidden bg-[#111114] text-white md:grid-cols-[0.5fr_2fr]">
          <div className={`min-h-[140px] bg-gradient-to-br ${x.c}`} />
          <div className="p-8 md:p-14"><p className="text-[24px] leading-snug md:text-[30px]">“{x.q}”</p><div className="mt-10 text-[17px] font-semibold text-brand">{x.n}</div><div className="text-white/80">{x.r}</div></div>
        </div>
        <p className="mt-3 text-xs text-ink/40">Placeholder stories. Replace with approved customer quotes before launch.</p>
      </div>
    </section>
  );
}
