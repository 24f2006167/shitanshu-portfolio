import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/profile";

export const alt = `${PROFILE.name} — ${PROFILE.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: "#0e0408",
          color: "#faf5ee",
          fontFamily: "sans-serif",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(212, 175, 55, 0.28), transparent 48%), radial-gradient(circle at 20% 80%, rgba(127, 29, 58, 0.45), transparent 50%)",
        }}
      >
        <div style={{ display: "flex", fontSize: 20, color: "#f5d06f", letterSpacing: "0.06em" }}>
          {`@${PROFILE.handle} · IIT MADRAS BS DATA SCIENCE`}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: "-0.03em" }}>
            {PROFILE.name}
          </div>
          <div style={{ fontSize: 34, color: "#d4af37" }}>{PROFILE.role}</div>
          <div style={{ fontSize: 22, color: "#c2aab2", maxWidth: "860px" }}>
            {PROFILE.subhead}
          </div>
        </div>
        <div style={{ display: "flex", gap: "40px", fontSize: 20, color: "#e2d5d0" }}>
          <span>30 Repos</span>
          <span>252 Commits (2026)</span>
          <span style={{ color: "#f5d06f" }}>DeBERTa-v3 MAP@3: 1.0000</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
