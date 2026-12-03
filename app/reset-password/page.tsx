import { Suspense } from "react"; import Link from "next/link"; import AuthShell from "@/components/auth/AuthShell"; import { ResetForm } from "@/components/auth/Forms";
export const metadata = { title: "Choose a new password | StyleLock" };
export default function Page() { return (<AuthShell title="Choose a new password" sub="Set a new password for your account." foot={<Link href="/login" className="text-brand">Back to sign in</Link>}><Suspense><ResetForm /></Suspense></AuthShell>); }
