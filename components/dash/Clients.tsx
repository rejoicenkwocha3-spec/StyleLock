"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
import { FORMATS } from "@/lib/plans";

type Kit = { brand_name: string; voice: string; audience: string; banned_words: string; must_include: string } | null;
const msg = (ok: boolean, t: string) => <div role={ok ? "status" : "alert"} className={`rounded-lg px-4 py-3 text-sm ${ok ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"}`}>{t}</div>;

export function BrandKitForm({ userId, initial }: { userId: string; initial: Kit }) {
  const [k, setK] = useState({ brand_name: initial?.brand_name ?? "", voice: initial?.voice ?? "", audience: initial?.audience ?? "", banned_words: initial?.banned_words ?? "", must_include: initial?.must_include ?? "" });
  const [m, setM] = useState<{ ok: boolean; t: string } | null>(null); const [busy, setBusy] = useState(false);
  const set = (f: keyof typeof k) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setK({ ...k, [f]: e.target.value });
  async function save(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setM(null);
    const { error } = await supabaseBrowser().from("sl_brand_kits").upsert({ user_id: userId, ...k, updated_at: new Date().toISOString() });
    setBusy(false); setM(error ? { ok: false, t: error.message } : { ok: true, t: "Brand kit saved." });
  }
  return (
    <form onSubmit={save} className="card max-w-2xl space-y-5 p-6 md:p-8">
      {m && msg(m.ok, m.t)}
      <div><label className="label" htmlFor="bn">Brand name</label><input id="bn" required className="input" value={k.brand_name} onChange={set("brand_name")} /></div>
      <div><label className="label" htmlFor="vo">Voice and tone</label><textarea id="vo" required rows={4} className="input" placeholder="Confident, warm, plain-spoken. Short sentences. No hype." value={k.voice} onChange={set("voice")} /></div>
      <div><label className="label" htmlFor="au">Audience</label><input id="au" className="input" placeholder="Marketing directors at mid-size retailers" value={k.audience} onChange={set("audience")} /></div>
      <div><label className="label" htmlFor="bw">Banned words (comma separated)</label><input id="bw" className="input" placeholder="revolutionary, cheap, synergy" value={k.banned_words} onChange={set("banned_words")} /></div>
      <div><label className="label" htmlFor="mi">Must-include phrases (comma separated)</label><input id="mi" className="input" value={k.must_include} onChange={set("must_include")} /></div>
      <button disabled={busy} className="btn btn-brand disabled:opacity-60">{busy ? "Saving…" : "Save brand kit"}</button>
    </form>
  );
}

type Opt = { title: string; copy: string; flagged?: string[] };
type Chk = { score: number; bannedHits: string[]; missing: string[]; issues: string[]; rewrite: string };
export function GenerateWorkspace() {
  const router = useRouter();
  const [mode, setMode] = useState<"generate" | "check">("generate"); const [format, setFormat] = useState("social"); const [text, setText] = useState("");
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(""); const [opts, setOpts] = useState<Opt[] | null>(null); const [chk, setChk] = useState<Chk | null>(null);
  async function run(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr(""); setOpts(null); setChk(null);
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(mode === "generate" ? { mode, format, brief: text } : { mode, draft: text }) });
      const d = await res.json();
      if (!res.ok) setErr(d.error || "Something went wrong."); else { if (d.options) setOpts(d.options); if (d.result) setChk(d.result); router.refresh(); }
    } catch { setErr("Network error. Please try again."); }
    setBusy(false);
  }
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form onSubmit={run} className="card space-y-5 p-6">
        <div className="flex gap-2">{(["generate", "check"] as const).map((x) => <button type="button" key={x} onClick={() => setMode(x)} className={`rounded-lg px-4 py-2 text-sm ${mode === x ? "bg-ink text-white" : "bg-mist"}`}>{x === "generate" ? "Generate" : "Brand check"}</button>)}</div>
        {mode === "generate" && <div><label className="label" htmlFor="fm">Format</label><select id="fm" className="input" value={format} onChange={(e) => setFormat(e.target.value)}>{FORMATS.map((f) => <option key={f.id} value={f.id}>{f.label}</option>)}</select></div>}
        <div><label className="label" htmlFor="tx">{mode === "generate" ? "Brief" : "Draft to check"}</label><textarea id="tx" required minLength={5} maxLength={4000} rows={9} className="input" value={text} onChange={(e) => setText(e.target.value)} placeholder={mode === "generate" ? "Announce our spring collection to existing customers…" : "Paste your draft here…"} /></div>
        <button disabled={busy} className="btn btn-brand w-full disabled:opacity-60">{busy ? "Working…" : mode === "generate" ? "Generate options" : "Check draft"}</button>
      </form>
      <div className="space-y-4">
        {err && msg(false, err)}
        {!err && !opts && !chk && <div className="card p-8 text-ink/50">Results appear here.</div>}
        {opts?.map((o, i) => (<div key={i} className="card p-5"><div className="text-sm font-medium text-brand">{o.title || `Option ${i + 1}`}</div><p className="mt-2 whitespace-pre-wrap">{o.copy}</p>
          {!!o.flagged?.length && <p className="mt-3 text-sm text-red-600">Contains banned words: {o.flagged.join(", ")}</p>}
          <button className="mt-3 text-sm text-ink/60 hover:text-ink" onClick={() => navigator.clipboard.writeText(o.copy)}>Copy</button></div>))}
        {chk && (<div className="card p-6"><div className="flex items-baseline gap-3"><div className={`text-[48px] font-medium ${chk.score >= 75 ? "text-green-600" : chk.score >= 50 ? "text-amber-600" : "text-red-600"}`}>{chk.score}</div><div className="text-ink/60">brand-fit score</div></div>
          {!!chk.bannedHits.length && <p className="mt-3 text-sm text-red-600">Banned words found: {chk.bannedHits.join(", ")}</p>}
          {!!chk.missing.length && <p className="mt-2 text-sm text-amber-700">Missing required phrases: {chk.missing.join(", ")}</p>}
          {!!chk.issues.length && <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">{chk.issues.map((x, i) => <li key={i}>{x}</li>)}</ul>}
          {chk.rewrite && <><div className="mt-4 text-sm font-medium">Suggested rewrite</div><p className="mt-1 whitespace-pre-wrap rounded-lg bg-mist p-3 text-sm">{chk.rewrite}</p></>}</div>)}
      </div>
    </div>
  );
}

