import { ImageResponse } from "next/og";
import { logoMark } from "@/lib/logoMark";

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
          alignItems: "center",
          justifyContent: "center",
          background: "#f7f6f2",
        }}
      >
        <svg width="148" height="148" viewBox={logoMark.viewBox} fill="none">
          <path fill={logoMark.fill} fillRule="evenodd" d={logoMark.path} />
        </svg>
      </div>
    ),
    { ...size },
  );
}
