import Link from "next/link"; import Logo from "../Logo";
export default function AuthShell({ title, sub, children, foot }: { title: string; sub: string; children: React.ReactNode; foot: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col px-6 py-8 md:px-14">
        <Logo size={40} />
        <div className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center py-10">
          <h1 className="h-display text-[36px]">{title}</h1><p className="mt-2 text-ink/60">{sub}</p>
          <div className="mt-8">{children}</div><div className="mt-6 text-sm text-ink/70">{foot}</div>
        </div>
        <Link href="/" className="text-sm text-ink/50 hover:text-ink">← Back to website</Link>
      </div>
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-[#ffd9a8] via-[#ffb06a] to-[#f0283c] lg:block">
        <div className="absolute inset-0 flex items-center justify-center p-16"><div className="rounded-3xl bg-white/90 p-10 shadow-2xl"><div className="text-[34px] font-semibold leading-tight tracking-tight">Every word,<br />on brand.</div><p className="mt-4 max-w-xs text-ink/70">Lock your voice once. Generate and check content your whole team can trust.</p></div></div>
      </div>
    </div>
  );
}
