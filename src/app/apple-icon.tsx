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
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(145deg, #22262a 0%, #1a1c1e 55%, #15171a 100%)",
          borderRadius: 36,
          border: "3px solid #1f7a8c",
        }}
      >
        <svg width="124" height="124" viewBox="0 0 40 40" fill="none">
          <path
            d="M13.25 11.25v17.5"
            stroke="#f4f5f7"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M13.25 11.25h5.1c4.85 0 8.15 3.35 8.15 8.75s-3.3 8.75-8.15 8.75h-5.1"
            stroke="#f4f5f7"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M27.4 14.1c-.2-1.85-1.7-3.05-3.95-3.05-2.45 0-3.95 1.2-3.95 3.05 0 1.75 1.2 2.6 3.55 3.2l2.05.55c2.85.75 4.45 2.05 4.45 4.55 0 2.95-2.5 4.85-5.95 4.85-3.15 0-5.35-1.55-5.85-4.05"
            stroke="#d9e4ea"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="29.35" cy="28.15" r="1.7" fill="#2b9aad" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
