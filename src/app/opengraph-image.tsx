import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#05060a",
          color: "#eceef5",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -120,
            top: -60,
            width: 720,
            height: 720,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(59,225,255,0.55) 0%, rgba(47,107,255,0.35) 30%, rgba(124,92,255,0.18) 55%, rgba(5,6,10,0) 72%)",
            display: "flex",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 24, letterSpacing: 6, color: "#9097ab" }}>
          <div style={{ width: 12, height: 12, borderRadius: 9999, background: "#3be1ff", display: "flex" }} />
          {profile.title.toUpperCase()} · {profile.location.toUpperCase()}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 132, fontWeight: 700, letterSpacing: -6, lineHeight: 0.95, display: "flex" }}>Mohamed</div>
          <div
            style={{
              fontSize: 132,
              fontWeight: 700,
              letterSpacing: -6,
              lineHeight: 0.95,
              backgroundImage: "linear-gradient(90deg, #3be1ff, #8fb8ff, #7c5cff)",
              backgroundClip: "text",
              color: "transparent",
              display: "flex",
            }}
          >
            Imran
          </div>
          <div style={{ marginTop: 32, fontSize: 32, color: "#9097ab", display: "flex" }}>{profile.roles.join("  ·  ")}</div>
        </div>
      </div>
    ),
    size,
  );
}
