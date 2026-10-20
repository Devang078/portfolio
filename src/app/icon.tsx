import { ImageResponse } from "next/og";
import { logoMark } from "@/lib/logoMark";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f7f6f2",
          borderRadius: 6,
        }}
      >
        <svg width="28" height="28" viewBox={logoMark.viewBox} fill="none">
          <path fill={logoMark.fill} fillRule="evenodd" d={logoMark.path} />
        </svg>
      </div>
    ),
    { ...size },
  );
}
