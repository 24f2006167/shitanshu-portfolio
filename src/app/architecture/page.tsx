"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Activity, Cpu, Database, Globe, Layers, Play } from "lucide-react";
import { PROJECTS, STACK_GROUPS, TIMELINE } from "@/data/profile";

type LayerId = "data" | "router" | "webgl" | "api";

interface ArchLayer {
  id: LayerId;
  name: string;
  role: string;
  files: string[];
  constraints: string[];
  dependsOn: string;
}

const ARCH_LAYERS: ArchLayer[] = [
  {
    id: "data",
    name: "01 · Verified Data Layer",
    role: "Single source of truth for identity, 8 projects, 4-stage timelines, certifications, and terminal responses.",
    files: ["src/data/profile.ts", "public/avatar.jpg"],
    constraints: [
      "Zero invented metrics or unverified URLs; all UI components import from one typed module.",
      "Typed ProjectDomain unions drive both filter pills and dynamic route generation.",
    ],
    dependsOn: "Consumed by Workbench, Lab, Case Studies, and /api/profile.",
  },
  {
    id: "router",
    name: "02 · App Router & SSG",
    role: "Next.js 16 (Turbopack) + React 19 static pre-rendering with Cache Components and Partial Prefetching.",
    files: [
      "src/app/layout.tsx",
      "src/app/page.tsx",
      "src/app/projects/[id]/page.tsx",
      "src/app/opengraph-image.tsx",
    ],
    constraints: [
      "All 8 /projects/[id] case studies pre-render at build time via generateStaticParams.",
      "Satori OG image enforces explicit display: flex on multi-child containers.",
    ],
    dependsOn: "Reads src/data/profile.ts and renders Client Workbench + CaseStudyInteractive.",
  },
  {
    id: "webgl",
    name: "03 · Client UI & 3D WebGL",
    role: "Interactive 5-stage Workbench, Framer Motion transitions, and lazy-loaded React Three Fiber point cloud.",
    files: [
      "src/components/Workbench.tsx",
      "src/components/AmbientSphere.tsx",
      "src/components/AnimatedAvatar.tsx",
      "src/components/TechIcons.tsx",
    ],
    constraints: [
      "Uses THREE.Timer instead of deprecated THREE.Clock; mutates uniforms/camera only inside useFrame.",
      "IntersectionObserver pauses WebGL rendering off-screen; mobile drops vertex count from 640 to 320.",
      "Full prefers-reduced-motion support and static fallback when WebGL is unavailable.",
    ],
    dependsOn: "Dynamically imported via next/dynamic({ ssr: false }).",
  },
  {
    id: "api",
    name: "04 · API & Metadata Routes",
    role: "Server route handlers for structured profile JSON, contact submissions, and dynamic app icons.",
    files: [
      "src/app/api/profile/route.ts",
      "src/app/api/contact/route.ts",
      "src/app/icon.tsx",
      "src/app/apple-icon.tsx",
    ],
    constraints: [
      "Contact endpoint validates payload and degrades gracefully to mailto: if offline.",
      "Custom SC monogram icons replace default framework favicons.",
    ],
    dependsOn: "Served on demand (/api/contact) or statically cached (/api/profile).",
  },
];

const ROUTE_MATRIX = [
  { route: "/", mode: "Static", purpose: "5-stage interactive Workbench (Overview, Systems, Lab, Journey, Contact)" },
  { route: "/projects/[id]", mode: "SSG (8)", purpose: "Dedicated case studies generated via generateStaticParams" },
  { route: "/lab", mode: "Static", purpose: "DeBERTa-v3, Hybrid RRF, OceanGuard pipeline & terminal console" },
  { route: "/architecture", mode: "Static", purpose: "Live browser telemetry, system topology, and ADRs" },
  { route: "/api/profile", mode: "Static JSON", purpose: "Structured profile, projects, timeline, and stack endpoint" },
  { route: "/api/contact", mode: "Dynamic", purpose: "POST handler for contact form inquiries" },
  { route: "/opengraph-image", mode: "Static OG", purpose: "1200x630 dynamic social card via next/og ImageResponse" },
];

