import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: 95, background: "#101011", color: "#fbf4ee" }}>
      <div style={{ color: "#f0aa83", fontSize: 26, letterSpacing: 6, textTransform: "uppercase" }}>{profile.role}</div>
      <div style={{ fontSize: 133, lineHeight: 1.08, letterSpacing: "-9px", fontWeight: 700, marginTop: 22 }}>{profile.name}</div>
      <div style={{ width: 78, height: 3, marginTop: 46, background: "#f0aa83" }} />
    </div>,
    size,
  );
}
