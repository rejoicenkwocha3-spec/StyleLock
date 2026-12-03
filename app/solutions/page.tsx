import Shell from "@/components/site/Shell"; import { PageHead, Feature } from "@/components/site/Bits"; import CTA from "@/components/home/CTA";
export const metadata = { title: "Solutions | StyleLock" };
export default function Page() {
  return (<Shell><PageHead eyebrow="Solutions" title="Aligned teams. Measurable marketing impact." sub="StyleLock fits the way marketing, IT and creative teams actually work together." />
    <Feature id="marketing" eyebrow="Marketing teams" title="Campaigns without chaos" body="Brief once and produce consistent copy for every channel from the same locked brand context." points={["Anchored in brand context", "First drafts in seconds", "Reuse what worked via the library"]} tone="bg-sand" />
    <Feature id="it" flip eyebrow="IT & security teams" title="Governed AI, no shadow tools" body="Replace scattered prompts with one governed workspace where rules, access and usage are visible." points={["Central brand and compliance rules", "Per-account data isolation", "Credit and usage tracking"]} tone="bg-[#c9d6ff]" />
    <Feature id="creative" eyebrow="Creative teams" title="Scale ideas, keep the craft" body="Generate variations fast, then spend your time choosing and polishing instead of rewriting." points={["Headline sets and alternates", "Voice stays consistent across writers", "Brand check shortens review loops"]} tone="bg-[#ffc2d4]" />
    <CTA /></Shell>);
}
