import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
export const runtime = "nodejs";
// Trusted activation after you have verified payment in Selar. Requires ADMIN_ACTIVATION_SECRET + SUPABASE_SERVICE_ROLE_KEY.
// curl -X POST /api/admin/activate-plan -H "x-admin-secret: ..." -d '{"email":"a@b.com","plan":"pro"}'
export async function POST(req: Request) {
  const secret = process.env.ADMIN_ACTIVATION_SECRET, svc = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!secret || !svc) return NextResponse.json({ error: "Not configured." }, { status: 503 });
  if (req.headers.get("x-admin-secret") !== secret) return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  const { email, plan } = (await req.json().catch(() => ({}))) as { email?: string; plan?: string };
  if (!email || !["free", "starter", "pro", "scale"].includes(plan ?? "")) return NextResponse.json({ error: "email and valid plan required." }, { status: 400 });
  const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, svc, { auth: { persistSession: false } });
  let userId: string | undefined;
  for (let page = 1; page < 20 && !userId; page++) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 200 });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    userId = data.users.find((u) => u.email?.toLowerCase() === email.toLowerCase())?.id;
    if (data.users.length < 200) break;
  }
  if (!userId) return NextResponse.json({ error: "User not found." }, { status: 404 });
  const { error } = await admin.from("sl_subscriptions").upsert({ user_id: userId, plan, status: "active", updated_at: new Date().toISOString() });
  return error ? NextResponse.json({ error: error.message }, { status: 500 }) : NextResponse.json({ ok: true });
}