const ADRS = [
  {
    decision: "THREE.Timer over THREE.Clock",
    rationale: "Three.js r187 deprecated THREE.Clock; AmbientSphere uses THREE.Timer inside useFrame with delta clamping.",
  },
  {
    decision: "Lazy WebGL + Off-Screen Pause",
    rationale: "Dynamic import keeps initial JS lean, while IntersectionObserver halts GPU work when scrolled away.",
  },
  {
    decision: "Print CSS Resume Export",
    rationale: "Instead of linking an unverified external PDF URL, @media print strips chrome and formats a clean resume sheet.",
  },
  {
    decision: "Zero-Placeholder Data Contract",
    rationale: "Every count, commit metric, and pipeline stage traces directly to src/data/profile.ts.",
  },
];

export default function ArchitecturePage() {
  const [fps, setFps] = useState(60);
  const [fpsHistory, setFpsHistory] = useState<number[]>(() => Array(20).fill(60));
  const [viewport, setViewport] = useState("—");
  const [dpr, setDpr] = useState(1);
  const [selectedLayer, setSelectedLayer] = useState<LayerId>("webgl");
  const [probeState, setProbeState] = useState<{
    status: string;
    latencyMs: number | null;
    bytes: number | null;
  }>({ status: "Idle", latencyMs: null, bytes: null });

  useEffect(() => {
    const syncViewport = () => {
      setViewport(`${window.innerWidth} × ${window.innerHeight}`);
      setDpr(Number((window.devicePixelRatio || 1).toFixed(2)));
    };

    const initRaf = requestAnimationFrame(syncViewport);
    window.addEventListener("resize", syncViewport);

    let frames = 0;
    let last = performance.now();
    let raf = 0;
    const loop = (now: number) => {
      frames++;
      if (now - last >= 500) {
        const measured = Math.min(120, Math.round((frames * 1000) / (now - last)));
        setFps(measured);
        setFpsHistory((prev) => [...prev.slice(-19), measured]);
        frames = 0;
        last = now;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(initRaf);
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", syncViewport);
    };
  }, []);

  const probeApi = async () => {
    const t0 = performance.now();
    setProbeState({ status: "Fetching...", latencyMs: null, bytes: null });
    try {
      const res = await fetch("/api/profile");
      const text = await res.text();
      const dt = Math.round(performance.now() - t0);
      setProbeState({
        status: `${res.status} ${res.ok ? "OK" : "ERR"}`,
        latencyMs: dt,
        bytes: new Blob([text]).size,
      });
    } catch {
      setProbeState({ status: "Network Error", latencyMs: null, bytes: null });
    }
  };

  const activeLayer = ARCH_LAYERS.find((l) => l.id === selectedLayer) ?? ARCH_LAYERS[0];
  const frameMs = fps > 0 ? (1000 / fps).toFixed(1) : "—";
  const widthNum = Number(viewport.split(" × ")[0]) || 0;
  const breakpointLabel = widthNum === 0 ? "—" : widthNum < 640 ? "Mobile" : widthNum < 1024 ? "Tablet" : "Desktop";
  const vertexBudget = widthNum > 0 && widthNum < 640 ? 320 : 640;

  // Build SVG polyline points for FPS sparkline
  const sparkPoints = fpsHistory
    .map((val, i) => {
      const x = (i / Math.max(1, fpsHistory.length - 1)) * 120;
      const clamped = Math.max(20, Math.min(120, val));
      const y = 32 - ((clamped - 20) / 100) * 28;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] bg-subtle-grid">
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[#060913]/88 backdrop-blur-md">
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-3.5 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[14px] text-[#94a3b8] hover:text-[var(--gold)]"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Workbench
          </Link>
          <div className="flex items-center gap-4 font-mono-label text-[12px]">
            <Link href="/lab" className="text-[#94a3b8] hover:text-[var(--gold)]">
              /lab
            </Link>
            <span className="text-[var(--gold)]">Architecture &amp; Telemetry</span>
          </div>
        </div>
      </header>

      <main className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-10 space-y-10">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="font-mono-label text-[11px] text-[var(--gold)]">
              SYSTEM ARCHITECTURE &amp; LIVE RUNTIME
            </div>
            <h1 className="text-[clamp(1.9rem,4vw,3rem)] font-bold mt-1">
              Engineering &amp; Runtime Telemetry
            </h1>
            <p className="text-[15px] text-[#94a3b8] mt-1.5 max-w-[65ch]">
              Live browser frame-budget telemetry, Next.js 16 route topology, and the architectural constraints behind this site.
            </p>
          </div>
          <button
            type="button"
            onClick={probeApi}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--gold)] text-[#060913] font-semibold text-[13px] cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" /> Probe /api/profile
          </button>
        </div>

        {/* Row 1: 4 Honest KPI Cards with Baselines & Visual Encodings */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="surface-card p-5 rounded-xl flex items-end justify-between gap-3">
            <div>
              <div className="font-mono-label text-[11px] text-[#94a3b8]">FRAME RATE · TARGET 60</div>
              <div className="text-[28px] font-bold text-[var(--gold)] mt-1 tabular-nums">
                {fps} <span className="text-[13px] font-normal text-[#94a3b8]">FPS</span>
              </div>
              <div className="font-mono-label text-[11px] text-[#cbd5e1] mt-1">
                {frameMs} ms / frame · budget 16.7 ms
              </div>
            </div>
            <svg width="120" height="36" viewBox="0 0 120 36" className="shrink-0" aria-hidden="true">
              <line x1="0" y1="20.8" x2="120" y2="20.8" stroke="rgba(148,163,184,0.25)" strokeDasharray="3 3" />
              <polyline fill="none" stroke="var(--gold)" strokeWidth="1.8" points={sparkPoints} />
            </svg>
          </div>

          <div className="surface-card p-5 rounded-xl">
            <div className="font-mono-label text-[11px] text-[#94a3b8]">VIEWPORT &amp; DPR</div>
            <div className="text-[28px] font-bold text-[#f8fafc] mt-1 tabular-nums">
              {viewport}
            </div>
            <div className="font-mono-label text-[11px] text-[#cbd5e1] mt-1">
              {breakpointLabel} · {dpr}x devicePixelRatio
            </div>
          </div>

          <div className="surface-card p-5 rounded-xl">
            <div className="font-mono-label text-[11px] text-[#94a3b8]">WEBGL VERTEX BUDGET</div>
            <div className="text-[28px] font-bold text-[var(--gold)] mt-1 tabular-nums">
              {vertexBudget} <span className="text-[13px] font-normal text-[#94a3b8]">nodes</span>
            </div>
            <div className="font-mono-label text-[11px] text-[#cbd5e1] mt-1">
              THREE.Timer · off-screen paused
            </div>
          </div>

          <div className="surface-card p-5 rounded-xl">
            <div className="font-mono-label text-[11px] text-[#94a3b8]">DATA &amp; ROUTE INVENTORY</div>
            <div className="text-[28px] font-bold text-[#f8fafc] mt-1 tabular-nums">
              {PROJECTS.length} <span className="text-[13px] font-normal text-[#94a3b8]">systems</span>
            </div>
            <div className="font-mono-label text-[11px] text-[#cbd5e1] mt-1">
              {TIMELINE.length} milestones · {STACK_GROUPS.length} stack groups
            </div>
          </div>
        </div>

        {/* Live API Probe Result Banner (only shown when triggered or showing status) */}
        {probeState.status !== "Idle" && (
          <div className="surface-card px-5 py-3.5 rounded-xl flex flex-wrap items-center justify-between gap-4 font-mono-label text-[12px]">
            <div className="flex items-center gap-2 text-[#cbd5e1]">
              <Activity className="w-4 h-4 text-[var(--gold)]" />
              <span>GET /api/profile</span>
            </div>
            <div className="flex items-center gap-6 tabular-nums">
              <span>
                Status: <strong className="text-[var(--gold)]">{probeState.status}</strong>
              </span>
              {probeState.latencyMs !== null && (
                <span>
                  Latency: <strong className="text-[#f8fafc]">{probeState.latencyMs} ms</strong>
                </span>
              )}
              {probeState.bytes !== null && (
                <span>
                  Payload: <strong className="text-[#f8fafc]">{(probeState.bytes / 1024).toFixed(1)} KB</strong>
                </span>
              )}
            </div>
          </div>
        )}

        {/* Row 2: Interactive System Architecture Map (Birdview) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-2.5">
            <div className="font-mono-label text-[11px] text-[#94a3b8] mb-3">
              INTERACTIVE MODULE TOPOLOGY (SELECT LAYER)
            </div>
            {ARCH_LAYERS.map((layer) => {
              const active = layer.id === selectedLayer;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setSelectedLayer(layer.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                    active
                      ? "surface-card border-[var(--gold)] bg-[#0b1221]"
                      : "bg-[#060913]/80 border-[var(--border)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-label text-[12px] font-semibold text-[var(--gold)]">
                      {layer.name}
                    </span>
                    <span className="font-mono-label text-[11px] text-[#94a3b8]">
                      {layer.files.length} files
                    </span>
                  </div>
                  <p className="text-[13px] text-[#cbd5e1] mt-1 line-clamp-2">{layer.role}</p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 surface-card p-6 rounded-2xl space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border)]">
              <div>
                <div className="font-mono-label text-[11px] text-[var(--gold)]">LAYER INSPECTOR</div>
                <h2 className="text-[22px] font-bold mt-0.5">{activeLayer.name}</h2>
              </div>
              <span className="font-mono-label text-[11px] px-2.5 py-1 rounded-full bg-[#060913] border border-[var(--border)] text-[#cbd5e1]">
                {activeLayer.dependsOn}
              </span>
            </div>

            <p className="text-[14px] text-[#cbd5e1] leading-relaxed">{activeLayer.role}</p>

            <div>
              <div className="font-mono-label text-[11px] text-[#94a3b8] mb-2">SOURCE MODULES</div>
              <div className="flex flex-wrap gap-2">
                {activeLayer.files.map((file) => (
                  <code
                    key={file}
                    className="font-mono-label text-[12px] px-2.5 py-1 rounded-md bg-[#060913] border border-[var(--border)] text-[var(--gold)]"
                  >
                    {file}
                  </code>
                ))}
              </div>
            </div>

            <div>
              <div className="font-mono-label text-[11px] text-[#94a3b8] mb-2">
                ARCHITECTURAL CONSTRAINTS &amp; INVARIANTS
              </div>
              <ul className="space-y-2">
                {activeLayer.constraints.map((c) => (
                  <li
                    key={c}
                    className="text-[13px] text-[#cbd5e1] p-3 rounded-lg bg-[#060913]/80 border border-[var(--border)]"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Row 3: Route Matrix & Architectural Decisions */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 surface-card p-6 rounded-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="font-mono-label text-[11px] text-[var(--gold)] inline-flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" /> NEXT.JS 16 ROUTE MATRIX
              </div>
              <span className="font-mono-label text-[11px] text-[#94a3b8]">Turbopack</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[13px]">
                <thead>
                  <tr className="border-b border-[var(--border)] font-mono-label text-[11px] text-[#94a3b8]">
                    <th className="py-2 pr-4">Route</th>
                    <th className="py-2 pr-4">Rendering</th>
                    <th className="py-2">Responsibility</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {ROUTE_MATRIX.map((r) => (
                    <tr key={r.route}>
                      <td className="py-2.5 pr-4 font-mono-label text-[12px] text-[var(--gold)] whitespace-nowrap">
                        {r.route}
                      </td>
                      <td className="py-2.5 pr-4 font-mono-label text-[11px] text-[#cbd5e1] whitespace-nowrap">
                        {r.mode}
                      </td>
                      <td className="py-2.5 text-[#94a3b8]">{r.purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5 surface-card p-6 rounded-2xl space-y-4">
            <div className="font-mono-label text-[11px] text-[var(--gold)] inline-flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" /> ARCHITECTURAL DECISIONS
            </div>
            <div className="space-y-3">
              {ADRS.map((adr) => (
                <div
                  key={adr.decision}
                  className="p-3.5 rounded-xl bg-[#060913]/80 border border-[var(--border)] space-y-1"
                >
                  <div className="text-[14px] font-semibold text-[#f8fafc]">{adr.decision}</div>
                  <p className="text-[12.5px] text-[#94a3b8] leading-relaxed">{adr.rationale}</p>
                </div>
              ))}
            </div>
            <div className="pt-2 flex flex-wrap gap-3 font-mono-label text-[11px] text-[#94a3b8]">
              <span className="inline-flex items-center gap-1">
                <Cpu className="w-3.5 h-3.5 text-[var(--gold)]" /> React 19.3
              </span>
              <span className="inline-flex items-center gap-1">
                <Database className="w-3.5 h-3.5 text-[var(--gold)]" /> Typed Static Data
              </span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
