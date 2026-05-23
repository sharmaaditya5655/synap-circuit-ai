import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "32px",
          height: "32px",
          background: "#0f2a4a",
          color: "#7dd3fc",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "12px",
          fontWeight: 900,
          borderRadius: "8px",
        }}
      >
        SC
      </div>
    ),
    {
      ...size,
    }
  );
}