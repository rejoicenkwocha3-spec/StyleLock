export type PlanId = "free" | "starter" | "pro" | "scale";
export const PLANS: { id: PlanId; name: string; price: string; blurb: string; credits: number; features: string[]; link?: string; popular?: boolean }[] = [
  { id: "free", name: "Free", price: "$0", credits: 10, blurb: "Try StyleLock on one brand.", features: ["10 generations / month", "1 brand kit", "Brand-check scoring", "Community support"] },
  { id: "starter", name: "Starter", price: "$47", credits: 150, blurb: "For solo marketers and small brands.", link: process.env.NEXT_PUBLIC_PAY_STARTER, features: ["150 generations / month", "1 brand kit", "All content formats", "Generation library", "Email support"] },
  { id: "pro", name: "Pro", price: "$57", credits: 400, popular: true, blurb: "For growing teams shipping every week.", link: process.env.NEXT_PUBLIC_PAY_PRO, features: ["400 generations / month", "Extended voice rules", "Priority generation", "Everything in Starter", "Priority support"] },
  { id: "scale", name: "Scale", price: "$97", credits: 1500, blurb: "For agencies and multi-brand teams.", link: process.env.NEXT_PUBLIC_PAY_SCALE, features: ["1,500 generations / month", "Highest usage limits", "Early access to new modules", "Everything in Pro", "Dedicated onboarding"] },
];
export const FORMATS = [
  { id: "social", label: "Social post" }, { id: "ad", label: "Ad copy" }, { id: "email", label: "Marketing email" },
  { id: "product", label: "Product description" }, { id: "blog", label: "Blog intro" }, { id: "headline", label: "Headline set" },
];
