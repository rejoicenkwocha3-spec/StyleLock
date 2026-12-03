import { supabaseServer } from "@/lib/supabase/server"; import { Title, SetupNotice } from "@/components/dash/Bits"; import { BrandKitForm } from "@/components/dash/Clients";
export const dynamic = "force-dynamic";
export default async function Page() { const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser(); const { data, error } = await sb.from("sl_brand_kits").select("*").eq("user_id", user!.id).maybeSingle();
  return (<><Title t="Brand Kit" s="StyleLock applies this to every generation and check." />{error && <SetupNotice />}<BrandKitForm userId={user!.id} initial={data} /></>); }
