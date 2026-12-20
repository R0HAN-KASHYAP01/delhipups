import { ImageResponse } from "next/og";

export const alt = "Breedwise | Discover Dog & Cat Breeds";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Generated image shown when a page of the site is shared
// (WhatsApp, Facebook, X, LinkedIn, Slack and so on)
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
          background: "#fbf7f0",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 44,
            fontWeight: 700,
            color: "#c9532a",
          }}
        >
          Breedwise
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 84,
              fontWeight: 700,
              lineHeight: 1.05,
              color: "#1f2933",
            }}
          >
            Discover dog and cat breeds
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 24,
              fontSize: 34,
              color: "#5f6c7b",
            }}
          >
            Compare temperaments, care needs and more, all in one place.
          </div>
        </div>

        <div style={{ display: "flex", gap: 16 }}>
          <div
            style={{
              display: "flex",
              padding: "12px 28px",
              borderRadius: 999,
              background: "#c9532a",
              color: "#ffffff",
              fontSize: 28,
            }}
          >
            Dogs
          </div>
          <div
            style={{
              display: "flex",
              padding: "12px 28px",
              borderRadius: 999,
              background: "#e4ece3",
              color: "#4a6850",
              fontSize: 28,
            }}
          >
            Cats
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}