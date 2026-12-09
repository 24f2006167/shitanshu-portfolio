"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import type { Project } from "@/data/profile";

export function CaseStudyInteractive({ project }: { project: Project }) {
  const [stageIdx, setStageIdx] = useState(0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-7 surface-card p-6 sm:p-8 rounded-2xl space-y-6">
        <div className="flex items-center justify-between">
          <div className="font-mono-label text-[12px] text-[#f5d06f]">
            INTERACTIVE ARCHITECTURE STAGES
          </div>
          <span className="font-mono-label text-[12px] text-[#c2aab2]">
            {stageIdx + 1} / {project.architecture.length}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {project.architecture.map((st, idx) => {
            const active = idx === stageIdx;
            return (
              <button
                key={st.step}
                type="button"
                onClick={() => setStageIdx(idx)}
                className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                  active
                    ? "bg-[#7f1d3a]/40 border-[#d4af37]"
                    : "bg-[#0e0408]/70 border-[var(--border)] hover:border-[#f5d06f]/50"
                }`}
              >
                <div className="font-mono-label text-[11px] text-[#f5d06f]">
                  STAGE {st.step}
                </div>
                <div className="text-[16px] font-semibold text-[#faf5ee] mt-1">
                  {st.label}
                </div>
              </button>
            );
          })}
        </div>

        {project.architecture[stageIdx] && (
          <motion.div
            key={stageIdx}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-5 rounded-xl bg-[#0e0408] border border-[var(--border)] space-y-3"
          >
            <div className="font-mono-label text-[11px] text-[#d4af37]">
              STAGE {project.architecture[stageIdx].step} DETAIL
            </div>
            <p className="text-[15px] text-[#faf5ee] leading-relaxed">
              {project.architecture[stageIdx].detail}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {project.architecture[stageIdx].tech.map((t) => (
                <span
                  key={t}
                  className="font-mono-label text-[11px] px-2.5 py-1 rounded-full bg-[var(--bg-card)] border border-[var(--border)] text-[#f5d06f]"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      <div className="lg:col-span-5 surface-card p-6 sm:p-8 rounded-2xl space-y-6">
        <div>
          <div className="font-mono-label text-[12px] text-[#c2aab2]">MEASURED OUTPUT</div>
          <div className="text-[36px] font-bold text-[#f5d06f] mt-1">
            {project.metricValue}{" "}
            <span className="text-[15px] font-normal text-[#c2aab2]">{project.metricUnit}</span>
          </div>
        </div>

        <div className="space-y-3 pt-4 border-t border-[var(--border)]">
          <div className="font-mono-label text-[12px] text-[#c2aab2]">TECHNOLOGY STACK</div>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono-label text-[12px] px-3 py-1.5 rounded-full bg-[#0e0408] border border-[var(--border)] text-[#faf5ee]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
