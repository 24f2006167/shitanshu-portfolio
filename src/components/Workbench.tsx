"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Cpu,
  FileDown,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Play,
  Search,
  Terminal,
} from "lucide-react";
import {
  CERTIFICATIONS,
  PROFILE,
  PROJECTS,
  STACK_GROUPS,
  TERMINAL_COMMANDS,
  TIMELINE,
  type Project,
  type ProjectDomain,
} from "@/data/profile";
import { AnimatedAvatar } from "./AnimatedAvatar";
import { GitHubLogo, HuggingFaceLogo, LinkedInLogo, TechBadgeLogo } from "./TechIcons";
import type { SphereMode } from "./AmbientSphere";

const AmbientSphere = dynamic(
  () => import("./AmbientSphere").then((m) => m.AmbientSphere),
  { ssr: false }
);

type StageId = "overview" | "systems" | "lab" | "journey" | "contact";
type ThemeKey = "cobalt" | "emerald" | "violet";

const THEME_PRESETS: Array<{
  id: ThemeKey;
  label: string;
  primary: string;
  secondary: string;
  hi: string;
  border: string;
}> = [
  {
    id: "cobalt",
    label: "Cobalt",
    primary: "#38bdf8",
    secondary: "#818cf8",
    hi: "#7dd3fc",
    border: "rgba(56, 189, 248, 0.2)",
  },
  {
    id: "emerald",
    label: "Emerald",
    primary: "#10b981",
    secondary: "#2dd4bf",
    hi: "#34d399",
    border: "rgba(16, 185, 129, 0.22)",
  },
  {
    id: "violet",
    label: "Prism",
    primary: "#a78bfa",
    secondary: "#f472b6",
    hi: "#c4b5fd",
    border: "rgba(167, 139, 250, 0.22)",
  },
];

const STAGES: Array<{ id: StageId; num: string; label: string }> = [
  { id: "overview", num: "01", label: "Overview" },
  { id: "systems", num: "02", label: "Live Systems" },
  { id: "lab", num: "03", label: "Interactive Lab" },
  { id: "journey", num: "04", label: "Journey & Stack" },
  { id: "contact", num: "05", label: "Contact" },
];

