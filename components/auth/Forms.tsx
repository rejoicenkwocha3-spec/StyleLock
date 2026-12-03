"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";

function Err({ m }: { m: string }) { return m ? <div role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{m}</div> : null; }
function Ok({ m }: { m: string }) { return m ? <div role="status" className="rounded-lg bg-green-50 px-4 py-3 text-sm text-green-800">{m}</div> : null; }
const safeNext = (n: string | null) => (n && n.startsWith("/") && !n.startsWith("//") ? n : "/dashboard");

export function LoginForm() {
  const r = useRouter(); const sp = useSearchParams();
  const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setBusy(true);
    const { error } = await supabaseBrowser().auth.signInWithPassword({ email, password });
    if (error) { setErr(error.message); setBusy(false); return; }
    r.push(safeNext(sp.get("next"))); r.refresh();
  }
  return (
    <form onSubmit={submit} className="space-y-5">
      <Err m={err} />
      <div><label className="label" htmlFor="email">Work email</label><input id="email" name="email" type="email" required autoComplete="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
      <div><div className="flex justify-between"><label className="label" htmlFor="password">Password</label><Link href="/forgot-password" className="text-sm text-brand">Forgot?</Link></div><input id="password" name="password" type="password" required autoComplete="current-password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} /></div>
      <button disabled={busy} className="btn btn-brand w-full disabled:opacity-60">{busy ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}

export function SignupForm() {
  const r = useRouter(); const sp = useSearchParams();
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [err, setErr] = useState(""); const [ok, setOk] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setOk("");
    if (password.length < 8) { setErr("Password must be at least 8 characters."); return; }
    setBusy(true);
    const { data, error } = await supabaseBrowser().auth.signUp({ email, password, options: { data: { full_name: name }, emailRedirectTo: `${location.origin}/dashboard` } });
    if (error) { setErr(error.message); setBusy(false); return; }
    if (data.session) { const plan = sp.get("plan"); r.push(plan ? `/dashboard/billing?plan=${encodeURIComponent(plan)}` : "/dashboard"); r.refresh(); return; }
    setOk("Account created. Check your email to confirm your address, then sign in."); setBusy(false);
  }
  return (
    <form onSubmit={submit} className="space-y-5">
      <Err m={err} /><Ok m={ok} />
      <div><label className="label" htmlFor="name">Full name</label><input id="name" name="name" required autoComplete="name" className="input" value={name} onChange={(e) => setName(e.target.value)} /></div>
      <div><label className="label" htmlFor="email">Work email</label><input id="email" name="email" type="email" required autoComplete="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
      <div><label className="label" htmlFor="password">Password</label><input id="password" name="password" type="password" required minLength={8} autoComplete="new-password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} /><p className="mt-1 text-xs text-ink/50">At least 8 characters.</p></div>
      <button disabled={busy} className="btn btn-brand w-full disabled:opacity-60">{busy ? "Creating account…" : "Create account"}</button>
    </form>
  );
}

export function ForgotForm() {
  const [email, setEmail] = useState(""); const [err, setErr] = useState(""); const [ok, setOk] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setOk(""); setBusy(true);
    const { error } = await supabaseBrowser().auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/reset-password` });
    setBusy(false);
    if (error) setErr(error.message); else setOk("If an account exists for that email, a reset link is on its way.");
  }
  return (
    <form onSubmit={submit} className="space-y-5"><Err m={err} /><Ok m={ok} />
      <div><label className="label" htmlFor="email">Work email</label><input id="email" type="email" required className="input" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
      <button disabled={busy} className="btn btn-brand w-full disabled:opacity-60">{busy ? "Sending…" : "Send reset link"}</button></form>
  );
}

export function ResetForm() {
  const r = useRouter(); const [pw, setPw] = useState(""); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr("");
    if (pw.length < 8) { setErr("Password must be at least 8 characters."); return; }
    setBusy(true);
    const { error } = await supabaseBrowser().auth.updateUser({ password: pw });
    if (error) { setErr(error.message); setBusy(false); return; }
    r.push("/dashboard"); r.refresh();
  }
  return (
    <form onSubmit={submit} className="space-y-5"><Err m={err} />
      <div><label className="label" htmlFor="pw">New password</label><input id="pw" type="password" required minLength={8} className="input" value={pw} onChange={(e) => setPw(e.target.value)} /></div>
      <button disabled={busy} className="btn btn-brand w-full disabled:opacity-60">{busy ? "Saving…" : "Update password"}</button></form>
  );
}

export function SignOutButton() {
  const r = useRouter();
  return <button onClick={async () => { await supabaseBrowser().auth.signOut(); r.push("/"); r.refresh(); }} className="rounded-lg px-3 py-2 text-left text-[15px] text-ink/70 hover:bg-mist hover:text-ink">Sign out</button>;
}
