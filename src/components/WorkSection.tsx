"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Layers, X } from "lucide-react";
import { PROJECTS, STACK_GROUPS, type Project, type ProjectDomain } from "@/data/profile";
import { GitHubLogo, TechBadgeLogo } from "./TechIcons";

const DOMAINS: Array<"All" | ProjectDomain> = [
  "All",
  "AI / ML",
  "Full-Stack",
  "3D & Simulation",
  "Data Science",
];

interface WorkSectionProps {
  activeProject: Project | null;
  onSelectProject: (p: Project | null) => void;
}

export function WorkSection({ activeProject, onSelectProject }: WorkSectionProps) {
  const [domain, setDomain] = useState<"All" | ProjectDomain>("All");
  const [stageIdx, setStageIdx] = useState(0);

  const filtered = useMemo(
    () => (domain === "All" ? PROJECTS : PROJECTS.filter((p) => p.domain === domain)),
    [domain]
  );

  const featured = filtered.filter((p) => p.featured);
  const others = filtered.filter((p) => !p.featured);

  useEffect(() => {
    if (!activeProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onSelectProject(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeProject, onSelectProject]);

  return (
    <section id="work" className="py-20 px-5 sm:px-8 lg:px-12 border-b border-[var(--border)]">
      <div className="w-full max-w-[1520px] mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="font-mono-label text-[12px] text-[#f5d06f] mb-2">
              ✦ SELECTED WORK
            </div>
            <h2 className="text-[clamp(1.9rem,3.6vw,2.8rem)] font-bold">
              Production AI &amp; Full-Stack Systems
            </h2>
            <p className="text-[15px] text-[#c2aab2] mt-2 max-w-[50ch]">
              Click any project to inspect its step-by-step architecture pipeline or open its full case study.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#18070d] border border-[var(--border)]">
            {DOMAINS.map((d) => {
              const active = domain === d;
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDomain(d)}
                  className={`px-3.5 py-1.5 rounded-lg text-[13px] transition-colors cursor-pointer ${
                    active
                      ? "bg-[#d4af37] text-[#0e0408] font-semibold"
                      : "text-[#c2aab2] hover:text-[#faf5ee]"
                  }`}
                >
                  {d}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured 3 Projects */}
        {featured.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {featured.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="surface-card rounded-xl p-6 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-mono-label text-[11px] text-[#f5d06f] flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37]" />
                        <span>{project.domain} · {project.year} · {project.status}</span>
                      </div>
                      <h3 className="text-[21px] font-semibold mt-1">{project.title}</h3>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-[18px] font-bold text-[#d4af37] tabular-nums">
                        {project.metricValue}
                      </div>
                      <div className="font-mono-label text-[11px] text-[#c2aab2]">
                        {project.metricUnit}
                      </div>
                    </div>
                  </div>

                  <p className="text-[14px] text-[#e2d5d0] leading-relaxed">
                    {project.tagline}
                  </p>

                  <div className="space-y-2 text-[13px] pt-2 border-t border-[var(--border)]">
                    <p className="text-[#c2aab2]">
                      <span className="text-[#faf5ee] font-medium">Problem: </span>
                      {project.problem}
                    </p>
                    <p className="text-[#c2aab2]">
                      <span className="text-[#f5d06f] font-medium">Solution: </span>
                      {project.solution}
                    </p>
                    <p className="text-[#c2aab2]">
                      <span className="text-[#d4af37] font-medium">Result: </span>
                      {project.result}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 pt-3 border-t border-[var(--border)]">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1.5 font-mono-label text-[11px] px-2.5 py-1 rounded-md bg-[#0e0408] border border-[var(--border)] text-[#e2d5d0]"
                      >
                        <TechBadgeLogo name={tech} />
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-3 text-[13px]">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setStageIdx(0);
                          onSelectProject(project);
                        }}
                        className="inline-flex items-center gap-1.5 font-medium text-[#d4af37] hover:text-[#f5d06f] cursor-pointer"
                      >
                        <Layers className="w-4 h-4" />
                        Pipeline
                      </button>
                      <Link
                        href={`/projects/${project.id}`}
                        className="text-[#f5d06f] hover:underline"
                      >
                        Case study →
                      </Link>
                    </div>

                    <div className="flex items-center gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#faf5ee] hover:text-[#f5d06f]"
                        >
                          Live <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#c2aab2] hover:text-[#faf5ee]"
                      >
                        <GitHubLogo className="w-3.5 h-3.5" />
                        GitHub <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Remaining Projects: 6-col asymmetric grid (3 cards + 2 wide cards) */}
        {others.length > 0 && (
          <div className="space-y-4">
            <div className="font-mono-label text-[12px] text-[#c2aab2]">
              MORE ENGINEERING SYSTEMS ({others.length})
            </div>
            <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
              {others.map((project, idx) => {
                const isWide = others.length === 5 && idx >= 3;
                return (
                  <motion.article
                    key={project.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25, delay: idx * 0.04 }}
                    className={`surface-card rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-[var(--border-strong)] transition-colors ${
                      isWide ? "md:col-span-3" : "md:col-span-2"
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="font-mono-label text-[11px] text-[#f5d06f]">
                            {project.domain}
                          </div>
                          <h3 className="text-[17px] font-semibold mt-0.5">{project.title}</h3>
                        </div>
                        <span className="font-mono-label text-[12px] text-[#d4af37] shrink-0">
                          {project.metricValue}
                        </span>
                      </div>
                      <p className="text-[13px] text-[#c2aab2] leading-relaxed">
                        {project.solution}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-3 border-t border-[var(--border)] text-[13px]">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setStageIdx(0);
                            onSelectProject(project);
                          }}
                          className="inline-flex items-center gap-1.5 text-[#d4af37] hover:underline cursor-pointer"
                        >
                          <Layers className="w-3.5 h-3.5" />
                          Pipeline
                        </button>
                        <Link
                          href={`/projects/${project.id}`}
                          className="text-[#f5d06f] hover:underline"
                        >
                          Details →
                        </Link>
                      </div>
                      <div className="flex items-center gap-3">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#faf5ee] hover:text-[#f5d06f]"
                          >
                            Live <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[#c2aab2] hover:text-[#faf5ee]"
                        >
                          <GitHubLogo className="w-3.5 h-3.5" />
                          GitHub <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Full-bleed Tech Stack Marquee */}
      <div className="mt-16 -mx-5 sm:-mx-8 lg:-mx-12 overflow-hidden border-y border-[var(--border)] py-4 bg-[#14050a]">
        <div className="flex w-max animate-[marquee_32s_linear_infinite] hover:[animation-play-state:paused] whitespace-nowrap font-mono-label text-[13px] text-[#c2aab2]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-6 pr-6">
              {STACK_GROUPS.flatMap((g) => g.items).map((item, idx) => (
                <span key={`${dup}-${idx}`} className="inline-flex items-center gap-2.5">
                  <TechBadgeLogo name={item} />
                  <span>{item}</span>
                  <span className="text-[#d4af37] ml-3">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* System Architecture Drawer */}
      <AnimatePresence>
        {activeProject && (
          <div className="fixed inset-0 z-[70] flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => onSelectProject(null)}
              className="fixed inset-0 bg-black/75 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              role="dialog"
              aria-modal="true"
              className="relative z-10 w-full max-w-2xl h-full overflow-y-auto bg-[#0e0408] border-l border-[var(--border-strong)] p-6 sm:p-8 flex flex-col gap-6"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[var(--border)]">
                <div>
                  <div className="font-mono-label text-[12px] text-[#d4af37]">
                    {activeProject.domain} · {activeProject.year}
                  </div>
                  <h3 className="text-[26px] font-bold mt-1">{activeProject.title}</h3>
                  <p className="text-[14px] text-[#c2aab2] mt-1">{activeProject.tagline}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectProject(null)}
                  aria-label="Close drawer"
                  className="p-2 rounded-lg border border-[var(--border)] text-[#c2aab2] hover:text-[#faf5ee] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 text-[14px]">
                <div className="surface-card p-4 rounded-xl">
                  <div className="font-mono-label text-[11px] text-[#c2aab2]">PROBLEM</div>
                  <p className="text-[#e2d5d0] mt-1">{activeProject.problem}</p>
                </div>
                <div className="surface-card p-4 rounded-xl">
                  <div className="font-mono-label text-[11px] text-[#f5d06f]">SOLUTION</div>
                  <p className="text-[#faf5ee] mt-1">{activeProject.solution}</p>
                </div>
                <div className="surface-card p-4 rounded-xl">
                  <div className="font-mono-label text-[11px] text-[#d4af37]">RESULT</div>
                  <p className="text-[#e2d5d0] mt-1">{activeProject.result}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="font-mono-label text-[12px] text-[#faf5ee]">
                  SYSTEM PIPELINE
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeProject.architecture.map((st, idx) => (
                    <button
                      key={st.step}
                      type="button"
                      onClick={() => setStageIdx(idx)}
                      className={`p-3.5 rounded-xl border text-left cursor-pointer ${
                        idx === stageIdx
                          ? "bg-[#7f1d3a]/40 border-[#d4af37]"
                          : "bg-[#18070d] border-[var(--border)]"
                      }`}
                    >
                      <div className="font-mono-label text-[11px] text-[#f5d06f]">
                        STAGE {st.step}
                      </div>
                      <div className="text-[15px] font-medium text-[#faf5ee] mt-0.5">
                        {st.label}
                      </div>
                    </button>
                  ))}
                </div>

                {activeProject.architecture[stageIdx] && (
                  <div className="surface-card p-4 rounded-xl space-y-2.5">
                    <p className="text-[14px] text-[#e2d5d0]">
                      {activeProject.architecture[stageIdx].detail}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {activeProject.architecture[stageIdx].tech.map((t) => (
                        <span
                          key={t}
                          className="font-mono-label text-[11px] px-2.5 py-1 rounded-md bg-[#0e0408] border border-[var(--border)] text-[#e2d5d0]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-3 pt-4 mt-auto border-t border-[var(--border)]">
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#d4af37] text-[#0e0408] font-semibold text-[14px]"
                  >
                    Open live app <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[var(--border-strong)] text-[#faf5ee] text-[14px]"
                >
                  GitHub source <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
