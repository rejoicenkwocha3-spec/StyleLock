import Link from "next/link";
export function PageHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub: string }) {
  return (<section className="container-x pt-16 text-center md:pt-24"><div className="eyebrow">{eyebrow}</div><h1 className="h-display mx-auto mt-6 max-w-4xl text-[40px] md:text-[64px]">{title}</h1><p className="mx-auto mt-6 max-w-2xl text-[19px] leading-relaxed text-ink/70">{sub}</p>
    <div className="mt-8 flex justify-center gap-4"><Link href="/signup" className="btn btn-brand px-7">Get started</Link><Link href="/login" className="btn border border-black/15 px-7">Sign in</Link></div></section>);
}
export function Feature({ id, eyebrow, title, body, points, flip, tone }: { id: string; eyebrow: string; title: string; body: string; points: string[]; flip?: boolean; tone: string }) {
  return (
    <section id={id} className="container-x scroll-mt-24 py-14 md:py-20">
      <div className={`grid items-center gap-10 lg:grid-cols-2 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <div><div className="eyebrow">{eyebrow}</div><h2 className="h-display mt-5 text-[34px] md:text-[46px]">{title}</h2><p className="mt-5 text-[18px] leading-relaxed text-ink/70">{body}</p>
          <ul className="mt-6 space-y-3">{points.map((p) => <li key={p} className="flex gap-3 text-[17px]"><span className="mt-1 text-brand">●</span>{p}</li>)}</ul></div>
        <div className={`relative aspect-[1.25/1] overflow-hidden ${tone}`}><div className="absolute inset-[12%] rounded-2xl bg-white/85 p-6 shadow-xl backdrop-blur"><div className="space-y-3"><div className="h-3 w-1/3 rounded bg-brand/80" /><div className="h-2.5 rounded bg-black/15" /><div className="h-2.5 w-11/12 rounded bg-black/15" /><div className="h-2.5 w-4/5 rounded bg-black/15" /><div className="h-2.5 w-2/3 rounded bg-black/15" /><div className="mt-6 inline-block rounded-md bg-ink px-3 py-1.5 text-xs text-white">✓ On brand</div></div></div></div>
      </div>
    </section>
  );
}
