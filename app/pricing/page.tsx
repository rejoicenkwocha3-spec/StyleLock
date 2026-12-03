import Link from "next/link"; import Shell from "@/components/site/Shell"; import { PageHead } from "@/components/site/Bits"; import { PLANS } from "@/lib/plans";
export const metadata = { title: "Pricing | StyleLock" };
const FAQ = [["How do I upgrade?", "Create an account, open Billing and choose a plan. You will complete payment on our secure checkout partner."], ["When does my plan activate?", "Plans activate after payment is verified by our team or payment webhook, not when you return from checkout. Contact us if it takes longer than expected."], ["What counts as a generation?", "Each AI generation or brand check uses one credit. Credits reset monthly."], ["Can I change plans?", "Yes. Pick a different plan from Billing at any time."]];
export default function Page() {
  return (<Shell><PageHead eyebrow="Pricing" title="Simple plans that scale with your content" sub="Start free. Upgrade when your team is ready to ship more." />
    <section className="container-x grid gap-6 py-16 md:grid-cols-2 lg:grid-cols-4">
      {PLANS.map((p) => (
        <div key={p.id} className={`flex flex-col rounded-2xl border p-7 ${p.popular ? "border-brand shadow-xl" : "border-black/10"}`}>
          {p.popular && <span className="mb-3 w-fit rounded-full bg-brand px-3 py-1 text-xs font-medium text-white">Most popular</span>}
          <h3 className="text-[24px] font-medium">{p.name}</h3><p className="mt-1 text-sm text-ink/60">{p.blurb}</p>
          <div className="mt-5 text-[44px] font-medium">{p.price}<span className="text-base text-ink/50">{p.id === "free" ? "" : " / mo"}</span></div>
          <ul className="my-6 flex-1 space-y-3 text-[15px]">{p.features.map((f) => <li key={f} className="flex gap-2"><span className="text-brand">✓</span>{f}</li>)}</ul>
          <Link href={p.id === "free" ? "/signup" : `/signup?plan=${p.id}`} className={`btn ${p.popular ? "btn-brand" : "btn-dark"}`}>{p.id === "free" ? "Get started" : `Get ${p.name}`}</Link>
        </div>))}
    </section>
    <section className="container-x max-w-3xl pb-24"><h2 className="h-display text-center text-[36px]">Questions</h2><div className="mt-8 divide-y divide-black/10 border-y border-black/10">{FAQ.map(([q, a]) => <details key={q} className="group py-5"><summary className="cursor-pointer list-none text-[19px] font-medium">{q}</summary><p className="mt-3 text-ink/70">{a}</p></details>)}</div></section>
  </Shell>);
}
