import Shell from "@/components/site/Shell"; import { PageHead } from "@/components/site/Bits"; import CTA from "@/components/home/CTA";
export const metadata = { title: "Company | StyleLock" };
const V = [["Brand first", "Speed is worthless if the words don't sound like you. We build for voice before volume."], ["Guardrails by default", "Rules are enforced in the product, not left to good intentions."], ["Your data is yours", "Content is private to your account and never shared across customers."]];
export default function Page() {
  return (<Shell><PageHead eyebrow="Company" title="We lock brands in, not creativity out" sub="StyleLock exists so enterprise marketing teams can use AI at full speed while every word stays unmistakably theirs." />
    <section className="container-x grid gap-6 py-16 md:grid-cols-3">{V.map(([a, b]) => <div key={a} className="rounded-2xl bg-mist p-8"><h3 className="text-[24px] font-medium">{a}</h3><p className="mt-3 text-ink/70">{b}</p></div>)}</section>
    <section id="privacy" className="container-x max-w-3xl scroll-mt-24 pb-10"><h2 className="text-[28px] font-medium">Privacy</h2><p className="mt-3 text-ink/70">We store your account details, brand kit and generated content in an isolated database with row-level security. Prompts are sent to our AI provider to produce results. Contact us to export or delete your data.</p></section>
    <section id="terms" className="container-x max-w-3xl scroll-mt-24 pb-20"><h2 className="text-[28px] font-medium">Terms</h2><p className="mt-3 text-ink/70">Use StyleLock lawfully and review AI output before publishing. Paid plans renew monthly through our checkout partner. These summary terms are a placeholder for your final legal text.</p></section>
    <CTA /></Shell>);
}
