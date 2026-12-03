import Link from "next/link";
export const RES = [
  { t: "The StyleLock Brand Engine", d: "How a locked brand kit turns scattered prompts into one governed content workflow.", tag: "Product", bg: "bg-gradient-to-br from-[#ececf0] to-[#f8e8ea]" },
  { t: "The Voice Consistency Report", d: "What marketing leaders say about keeping one voice across channels, writers and AI tools.", tag: "Report", bg: "bg-gradient-to-br from-[#d6d6da] to-[#f0283c]/70" },
  { t: "The Brand Office", d: "Short conversations with brand leaders on scaling AI content without losing the craft.", tag: "Series", bg: "bg-gradient-to-br from-[#f1f1f3] to-[#f6c9cf]" },
  { t: "Writing rules AI can follow", d: "A practical guide to turning a brand book into rules a model reliably respects.", tag: "Guide", bg: "bg-gradient-to-br from-[#ffe3c2] to-[#ffb06a]" },
  { t: "Governing AI content at scale", d: "A checklist for IT and legal teams rolling out generative AI to marketing.", tag: "Guide", bg: "bg-gradient-to-br from-[#d9e3ff] to-[#a9bdf5]" },
  { t: "Brand check, explained", d: "How scoring works and how to use flagged lines to coach writers faster.", tag: "Explainer", bg: "bg-gradient-to-br from-[#e5e5e8] to-[#c3c3c9]" },
];
export default function Resources({ all = false }: { all?: boolean }) {
  const list = all ? RES : RES.slice(0, 3);
  return (
    <section className="container-x py-16 md:py-24">
      <div className="text-center"><div className="eyebrow">Featured resources</div><h2 className="h-display mt-6 text-[38px] md:text-[56px]">Discover, learn, and thrive<br />with StyleLock</h2></div>
      <div className="mt-14 grid gap-8 md:grid-cols-3">
        {list.map((r) => (
          <Link href="/contact" key={r.t} className="group block">
            <div className={`flex aspect-[1.17/1] items-end p-6 ${r.bg} transition group-hover:brightness-95`}><span className="rounded bg-white px-3 py-1 text-xs font-medium">{r.tag}</span></div>
            <h3 className="mt-6 text-[26px] font-normal">{r.t}</h3><p className="mt-2 text-[17px] leading-snug text-ink/70">{r.d}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
