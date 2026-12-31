import { ImageResponse } from "next/og";

export const alt = "Emmanuel Turanus SANTOS — Portfolio";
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
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0b0d12",
          color: "#f3eee4",
          padding: 72,
        }}
      >
        <div
          style={{
            display: "flex",
            color: "#e0a24a",
            fontSize: 24,
            letterSpacing: 6,
            textTransform: "uppercase",
          }}
        >
          Web · Mobile · Data · IA
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 72, lineHeight: 1.05 }}>
            Emmanuel Turanus SANTOS
          </div>
          <div style={{ marginTop: 18, fontSize: 32, color: "#b7b1a6" }}>
            Développeur freelance · Data science & IA
          </div>
        </div>
        <div style={{ display: "flex", color: "#8fbfa8", fontSize: 24 }}>
          Freelance · IFRI · Bénin
        </div>
      </div>
    ),
    { ...size },
  );
}
