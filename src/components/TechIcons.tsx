import React from "react";

export function GitHubLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} fill-current`} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.73.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function LinkedInLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} fill-current`} aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </svg>
  );
}

export function HuggingFaceLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#FFD21E" />
      <circle cx="8.8" cy="10" r="1.3" fill="#0A0F17" />
      <circle cx="15.2" cy="10" r="1.3" fill="#0A0F17" />
      <path
        d="M8.2 13.8c1 1.7 2.4 2.4 3.8 2.4s2.8-.7 3.8-2.4"
        fill="none"
        stroke="#0A0F17"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TechBadgeLogo({ name }: { name: string }) {
  const lower = name.toLowerCase();
  let color = "#3ee6b0";
  let glyph = "◆";

  if (lower.includes("python")) {
    color = "#3776AB";
    glyph = "PY";
  } else if (lower.includes("typescript")) {
    color = "#3178C6";
    glyph = "TS";
  } else if (lower.includes("next")) {
    color = "#eef3f8";
    glyph = "NX";
  } else if (lower.includes("react")) {
    color = "#61DAFB";
    glyph = "RC";
  } else if (lower.includes("fastapi")) {
    color = "#009688";
    glyph = "FA";
  } else if (lower.includes("pytorch")) {
    color = "#EE4C2C";
    glyph = "PT";
  } else if (lower.includes("postgres") || lower.includes("pgvector")) {
    color = "#336791";
    glyph = "DB";
  } else if (lower.includes("docker")) {
    color = "#2496ED";
    glyph = "DK";
  } else if (lower.includes("three")) {
    color = "#3ee6b0";
    glyph = "3D";
  } else if (lower.includes("hugging") || lower.includes("deberta") || lower.includes("transformers")) {
    color = "#FFD21E";
    glyph = "HF";
  } else if (lower.includes("vercel")) {
    color = "#eef3f8";
    glyph = "VC";
  } else if (lower.includes("redis")) {
    color = "#DC382D";
    glyph = "RD";
  } else if (lower.includes("supabase")) {
    color = "#3ECF8E";
    glyph = "SB";
  }

  return (
    <span
      className="inline-flex items-center justify-center w-4 h-4 rounded text-[9px] font-bold shrink-0"
      style={{ color }}
      aria-hidden="true"
    >
      {glyph}
    </span>
  );
}
