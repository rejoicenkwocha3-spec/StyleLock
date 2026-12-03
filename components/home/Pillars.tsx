const P = [
  { t: "Teach it your voice", d: "Capture tone, audience, banned phrases and must-say language once. Every generation starts from your rules, not a blank prompt.", c: "from-[#ffd9a8] to-[#ffb06a]" },
  { t: "Generate in seconds", d: "Social posts, ad copy, emails, product descriptions and headline sets, produced with your brand context applied automatically.", c: "from-[#ffc2c9] to-[#f0283c]" },
  { t: "Check before you ship", d: "Paste any draft, from any writer or tool, and get a brand-fit score with the exact lines that break your rules.", c: "from-[#d9d9de] to-[#8d8d96]" },
];
export default function Pillars() {
  return (
    <section className="container-x py-20 md:py-28">
      <div className="text-center"><div className="eyebrow">The platform</div><h2 className="h-display mx-auto mt-5 max-w-3xl text-[36px] md:text-[52px]">Everything on-brand, in one place</h2></div>
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {P.map((p) => (
          <div key={p.t} className="overflow-hidden rounded-2xl bg-mist">
            <div className={`h-52 bg-gradient-to-br ${p.c}`} />
            <div className="p-7"><h3 className="text-[24px] font-medium">{p.t}</h3><p className="mt-3 text-[16px] leading-relaxed text-ink/70">{p.d}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}
