import { ImageResponse } from "next/og";

export const alt =
  "Febia Thomas | Cybersecurity Professional Portfolio";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background:
            "linear-gradient(135deg, #080d19, #151e38)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        {/* Technical Grid Background */}
        <svg
          width="1200"
          height="630"
          viewBox="0 0 1200 630"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
          }}
        >
          {Array.from({ length: 31 }, (_, i) => (
            <line
              key={"vertical-" + i}
              x1={i * 40}
              y1="0"
              x2={i * 40}
              y2="630"
              stroke="#64748b"
              strokeOpacity="0.10"
              strokeWidth="1"
            />
          ))}

          {Array.from({ length: 17 }, (_, i) => (
            <line
              key={"horizontal-" + i}
              x1="0"
              y1={i * 40}
              x2="1200"
              y2={i * 40}
              stroke="#64748b"
              strokeOpacity="0.10"
              strokeWidth="1"
            />
          ))}
        </svg>

        {/* Purple Ambient Glow */}
        <div
          style={{
            display: "flex",
            position: "absolute",
            top: 0,
            right: -80,
            width: 700,
            height: 630,
            background:
              "radial-gradient(circle, rgba(124,58,237,0.23), transparent 70%)",
          }}
        />

        {/* Blue Ambient Glow */}
        <div
          style={{
            display: "flex",
            position: "absolute",
            top: -180,
            left: -150,
            width: 600,
            height: 600,
            background:
              "radial-gradient(circle, rgba(56,189,248,0.12), transparent 70%)",
          }}
        />

        {/* Outer Border */}
        <div
          style={{
            display: "flex",
            position: "absolute",
            top: 28,
            left: 28,
            right: 28,
            bottom: 28,
            border: "1px solid #334155",
            borderRadius: 20,
          }}
        />

        {/* Main Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            position: "absolute",
            top: 75,
            left: 72,
            width: 710,
          }}
        >
          {/* Section Label */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              marginBottom: 45,
            }}
          >
            <div
              style={{
                width: 48,
                height: 5,
                borderRadius: 5,
                background: "#38bdf8",
              }}
            />

            <div
              style={{
                display: "flex",
                fontSize: 21,
                fontWeight: 700,
                letterSpacing: 4,
                color: "#38bdf8",
              }}
            >
              CYBERSECURITY PORTFOLIO
            </div>
          </div>

          {/* Name */}
          <div
            style={{
              display: "flex",
              fontSize: 82,
              fontWeight: 700,
              letterSpacing: -3,
              lineHeight: 1.1,
              marginBottom: 22,
              color: "#f8fafc",
            }}
          >
            Febia Thomas
          </div>

          {/* Professional Title */}
          <div
            style={{
              display: "flex",
              fontSize: 30,
              fontWeight: 600,
              color: "#a78bfa",
              marginBottom: 24,
            }}
          >
            VAPT Tester | Cybersecurity Engineer
          </div>

          {/* Specialisations */}
          <div
            style={{
              display: "flex",
              fontSize: 24,
              color: "#cbd5e1",
              marginBottom: 45,
            }}
          >
            Web · API · Mobile · Automotive Security
          </div>

          {/* Certification Badges */}
          <div
            style={{
              display: "flex",
              gap: 16,
            }}
          >
            {["CEH", "CySA+", "MSc Distinction"].map(
              (item) => (
                <div
                  key={item}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "14px 25px",
                    borderRadius: 12,
                    border: "1px solid #334155",
                    background: "#17243a",
                    color: "#e2e8f0",
                    fontSize: 23,
                    fontWeight: 600,
                  }}
                >
                  {item}
                </div>
              )
            )}
          </div>
        </div>

        {/* Cybersecurity Shield */}
        <div
          style={{
            display: "flex",
            position: "absolute",
            top: 65,
            right: 45,
            width: 420,
            height: 440,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg
            width="420"
            height="440"
            viewBox="0 0 420 440"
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

              <linearGradient
                id="shieldFill"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop
                  offset="0%"
                  stopColor="#16253c"
                />

                <stop
                  offset="100%"
                  stopColor="#101827"
                />
              </linearGradient>
            </defs>

            {/* Outer Technical Ring */}
            <circle
              cx="210"
              cy="220"
              r="198"
              fill="none"
              stroke="#38bdf8"
              strokeOpacity="0.20"
              strokeWidth="2"
              strokeDasharray="8 12"
            />

            {/* Inner Technical Ring */}
            <circle
              cx="210"
              cy="220"
              r="170"
              fill="none"
              stroke="#8b5cf6"
              strokeOpacity="0.30"
              strokeWidth="2"
            />

            {/* Main Shield */}
            <path
              d="M210 65 L345 115 V220 C345 300 285 355 210 395 C135 355 75 300 75 220 V115 Z"
              fill="url(#shieldFill)"
              stroke="url(#shieldGradient)"
              strokeWidth="5"
              strokeLinejoin="round"
            />

            {/* Inner Shield Border */}
            <path
              d="M210 88 L325 130 V220 C325 285 275 335 210 370 C145 335 95 285 95 220 V130 Z"
              fill="none"
              stroke="#475569"
              strokeWidth="2"
              strokeLinejoin="round"
            />

            {/* Shield Checkmark */}
            <path
              d="M188 286 L204 302 L237 269"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Decorative Nodes */}
            <circle
              cx="210"
              cy="22"
              r="5"
              fill="#38bdf8"
            />

            <circle
              cx="408"
              cy="220"
              r="5"
              fill="#a78bfa"
            />

            <circle
              cx="12"
              cy="220"
              r="5"
              fill="#38bdf8"
            />
          </svg>

          {/* FT Monogram */}
          <div
            style={{
              display: "flex",
              position: "absolute",
              top: 150,
              left: 0,
              width: 420,
              justifyContent: "center",
              fontSize: 112,
              fontWeight: 700,
              letterSpacing: -6,
              color: "#f8fafc",
            }}
          >
            FT
          </div>
        </div>

        {/* Footer Divider */}
        <div
          style={{
            display: "flex",
            position: "absolute",
            bottom: 120,
            left: 72,
            right: 72,
            height: 1,
            background: "#334155",
          }}
        />

        {/* Footer */}
        <div
          style={{
            display: "flex",
            position: "absolute",
            bottom: 65,
            left: 72,
            right: 72,
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 15,
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 10,
                background: "#38bdf8",
              }}
            />

            <div
              style={{
                display: "flex",
                fontSize: 18,
                letterSpacing: 3,
                color: "#94a3b8",
              }}
            >
              SECURITY · RESEARCH · INNOVATION
            </div>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: 2,
              color: "#a78bfa",
            }}
          >
            FT / PORTFOLIO
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}