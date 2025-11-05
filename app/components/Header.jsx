"use client";

import Link from "next/link";
import { useState } from "react";
import { Download, Menu, X, Flame } from "lucide-react";
import { site } from "@/lib/site";

const container = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";

export default function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#education", label: "Education" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-red-100/70 bg-white/80 backdrop-blur">
      <div className={`${container} flex h-16 items-center justify-between`}>
        {/* Logo */}
        <Link href="/" className="group inline-flex items-center gap-2">
          <span className="relative grid h-8 w-8 place-items-center rounded-full bg-red-600 text-white shadow-sm shadow-red-600/30">
            <span className="absolute inset-0 rounded-full ring-2 ring-red-600/30" />
            DS
          </span>
          <span className="font-semibold tracking-tight">{site.name}</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-neutral-700 transition hover:text-red-600"
            >
              {l.label}
            </a>
          ))}

          {/* 🔥 Highlighted Placify Menu */}
          <Link
            href="/placify"
            className="relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-rose-600 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:scale-105 hover:shadow-lg"
          >
            <Flame className="h-4 w-4 text-yellow-300" />
            Placify
            <span className="absolute -top-2 -right-2 rounded-full bg-yellow-400 px-1.5 py-0.5 text-[10px] font-extrabold text-red-700 shadow-sm">
              NEW
            </span>
          </Link>

          {/* Resume button */}
          <a
            href={site.resumeURL}
            className="inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:translate-y-[-1px] hover:shadow"
          >
            <Download className="h-4 w-4" /> Resume
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-md p-2 md:hidden"
          aria-label="Toggle Menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="md:hidden">
          <div className={`${container} pb-4`}>
            <div className="grid gap-2 rounded-2xl border border-red-100 bg-white p-4 shadow-sm">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-neutral-800 transition hover:bg-red-50"
                >
                  {l.label}
                </a>
              ))}

              {/* 🔥 Placify link mobile */}
              <Link
                href="/placify"
                onClick={() => setOpen(false)}
                className="relative mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:scale-105"
              >
                <Flame className="h-4 w-4 text-yellow-300" />
                Placify
                <span className="absolute -top-1.5 -right-2 rounded-full bg-yellow-400 px-1.5 py-0.5 text-[10px] font-extrabold text-red-700 shadow-sm">
                  NEW
                </span>
              </Link>

              {/* Resume link */}
              <a
                href={site.resumeURL}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition"
              >
                <Download className="h-4 w-4" /> Resume
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
