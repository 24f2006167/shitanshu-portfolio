"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { AnimatedAvatar } from "./AnimatedAvatar";
import { GitHubLogo, HuggingFaceLogo, LinkedInLogo } from "./TechIcons";
import type { SphereMode } from "./AmbientSphere";

const AmbientSphere = dynamic(
  () => import("./AmbientSphere").then((m) => m.AmbientSphere),
  { ssr: false }
);

const SPHERE_MODES: Array<{ id: SphereMode; label: string }> = [
  { id: "sphere", label: "Neural sphere" },
  { id: "ocean", label: "Ocean drift" },
  { id: "helix", label: "Helix" },
];

const SUBTITLES = [
  "AI systems & full-stack engineering.",
  "Production NLP models.",
  "Hybrid search engines.",
  "3D web platforms.",
];

function CountUp({ target, decimals, active }: { target: number; decimals: number; active: boolean }) {
  const [val, setVal] = useState(target.toFixed(decimals));
  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min((now - start) / 1200, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal((target * eased).toFixed(decimals));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, target, decimals]);
  return <>{val}</>;
}

export function Hero() {
  const [mode, setMode] = useState<SphereMode>("sphere");
  const [typed, setTyped] = useState(SUBTITLES[0]);
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsTriggered, setStatsTriggered] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let idx = 0;
    let charIdx = SUBTITLES[0].length;
    let dir = -1;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      charIdx += dir;
      setTyped(SUBTITLES[idx].slice(0, charIdx));
      let delay = dir < 0 ? 24 : 50;
      if (charIdx <= 0) {
        dir = 1;
        idx = (idx + 1) % SUBTITLES.length;
      } else if (charIdx >= SUBTITLES[idx].length) {
        dir = -1;
        delay = 2200;
      }
      timer = setTimeout(tick, delay);
    };

    timer = setTimeout(tick, 2600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsTriggered(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="top"
      className="relative pt-14 pb-16 sm:pt-20 sm:pb-24 px-5 sm:px-8 lg:px-12 border-b border-[var(--border)] bg-subtle-grid overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[-8%] w-[540px] h-[540px] rounded-full blur-3xl opacity-50"
        style={{ background: "radial-gradient(circle, rgba(212,175,55,0.24), transparent 65%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 left-[-10%] w-[520px] h-[520px] rounded-full blur-3xl opacity-55"
        style={{ background: "radial-gradient(circle, rgba(127,29,58,0.45), transparent 65%)" }}
      />

      <div className="w-full max-w-[1520px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7 flex flex-col items-start gap-5"
        >
          <div className="flex items-center gap-4">
            <AnimatedAvatar alt={PROFILE.name} size="md" />
            <div className="inline-flex items-center gap-2 font-mono-label text-[12px] px-3.5 py-1.5 rounded-full bg-[var(--bg-card)] border border-[var(--border)] text-[#e2d5d0]">
              <span className="w-2 h-2 rounded-full bg-[#d4af37]" />
              <span>{PROFILE.handle} · {PROFILE.education}</span>
            </div>
          </div>

          <h1 className="text-[clamp(2.6rem,6vw,4.4rem)] font-bold leading-[1.0] tracking-[-0.025em]">
            <span className="block name-sweep">{PROFILE.name.split(" ")[0]}</span>
            <span className="block name-sweep">{PROFILE.name.split(" ")[1]}</span>
          </h1>

          <div className="text-[clamp(1.25rem,2.6vw,1.95rem)] font-normal text-[#c2aab2] min-h-[1.3em]">
            <span>{typed}</span>
            <span className="inline-block w-[2px] h-[0.9em] bg-[#f5d06f] ml-1 align-middle animate-pulse" />
          </div>

          <p className="max-w-[52ch] text-[16px] text-[#e2d5d0] leading-relaxed">
            BS Data Science at IIT Madras — I design, train, and ship end-to-end AI products: from{" "}
            <span className="text-[#f5d06f] font-medium">1.0000 MAP@3 DeBERTa-v3</span> ensembles and{" "}
            <span className="text-[#f5d06f] font-medium">Hybrid RRF</span> search engines to{" "}
            <span className="text-[#f5d06f] font-medium">3D WebGL</span> platforms.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#work"
              className="btn-shine inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#d4af37] hover:bg-[#f5d06f] text-[#0e0408] font-semibold text-[14px] shadow-[0_0_22px_rgba(212,175,55,0.35)] transition-colors"
            >
              View selected work
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[var(--bg-card)] border border-[var(--border)] hover:border-[#d4af37] text-[#faf5ee] text-[14px] transition-colors"
            >
              Contact
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border)] text-[13px] text-[#e2d5d0] hover:text-[#faf5ee] hover:border-[#f5d06f]"
            >
              <GitHubLogo className="w-4 h-4" />
              GitHub <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border)] text-[13px] text-[#e2d5d0] hover:text-[#faf5ee] hover:border-[#f5d06f]"
            >
              <LinkedInLogo className="w-4 h-4 text-[#0A66C2]" />
              LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={PROFILE.links.huggingface}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border)] text-[13px] text-[#e2d5d0] hover:text-[#faf5ee] hover:border-[#f5d06f]"
            >
              <HuggingFaceLogo className="w-4 h-4" />
              HuggingFace <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>

        <div className="lg:col-span-5 flex flex-col gap-3">
          <div className="h-[310px] sm:h-[360px] surface-card rounded-2xl overflow-hidden relative">
            <AmbientSphere mode={mode} />
            <div className="scan-line" aria-hidden="true" />
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono-label text-[11px] text-[#c2aab2] pointer-events-none">
              <span>NEURAL &amp; FULL-STACK</span>
              <span className="text-[#f5d06f]">LIVE PORTFOLIO</span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Morph 3D sphere">
            {SPHERE_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                aria-pressed={mode === m.id}
                className={`font-mono-label text-[11px] px-3 py-1.5 rounded-full border transition-colors cursor-pointer ${
                  mode === m.id
                    ? "bg-[#d4af37] text-[#0e0408] border-[#d4af37] font-semibold"
                    : "bg-[var(--bg-card)] text-[#c2aab2] border-[var(--border)] hover:text-[#faf5ee]"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Verified Metrics Strip */}
      <div
        ref={statsRef}
        className="w-full max-w-[1520px] mx-auto mt-14 grid grid-cols-2 lg:grid-cols-4 gap-5 relative z-10"
      >
        {PROFILE.stats.map((stat, idx) => (
          <div
            key={stat.label}
            className="surface-card p-5 rounded-xl flex items-center justify-between gap-3"
          >
            <div>
              <div className="font-mono-label text-[12px] text-[#c2aab2]">{stat.label}</div>
              <div className="text-[26px] sm:text-[28px] font-bold text-[#faf5ee] mt-1 tabular-nums">
                <CountUp target={stat.numericValue} decimals={stat.decimals} active={statsTriggered} />
                <span className="text-[12px] font-normal text-[#f5d06f] ml-2">{stat.unit}</span>
              </div>
            </div>

            {idx === 0 && (
              <svg viewBox="0 0 48 24" className="w-12 h-6 shrink-0" aria-hidden="true">
                <path
                  d="M2 20 Q 12 18, 18 12 T 32 10 T 46 3"
                  fill="none"
                  stroke="#f5d06f"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="46" cy="3" r="2.5" fill="#f5d06f" />
              </svg>
            )}

            {idx === 1 && (
              <div className="grid grid-cols-5 gap-1 shrink-0" aria-hidden="true">
                {[0.2, 0.5, 0.9, 0.4, 1, 0.3, 0.8, 0.6, 0.9, 0.4, 0.7, 1, 0.3, 0.8, 0.6].map(
                  (op, i) => (
                    <span
                      key={i}
                      className="w-1.5 h-1.5 rounded-[2px] bg-[#d4af37]"
                      style={{ opacity: op }}
                    />
                  )
                )}
              </div>
            )}

            {idx === 3 && (
              <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0 -rotate-90" aria-hidden="true">
                <circle
                  cx="18"
                  cy="18"
                  r="14"
                  fill="none"
                  stroke="rgba(212,175,55,0.2)"
                  strokeWidth="3.5"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="14"
                  fill="none"
                  stroke="#d4af37"
                  strokeWidth="3.5"
                  strokeDasharray="88"
                  strokeDashoffset="18"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
