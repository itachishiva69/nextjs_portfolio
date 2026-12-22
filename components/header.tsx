"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/app/site-config";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-white/[.06] bg-ink/75 backdrop-blur-xl">
      <div className="mx-auto flex h-17 max-w-6xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a href="#top" className="focus-ring text-sm font-semibold tracking-[-.02em] text-white"><span className="mr-2 text-signal">◆</span>{siteConfig.firstName}</a>
        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">{siteConfig.nav.map(item => <a key={item.href} className="focus-ring text-sm text-mist transition-colors hover:text-white" href={item.href}>{item.label}</a>)}<a href="#contact" className="focus-ring rounded-lg border border-white/[.12] px-3 py-2 text-sm font-medium text-white transition-colors hover:border-signal hover:text-signal">Let&apos;s talk</a></nav>
        <button onClick={() => setOpen(!open)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} className="focus-ring rounded-lg p-2 text-white md:hidden">{open ? <X size={20} /> : <Menu size={20} />}</button>
      </div>
      {open && <nav aria-label="Mobile navigation" className="border-t border-white/[.06] bg-[#0b101c] px-5 py-4 md:hidden">{siteConfig.nav.map(item => <a onClick={() => setOpen(false)} key={item.href} className="focus-ring block rounded-lg px-3 py-3 text-sm text-mist hover:bg-white/[.04] hover:text-white" href={item.href}>{item.label}</a>)}<a onClick={() => setOpen(false)} href="#contact" className="focus-ring mt-1 block rounded-lg bg-signal px-3 py-3 text-sm font-bold text-ink">Let&apos;s talk</a></nav>}
    </header>
  );
}
