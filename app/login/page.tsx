import { Suspense } from "react"; import Link from "next/link"; import AuthShell from "@/components/auth/AuthShell"; import { LoginForm } from "@/components/auth/Forms";
export const metadata = { title: "Sign in | StyleLock" };
export default function Page() { return (<AuthShell title="Sign in" sub="Welcome back to StyleLock." foot={<>New here? <Link href="/signup" className="text-brand">Get started</Link></>}><Suspense><LoginForm /></Suspense></AuthShell>); }
