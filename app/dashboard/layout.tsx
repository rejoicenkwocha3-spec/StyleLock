import Link from "next/link"; import { redirect } from "next/navigation";
import Logo from "@/components/Logo"; import { SignOutButton } from "@/components/auth/Forms"; import { supabaseServer } from "@/lib/supabase/server";
import { getPlanState } from "@/lib/usage";
const NAV = [["Overview", "/dashboard"], ["Generate", "/dashboard/generate"], ["Brand Kit", "/dashboard/brand-kit"], ["Library", "/dashboard/library"], ["Billing", "/dashboard/billing"], ["Settings", "/dashboard/settings"]];
export default async function Layout({ children }: { children: React.ReactNode }) {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/login");
  const s = await getPlanState(sb, user.id);
  return (
    <div className="min-h-screen bg-[#f7f7f8] md:flex">
      <aside className="border-b border-black/10 bg-white md:sticky md:top-0 md:h-screen md:w-64 md:border-b-0 md:border-r">
        <div className="flex flex-col gap-3 p-4 md:h-full md:p-5">
          <Logo size={34} />
          <nav className="flex gap-1 overflow-x-auto md:mt-4 md:flex-col">
            {NAV.map(([n, h]) => <Link key={h} href={h} className="whitespace-nowrap rounded-lg px-3 py-2 text-[15px] text-ink/80 hover:bg-mist hover:text-ink">{n}</Link>)}
            <SignOutButton />
          </nav>
          <div className="mt-auto hidden rounded-xl bg-mist p-4 text-sm md:block"><div className="font-medium capitalize">{s.plan} plan</div><div className="mt-1 text-ink/60">{s.used} / {s.limit} credits used</div><div className="mt-2 h-1.5 rounded bg-black/10"><div className="h-full rounded bg-brand" style={{ width: `${Math.min(100, (s.used / s.limit) * 100)}%` }} /></div></div>
        </div>
      </aside>
      <div className="min-w-0 flex-1 p-5 md:p-10">{children}</div>
    </div>
  );
}
