import { ImageResponse } from "next/og";
import { ALL_LESSONS } from "@/data/lessons";
import { COURSES } from "@/data/courses";
import { ALL_PROBLEMS } from "@/data/problems";

export const alt = "LearnCS — Interactive Computer Science, Systems & AI-Era Security";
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
          padding: "64px 72px",
          backgroundColor: "#0b1120",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(16,185,129,0.28), rgba(11,17,32,0) 45%), radial-gradient(circle at 10% 90%, rgba(56,189,248,0.2), rgba(11,17,32,0) 40%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "linear-gradient(135deg, #10b981, #0d9488)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            CS
          </div>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 800, letterSpacing: -1 }}>
            <span>Learn</span>
            <span style={{ color: "#34d399" }}>CS</span>
          </div>
          <div
            style={{
              marginLeft: "auto",
              padding: "10px 20px",
              borderRadius: 999,
              border: "1px solid rgba(148,163,184,0.35)",
              fontSize: 20,
              color: "#cbd5e1",
            }}
          >
            বাংলা + English
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 66,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: -2,
            }}
          >
            <span>Interactive Computer Science,</span>
            <span>Systems &amp; AI-Era Security</span>
          </div>
          <div style={{ fontSize: 26, color: "#cbd5e1", lineHeight: 1.4 }}>
            Visual deep-dives, 42 interactive visualizers, practice arena, and production labs.
          </div>
        </div>

        <div style={{ display: "flex", gap: 18 }}>
          {[
            `${COURSES.length} Courses`,
            `${ALL_LESSONS.length} Deep Lessons`,
            `${ALL_PROBLEMS.length} Arena Problems`,
            "C · Rust · C# · OS · Security",
          ].map((label) => (
            <div
              key={label}
              style={{
                padding: "12px 22px",
                borderRadius: 14,
                background: "rgba(30,41,59,0.85)",
                border: "1px solid rgba(148,163,184,0.25)",
                fontSize: 22,
                fontWeight: 600,
                color: "#e2e8f0",
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
