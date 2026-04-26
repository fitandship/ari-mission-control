import type { Agent, AgentStatus } from "@/lib/mock-data";

const statusStyles: Record<AgentStatus, string> = {
  working: "border-emerald-400/50 bg-emerald-400/10 text-emerald-100",
  blocked: "border-rose-400/60 bg-rose-400/10 text-rose-100",
  review: "border-amber-300/60 bg-amber-300/10 text-amber-100",
  idle: "border-slate-400/40 bg-slate-400/10 text-slate-200",
};

export function AgentCard({ agent }: { agent: Agent }) {
  return (
    <article className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/20 backdrop-blur">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-slate-400">{agent.role}</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">{agent.name}</h3>
        </div>
        <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles[agent.status]}`}>
          {agent.status}
        </span>
      </div>
      <p className="mt-5 min-h-12 text-sm leading-6 text-slate-300">{agent.task}</p>
      <div className="mt-5 rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-slate-200">
        {agent.metric}
      </div>
    </article>
  );
}
