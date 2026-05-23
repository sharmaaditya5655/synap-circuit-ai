"use client";

import Link from "next/link";
import { useState } from "react";
import BrandLogo from "./BrandLogo";

const navLinks = [
  {
    label: "Problem",
    href: "/#problem",
  },
  {
    label: "How it works",
    href: "/#how",
  },
  {
    label: "Why it matters",
    href: "/#why",
  },
  {
    label: "Workflow",
    href: "/#workflow",
  },
  {
    label: "About",
    href: "/about",
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[#0f2a4a]/85 backdrop-blur-md">
      <div className="container-custom flex h-[76px] items-center justify-between">
        <BrandLogo onClick={closeMenu} />

        <nav className="hidden items-center gap-7 text-sm font-bold text-[var(--muted)] lg:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <Link
            href="/login"
            className="text-sm font-bold text-[var(--muted)] hover:text-white"
          >
            Login
          </Link>

          <Link
            href="/signup"
            className="text-sm font-bold text-[var(--muted)] hover:text-white"
          >
            Signup
          </Link>

          <Link
            href="/editor"
            className="rounded-full bg-[var(--primary)] px-5 py-3 text-sm font-black text-[#06211b] transition hover:-translate-y-0.5"
          >
            Open Editor
          </Link>
        </div>

        <button
          onClick={() => setOpen((prev) => !prev)}
          className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--border)] bg-white/10 text-xl font-black text-white md:hidden"
          aria-label="Open menu"
        >
          {open ? "×" : "☰"}
        </button>
      </div>

      {open && (
        <div className="border-t border-[var(--border)] bg-[#0f2a4a] px-5 py-4 md:hidden">
          <div className="space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="block rounded-xl px-4 py-3 text-sm font-bold text-[var(--muted)] hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </Link>
            ))}

            <div className="my-3 h-px bg-white/10" />

            <Link
              href="/login"
              onClick={closeMenu}
              className="block rounded-xl px-4 py-3 text-sm font-bold text-[var(--muted)] hover:bg-white/5 hover:text-white"
            >
              Login
            </Link>

            <Link
              href="/signup"
              onClick={closeMenu}
              className="block rounded-xl px-4 py-3 text-sm font-bold text-[var(--muted)] hover:bg-white/5 hover:text-white"
            >
              Signup
            </Link>

            <Link
              href="/editor"
              onClick={closeMenu}
              className="mt-3 block rounded-xl bg-[var(--primary)] px-4 py-3 text-center text-sm font-black text-[#06211b]"
            >
              Open Editor
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}