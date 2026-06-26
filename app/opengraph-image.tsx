import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
// Render on-demand. Avoids a build-time prerender bug in @vercel/og when the
// local project path contains a space; on Vercel it generates per request.
export const dynamic = "force-dynamic";

const nodes = [
  { label: "TRIGGER", color: "#22C55E" },
  { label: "HTTP", color: "#38BDF8" },
  { label: "CODE", color: "#F59E0B" },
  { label: "GMAIL", color: "#FB7185" },
];

export default function Og() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background: "#0F172A",
          backgroundImage:
            "radial-gradient(900px 500px at 78% -8%, rgba(34,197,94,0.20), transparent 60%)",
          color: "#F8FAFC",
          fontFamily: "monospace",
        }}
      >
        {/* top: brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#22C55E",
              color: "#0B1120",
              fontSize: 34,
              fontWeight: 800,
            }}
          >
            ⚡
          </div>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 700, letterSpacing: -0.5 }}>
            {site.name}
          </div>
          <div style={{ display: "flex", fontSize: 22, color: "#64748B", marginLeft: 4 }}>
            / self-hosted n8n
          </div>
        </div>

        {/* middle: headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 68,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: -1.5,
            }}
          >
            <span style={{ display: "flex" }}>Six workflows that run my</span>
            <span style={{ display: "flex" }}>
              day&nbsp;<span style={{ color: "#4ADE80" }}>before I&apos;m awake.</span>
            </span>
          </div>

          <div style={{ display: "flex", gap: 14, marginTop: 8 }}>
            {nodes.map((n) => (
              <div
                key={n.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "10px 16px",
                  borderRadius: 12,
                  background: "#0E1729",
                  border: `1px solid ${n.color}66`,
                  fontSize: 20,
                  color: "#E2E8F0",
                }}
              >
                <div style={{ display: "flex", width: 12, height: 12, borderRadius: 99, background: n.color }} />
                {n.label}
              </div>
            ))}
          </div>
        </div>

        {/* bottom: identity */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <div style={{ display: "flex", fontSize: 26, fontWeight: 700 }}>{site.author.name}</div>
            <div style={{ display: "flex", fontSize: 20, color: "#94A3B8" }}>
              {site.author.title} · {site.author.location}
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 22, color: "#4ADE80" }}>charanreddy.dev</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
