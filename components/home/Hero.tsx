import Link from "next/link";
const WORDMARKS = ["Arcadia", "fieldmark", "LUMEN&CO", "Brightpath", "Harbor", "Quillon", "MERIDIAN", "Oakline"];
export function Hero() {
  return (
    <section className="container-x pt-10 md:pt-20">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.35fr]">
        <div className="rise">
          <h1 className="h-display text-[44px] sm:text-[56px] lg:text-[64px]">Brand-safe AI<br />for enterprise<br />marketing teams</h1>
          <p className="mt-7 max-w-md text-[19px] leading-[1.55] text-ink/80">Lock your voice, tone and rules into one engine, then generate on-brand copy and check every draft before it ships.</p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link href="/signup" className="btn btn-brand px-8 py-4 text-[17px]">Get started</Link>
            <Link href="/product" className="btn-ghost text-[17px] font-medium">Take a tour ›</Link>
          </div>
        </div>
        <HeroVisual />
      </div>
      <div className="relative mt-16 overflow-hidden py-8">
        <div className="marquee flex w-max gap-16 whitespace-nowrap pr-16">
          {[...WORDMARKS, ...WORDMARKS].map((w, i) => <span key={i} className="text-[26px] font-semibold tracking-tight text-ink/80">{w}</span>)}
        </div>
      </div>
    </section>
  );
}
function HeroVisual() {
  return (
    <div className="relative aspect-[1/1] w-full overflow-hidden bg-[#fafafa] sm:aspect-[1.6/1]">
      <div className="absolute left-[3%] top-[2%] h-[34%] w-[24%] rounded-md bg-gradient-to-br from-[#f77] to-[#e44] p-3 text-white shadow-lg"><div className="font-serif text-2xl italic">Zest</div><div className="mt-1 text-[10px] opacity-90">Bright, zesty and made with real fruit juice.</div></div>
      <div className="absolute left-[30%] top-[2%] flex h-[26%] w-[24%] overflow-hidden rounded-md bg-white shadow-lg"><div className="w-1/2 bg-gradient-to-b from-stone-300 to-stone-500" /><div className="w-1/2 bg-[#ffb06a] p-2 text-[10px] font-medium">A path to better health</div></div>
      <div className="absolute right-[8%] top-[2%] h-[30%] w-[19%] rounded-md bg-[#d4f26a] p-2 shadow-lg"><div className="h-2/3 rounded bg-gradient-to-br from-stone-600 to-stone-800" /><div className="mt-1 text-[8px]">This is what happens when design meets craft.</div></div>
      <div className="absolute bottom-[4%] left-[8%] h-[34%] w-[20%] rounded-md bg-black p-2 shadow-lg"><div className="text-[13px] font-bold leading-tight text-white">MOVE.<br />EVOLVE.<br />THRIVE.</div><div className="absolute -right-2 bottom-2 flex h-9 w-9 items-center justify-center rounded-full bg-green-500 text-[10px] font-semibold text-white">75%</div></div>
      <div className="absolute left-[54%] top-[28%] h-[56%] w-[16%] rounded-2xl bg-gradient-to-b from-[#b7d46b] to-[#3a2f2a] shadow-xl" />
      <div className="absolute bottom-[6%] right-[4%] h-[24%] w-[19%] rounded-md bg-[#5a3d33] p-2 text-[8px] text-white shadow-lg">Capital for transformative leaders.</div>
      <div className="absolute left-[12%] top-[27%] z-10 select-none text-[clamp(22px,4.6vw,64px)] font-semibold leading-[0.95] tracking-tighter text-[#8c1226]/95">The StyleLock<br /><span className="ml-[8%]">Brand Engine</span></div>
    </div>
  );
}
