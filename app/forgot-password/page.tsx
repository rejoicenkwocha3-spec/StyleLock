import { Suspense } from "react"; import Link from "next/link"; import AuthShell from "@/components/auth/AuthShell"; import { ForgotForm } from "@/components/auth/Forms";
export const metadata = { title: "Reset password | StyleLock" };
export default function Page() { return (<AuthShell title="Reset password" sub="We will email you a reset link." foot={<Link href="/login" className="text-brand">Back to sign in</Link>}><Suspense><ForgotForm /></Suspense></AuthShell>); }
