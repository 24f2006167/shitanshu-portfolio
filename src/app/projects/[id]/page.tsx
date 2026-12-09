import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/profile";
import { CaseStudyInteractive } from "@/components/CaseStudyInteractive";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ id: p.id }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) notFound();

  return (
    <div className="min-h-screen bg-[#0e0408] text-[#faf5ee] bg-subtle-grid">
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[#0e0408]/85 backdrop-blur-md">
        <div className="w-full max-w-[1520px] mx-auto px-5 sm:px-8 lg:px-12 py-3.5 flex items-center justify-between gap-4">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-[14px] text-[#c2aab2] hover:text-[#f5d06f]"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to portfolio
          </Link>
          <div className="flex items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#d4af37] text-[#0e0408] text-[13px] font-semibold"
              >
                Live App <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border)] text-[13px] text-[#faf5ee] hover:border-[#d4af37]"
            >
              GitHub <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main className="w-full max-w-[1520px] mx-auto px-5 sm:px-8 lg:px-12 py-14 space-y-12">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 font-mono-label text-[12px] px-3 py-1 rounded-full bg-[var(--bg-card)] border border-[var(--border)] text-[#f5d06f]">
            {project.domain} · {project.year} · {project.status}
          </div>
          <h1 className="text-[clamp(2.2rem,5vw,3.8rem)] font-bold leading-tight">
            {project.title}
          </h1>
          <p className="text-[18px] text-[#e2d5d0] max-w-[65ch]">{project.summary}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="surface-card p-6 rounded-xl space-y-2">
            <div className="font-mono-label text-[11px] text-[#c2aab2]">PROBLEM</div>
            <p className="text-[14px] text-[#e2d5d0] leading-relaxed">{project.problem}</p>
          </div>
          <div className="surface-card p-6 rounded-xl space-y-2">
            <div className="font-mono-label text-[11px] text-[#f5d06f]">SOLUTION</div>
            <p className="text-[14px] text-[#faf5ee] leading-relaxed">{project.solution}</p>
          </div>
          <div className="surface-card p-6 rounded-xl space-y-2">
            <div className="font-mono-label text-[11px] text-[#d4af37]">RESULT</div>
            <p className="text-[14px] text-[#e2d5d0] leading-relaxed">{project.result}</p>
          </div>
        </div>

        <CaseStudyInteractive project={project} />
      </main>
    </div>
  );
}
