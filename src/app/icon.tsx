import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#0A0A0A",
        borderRadius: "8px",
        border: "1.5px solid #3B6FE0",
        color: "#F5F5F5",
        fontSize: "18px",
        fontFamily: "Georgia, serif",
        fontStyle: "italic",
      }}
    >
      U
    </div>,
    {
      ...size,
    }
  );
}
