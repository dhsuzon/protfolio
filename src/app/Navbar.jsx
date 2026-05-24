'use client';

import Link from 'next/link';
import { useState } from 'react';

const links = [
  { href: '/#hero', label: 'Home' },
  { href: '/#about', label: 'About Me' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#education', label: 'Education' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#contact', label: 'Contact' },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-gray-900">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16 lg:h-20">
        <Link
          href="/"
          className="text-lg sm:text-xl font-bold tracking-tighter bg-clip-text text-transparent bg-linear-to-r from-blue-400 to-purple-500"
        >
          SUZON
        </Link>

        <ul className="hidden xl:flex items-center gap-1 font-medium">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="py-2 px-3 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="mailto:diderhossainsuzon@gmail.com"
            className="hidden sm:inline-flex items-center px-3 sm:px-4 py-2 rounded-lg border border-gray-700 hover:bg-white hover:text-black text-xs sm:text-sm font-medium transition-colors"
          >
            Hire Me
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-gray-800 hover:bg-white/5"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="xl:hidden border-t border-gray-900 bg-slate-950">
          <ul className="flex flex-col px-4 py-3 gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 px-4 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
