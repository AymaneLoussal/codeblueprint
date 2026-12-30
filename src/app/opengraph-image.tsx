import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "CodeBlueprint, cours sur les Design Patterns";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 90,
        background: "#0b1a30",
        color: "#e6eefa",
      }}
    >
      <div style={{ fontSize: 96 }}>CodeBlueprint</div>
      <div style={{ marginTop: 24, fontSize: 44, color: "#8db8ff" }}>
        Les Design Patterns avec TypeScript
      </div>
    </div>,
    size,
  );
}
