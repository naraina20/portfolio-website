import { ImageResponse } from "next/og";

export const alt =
  "Narayan Dewasi | AI Systems & Backend Engineer — bodhixtech.in";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FAF7F2",
          padding: "64px 72px",
          borderTop: "12px solid #B45309",
          fontFamily: "sans-serif",
          color: "#1C1917",
        }}
      >
        {/* Top Row: Brand Badge & Domain */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "9999px",
                backgroundColor: "#1C1917",
                color: "#FAF7F2",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 800,
              }}
            >
              ND
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "28px",
                  fontWeight: 800,
                  color: "#1C1917",
                  letterSpacing: "-0.02em",
                }}
              >
                Narayan Dewasi
              </span>
              <span style={{ fontSize: "18px", color: "#78716C", fontWeight: 600 }}>
                BodhiXTech &bull; Pune, India
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 22px",
              borderRadius: "9999px",
              backgroundColor: "#FEF3C7",
              border: "2px solid #FCD34D",
              color: "#92400E",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            bodhixtech.in
          </div>
        </div>

        {/* Center Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "1000px",
          }}
        >
          <div
            style={{
              fontSize: "62px",
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#1C1917",
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            AI Systems, Backend &amp; Full Stack Engineer
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              color: "#57534E",
              fontWeight: 500,
            }}
          >
            3+ years building high-throughput Django &amp; FastAPI APIs, Next.js webapps,
            production RAG pipelines &amp; stateful LangGraph multi-agent workflows.
          </div>
        </div>

        {/* Bottom Row: Core Skill Chips */}
        <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
          {["Python", "Django", "FastAPI", "LangGraph", "RAG", "Next.js", "Node.js", "AWS"].map(
            (skill) => (
              <div
                key={skill}
                style={{
                  display: "flex",
                  padding: "10px 20px",
                  borderRadius: "12px",
                  backgroundColor: "#FFFFFF",
                  border: "2px solid #E8E2D5",
                  fontSize: "20px",
                  fontWeight: 700,
                  color: "#1C1917",
                }}
              >
                {skill}
              </div>
            )
          )}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
