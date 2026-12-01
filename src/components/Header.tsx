'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { BUY_LINK, TRIAL_LINK } from '@/lib/site';

const NAV = [
  { href: '/', label: 'HOME' },
  { href: '/plans', label: 'PLANS' },
  { href: '/install', label: 'INSTALL' },
  { href: '/reseller', label: 'RESELLER' },
  { href: '/blog', label: 'BLOG' },
  { href: '/about', label: 'ABOUT' },
  { href: '/installation-help', label: 'SETUP HELP' },
  { href: '/contact', label: 'CONTACT' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-[#16294d] bg-[#081120]/95 backdrop-blur">
      <div className="flex h-1.5" aria-hidden="true"><span className="flex-1 bg-[#b91c1c]" /><span className="flex-1 bg-white" /><span className="flex-1 bg-[#1d4ed8]" /></div>
      <a
        href={TRIAL_LINK}
        className="block bg-gradient-to-r from-[#ffc93c] via-[#ffa51f] to-[#e07b00] px-4 py-2 text-center text-xs font-bold tracking-wide text-black sm:text-sm"
      >
        TRY BEFORE YOU PAY&nbsp;—&nbsp;<span className="font-semibold">Try it free. Pay only when you&apos;re 100% convinced.</span>
      </a>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center rounded-lg bg-white px-2 py-1" aria-label="Helix IPTV USA home">
          <Image src="/logo-helixusa.svg" alt="Helix IPTV USA logo" width={190} height={43} className="h-10 w-auto" priority />
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`text-sm font-semibold tracking-wide ${pathname === n.href ? 'text-[#22d3ee]' : 'text-slate-300 hover:text-white'}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden w-44 flex-col gap-2 sm:flex">
            <a href={BUY_LINK} className="block rounded-full border-2 border-white/70 px-4 py-2 text-center text-sm font-bold text-white">
              BUY NOW
            </a>
            <a href={TRIAL_LINK} className="grad-btn block rounded-full px-4 py-2 text-center text-sm font-bold">
              FREE TRIAL
            </a>
          </div>
          <button
            onClick={() => setOpen(!open)}
            className="rounded-md border border-slate-600 px-3 py-2 text-white lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            ☰
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-[#16294d] px-4 py-3 lg:hidden" aria-label="Mobile navigation">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-2 font-semibold text-slate-200">
              {n.label}
            </Link>
          ))}
          <div className="mt-2 flex w-full max-w-xs flex-col gap-2">
            <a href={BUY_LINK} className="block rounded-full border-2 border-white/70 px-4 py-2 text-center text-sm font-bold text-white">
              BUY NOW
            </a>
            <a href={TRIAL_LINK} className="grad-btn block rounded-full px-4 py-2 text-center text-sm font-bold">
              FREE TRIAL
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
