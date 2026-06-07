import { ImageResponse } from "next/og";
import { site } from "@/data/site";

// Generates the social share card at /opengraph-image.
// Rendered at build/request time by Next, no external image asset needed.
export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          backgroundColor: "#0b0f1a",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            color: "#4ade80",
            fontSize: 28,
            fontWeight: 600,
            letterSpacing: "0.05em",
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: "9999px",
              backgroundColor: "#4ade80",
            }}
          />
          Backend & Full-Stack Engineer
        </div>

        <div
          style={{
            marginTop: 32,
            color: "#f1f5f9",
            fontSize: 84,
            fontWeight: 800,
            letterSpacing: "-0.03em",
          }}
        >
          {site.name}
        </div>

        <div
          style={{
            marginTop: 24,
            color: "#94a3b8",
            fontSize: 36,
            fontWeight: 400,
            maxWidth: 900,
            lineHeight: 1.3,
          }}
        >
          I ship production systems solo, end to end. Backend serving millions of
          daily users across 190+ countries.
        </div>
      </div>
    ),
    { ...size },
  );
}
