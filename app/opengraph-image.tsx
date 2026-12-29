import { ImageResponse } from "next/og";
import { PROFILE } from "@/lib/profile";

export const alt = `${PROFILE.name} — ${PROFILE.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The card shown when the site's link is shared. */
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#5a9be0" }}>
        <div style={{ width: 1040, display: "flex", flexDirection: "column", background: "#fdf8ec", border: "4px solid #20242b", boxShadow: "14px 14px 0 rgba(0,0,0,0.35)" }}>
          <div style={{ display: "flex", background: "#0b2f8a", color: "white", padding: "16px 32px", fontSize: 28 }}>SHALLY OS 1.0</div>
          <div style={{ display: "flex", flexDirection: "column", padding: "56px 64px", color: "#20242b" }}>
            <div style={{ fontSize: 92, fontWeight: 700 }}>{PROFILE.name}</div>
            <div style={{ fontSize: 40, marginTop: 8 }}>{PROFILE.role}</div>
            <div style={{ fontSize: 30, marginTop: 40, color: "#57606e" }}>Product case studies · PRDs · Product × Data × AI</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
