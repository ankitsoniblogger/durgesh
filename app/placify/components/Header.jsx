"use client";
import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-red-100 bg-white/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link href="/" className="text-lg font-bold text-red-600">
          Placify
        </Link>
        <nav className="hidden space-x-6 text-sm font-medium text-neutral-700 md:flex">
          <Link href="/placify">Home</Link>
          <Link href="/placify/reviews">Reviews</Link>
          <a href="#faq">FAQ</a>
        </nav>
        <a
          href="https://wa.me/917652013781?text=I'm%20interested%20in%20your%20interview%20package%20program"
          className="rounded-full bg-green-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:scale-105"
        >
          Chat Now
        </a>
      </div>
    </header>
  );
}
