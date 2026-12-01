import { ImageResponse } from "next/og";

export const alt = "Alejandro Díaz Oliva — Desarrollador Web";
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "90px",
          backgroundColor: "#04060b",
          backgroundImage:
            "radial-gradient(circle at 15% 15%, rgba(34,211,238,0.25), transparent 45%), radial-gradient(circle at 85% 85%, rgba(99,102,241,0.25), transparent 45%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            color: "#22d3ee",
            fontSize: 26,
            fontWeight: 600,
            letterSpacing: 6,
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              background: "#22d3ee",
            }}
          />
          Disponible para trabajar
        </div>

        <div
          style={{
            marginTop: 36,
            fontSize: 92,
            fontWeight: 700,
            color: "#f1f5f9",
            lineHeight: 1.05,
          }}
        >
          Alejandro Díaz Oliva
        </div>

        <div
          style={{
            marginTop: 20,
            fontSize: 40,
            fontWeight: 500,
            color: "#94a3b8",
          }}
        >
          Desarrollador Web Junior · React · Next.js · TypeScript
        </div>
      </div>
    ),
    { ...size }
  );
}