type Item = { id: string; kind: string; prompt: string; output: string; created_at: string };
export function LibraryList({ items }: { items: Item[] }) {
  const router = useRouter(); const [filter, setFilter] = useState("all"); const [err, setErr] = useState("");
  async function del(id: string) { const { error } = await supabaseBrowser().from("sl_generations").delete().eq("id", id); if (error) setErr(error.message); else router.refresh(); }
  const shown = items.filter((i) => filter === "all" || i.kind === filter);
  const preview = (o: string) => { try { const j = JSON.parse(o); return j.options ? j.options.map((x: Opt) => x.copy).join("\n\n") : `Score ${j.score}\n${j.rewrite ?? ""}`; } catch { return o; } };
  return (<div className="space-y-4">{err && msg(false, err)}
    <select aria-label="Filter" className="input max-w-[220px]" value={filter} onChange={(e) => setFilter(e.target.value)}><option value="all">All formats</option>{[...FORMATS, { id: "check", label: "Brand check" }].map((f) => <option key={f.id} value={f.id}>{f.label}</option>)}</select>
    {!shown.length && <div className="card p-8 text-ink/50">Nothing here yet.</div>}
    {shown.map((i) => (<div key={i.id} className="card p-5"><div className="flex justify-between text-sm text-ink/50"><span className="font-medium text-brand">{i.kind}</span><span>{new Date(i.created_at).toLocaleString()}</span></div>
      <p className="mt-2 text-sm text-ink/60">Brief: {i.prompt.slice(0, 160)}</p><p className="mt-3 whitespace-pre-wrap text-[15px]">{preview(i.output)}</p>
      <div className="mt-3 flex gap-4 text-sm"><button className="text-ink/60 hover:text-ink" onClick={() => navigator.clipboard.writeText(preview(i.output))}>Copy</button><button className="text-red-600" onClick={() => del(i.id)}>Delete</button></div></div>))}</div>);
}

export function SettingsForm({ email, name }: { email: string; name: string }) {
  const router = useRouter(); const [n, setN] = useState(name); const [pw, setPw] = useState(""); const [m, setM] = useState<{ ok: boolean; t: string } | null>(null);
  async function saveName(e: React.FormEvent) { e.preventDefault(); const { error } = await supabaseBrowser().auth.updateUser({ data: { full_name: n } }); setM(error ? { ok: false, t: error.message } : { ok: true, t: "Name updated." }); router.refresh(); }
  async function savePw(e: React.FormEvent) { e.preventDefault(); if (pw.length < 8) { setM({ ok: false, t: "Password must be at least 8 characters." }); return; } const { error } = await supabaseBrowser().auth.updateUser({ password: pw }); setM(error ? { ok: false, t: error.message } : { ok: true, t: "Password updated." }); if (!error) setPw(""); }
  return (<div className="max-w-xl space-y-6">{m && msg(m.ok, m.t)}
    <form onSubmit={saveName} className="card space-y-4 p-6"><div><label className="label">Email</label><input className="input bg-mist" value={email} disabled /></div><div><label className="label" htmlFor="nm">Full name</label><input id="nm" className="input" value={n} onChange={(e) => setN(e.target.value)} /></div><button className="btn btn-dark">Save name</button></form>
    <form onSubmit={savePw} className="card space-y-4 p-6"><div><label className="label" htmlFor="np">New password</label><input id="np" type="password" minLength={8} className="input" value={pw} onChange={(e) => setPw(e.target.value)} /></div><button className="btn btn-dark">Change password</button></form></div>);
}
