import Link from "next/link";
export default function Logo({ size = 40 }: { size?: number }) {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="StyleLock home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.jpg" alt="StyleLock logo" style={{ height: size, mixBlendMode: "multiply" }} className="w-auto" />
      <span className="text-[22px] font-semibold tracking-tight">StyleLock</span>
    </Link>
  );
}
