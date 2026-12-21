import { ImageResponse } from "next/og";

export const alt = "DelhiPups | Discover Dog & Cat Breeds";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Generated image shown when a page of the site is shared
// (WhatsApp, Facebook, X, LinkedIn, Slack and so on)
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#fbf7f0",
          padding: "72px",
        }}
      >
        {/* Dog silhouette behind the text */}
        <svg
          width="520"
          height="520"
          viewBox="0 0 64 64"
          style={{ position: "absolute", right: 40, top: 60 }}
        >
          <g fill="#c9532a" fillOpacity="0.14">
            <path d="M14 14C6 14 3 28 6 40c2 6 9 6 12-2l2-18z" />
            <path d="M50 14c8 0 11 14 8 26-2 6-9 6-12-2l-2-18z" />
            <path d="M32 10C20 10 15 19 15 30c0 6 2 10 5 13 2 5 6 11 12 11s10-6 12-11c3-3 5-7 5-13 0-11-5-20-17-20z" />
          </g>
        </svg>

        <div
          style={{
            display: "flex",
            fontSize: 52,
            fontWeight: 700,
            color: "#1f2933",
          }}
        >
          Delhi
          <span style={{ color: "#c9532a" }}>Pups</span>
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