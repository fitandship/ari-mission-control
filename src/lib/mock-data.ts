export type AgentStatus = "working" | "blocked" | "review" | "idle";

export type Agent = {
  name: string;
  role: string;
  status: AgentStatus;
  task: string;
  metric: string;
};

export const agents: Agent[] = [
  {
    name: "Ari",
    role: "Chief of Staff",
    status: "working",
    task: "Coordinating launch sprint and agent setup",
    metric: "System health: green",
  },
  {
    name: "Product",
    role: "Product Manager",
    status: "review",
    task: "Prioritizing first Daydream Supply Co. listings",
    metric: "5 listings queued",
  },
  {
    name: "Design",
    role: "Creative Agent",
    status: "idle",
    task: "Waiting on visual direction approval",
    metric: "0 blockers",
  },
  {
    name: "Growth",
    role: "Marketing Agent",
    status: "working",
    task: "Mapping Etsy and Pinterest launch metrics",
    metric: "Revenue target: $100-$500",
  },
  {
    name: "Engineering",
    role: "Builder Agent",
    status: "blocked",
    task: "Needs repo push approval for BoardGen changes",
    metric: "1 approval needed",
  },
];
