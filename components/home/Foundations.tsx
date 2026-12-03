const F = [["AI with guardrails", "Banned words, must-say phrases and tone rules are enforced on every generation and check."], ["Brand-safe output", "Results are shaped by your brand kit and protected by built-in safety controls."], ["Deep respect for data", "Your content stays yours, isolated per account with strict row-level access controls."]];
export default function Foundations() {
  return (
    <section className="container-x py-16 md:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div><div className="eyebrow">Enterprise foundations</div><h2 className="h-display mt-6 text-[38px] md:text-[52px]">AI that respects your brand and data</h2>
          <div className="mt-10 space-y-6">{F.map(([a, b]) => <p key={a} className="text-[20px] leading-snug"><b className="font-semibold text-brand">{a}: </b>{b}</p>)}</div></div>
        <div className="relative aspect-[1/1] overflow-hidden bg-[#f1f1f3] sm:aspect-[1.2/1]">
          <div className="absolute inset-[10%] rounded-full border border-black/5 bg-white/50" /><div className="absolute inset-[22%] rounded-full border border-black/5 bg-white/60" />
          <div className="absolute left-[28%] top-[10%] h-[80%] w-[38%] overflow-hidden rounded-3xl bg-gradient-to-b from-[#8aa7b8] via-[#c4553a] to-[#2b2b30] shadow-2xl" />
          <div className="absolute left-[24%] top-[56%] z-10 flex items-center gap-2 rounded-lg bg-white px-4 py-3 text-[17px] shadow-lg"><span className="text-green-600">✓</span>Brand compliant</div>
          <div className="absolute right-[10%] top-[48%] flex h-[16%] w-[16%] items-center justify-center rounded-lg bg-brand shadow-lg"><svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 018 0v3" /></svg></div>
          {[["CONNECTORS", "right-[10%] top-[16%]"], ["MCP", "right-[6%] bottom-[22%]"], ["MULTI-MODEL", "left-[44%] bottom-[8%]"]].map(([t, p]) => <span key={t} className={`absolute ${p} rounded-md bg-white px-3 py-1.5 text-[11px] font-medium tracking-widest text-ink/60 shadow`}>{t}</span>)}
        </div>
      </div>
    </section>
  );
}
