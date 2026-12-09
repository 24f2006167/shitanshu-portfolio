"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { STACK_GROUPS, TIMELINE } from "@/data/profile";
import { TechBadgeLogo } from "./TechIcons";

const TIMELINE_ICONS: Record<string, string> = {
  "iitm-bs": "🎓",
  "sih-oceanguard": "🌊",
  "deberta-map3": "🧠",
  "production-ship": "🚀",
};

const CATEGORY_ICONS: Record<string, string> = {
  Languages: "💻",
  "AI, ML & NLP": "🤖",
  "Backend & Data": "🗄️",
  "Frontend & 3D": "🎨",
  "Infra & MLOps": "🐳",
};

export function JourneyAndStack() {
  const tlRef = useRef<HTMLDivElement>(null);
  const [fillPct, setFillPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = tlRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const progress = Math.max(
        0,
        Math.min(1, (window.innerHeight * 0.75 - rect.top) / rect.height)
      );
      setFillPct(progress);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="journey"
      className="py-20 px-5 sm:px-8 lg:px-12 border-b border-[var(--border)] bg-[#120509]"
    >
      <div className="w-full max-w-[1520px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Scroll-filled Gold Timeline */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="font-mono-label text-[12px] text-[#d4af37] mb-2">
              EDUCATION &amp; MILESTONES
            </div>
            <h2 className="text-[clamp(1.8rem,3.2vw,2.4rem)] font-bold">
              Engineering Journey
            </h2>
          </div>

          <div ref={tlRef} className="relative pl-6 space-y-5">
            <div
              aria-hidden="true"
              className="absolute left-0 top-2 bottom-2 w-[2px] bg-[var(--border)]"
            />
            <div
              aria-hidden="true"
              className="absolute left-0 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#f5d06f] to-[#7f1d3a] origin-top transition-transform duration-100"
              style={{ transform: `scaleY(${fillPct})` }}
            />

            {TIMELINE.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.25, delay: idx * 0.05 }}
                className="relative surface-card p-5 rounded-xl"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-6 w-2.5 h-2.5 rounded-full bg-[#f5d06f] shadow-[0_0_10px_#d4af37]"
                />
                <div className="flex items-center justify-between gap-2 font-mono-label text-[11px]">
                  <span className="text-[#f5d06f]">{item.period}</span>
                  {item.metric && <span className="text-[#d4af37]">{item.metric}</span>}
                </div>
                <h3 className="text-[18px] font-semibold mt-1.5 flex items-center gap-2">
                  <span aria-hidden="true">{TIMELINE_ICONS[item.id] ?? "✦"}</span>
                  <span>{item.title}</span>
                </h3>
                <div className="text-[13px] text-[#e2d5d0] mt-0.5">{item.organization}</div>
                <p className="text-[13px] text-[#c2aab2] mt-2 leading-relaxed">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Right: Technical Stack with Animated Pills */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="font-mono-label text-[12px] text-[#f5d06f] mb-2">
              CAPABILITIES
            </div>
            <h2 className="text-[clamp(1.8rem,3.2vw,2.4rem)] font-bold">
              Technical Stack
            </h2>
          </div>

          <div className="surface-card rounded-xl p-6 space-y-6">
            {STACK_GROUPS.map((group) => (
              <div
                key={group.category}
                className="space-y-2.5 pb-4 border-b border-[var(--border)] last:border-b-0 last:pb-0"
              >
                <div className="font-mono-label text-[12px] text-[#f5d06f] flex items-center gap-2">
                  <span aria-hidden="true">{CATEGORY_ICONS[group.category] ?? "⚡"}</span>
                  <span>{group.category}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <motion.span
                      key={item}
                      whileHover={{ y: -2, scale: 1.03 }}
                      transition={{ duration: 0.15 }}
                      className="inline-flex items-center gap-1.5 font-mono-label text-[12px] px-3 py-1.5 rounded-full bg-[#0e0408] border border-[var(--border)] text-[#e2d5d0] hover:border-[#d4af37] hover:text-[#f5d06f] transition-colors cursor-default"
                    >
                      <TechBadgeLogo name={item} />
                      {item}
                    </motion.span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
