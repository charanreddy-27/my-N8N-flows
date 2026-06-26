import type { N8nNode, N8nWorkflow } from "@/lib/types";

const BOX_W = 168;
const BOX_H = 50;
const PAD = 34;

type Category = {
  key: string;
  label: string;
  color: string;
};

function categorize(type: string): Category {
  const t = type.toLowerCase();
  if (t.includes("trigger")) return { key: "trigger", label: "trigger", color: "#22C55E" };
  if (t.includes("webhook") && !t.includes("respond"))
    return { key: "webhook", label: "webhook", color: "#22C55E" };
  if (t.includes("respondtowebhook")) return { key: "respond", label: "respond", color: "#C084FC" };
  if (t.includes("httprequest")) return { key: "http", label: "http", color: "#38BDF8" };
  if (t.includes("code")) return { key: "code", label: "code", color: "#F59E0B" };
  if (t.includes("gmail")) return { key: "gmail", label: "gmail", color: "#FB7185" };
  if (t.includes("googlesheets")) return { key: "sheets", label: "sheets", color: "#34D399" };
  if (t.includes("googlecalendar")) return { key: "calendar", label: "calendar", color: "#A78BFA" };
  if (t.includes("telegram")) return { key: "telegram", label: "telegram", color: "#60A5FA" };
  return { key: "node", label: "node", color: "#94A3B8" };
}

function truncate(s: string, n: number) {
  return s.length > n ? s.slice(0, n - 1) + "…" : s;
}

export default function NodeGraph({
  graph,
  className,
  id,
}: {
  graph: N8nWorkflow;
  className?: string;
  id: string;
}) {
  const nodes = graph.nodes;
  const byName = new Map<string, N8nNode>(nodes.map((n) => [n.name, n]));

  const xs = nodes.map((n) => n.position[0]);
  const ys = nodes.map((n) => n.position[1]);
  const minX = Math.min(...xs);
  const minY = Math.min(...ys);
  const maxX = Math.max(...xs);
  const maxY = Math.max(...ys);

  const width = maxX - minX + BOX_W + PAD * 2;
  const height = maxY - minY + BOX_H + PAD * 2;
  const vb = `${minX - PAD} ${minY - PAD} ${width} ${height}`;

  type Edge = { x1: number; y1: number; x2: number; y2: number; color: string; key: string };
  const edges: Edge[] = [];
  for (const [src, conn] of Object.entries(graph.connections)) {
    const from = byName.get(src);
    if (!from || !conn.main) continue;
    const color = categorize(from.type).color;
    for (const group of conn.main) {
      for (const target of group) {
        const to = byName.get(target.node);
        if (!to) continue;
        edges.push({
          x1: from.position[0] + BOX_W,
          y1: from.position[1] + BOX_H / 2,
          x2: to.position[0],
          y2: to.position[1] + BOX_H / 2,
          color,
          key: `${src}->${target.node}`,
        });
      }
    }
  }

  const markerId = `arrow-${id}`;

  return (
    <div className={className}>
      <svg
        viewBox={vb}
        width="100%"
        role="img"
        aria-label={`Node graph for the ${graph.name} workflow: ${nodes.length} nodes`}
        preserveAspectRatio="xMidYMid meet"
        className="block"
      >
        <defs>
          <marker
            id={markerId}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M0 0 L10 5 L0 10 z" fill="#475569" />
          </marker>
        </defs>

        {edges.map((e) => {
          const dx = Math.max(40, (e.x2 - e.x1) / 2);
          const d = `M${e.x1},${e.y1} C${e.x1 + dx},${e.y1} ${e.x2 - dx},${e.y2} ${e.x2},${e.y2}`;
          return (
            <g key={e.key}>
              <path d={d} fill="none" stroke="#334155" strokeWidth={2} markerEnd={`url(#${markerId})`} />
              <path
                d={d}
                fill="none"
                stroke={e.color}
                strokeWidth={2}
                strokeOpacity={0.65}
                strokeDasharray="2 14"
                strokeLinecap="round"
                className="graph-flow"
              />
            </g>
          );
        })}

        {nodes.map((n) => {
          const cat = categorize(n.type);
          const x = n.position[0];
          const y = n.position[1];
          return (
            <g key={n.id}>
              <rect
                x={x}
                y={y}
                width={BOX_W}
                height={BOX_H}
                rx={10}
                fill="#0E1729"
                stroke={cat.color}
                strokeOpacity={0.4}
              />
              <rect x={x} y={y} width={4} height={BOX_H} rx={2} fill={cat.color} />
              <circle cx={x + 18} cy={y + BOX_H / 2} r={4} fill={cat.color} />
              <text
                x={x + 32}
                y={y + 21}
                fill="#E2E8F0"
                fontSize={11.5}
                fontFamily="var(--font-mono), monospace"
                fontWeight={600}
              >
                {truncate(n.name, 19)}
              </text>
              <text
                x={x + 32}
                y={y + 36}
                fill={cat.color}
                fontSize={8.5}
                fontFamily="var(--font-mono), monospace"
                letterSpacing="0.08em"
              >
                {cat.label.toUpperCase()}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
