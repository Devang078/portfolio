import { ImageResponse } from "next/og";
import { logoMark } from "@/lib/logoMark";

export const alt = "Devang Sharma — Full Stack Developer";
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
          padding: 72,
          background:
            "linear-gradient(145deg, #e8eef2 0%, #f4f5f7 45%, #d9e4ea 100%)",
          color: "#1a1c1e",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <svg width="78" height="78" viewBox={logoMark.viewBox} fill="none">
            <path fill={logoMark.fill} fillRule="evenodd" d={logoMark.path} />
          </svg>
          <div
            style={{
              fontSize: 22,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#1f7a8c",
              fontWeight: 600,
            }}
          >
            Full Stack Developer
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 750,
              letterSpacing: -2,
              lineHeight: 1.05,
            }}
          >
            Devang Sharma
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#2c3238",
              maxWidth: 820,
              lineHeight: 1.35,
            }}
          >
            Scalable full-stack apps and enterprise AI — Java, Spring Boot, React, and RAG.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
