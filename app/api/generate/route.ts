import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";
import { getPlanState } from "@/lib/usage";
import { FORMATS } from "@/lib/plans";

export const runtime = "nodejs";
type Kit = { brand_name: string; voice: string; audience: string; banned_words: string; must_include: string };
const list = (s: string) => s.split(/[,\n]/).map((x) => x.trim()).filter(Boolean);

async function gemini(prompt: string, json: boolean) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw Object.assign(new Error("AI is not configured. Add GEMINI_API_KEY on the server."), { status: 503 });
  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0.8, ...(json ? { responseMimeType: "application/json" } : {}) } }),
  });
  if (!res.ok) throw Object.assign(new Error(`AI provider error (${res.status}).`), { status: 502 });
  const data = await res.json();
  const text: string | undefined = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw Object.assign(new Error("AI returned an empty response."), { status: 502 });
  return text;
}
const kitText = (k: Kit) => `Brand: ${k.brand_name}\nVoice: ${k.voice}\nAudience: ${k.audience}\nNever use: ${k.banned_words || "none"}\nAlways include where natural: ${k.must_include || "none"}`;

export async function POST(req: Request) {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  let body: { mode?: string; format?: string; brief?: string; draft?: string };
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  const mode = body.mode === "check" ? "check" : "generate";
  const text = (mode === "check" ? body.draft : body.brief)?.trim() ?? "";
  if (text.length < 5 || text.length > 4000) return NextResponse.json({ error: "Enter between 5 and 4000 characters." }, { status: 400 });

  const state = await getPlanState(sb, user.id);
  if (!state.dbReady) return NextResponse.json({ error: "Database is not set up yet. Run supabase/schema.sql in the Supabase SQL editor." }, { status: 503 });
  const { data: kit } = await sb.from("sl_brand_kits").select("*").eq("user_id", user.id).maybeSingle();
  if (!kit?.voice) return NextResponse.json({ error: "Set up your Brand Kit first so StyleLock knows your voice." }, { status: 400 });
  if (state.used >= state.limit) return NextResponse.json({ error: `You have used all ${state.limit} credits this month. Upgrade in Billing.` }, { status: 402 });

  try {
    if (mode === "generate") {
      const fmt = FORMATS.find((f) => f.id === body.format) ?? FORMATS[0];
      const out = await gemini(`You are a senior brand copywriter. Follow this brand kit strictly.\n${kitText(kit)}\n\nWrite 3 distinct options for: ${fmt.label}.\nBrief: ${text}\n\nReturn JSON: {"options":[{"title":string,"copy":string}]}`, true);
      const parsed = JSON.parse(out) as { options?: { title?: string; copy?: string }[] };
      const options = (parsed.options ?? []).filter((o) => o?.copy).slice(0, 3).map((o) => ({ title: String(o.title ?? ""), copy: String(o.copy) }));
      if (!options.length) throw Object.assign(new Error("AI returned no usable options. Try again."), { status: 502 });
      // enforce banned words deterministically
      const banned = list(kit.banned_words).map((w) => w.toLowerCase());
      const clean = options.map((o) => ({ ...o, flagged: banned.filter((w) => o.copy.toLowerCase().includes(w)) }));
      await sb.from("sl_generations").insert({ user_id: user.id, kind: fmt.id, prompt: text, output: JSON.stringify(clean) });
      return NextResponse.json({ mode, options: clean, used: state.used + 1, limit: state.limit });
    }
    // brand check: deterministic rules first
    const lower = text.toLowerCase();
    const bannedHits = list(kit.banned_words).filter((w) => lower.includes(w.toLowerCase()));
    const missing = list(kit.must_include).filter((w) => !lower.includes(w.toLowerCase()));
    const out = await gemini(`Review this draft against the brand kit.\n${kitText(kit)}\n\nDraft:\n"""${text}"""\n\nReturn JSON: {"tone_score":number 0-100,"issues":string[],"rewrite":string}`, true);
    const ai = JSON.parse(out) as { tone_score?: number; issues?: string[]; rewrite?: string };
    const tone = Math.max(0, Math.min(100, Number(ai.tone_score) || 0));
    const score = Math.max(0, Math.round(tone - bannedHits.length * 15 - missing.length * 5));
    const result = { score, bannedHits, missing, issues: (ai.issues ?? []).map(String), rewrite: String(ai.rewrite ?? "") };
    await sb.from("sl_generations").insert({ user_id: user.id, kind: "check", prompt: text, output: JSON.stringify(result) });
    return NextResponse.json({ mode, result, used: state.used + 1, limit: state.limit });
  } catch (e) {
    const err = e as Error & { status?: number };
    return NextResponse.json({ error: err.message || "Generation failed." }, { status: err.status ?? 500 });
  }
}
