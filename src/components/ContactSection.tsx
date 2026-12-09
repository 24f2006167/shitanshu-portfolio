"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, FileDown } from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/profile";
import { AnimatedAvatar } from "./AnimatedAvatar";
import { GitHubLogo, HuggingFaceLogo, LinkedInLogo } from "./TechIcons";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);

  const liveProjects = PROJECTS.filter((p) => p.liveUrl);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim()) return;
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, message: note }),
      });
    } catch {
      // ignore API network errors and proceed to mail client
    }
    const subject = encodeURIComponent(`Portfolio Inquiry${name ? ` from ${name}` : ""}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${encodeURIComponent(note)}`;
    setSent(true);
  };

  return (
    <footer id="contact" className="pt-20 pb-12 px-5 sm:px-8 lg:px-12 bg-[#0e0408]">
      <div className="w-full max-w-[1520px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6 flex flex-col justify-between gap-8">
          <div className="space-y-4">
            <div className="font-mono-label text-[12px] text-[#f5d06f]">✉️ CONTACT</div>
            <h2 className="text-[clamp(1.9rem,3.6vw,2.8rem)] font-bold leading-tight">
              Open to AI/ML &amp; Full-Stack Engineering Roles.
            </h2>
            <p className="text-[15px] text-[#c2aab2] max-w-[44ch]">
              Reach out directly for engineering roles, research collaborations, or technical product builds.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-[16px] font-medium text-[#faf5ee] hover:text-[#f5d06f] break-all"
              >
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border)] text-[12px] text-[#e2d5d0] hover:border-[#d4af37] cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#f5d06f]" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 text-[14px]">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border)] text-[#e2d5d0] hover:text-[#faf5ee] hover:border-[#d4af37]"
              >
                <GitHubLogo className="w-3.5 h-3.5" />
                GitHub <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border)] text-[#e2d5d0] hover:text-[#faf5ee] hover:border-[#d4af37]"
              >
                <LinkedInLogo className="w-3.5 h-3.5 text-[#0A66C2]" />
                LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={PROFILE.links.huggingface}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border)] text-[#e2d5d0] hover:text-[#faf5ee] hover:border-[#FFD21E]"
              >
                <HuggingFaceLogo className="w-3.5 h-3.5" />
                HuggingFace <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => window.print()}
                className="no-print inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[#d4af37] text-[#f5d06f] hover:bg-[#d4af37] hover:text-[#0e0408] font-medium transition-colors cursor-pointer"
              >
                <FileDown className="w-3.5 h-3.5" />
                Save Resume (PDF)
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 no-print">
          <form onSubmit={onSubmit} className="surface-card p-6 rounded-2xl space-y-4">
            <div className="font-mono-label text-[12px] text-[#faf5ee] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#d4af37] animate-pulse" />
              <span>SEND A MESSAGE</span>
            </div>
            <div>
              <label htmlFor="contact-name" className="block text-[13px] text-[#c2aab2] mb-1.5">
                Your name or team
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe, Engineering Lead"
                className="w-full h-11 px-3.5 rounded-lg bg-[#0e0408] border border-[var(--border)] text-[14px] text-[#faf5ee] placeholder:text-[#8c717a] focus:border-[#d4af37] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="contact-note" className="block text-[13px] text-[#c2aab2] mb-1.5">
                Message
              </label>
              <textarea
                id="contact-note"
                rows={3}
                required
                value={note}
                onChange={(e) => {
                  setNote(e.target.value);
                  setSent(false);
                }}
                placeholder="Tell me about the role or project..."
                className="w-full p-3.5 rounded-lg bg-[#0e0408] border border-[var(--border)] text-[14px] text-[#faf5ee] placeholder:text-[#8c717a] focus:border-[#d4af37] focus:outline-none resize-none"
              />
            </div>
            <div className="flex items-center justify-between gap-4">
              <button
                type="submit"
                className="btn-shine px-5 py-2.5 rounded-lg bg-[#d4af37] hover:bg-[#f5d06f] text-[#0e0408] font-semibold text-[14px] cursor-pointer"
              >
                Open in mail client ↗
              </button>
              {sent && <span className="text-[13px] text-[#f5d06f]">Draft prepared.</span>}
            </div>
          </form>
        </div>
      </div>

      {/* Rich Structured Footer Directory */}
      <div className="w-full max-w-[1520px] mx-auto mt-16 pt-10 border-t border-[var(--border)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-[13px]">
        <div className="space-y-2.5">
          <div className="font-semibold text-[15px] text-[#faf5ee] flex items-center gap-3">
            <AnimatedAvatar alt={PROFILE.name} size="sm" />
            <span>{PROFILE.name}</span>
          </div>
          <p className="text-[#c2aab2]">🎓 {PROFILE.education}</p>
          <p className="text-[#c2aab2]">📍 {PROFILE.location} · @{PROFILE.handle}</p>
          <p className="text-[#f5d06f] font-mono-label text-[11px]">
            ● OPEN TO AI/ML &amp; FULL-STACK ROLES
          </p>
        </div>

        <div className="space-y-2">
          <div className="font-mono-label text-[11px] text-[#c2aab2] mb-3">NAVIGATION</div>
          <ul className="space-y-1.5 text-[#e2d5d0]">
            <li><Link href="/#top" className="hover:text-[#f5d06f]">Home</Link></li>
            <li><Link href="/#work" className="hover:text-[#f5d06f]">Selected Work</Link></li>
            <li><Link href="/lab" className="hover:text-[#f5d06f]">Interactive Lab</Link></li>
            <li><Link href="/architecture" className="hover:text-[#f5d06f]">Site Craft &amp; Telemetry</Link></li>
            <li><Link href="/#journey" className="hover:text-[#f5d06f]">Engineering Journey</Link></li>
          </ul>
        </div>

        <div className="space-y-2">
          <div className="font-mono-label text-[11px] text-[#c2aab2] mb-3">LIVE DEPLOYMENTS</div>
          <ul className="space-y-1.5 text-[#e2d5d0]">
            {liveProjects.map((proj) => (
              <li key={proj.id}>
                <a
                  href={proj.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#f5d06f]"
                >
                  {proj.title} <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2">
          <div className="font-mono-label text-[11px] text-[#c2aab2] mb-3">PROFILES &amp; CODE</div>
          <ul className="space-y-1.5 text-[#e2d5d0]">
            <li>
              <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#f5d06f]">
                GitHub (@{PROFILE.handle}) ↗
              </a>
            </li>
            <li>
              <a href={PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#f5d06f]">
                LinkedIn Profile ↗
              </a>
            </li>
            <li>
              <a href={PROFILE.links.huggingface} target="_blank" rel="noopener noreferrer" className="hover:text-[#f5d06f]">
                HuggingFace (Shitanshu06) ↗
              </a>
            </li>
            <li>
              <a href={`mailto:${PROFILE.email}`} className="hover:text-[#f5d06f] break-all">
                {PROFILE.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="w-full max-w-[1520px] mx-auto mt-10 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row justify-between gap-2 text-[12px] text-[#9b8089]">
        <span>© 2026 {PROFILE.name} · {PROFILE.education}</span>
        <span>Built with Next.js 16, React 19, TypeScript, Tailwind CSS &amp; React Three Fiber</span>
      </div>
    </footer>
  );
}
