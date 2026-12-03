import Link from "next/link"; import { supabaseServer } from "@/lib/supabase/server"; import { getPlanState } from "@/lib/usage"; import { Title, SetupNotice } from "@/components/dash/Bits";
export const dynamic = "force-dynamic";
export default async function Page() {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser(); const s = await getPlanState(sb, user!.id);
  const { data: kit } = await sb.from("sl_brand_kits").select("voice").eq("user_id", user!.id).maybeSingle();
  const name = (user!.user_metadata?.full_name as string | undefined)?.split(" ")[0] || "there";
  return (<><Title t={`Welcome, ${name}`} s="Your StyleLock workspace." />{!s.dbReady && <SetupNotice />}
    <div className="grid gap-5 md:grid-cols-3">
      {[["Plan", s.plan.toUpperCase()], ["Credits used", `${s.used} / ${s.limit}`], ["Brand kit", kit?.voice ? "Ready" : "Not set up"]].map(([a, b]) => <div key={a} className="card p-6"><div className="text-sm text-ink/60">{a}</div><div className="mt-2 text-[28px] font-medium">{b}</div></div>)}
    </div>
    <div className="mt-8 grid gap-5 md:grid-cols-2">
      <Link href="/dashboard/brand-kit" className="card p-6 hover:border-ink"><h3 className="text-xl font-medium">1. Build your brand kit</h3><p className="mt-2 text-ink/60">Voice, audience, banned and required language.</p></Link>
      <Link href="/dashboard/generate" className="card p-6 hover:border-ink"><h3 className="text-xl font-medium">2. Generate or check content</h3><p className="mt-2 text-ink/60">Create on-brand copy or score an existing draft.</p></Link>
    </div></>);
}
