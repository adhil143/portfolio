import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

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
          padding: "64px 72px",
          background:
            "radial-gradient(circle at 80% 20%, #235347 0%, #0B2B26 42%, #051F20 100%)",
          color: "#DAF1DE",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "12px",
              border: "1px solid rgba(142, 182, 155, 0.5)",
              background: "#163832",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "22px",
              fontWeight: 700,
              color: "#DAF1DE",
            }}
          >
            A
          </div>
          <span
            style={{
              fontSize: "22px",
              color: "#8EB69B",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Adhil — Engineering Portfolio
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#DAF1DE",
            }}
          >
            <span>Building Intelligent Systems.</span>
            <span>Engineering What&apos;s Next.</span>
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#8EB69B",
              maxWidth: "860px",
              lineHeight: 1.4,
            }}
          >
            AI/ML Engineer · Software Developer · Full-Stack Developer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(142, 182, 155, 0.25)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#8EB69B",
          }}
        >
          <span>Generative AI · RAG · Machine Learning · Next.js</span>
          <span style={{ color: "#DAF1DE" }}>github.com/adhil143</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

