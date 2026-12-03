import type { SupabaseClient } from "@supabase/supabase-js";
import { PLANS, type PlanId } from "./plans";
export type PlanState = { plan: PlanId; limit: number; used: number; dbReady: boolean; error?: string };
export async function getPlanState(sb: SupabaseClient, userId: string): Promise<PlanState> {
  const sub = await sb.from("sl_subscriptions").select("plan,status").eq("user_id", userId).maybeSingle();
  const start = new Date(); start.setUTCDate(1); start.setUTCHours(0, 0, 0, 0);
  const gen = await sb.from("sl_generations").select("id", { count: "exact", head: true }).eq("user_id", userId).gte("created_at", start.toISOString());
  const dbReady = !sub.error && !gen.error;
  const plan = ((sub.data?.status === "active" ? sub.data?.plan : "free") ?? "free") as PlanId;
  return { plan, limit: PLANS.find((p) => p.id === plan)?.credits ?? 10, used: gen.count ?? 0, dbReady, error: sub.error?.message || gen.error?.message };
}