export function Workbench() {
  const [stage, setStage] = useState<StageId>("overview");
  const [theme, setTheme] = useState<ThemeKey>("cobalt");
  const [sphereMode, setSphereMode] = useState<SphereMode>("sphere");
  const [domainFilter, setDomainFilter] = useState<"All" | ProjectDomain>("All");
  const [selectedProject, setSelectedProject] = useState<Project>(PROJECTS[0]);
  const [pipelineStep, setPipelineStep] = useState(0);
  const [copiedWhich, setCopiedWhich] = useState<"student" | "personal" | null>(null);

  const filteredSystems =
    domainFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.domain === domainFilter);

  const [ensembleMode, setEnsembleMode] = useState<"base" | "ensemble">("ensemble");
  const [rrfMode, setRrfMode] = useState<"bm25" | "vector" | "hybrid">("hybrid");
  const [termInput, setTermInput] = useState("");
  const [termLogs, setTermLogs] = useState<Array<{ cmd: string; out: string[] }>>([
    { cmd: "whoami", out: TERMINAL_COMMANDS["whoami"] },
  ]);

  const [senderName, setSenderName] = useState("");
  const [senderNote, setSenderNote] = useState("");
  const [sent, setSent] = useState(false);

  const applyTheme = (key: ThemeKey) => {
    setTheme(key);
    const t = THEME_PRESETS.find((x) => x.id === key);
    if (!t) return;
    const root = document.documentElement;
    root.style.setProperty("--gold", t.primary);
    root.style.setProperty("--gold-hi", t.hi);
    root.style.setProperty("--maroon", t.secondary);
    root.style.setProperty("--border", t.border);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA"
      ) {
        return;
      }
      const idx = Number(e.key) - 1;
      if (idx >= 0 && idx < STAGES.length) {
        setStage(STAGES[idx].id);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const copyEmail = async (addr: string, which: "student" | "personal") => {
    try {
      await navigator.clipboard.writeText(addr);
      setCopiedWhich(which);
      setTimeout(() => setCopiedWhich(null), 2000);
    } catch {
      window.location.href = `mailto:${addr}`;
    }
  };

  const runTerminal = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") {
      setTermLogs([]);
      return;
    }
    const out =
      cmd === "help"
        ? ["Commands: " + Object.keys(TERMINAL_COMMANDS).join(", ") + ", clear"]
        : TERMINAL_COMMANDS[cmd] ?? [`Unknown command "${cmd}". Type "help".`];
    setTermLogs((prev) => [...prev.slice(-3), { cmd, out }]);
  };

  const handleContact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderNote.trim()) return;
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: senderName, message: senderNote }),
      });
    } catch {
      // fallback to mailto
    }
    const subject = encodeURIComponent(`Portfolio Inquiry${senderName ? ` from ${senderName}` : ""}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${encodeURIComponent(senderNote)}`;
    setSent(true);
  };

  return (
    <div className="relative min-h-screen bg-[#060913] text-[#f8fafc] bg-subtle-grid flex flex-col lg:flex-row overflow-hidden">
      {/* LEFT PERSISTENT EDITORIAL RAIL */}
      <aside className="relative z-10 w-full lg:w-[370px] xl:w-[400px] shrink-0 border-b lg:border-b-0 lg:border-r border-[var(--border)] bg-[#080d1a]/88 backdrop-blur-xl p-6 sm:p-8 flex flex-col justify-between gap-7 lg:sticky lg:top-0 lg:h-screen">
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <AnimatedAvatar alt={PROFILE.name} size="md" />
            <div>
              <h1 className="text-[22px] font-bold leading-tight">{PROFILE.name}</h1>
              <div className="font-mono-label text-[11px] text-[var(--gold)] mt-1">
                @{PROFILE.handle} · IIT Madras
              </div>
              <div className="text-[12px] text-[#94a3b8] inline-flex items-center gap-1 mt-0.5">
                <MapPin className="w-3 h-3 text-[var(--gold)]" aria-hidden="true" />
                {PROFILE.location}
              </div>
            </div>
          </div>

          <p className="text-[14px] text-[#cbd5e1] leading-relaxed">
            {PROFILE.role} — BS Data Science at IIT Madras. Fine-tuned NLP models, Hybrid RRF search, and 3D WebGL systems.
          </p>

          <nav className="space-y-1.5" aria-label="Workbench stages">
            {STAGES.map((s) => {
              const active = stage === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStage(s.id)}
                  className={`relative w-full flex items-center justify-between px-4 py-3 rounded-xl text-left transition-colors cursor-pointer ${
                    active ? "text-[#060913] font-semibold" : "text-[#cbd5e1] hover:bg-white/5"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeRailPill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[var(--gold)] to-[var(--maroon)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-3 text-[14px]">
                    <span className={`font-mono-label text-[11px] ${active ? "text-[#060913]/80" : "text-[var(--gold)]"}`}>
                      {s.num}
                    </span>
                    <span>{s.label}</span>
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-4 pt-4 border-t border-[var(--border)]">
          <div className="grid grid-cols-2 gap-2.5">
            {PROFILE.stats.map((st) => (
              <motion.div
                key={st.label}
                whileHover={{ y: -2, scale: 1.02 }}
                className="p-2.5 rounded-lg bg-[#060913]/80 border border-[var(--border)]"
              >
                <div className="font-mono-label text-[10px] text-[#94a3b8]">{st.label}</div>
                <div className="text-[16px] font-bold text-[var(--gold)] tabular-nums">
                  {st.value} <span className="text-[10px] font-normal text-[#94a3b8]">{st.unit}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#060913] border border-[var(--border)] text-[12px] text-[#cbd5e1] hover:border-[var(--gold)]"
            >
              <GitHubLogo className="w-3.5 h-3.5" /> GitHub
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#060913] border border-[var(--border)] text-[12px] text-[#cbd5e1] hover:border-[var(--gold)]"
            >
              <LinkedInLogo className="w-3.5 h-3.5 text-[#0A66C2]" /> LinkedIn
            </a>
            <a
              href={PROFILE.links.huggingface}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="HuggingFace"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#060913] border border-[var(--border)] text-[12px] text-[#cbd5e1] hover:border-[var(--gold)]"
            >
              <HuggingFaceLogo className="w-3.5 h-3.5" /> HF
            </a>
            <button
              type="button"
              onClick={() => copyEmail(PROFILE.email, "student")}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#060913] border border-[var(--border)] text-[12px] text-[var(--gold)] hover:border-[var(--gold)] cursor-pointer"
            >
              {copiedWhich === "student" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedWhich === "student" ? "Copied" : "Email"}
            </button>
          </div>
        </div>
      </aside>

      {/* RIGHT DYNAMIC INTERACTIVE STAGE */}
      <main className="relative z-10 flex-1 p-6 sm:p-10 lg:p-12 overflow-y-auto">
        {/* Top Stage Utility Bar + Live Theme Switcher */}
        <div className="max-w-5xl mx-auto mb-8 pb-4 border-b border-[var(--border)] flex flex-wrap items-center justify-between gap-3 text-[12px]">
          <div className="font-mono-label text-[#94a3b8] flex items-center gap-2">
            <span>{PROFILE.name}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[var(--gold)]">{STAGES.find((s) => s.id === stage)?.label}</span>
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono-label">
            <div className="flex items-center gap-1.5 p-1 rounded-full bg-[#0b1221] border border-[var(--border)]">
              {THEME_PRESETS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => applyTheme(t.id)}
                  aria-label={`Switch to ${t.label} theme`}
                  className={`px-2.5 py-0.5 rounded-full text-[11px] transition-colors cursor-pointer ${
                    theme === t.id
                      ? "bg-[var(--gold)] text-[#060913] font-semibold"
                      : "text-[#94a3b8] hover:text-white"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <Link href="/lab" className="text-[#cbd5e1] hover:text-[var(--gold)]">
              /lab ↗
            </Link>
            <Link href="/architecture" className="text-[#cbd5e1] hover:text-[var(--gold)]">
              /architecture ↗
            </Link>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {/* STAGE 01: OVERVIEW */}
          {stage === "overview" && (
            <motion.section
              key="overview"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-5xl mx-auto space-y-10"
            >
              <div className="space-y-4">
                <div className="font-mono-label text-[12px] text-[var(--gold)]">
                  01 · Overview
                </div>
                <h2 className="text-[clamp(2.2rem,4.5vw,3.8rem)] font-bold leading-[1.03]">
                  Building AI models and shipping the{" "}
                  <span className="text-[var(--gold)]">full-stack products</span> around them.
                </h2>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-center">
                <div className="xl:col-span-7 space-y-4">
                  <div className="font-mono-label text-[11px] text-[#94a3b8]">
                    Selected systems
                  </div>
                  <div className="space-y-3">
                    {PROJECTS.filter((p) => p.featured).map((proj, idx) => (
                      <motion.button
                        key={proj.id}
                        type="button"
                        initial={{ opacity: 0, x: -14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.08 }}
                        whileHover={{ x: 6, scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => {
                          setSelectedProject(proj);
                          setPipelineStep(0);
                          setStage("systems");
                        }}
                        className="w-full surface-card p-4 rounded-xl text-left flex items-center justify-between gap-4 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="font-mono-label text-[11px] text-[var(--gold)]">
                            {proj.domain} · {proj.metricValue} {proj.metricUnit}
                          </div>
                          <div className="text-[17px] font-semibold text-[#f8fafc] mt-0.5">
                            {proj.title}
                          </div>
                          <p className="text-[13px] text-[#94a3b8] truncate mt-0.5">
                            {proj.tagline}
                          </p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[var(--gold)] shrink-0" />
                      </motion.button>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setStage("systems")}
                      className="px-5 py-2.5 rounded-lg bg-[var(--gold)] text-[#060913] font-semibold text-[14px] cursor-pointer"
                    >
                      Explore all {PROJECTS.length} systems →
                    </motion.button>
                    <Link
                      href="/architecture"
                      className="px-5 py-2.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border)] text-[14px] text-[#f8fafc] hover:border-[var(--gold)]"
                    >
                      Site Architecture
                    </Link>
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="xl:col-span-5 space-y-3"
                >
                  <div className="h-[300px] surface-card rounded-2xl overflow-hidden relative">
                    <AmbientSphere mode={sphereMode} />
                  </div>
                  <div className="flex justify-center gap-2">
                    {(["sphere", "ocean", "helix"] as SphereMode[]).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setSphereMode(m)}
                        className={`font-mono-label text-[11px] px-3 py-1 rounded-full border cursor-pointer ${
                          sphereMode === m
                            ? "bg-[var(--gold)] text-[#060913] border-[var(--gold)] font-semibold"
                            : "bg-[var(--bg-card)] text-[#94a3b8] border-[var(--border)]"
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.section>
          )}

          {/* STAGE 02: MASTER-DETAIL LIVE SYSTEMS INSPECTOR */}
          {stage === "systems" && (
            <motion.section
              key="systems"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28 }}
              className="w-full max-w-6xl mx-auto space-y-6"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <div className="font-mono-label text-[12px] text-[var(--gold)]">
                    02 · MASTER-DETAIL INSPECTOR
                  </div>
                  <h2 className="text-[32px] font-bold mt-1">Verified Engineering Systems</h2>
                </div>

                {/* Animated Domain Filter Pills */}
                <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#0b1221] border border-[var(--border)]">
                  {(["All", "AI / ML", "Full-Stack", "3D & Simulation", "Data Science"] as const).map(
                    (d) => {
                      const active = domainFilter === d;
                      return (
                        <button
                          key={d}
                          type="button"
                          onClick={() => {
                            setDomainFilter(d);
                            const nextList =
                              d === "All" ? PROJECTS : PROJECTS.filter((p) => p.domain === d);
                            if (nextList[0]) {
                              setSelectedProject(nextList[0]);
                              setPipelineStep(0);
                            }
                          }}
                          className={`relative px-3 py-1.5 rounded-lg text-[12px] transition-colors cursor-pointer ${
                            active ? "text-[#060913] font-semibold" : "text-[#94a3b8] hover:text-white"
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="systemsFilterPill"
                              transition={{ type: "spring", stiffness: 360, damping: 28 }}
                              className="absolute inset-0 rounded-lg bg-[var(--gold)]"
                            />
                          )}
                          <span className="relative z-10">{d}</span>
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                <div className="xl:col-span-4 space-y-2.5">
                  {filteredSystems.map((proj, idx) => {
                    const active = selectedProject.id === proj.id;
                    return (
                      <motion.button
                        key={proj.id}
                        type="button"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.04 }}
                        whileHover={{ x: 4 }}
                        onClick={() => {
                          setSelectedProject(proj);
                          setPipelineStep(0);
                        }}
                        className={`w-full p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                          active
                            ? "bg-[#1e293b]/85 border-[var(--gold)] shadow-[0_0_20px_rgba(56,189,248,0.16)]"
                            : "bg-[var(--bg-card)] border-[var(--border)] hover:border-[var(--gold)]/45"
                        }`}
                      >
                        <div className="flex justify-between font-mono-label text-[11px] text-[var(--gold)]">
                          <span>{proj.domain}</span>
                          <span>{proj.metricValue}</span>
                        </div>
                        <div className="text-[15px] font-semibold text-[#f8fafc] mt-1">
                          {proj.title}
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                <motion.div
                  key={selectedProject.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="xl:col-span-8 xl:sticky xl:top-8 surface-card p-6 sm:p-7 rounded-2xl space-y-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[var(--border)]">
                    <div>
                      <div className="font-mono-label text-[11px] text-[var(--gold)] flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#2dd4bf] animate-pulse" />
                        <span>
                          {selectedProject.domain} · {selectedProject.year} · {selectedProject.status}
                        </span>
                      </div>
                      <h3 className="text-[26px] font-bold mt-1">{selectedProject.title}</h3>
                      <p className="text-[14px] text-[#94a3b8] mt-1">{selectedProject.tagline}</p>
                    </div>
                    <div className="flex gap-2">
                      {selectedProject.liveUrl && (
                        <a
                          href={selectedProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-shine inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--gold)] text-[#060913] text-[13px] font-semibold"
                        >
                          Live App <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <a
                        href={selectedProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#060913] border border-[var(--border)] text-[13px] text-[#f8fafc] hover:border-[var(--gold)]"
                      >
                        <GitHubLogo className="w-3.5 h-3.5" /> Source
                      </a>
                    </div>
                  </div>

                  {/* 3-Column Problem / Solution / Result */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[13px]">
                    <div className="p-4 rounded-xl bg-[#060913]/75 border border-[var(--border)] space-y-1.5">
                      <div className="font-mono-label text-[10px] text-[#94a3b8]">01 · PROBLEM</div>
                      <p className="text-[#cbd5e1] leading-relaxed">{selectedProject.problem}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-[#060913]/75 border border-[var(--border)] space-y-1.5">
                      <div className="font-mono-label text-[10px] text-[var(--gold)]">02 · SOLUTION</div>
                      <p className="text-[#f8fafc] leading-relaxed">{selectedProject.solution}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-[#060913]/75 border border-[var(--border)] space-y-1.5">
                      <div className="font-mono-label text-[10px] text-[#2dd4bf]">03 · RESULT</div>
                      <p className="text-[#cbd5e1] leading-relaxed">{selectedProject.result}</p>
                    </div>
                  </div>

                  {/* Interactive Pipeline with Animated Flow */}
                  <div className="space-y-3 pt-1">
                    <div className="flex items-center justify-between">
                      <div className="font-mono-label text-[11px] text-[var(--gold)] flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5" /> INTERACTIVE ARCHITECTURE PIPELINE
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setPipelineStep((s) => (s + 1) % selectedProject.architecture.length)
                        }
                        className="font-mono-label text-[11px] px-2.5 py-1 rounded-full bg-[#060913] border border-[var(--border)] text-[var(--gold)] hover:border-[var(--gold)] cursor-pointer inline-flex items-center gap-1"
                      >
                        <Play className="w-2.5 h-2.5" /> Next stage
                      </button>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {selectedProject.architecture.map((st, idx) => {
                        const active = idx === pipelineStep;
                        return (
                          <button
                            key={st.step}
                            type="button"
                            onClick={() => setPipelineStep(idx)}
                            className={`relative p-3 rounded-xl border text-left transition-all cursor-pointer ${
                              active
                                ? "bg-[#1e293b]/90 border-[var(--gold)]"
                                : "bg-[#060913]/70 border-[var(--border)] hover:border-white/25"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-mono-label text-[10px] text-[var(--gold)]">
                                {st.step}
                              </span>
                              {active && (
                                <motion.span
                                  layoutId="pipelineDot"
                                  className="w-2 h-2 rounded-full bg-[#2dd4bf]"
                                />
                              )}
                            </div>
                            <div className="text-[13px] font-medium text-[#f8fafc] mt-1">
                              {st.label}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <AnimatePresence mode="wait">
                      {selectedProject.architecture[pipelineStep] && (
                        <motion.div
                          key={pipelineStep}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.18 }}
                          className="p-4 rounded-xl bg-[#060913] border border-[var(--border)] space-y-2.5"
                        >
                          <div className="text-[13px] text-[#cbd5e1] leading-relaxed">
                            {selectedProject.architecture[pipelineStep].detail}
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {selectedProject.architecture[pipelineStep].tech.map((t) => (
                              <span
                                key={t}
                                className="font-mono-label text-[11px] px-2 py-0.5 rounded bg-[#0b1221] border border-[var(--border)] text-[var(--gold)]"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--border)]">
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.stack.map((t) => (
                        <span
                          key={t}
                          className="inline-flex items-center gap-1 font-mono-label text-[11px] px-2.5 py-1 rounded-full bg-[#060913] border border-[var(--border)]"
                        >
                          <TechBadgeLogo name={t} /> {t}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/projects/${selectedProject.id}`}
                      className="font-mono-label text-[12px] text-[var(--gold)] hover:underline shrink-0"
                    >
                      Open full case study →
                    </Link>
                  </div>
                </motion.div>
              </div>
            </motion.section>
          )}

          {/* STAGE 03: INTERACTIVE LAB */}
          {stage === "lab" && (
            <motion.section
              key="lab"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28 }}
              className="max-w-5xl mx-auto space-y-6"
            >
              <div>
                <div className="font-mono-label text-[12px] text-[var(--gold)]">
                  03 · INTERACTIVE LAB
                </div>
                <h2 className="text-[32px] font-bold mt-1">Live Model &amp; Search Simulators</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="surface-card p-5 rounded-2xl space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-label text-[11px] text-[var(--gold)] inline-flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5" aria-hidden="true" /> DeBERTa-v3
                    </span>
                    <div className="flex gap-1.5">
                      {(["base", "ensemble"] as const).map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setEnsembleMode(m)}
                          className={`font-mono-label text-[11px] px-2.5 py-1 rounded-full border cursor-pointer ${
                            ensembleMode === m
                              ? "bg-[var(--gold)] text-[#060913] border-[var(--gold)] font-semibold"
                              : "border-[var(--border)] text-[#94a3b8]"
                          }`}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2.5">
                    {[
                      { name: "DeBERTa-v3-large (0.4B)", val: ensembleMode === "ensemble" ? 96 : 0 },
                      { name: "DeBERTa-v3-base (0.2B)", val: ensembleMode === "ensemble" ? 91 : 84 },
                      { name: "MAP@3 Evaluation", val: ensembleMode === "ensemble" ? 100 : 84 },
                    ].map((b) => (
                      <div key={b.name} className="space-y-1">
                        <div className="flex justify-between text-[12px]">
                          <span>{b.name}</span>
                          <span className="font-mono-label text-[var(--gold)]">
                            {b.name.includes("MAP@3") && ensembleMode === "ensemble" ? "1.0000" : `${b.val}%`}
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-[#060913] overflow-hidden">
                          <motion.div
                            animate={{ width: `${b.val}%` }}
                            className="h-full bg-gradient-to-r from-[var(--gold)] to-[var(--maroon)]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="surface-card p-5 rounded-2xl space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-label text-[11px] text-[var(--gold)] inline-flex items-center gap-1.5">
                      <Search className="w-3.5 h-3.5" aria-hidden="true" /> Hybrid RRF
                    </span>
                    <div className="flex gap-1.5">
                      {(["bm25", "vector", "hybrid"] as const).map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setRrfMode(m)}
                          className={`font-mono-label text-[11px] px-2.5 py-1 rounded-full border uppercase cursor-pointer ${
                            rrfMode === m
                              ? "bg-[var(--gold)] text-[#060913] border-[var(--gold)] font-semibold"
                              : "border-[var(--border)] text-[#94a3b8]"
                          }`}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      { k: "Skills", v: rrfMode === "bm25" ? "Exact terms" : rrfMode === "vector" ? "Semantic" : "BM25 + pgvector" },
                      { k: "Impact", v: "Google XYZ" },
                      { k: "Formatting", v: "ATS Parse" },
                      { k: "Role Fit", v: "0–100 Score" },
                    ].map((x) => (
                      <div key={x.k} className="p-3 rounded-xl bg-[#060913] border border-[var(--border)]">
                        <div className="text-[13px] font-semibold">{x.k}</div>
                        <div className="font-mono-label text-[11px] text-[var(--gold)]">{x.v}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="surface-card p-5 rounded-2xl space-y-3">
                <div className="font-mono-label text-[11px] text-[var(--gold)] flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5" /> PROFILE CONSOLE
                </div>
                <div className="bg-[#060913] p-4 rounded-xl border border-[var(--border)] font-mono-label text-[12px] space-y-2.5 max-h-48 overflow-y-auto">
                  {termLogs.map((l, idx) => (
                    <div key={idx}>
                      <div className="text-[var(--gold)]">$ {l.cmd}</div>
                      {l.out.map((line, i) => (
                        <div key={i} className="text-[#94a3b8]">{line}</div>
                      ))}
                    </div>
                  ))}
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    runTerminal(termInput);
                    setTermInput("");
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    value={termInput}
                    onChange={(e) => setTermInput(e.target.value)}
                    placeholder="Try: whoami, projects --live, stack --ml, help"
                    className="flex-1 h-10 px-3.5 rounded-lg bg-[#060913] border border-[var(--border)] font-mono-label text-[12px] focus:border-[var(--gold)] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 h-10 rounded-lg bg-[var(--gold)] text-[#060913] font-semibold text-[12px] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Play className="w-3 h-3" /> Run
                  </button>
                </form>
              </div>
            </motion.section>
          )}

          {/* STAGE 04: JOURNEY & STACK */}
          {stage === "journey" && (
            <motion.section
              key="journey"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28 }}
              className="max-w-5xl mx-auto space-y-8"
            >
              <div>
                <div className="font-mono-label text-[12px] text-[var(--gold)]">
                  04 · CHRONOLOGY &amp; TOOLING
                </div>
                <h2 className="text-[32px] font-bold mt-1">Journey &amp; Technical Stack</h2>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <div className="space-y-3">
                  {TIMELINE.map((t, idx) => (
                    <motion.div
                      key={t.id}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.06 }}
                      whileHover={{ x: 4 }}
                      className="surface-card p-5 rounded-xl space-y-1"
                    >
                      <div className="flex justify-between font-mono-label text-[11px] text-[var(--gold)]">
                        <span>{t.period}</span>
                        <span>{t.metric}</span>
                      </div>
                      <h3 className="text-[17px] font-semibold">{t.title}</h3>
                      <div className="text-[13px] text-[#cbd5e1]">{t.organization}</div>
                      <p className="text-[13px] text-[#94a3b8] pt-1">{t.description}</p>
                    </motion.div>
                  ))}
                </div>

                <div className="space-y-6">
                  <div className="surface-card p-6 rounded-xl space-y-5">
                    <div className="flex items-center justify-between">
                      <div className="font-mono-label text-[11px] text-[var(--gold)]">
                        CODING &amp; TECHNICAL SKILLS
                      </div>
                      <span className="font-mono-label text-[10px] text-[#94a3b8]">
                        CLICK SKILL TO INSPECT PROJECT
                      </span>
                    </div>
                    {STACK_GROUPS.map((g) => (
                      <div key={g.category} className="space-y-2">
                        <div className="font-mono-label text-[11px] text-[#cbd5e1]">{g.category}</div>
                        <div className="flex flex-wrap gap-2">
                          {g.items.map((item) => {
                            const token = item.split(" ")[0].toLowerCase().replace(/[^a-z0-9]/g, "");
                            const matchProj = PROJECTS.find((p) =>
                              p.stack.some((s) =>
                                s.toLowerCase().replace(/[^a-z0-9]/g, "").includes(token)
                              )
                            );
                            return (
                              <motion.button
                                key={item}
                                type="button"
                                whileHover={{ y: -2, scale: 1.04 }}
                                onClick={() => {
                                  if (matchProj) {
                                    setDomainFilter("All");
                                    setSelectedProject(matchProj);
                                    setPipelineStep(0);
                                    setStage("systems");
                                  }
                                }}
                                title={matchProj ? `Inspect ${matchProj.title}` : item}
                                className={`inline-flex items-center gap-1.5 font-mono-label text-[12px] px-3 py-1 rounded-full bg-[#060913] border border-[var(--border)] ${
                                  matchProj
                                    ? "hover:border-[var(--gold)] hover:text-[var(--gold)] cursor-pointer"
                                    : "cursor-default"
                                }`}
                              >
                                <TechBadgeLogo name={item} /> {item}
                              </motion.button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="surface-card p-6 rounded-xl space-y-3">
                    <div className="font-mono-label text-[11px] text-[var(--gold)]">
                      CERTIFICATIONS (2026)
                    </div>
                    <div className="space-y-2.5">
                      {CERTIFICATIONS.map((cert) => (
                        <div
                          key={cert.title}
                          className="p-3 rounded-lg bg-[#060913]/80 border border-[var(--border)] flex items-center justify-between gap-3"
                        >
                          <span className="text-[13px] font-medium text-[#f8fafc]">{cert.title}</span>
                          <span className="font-mono-label text-[11px] text-[#94a3b8] shrink-0">
                            {cert.issuer} · {cert.year}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>
          )}

          {/* STAGE 05: CONTACT */}
          {stage === "contact" && (
            <motion.section
              key="contact"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28 }}
              className="max-w-4xl mx-auto space-y-8"
            >
              <div>
                <div className="font-mono-label text-[12px] text-[var(--gold)]">
                  05 · DIRECT CONTACT
                </div>
                <h2 className="text-[36px] font-bold mt-1">
                  Open to AI/ML &amp; Full-Stack Engineering Roles.
                </h2>
                <p className="text-[15px] text-[#94a3b8] mt-2">
                  Student: <span className="text-[#f8fafc]">{PROFILE.email}</span> · Personal:{" "}
                  <span className="text-[#f8fafc]">{PROFILE.personalEmail}</span> · {PROFILE.phone}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <form onSubmit={handleContact} className="md:col-span-7 surface-card p-6 rounded-2xl space-y-4">
                  <div>
                    <label htmlFor="wb-name" className="block text-[13px] text-[#94a3b8] mb-1">
                      Your name or team
                    </label>
                    <input
                      id="wb-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Name or organization"
                      className="w-full h-11 px-3.5 rounded-lg bg-[#060913] border border-[var(--border)] text-[14px] focus:border-[var(--gold)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="wb-msg" className="block text-[13px] text-[#94a3b8] mb-1">
                      Message
                    </label>
                    <textarea
                      id="wb-msg"
                      rows={4}
                      required
                      value={senderNote}
                      onChange={(e) => {
                        setSenderNote(e.target.value);
                        setSent(false);
                      }}
                      placeholder="Role, team, or project details..."
                      className="w-full p-3.5 rounded-lg bg-[#060913] border border-[var(--border)] text-[14px] focus:border-[var(--gold)] focus:outline-none resize-none"
                    />
                  </div>
                  <div className="flex items-center gap-4">
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-lg bg-[var(--gold)] text-[#060913] font-semibold text-[14px] cursor-pointer"
                    >
                      Send inquiry ↗
                    </button>
                    {sent && <span className="text-[13px] text-[var(--gold)]">Draft prepared.</span>}
                  </div>
                </form>

                <div className="md:col-span-5 surface-card p-6 rounded-2xl flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="font-mono-label text-[11px] text-[var(--gold)]">DIRECT CHANNELS</div>
                    <button
                      type="button"
                      onClick={() => copyEmail(PROFILE.email, "student")}
                      className="w-full py-2.5 px-4 rounded-lg bg-[#060913] border border-[var(--border)] text-[12px] flex items-center justify-between gap-2 hover:border-[var(--gold)] cursor-pointer"
                    >
                      <span className="truncate inline-flex items-center gap-2">
                        <GraduationCap className="w-3.5 h-3.5 text-[var(--gold)] shrink-0" aria-hidden="true" />
                        {copiedWhich === "student" ? "Copied student email" : PROFILE.email}
                      </span>
                      {copiedWhich === "student" ? (
                        <Check className="w-4 h-4 text-[var(--gold)] shrink-0" />
                      ) : (
                        <Copy className="w-4 h-4 text-[var(--gold)] shrink-0" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => copyEmail(PROFILE.personalEmail, "personal")}
                      className="w-full py-2.5 px-4 rounded-lg bg-[#060913] border border-[var(--border)] text-[12px] flex items-center justify-between gap-2 hover:border-[var(--gold)] cursor-pointer"
                    >
                      <span className="truncate inline-flex items-center gap-2">
                        <Mail className="w-3.5 h-3.5 text-[var(--gold)] shrink-0" aria-hidden="true" />
                        {copiedWhich === "personal" ? "Copied personal email" : PROFILE.personalEmail}
                      </span>
                      {copiedWhich === "personal" ? (
                        <Check className="w-4 h-4 text-[var(--gold)] shrink-0" />
                      ) : (
                        <Copy className="w-4 h-4 text-[var(--gold)] shrink-0" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="w-full py-2.5 px-4 rounded-lg bg-[#060913] border border-[var(--border)] text-[13px] flex items-center justify-between hover:border-[var(--gold)] cursor-pointer"
                    >
                      <span>Save Resume (PDF)</span>
                      <FileDown className="w-4 h-4 text-[var(--gold)]" />
                    </button>
                  </div>
                  <div className="text-[12px] text-[#94a3b8] pt-3 border-t border-[var(--border)]">
                    Phone: <span className="text-[#f8fafc]">{PROFILE.phone}</span> · APIs:{" "}
                    <code className="text-[var(--gold)]">/api/profile</code>
                  </div>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
