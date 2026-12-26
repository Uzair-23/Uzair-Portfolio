import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = profile.siteTitle;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#0A0A0A",
        color: "#F5F5F5",
        padding: "64px 72px",
        fontFamily: "system-ui, sans-serif",
        border: "1px solid #262626",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          border: "1px solid #262626",
          backgroundColor: "#141414",
          borderRadius: "9999px",
          padding: "8px 18px",
          alignSelf: "flex-start",
          fontSize: "20px",
          color: "#F5F5F5",
        }}
      >
        <span
          style={{
            width: "10px",
            height: "10px",
            borderRadius: "9999px",
            backgroundColor: "#22C55E",
          }}
        />
        <span>{profile.availability}</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <div
          style={{
            fontSize: "76px",
            fontStyle: "italic",
            fontFamily: "Georgia, serif",
            lineHeight: 1.05,
          }}
        >
          {profile.name}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: "34px",
            color: "#9A9A9A",
          }}
        >
          <span>{profile.rolePrefix}</span>
          <span
            style={{
              border: "2px solid #3B6FE0",
              backgroundColor: "rgba(59, 111, 224, 0.14)",
              color: "#F5F5F5",
              padding: "4px 16px",
            }}
          >
            {profile.primaryRole}
          </span>
          <span>{profile.roleConnector}</span>
          <span style={{ color: "#F5F5F5", fontWeight: 600 }}>
            {profile.secondaryRole}
          </span>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: "22px",
          color: "#9A9A9A",
          borderTop: "1px solid #262626",
          paddingTop: "24px",
        }}
      >
        <span>Python · TypeScript · FastAPI · LangGraph · Docker · AWS</span>
        <span>{profile.email}</span>
      </div>
    </div>,
    {
      ...size,
    }
  );
}
