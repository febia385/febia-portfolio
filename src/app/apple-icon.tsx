import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg, #080d19, #172344)",
        }}
      >
        <svg
          width="160"
          height="160"
          viewBox="0 0 128 128"
        >
          <defs>
            <linearGradient
              id="shieldGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop
                offset="0%"
                stopColor="#38bdf8"
              />

              <stop
                offset="100%"
                stopColor="#a78bfa"
              />
            </linearGradient>
          </defs>

          <path
            d="M64 13 L108 30 V63 C108 87 88 105 64 117 C40 105 20 87 20 63 V30 Z"
            fill="#162238"
            stroke="url(#shieldGradient)"
            strokeWidth="5"
            strokeLinejoin="round"
          />

          <path
            d="M53 86 L61 94 L77 78"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div
          style={{
            display: "flex",
            position: "absolute",
            top: 51,
            left: 0,
            width: 180,
            justifyContent: "center",
            fontSize: 52,
            fontWeight: 700,
            color: "#f8fafc",
          }}
        >
          FT
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}