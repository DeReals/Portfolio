import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "David Ogunbanjo — Full-Stack Engineer & Applied ML";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#060A14",
          color: "#E6EDF7",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ color: "#64FFDA", fontSize: 24, letterSpacing: 4 }}>
          OPEN TO SUMMER 2027 OPPORTUNITIES
        </div>
        <div style={{ fontSize: 82, fontWeight: 700, marginTop: 28 }}>David Ogunbanjo</div>
        <div style={{ fontSize: 42, marginTop: 18, color: "#64FFDA" }}>
          Full-stack products & applied ML systems
        </div>
      </div>
    ),
    { ...size }
  );
}
