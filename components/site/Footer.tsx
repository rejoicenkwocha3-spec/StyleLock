import Link from "next/link";
import Logo from "../Logo";
const COLS = [
  { t: "Product", l: [["Brand voice engine", "/product#voice"], ["On-brand generation", "/product#generate"], ["Brand check", "/product#check"], ["Content library", "/product#library"], ["Pricing", "/pricing"]] },
  { t: "Solutions", l: [["Marketing teams", "/solutions#marketing"], ["IT & security", "/solutions#it"], ["Creative teams", "/solutions#creative"]] },
  { t: "Resources", l: [["Guides & reports", "/resources"], ["Support", "/contact"], ["Sign in", "/login"], ["Get started", "/signup"]] },
  { t: "Company", l: [["About", "/company"], ["Contact", "/contact"], ["Privacy", "/company#privacy"], ["Terms", "/company#terms"]] },
];
export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-x grid gap-10 py-16 md:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div>
          <div className="rounded-lg bg-white/95 px-3 py-2 inline-block"><Logo size={36} /></div>
          <p className="mt-5 max-w-xs text-[15px] text-white/60">Generate on-brand text for enterprise marketing, with guardrails your whole team can trust.</p>
        </div>
        {COLS.map((c) => (
          <div key={c.t}>
            <div className="mb-4 text-sm font-semibold">{c.t}</div>
            <ul className="space-y-2.5 text-[15px] text-white/65">
              {c.l.map(([n, h]) => <li key={n}><Link href={h} className="hover:text-white">{n}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10 py-6 text-center text-sm text-white/45">© {new Date().getFullYear()} StyleLock. All rights reserved.</div>
    </footer>
  );
}
