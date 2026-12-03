import { supabaseServer } from "@/lib/supabase/server"; import { getPlanState } from "@/lib/usage"; import { PLANS } from "@/lib/plans"; import { Title, SetupNotice } from "@/components/dash/Bits";
export const dynamic = "force-dynamic";
export default async function Page({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser(); const s = await getPlanState(sb, user!.id); const want = (await searchParams).plan;
  return (<><Title t="Billing" s="Your plan, usage and upgrades." />{!s.dbReady && <SetupNotice />}
    <div className="card mb-8 p-6"><div className="text-sm text-ink/60">Current plan</div><div className="mt-1 text-[28px] font-medium capitalize">{s.plan}</div><div className="mt-2 text-ink/70">{s.used} of {s.limit} credits used this month. Credits reset on the 1st.</div></div>
    <div className="mb-6 rounded-xl bg-mist p-4 text-sm text-ink/80">After you pay, your plan is activated once the payment is verified, not just when you return from checkout. Use the same email as your StyleLock account at checkout. Questions? <a className="text-brand underline" href="/contact">Contact us</a>.</div>
    <div className="grid gap-5 md:grid-cols-3">
      {PLANS.filter((p) => p.id !== "free").map((p) => (
        <div key={p.id} className={`card flex flex-col p-6 ${want === p.id ? "border-brand ring-2 ring-brand/30" : ""}`}>
          <h3 className="text-xl font-medium">{p.name}</h3><div className="mt-2 text-[34px] font-medium">{p.price}<span className="text-sm text-ink/50"> / mo</span></div>
          <ul className="my-4 flex-1 space-y-2 text-sm">{p.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
          {s.plan === p.id ? <div className="rounded-lg bg-mist py-3 text-center text-sm">Current plan</div> : p.link ? <a href={p.link} target="_blank" rel="noopener noreferrer" className="btn btn-brand">Upgrade to {p.name}</a> : <div className="text-sm text-red-600">Payment link not configured.</div>}
        </div>))}
    </div></>);
}
