export type N8nNode = {
  id: string;
  name: string;
  type: string;
  position: [number, number];
  typeVersion?: number;
};

export type N8nConnections = Record<
  string,
  { main?: Array<Array<{ node: string; type: string; index: number }>> }
>;

export type N8nWorkflow = {
  name: string;
  nodes: N8nNode[];
  connections: N8nConnections;
  settings?: Record<string, unknown>;
};

export type WorkflowMeta = {
  id: string;
  num: string;
  title: string;
  tagline: string;
  file: string;
  trigger: string;
  triggerKind: "schedule" | "event" | "webhook";
  cadence: string;
  needs: string[];
  accent: string;
  icon: string;
  /** A short, human "why this exists" line. */
  why: string;
  /** Longer description shown in the detail view. */
  summary: string;
  /** Step-by-step of what happens on each run. */
  steps: { title: string; desc: string }[];
  /** The one genuinely interesting bit, with a code excerpt. */
  highlight: { label: string; code: string };
  graph: N8nWorkflow;
};
