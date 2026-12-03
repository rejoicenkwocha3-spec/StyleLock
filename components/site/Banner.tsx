"use client";
import Link from "next/link";
import { useState } from "react";
export default function Banner() {
  const [show, setShow] = useState(true);
  if (!show) return null;
  return (
    <div className="relative bg-[#111114] text-white">
      <div className="container-x flex min-h-[60px] items-center justify-center gap-4 py-3 pr-12 text-center text-[15px] md:text-[17px]">
        <span className="hidden h-7 w-7 items-center justify-center rounded bg-brand text-sm md:flex">★</span>
        <span>StyleLock Brand Check is live: score any draft against your voice rules</span>
        <Link href="/product#check" className="whitespace-nowrap text-brand hover:underline">Read more ›</Link>
      </div>
      <button aria-label="Dismiss" onClick={() => setShow(false)} className="absolute right-4 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink">✕</button>
    </div>
  );
}
