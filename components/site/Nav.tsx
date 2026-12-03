"use client";
import Link from "next/link";
import { useState } from "react";
import Logo from "../Logo";

const MENUS: Record<string, { href: string; title: string; desc: string }[]> = {
  Product: [
    { href: "/product#voice", title: "Brand voice engine", desc: "Teach StyleLock how your brand speaks." },
    { href: "/product#generate", title: "On-brand generation", desc: "Social, ads, email and product copy." },
    { href: "/product#check", title: "Brand check", desc: "Score any draft against your rules." },
    { href: "/product#library", title: "Content library", desc: "Every generation, saved and searchable." },
  ],
  Solutions: [
    { href: "/solutions#marketing", title: "Marketing teams", desc: "Campaigns without chaos." },
    { href: "/solutions#it", title: "IT & security teams", desc: "Governed AI with guardrails." },
    { href: "/solutions#creative", title: "Creative teams", desc: "Scale ideas, keep the craft." },
  ],
  Resources: [
    { href: "/resources", title: "Guides & reports", desc: "Playbooks for brand-safe AI content." },
    { href: "/contact", title: "Support", desc: "Talk to the StyleLock team." },
  ],
  Company: [
    { href: "/company", title: "About StyleLock", desc: "Why we build brand-safe AI." },
    { href: "/pricing", title: "Pricing", desc: "Plans for every team size." },
  ],
};

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/95 backdrop-blur">
      <div className="container-x flex h-[76px] items-center justify-between">
        <div className="flex items-center gap-8">
          <Logo size={44} />
          <nav className="hidden items-center gap-1 lg:flex" onMouseLeave={() => setHover(null)}>
            {Object.keys(MENUS).map((k) => (
              <div key={k} className="relative" onMouseEnter={() => setHover(k)}>
                <button className="rounded-md px-3 py-2 text-[16px] text-ink/90 hover:text-ink">{k}</button>
                {hover === k && (
                  <div className="absolute left-0 top-full w-72 pt-2">
                    <div className="rounded-xl border border-black/10 bg-white p-2 shadow-xl">
                      {MENUS[k].map((i) => (
                        <Link key={i.href} href={i.href} className="block rounded-lg p-3 hover:bg-mist">
                          <div className="text-[15px] font-medium">{i.title}</div>
                          <div className="text-sm text-ink/60">{i.desc}</div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
        <div className="hidden items-center gap-6 lg:flex">
          <Link href="/login" className="text-[16px] hover:text-brand">Sign in</Link>
          <Link href="/signup" className="btn btn-brand">Get started</Link>
        </div>
        <button className="lg:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>
          <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2"><path d={open ? "M5 5l18 18M23 5L5 23" : "M3 8h22M3 14h22M3 20h22"} /></svg>
        </button>
      </div>
      {open && (
        <div className="max-h-[80vh] overflow-auto border-t border-black/5 bg-white px-5 pb-6 lg:hidden">
          {Object.entries(MENUS).map(([k, items]) => (
            <div key={k} className="border-b border-black/5 py-3">
              <div className="mb-1 text-xs font-semibold uppercase tracking-widest text-ink/50">{k}</div>
              {items.map((i) => <Link key={i.href} href={i.href} onClick={() => setOpen(false)} className="block py-2 text-[17px]">{i.title}</Link>)}
            </div>
          ))}
          <div className="mt-5 flex gap-3">
            <Link href="/login" className="btn flex-1 border border-black/15">Sign in</Link>
            <Link href="/signup" className="btn btn-brand flex-1">Get started</Link>
          </div>
        </div>
      )}
    </header>
  );
}
