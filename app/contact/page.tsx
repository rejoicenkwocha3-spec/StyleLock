import Shell from "@/components/site/Shell"; import { PageHead } from "@/components/site/Bits";
export const metadata = { title: "Contact | StyleLock" };
export default function Page() {
  return (<Shell><PageHead eyebrow="Contact" title="Talk to the StyleLock team" sub="Questions about plans, activation or enterprise rollouts? We reply within one business day." />
    <section className="container-x max-w-xl py-14 pb-24"><div className="card p-8"><p className="text-ink/70">Email us at <a className="text-brand underline" href="mailto:hello@stylelock.app">hello@stylelock.app</a> and include the email address you signed up with.</p><p className="mt-4 text-sm text-ink/50">Placeholder address: replace with your real support inbox in components or env before launch.</p></div></section></Shell>);
}
