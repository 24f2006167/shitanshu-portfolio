"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Play } from "lucide-react";
import { motion } from "framer-motion";
import { PROJECTS, TERMINAL_COMMANDS } from "@/data/profile";

const ALL_COMMANDS = [...Object.keys(TERMINAL_COMMANDS), "help", "clear"];

export default function LabPage() {
  const [ensembleMode, setEnsembleMode] = useState<"base" | "ensemble">("ensemble");
  const [rrfMode, setRrfMode] = useState<"bm25" | "vector" | "hybrid">("hybrid");
  const [oceanStep, setOceanStep] = useState(0);

  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>(["whoami"]);
  const [histIdx, setHistIdx] = useState(-1);
  const [logs, setLogs] = useState<Array<{ cmd: string; output: string[] }>>([
    { cmd: "whoami", output: TERMINAL_COMMANDS["whoami"] },
  ]);

  const oceanProject = PROJECTS.find((p) => p.id === "oceanguard-ai")!;

  const runCmd = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    setHistory((prev) => [cmd, ...prev.filter((c) => c !== cmd)].slice(0, 15));
    setHistIdx(-1);

    if (cmd === "clear") {
      setLogs([]);
      return;
    }

    const output =
      cmd === "help"
        ? [
            "Commands  : " + Object.keys(TERMINAL_COMMANDS).join(", "),
            "Shortcuts : Tab autocomplete · Up/Down arrow history",
          ]
        : TERMINAL_COMMANDS[cmd] ?? [`Unknown command "${cmd}". Type "help".`];

    setLogs((prev) => [...prev.slice(-5), { cmd, output }]);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const q = input.trim().toLowerCase();
      const match = ALL_COMMANDS.find((c) => c.startsWith(q));
      if (match) setInput(match);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.length) return;
      const next = Math.min(histIdx + 1, history.length - 1);
      setHistIdx(next);
      setInput(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIdx <= 0) {
        setHistIdx(-1);
        setInput("");
      } else {
        const next = histIdx - 1;
        setHistIdx(next);
        setInput(history[next]);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] bg-subtle-grid">
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[#060913]/85 backdrop-blur-md">
        <div className="w-full max-w-[1520px] mx-auto px-5 sm:px-8 lg:px-12 py-3.5 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[14px] text-[#94a3b8] hover:text-[var(--gold)]"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <span className="font-mono-label text-[12px] text-[var(--gold)]">
            Interactive Engineering Lab
          </span>
        </div>
      </header>

      <main className="w-full max-w-[1520px] mx-auto px-5 sm:px-8 lg:px-12 py-14 space-y-12">
        <div>
          <h1 className="text-[clamp(2rem,4.5vw,3.5rem)] font-bold">
            Interactive Systems Lab
          </h1>
          <p className="text-[16px] text-[#94a3b8] mt-2 max-w-[60ch]">
            Interactive stages for NLP ensembling, hybrid retrieval, geospatial attribution, and the profile command console.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 1. DeBERTa-v3 Ensemble Stage */}
          <div className="surface-card p-6 rounded-2xl space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-mono-label text-[11px] text-[var(--gold)]">NLP Stage</div>
                <h2 className="text-[20px] font-bold">Smart MCQ Solver — DeBERTa-v3</h2>
              </div>
              <div className="flex gap-1.5">
                {(["base", "ensemble"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setEnsembleMode(m)}
                    className={`font-mono-label text-[11px] px-3 py-1.5 rounded-full border cursor-pointer ${
                      ensembleMode === m
                        ? "bg-[var(--gold)] text-[#060913] border-[var(--gold)] font-semibold"
                        : "border-[var(--border)] text-[#94a3b8]"
                    }`}
                  >
                    {m === "base" ? "Base (0.2B)" : "0.4B + 0.2B Ensemble"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {[
                { label: "DeBERTa-v3-large (0.4B)", val: ensembleMode === "ensemble" ? 96 : 0 },
                { label: "DeBERTa-v3-base (0.2B)", val: ensembleMode === "ensemble" ? 91 : 84 },
                { label: "IIT Madras TDS MAP@3", val: ensembleMode === "ensemble" ? 100 : 84 },
              ].map((bar) => (
                <div key={bar.label} className="space-y-1">
                  <div className="flex justify-between text-[13px]">
                    <span className="text-[#cbd5e1]">{bar.label}</span>
                    <span className="font-mono-label text-[var(--gold)]">
                      {bar.label.includes("MAP@3") && ensembleMode === "ensemble"
                        ? "1.0000"
                        : `${bar.val}%`}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#060913] overflow-hidden">
                    <motion.div
                      animate={{ width: `${bar.val}%` }}
                      className="h-full bg-gradient-to-r from-[var(--gold)] to-[var(--maroon)]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2. JobFit AI Hybrid RRF Stage */}
          <div className="surface-card p-6 rounded-2xl space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-mono-label text-[11px] text-[var(--gold)]">Retrieval Stage</div>
                <h2 className="text-[20px] font-bold">JobFit AI — Hybrid RRF</h2>
              </div>
              <div className="flex gap-1.5">
                {(["bm25", "vector", "hybrid"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setRrfMode(m)}
                    className={`font-mono-label text-[11px] px-3 py-1.5 rounded-full border uppercase cursor-pointer ${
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

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { name: "Skills", note: rrfMode === "bm25" ? "Lexical" : rrfMode === "vector" ? "Semantic" : "BM25 + pgvector" },
                { name: "Impact", note: "Google XYZ" },
                { name: "Formatting", note: "ATS Parse" },
                { name: "Role Fit", note: "0–100 Score" },
              ].map((p) => (
                <div key={p.name} className="p-3.5 rounded-xl bg-[#060913] border border-[var(--border)]">
                  <div className="text-[14px] font-semibold">{p.name}</div>
                  <div className="font-mono-label text-[11px] text-[var(--gold)] mt-1">{p.note}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. OceanGuard AI 5-Stage Pipeline */}
          <div className="surface-card p-6 rounded-2xl space-y-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="font-mono-label text-[11px] text-[var(--gold)]">Geospatial Stage</div>
                <h2 className="text-[20px] font-bold">OceanGuard AI (SIH26143)</h2>
              </div>
              <button
                type="button"
                onClick={() => setOceanStep((s) => (s + 1) % oceanProject.architecture.length)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--gold)] text-[#060913] text-[12px] font-semibold cursor-pointer"
              >
                <Play className="w-3 h-3" /> Next stage
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {oceanProject.architecture.map((st, idx) => (
                <button
                  key={st.step}
                  type="button"
                  onClick={() => setOceanStep(idx)}
                  className={`p-3 rounded-xl border text-left cursor-pointer ${
                    idx === oceanStep
                      ? "bg-[var(--gold)]/15 border-[var(--gold)]"
                      : "bg-[#060913] border-[var(--border)]"
                  }`}
                >
                  <div className="font-mono-label text-[11px] text-[var(--gold)]">{st.step}</div>
                  <div className="text-[13px] font-medium mt-0.5">{st.label}</div>
                </button>
              ))}
            </div>
            <div className="p-4 rounded-xl bg-[#060913] border border-[var(--border)] text-[13px] text-[#cbd5e1]">
              {oceanProject.architecture[oceanStep]?.detail}
            </div>
          </div>

          {/* 4. Interactive Terminal */}
          <div className="surface-card p-6 rounded-2xl space-y-4">
            <div className="font-mono-label text-[11px] text-[var(--gold)]">
              Interactive Console (Tab autocomplete · Up/Down history)
            </div>
            <div className="min-h-[160px] max-h-[200px] overflow-y-auto font-mono-label text-[12px] space-y-3 bg-[#060913] p-4 rounded-xl border border-[var(--border)]">
              {logs.map((l, idx) => (
                <div key={`${l.cmd}-${idx}`} className="space-y-1">
                  <div className="text-[var(--gold)]">$ {l.cmd}</div>
                  {l.output.map((line, i) => (
                    <div key={i} className="text-[#94a3b8] whitespace-pre-wrap break-words">
                      {line}
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCmd(input);
                setInput("");
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Type whoami, projects --live, stack --ml, help..."
                className="flex-1 h-10 px-3.5 rounded-lg bg-[#060913] border border-[var(--border)] font-mono-label text-[12px] text-[#f8fafc] focus:border-[var(--gold)] focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 h-10 rounded-lg bg-[var(--gold)] text-[#060913] font-semibold text-[12px] cursor-pointer"
              >
                Run
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
