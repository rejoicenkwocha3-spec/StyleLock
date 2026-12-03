import Shell from "@/components/site/Shell"; import { PageHead } from "@/components/site/Bits"; import Resources from "@/components/home/Resources"; import CTA from "@/components/home/CTA";
export const metadata = { title: "Resources | StyleLock" };
export default function Page() { return (<Shell><PageHead eyebrow="Resources" title="Guides for brand-safe AI content" sub="Playbooks, reports and explainers for marketing, IT and creative leaders." /><Resources all /><CTA /></Shell>); }
