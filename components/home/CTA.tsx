import Link from "next/link";
export default function CTA() {
  return (
    <section className="container-x pb-20"><div className="rounded-3xl bg-ink px-8 py-16 text-center text-white md:py-24">
      <h2 className="h-display mx-auto max-w-3xl text-[36px] md:text-[56px]">Put your brand on lock</h2>
      <p className="mx-auto mt-5 max-w-xl text-lg text-white/70">Create a free account, build your brand kit and generate your first on-brand draft in minutes.</p>
      <div className="mt-9 flex flex-wrap justify-center gap-4"><Link href="/signup" className="btn btn-brand px-8 py-4 text-[17px]">Get started</Link><Link href="/login" className="btn border border-white/30 px-8 py-4 text-[17px] hover:bg-white/10">Sign in</Link></div>
    </div></section>
  );
}
