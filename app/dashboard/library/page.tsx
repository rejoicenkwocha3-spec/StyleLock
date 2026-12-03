import { supabaseServer } from "@/lib/supabase/server"; import { Title, SetupNotice } from "@/components/dash/Bits"; import { LibraryList } from "@/components/dash/Clients";
export const dynamic = "force-dynamic";
export default async function Page() { const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  const { data, error } = await sb.from("sl_generations").select("id,kind,prompt,output,created_at").eq("user_id", user!.id).order("created_at", { ascending: false }).limit(100);
  return (<><Title t="Library" s="Everything you have generated or checked." />{error && <SetupNotice />}<LibraryList items={data ?? []} /></>); }
