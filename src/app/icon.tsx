import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 12,
        background: "#060A14",
        color: "#64FFDA",
        fontSize: 30,
        fontFamily: "monospace",
        border: "2px solid #64FFDA",
      }}>DO</div>
    ),
    { ...size }
  );
}
