import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#060913",
          borderRadius: "36px",
          border: "6px solid #38bdf8",
          color: "#f8fafc",
          fontSize: 78,
          fontWeight: 800,
          letterSpacing: "-0.04em",
          fontFamily: "sans-serif",
          backgroundImage:
            "radial-gradient(circle at 75% 25%, rgba(56, 189, 248, 0.28), transparent 55%)",
        }}
      >
        SC
      </div>
    ),
    { ...size }
  );
}
