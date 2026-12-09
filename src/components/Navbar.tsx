"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Search, X } from "lucide-react";
import { PROFILE } from "@/data/profile";

const NAV_LINKS = [
  { href: "/#work", id: "work", label: "Work" },
  { href: "/lab", id: "lab", label: "Interactive Lab" },
  { href: "/architecture", id: "architecture", label: "Site Craft" },
  { href: "/#journey", id: "journey", label: "Journey" },
  { href: "/#contact", id: "contact", label: "Contact" },
];

export function Navbar({ onOpenSearch }: { onOpenSearch: () => void }) {
  const [scrollPct, setScrollPct] = useState(0);
  const [activeId, setActiveId] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0);

      let cur = "";
      for (const l of NAV_LINKS) {
        const el = document.getElementById(l.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) {
          cur = l.id;
        }
      }
      setActiveId(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[#0e0408]/85 backdrop-blur-md">
      <div className="h-[2px] w-full bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-[#7f1d3a] via-[#d4af37] to-[#f5d06f] transition-[width] duration-75"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      <div className="w-full max-w-[1520px] mx-auto px-5 sm:px-8 lg:px-12 py-3.5 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3 text-[15px] font-semibold text-[#faf5ee]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#d4af37] shadow-[0_0_12px_#f5d06f] animate-pulse" />
          <span>{PROFILE.name}</span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-[13px]" aria-label="Primary">
          {NAV_LINKS.map((l) => {
            const on = activeId === l.id;
            return (
              <Link
                key={l.id}
                href={l.href}
                className={`relative py-1 transition-colors ${
                  on ? "text-[#f5d06f]" : "text-[#c2aab2] hover:text-[#f5d06f]"
                }`}
              >
                {l.label}
                {on && <span className="absolute left-0 right-0 bottom-0 h-[1px] bg-[#f5d06f]" />}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Open quick menu"
            className="inline-flex items-center gap-2 h-8 px-3 rounded-lg bg-[var(--bg-card)] border border-[var(--border)] text-[12px] text-[#c2aab2] hover:text-[#faf5ee] hover:border-[#d4af37] cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
            <kbd className="font-mono-label text-[11px]">⌘K</kbd>
          </button>

          <a
            href="#contact"
            className="btn-shine hidden sm:inline-flex items-center justify-center h-9 px-4 rounded-lg bg-[#d4af37] text-[#0e0408] text-[13px] font-semibold shadow-[0_0_22px_rgba(212,175,55,0.35)] hover:bg-[#f5d06f] transition-colors"
          >
            Get in Touch
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden w-9 h-9 rounded-lg border border-[var(--border)] flex items-center justify-center text-[#faf5ee] cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--border)] bg-[#14050a] px-5 py-4 flex flex-col gap-2">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.id}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="py-2 text-[15px] text-[#e2d5d0] hover:text-[#f5d06f]"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
