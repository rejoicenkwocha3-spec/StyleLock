import { Suspense } from "react"; import Link from "next/link"; import AuthShell from "@/components/auth/AuthShell"; import { SignupForm } from "@/components/auth/Forms";
export const metadata = { title: "Get started | StyleLock" };
export default function Page() { return (<AuthShell title="Get started" sub="Create your free StyleLock account." foot={<>Already have an account? <Link href="/login" className="text-brand">Sign in</Link></>}><Suspense><SignupForm /></Suspense></AuthShell>); }
