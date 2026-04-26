import { Activity, Bot, CircleDollarSign, ShieldCheck } from "lucide-react";
import { AgentCard } from "@/components/agent-card";
import { agents } from "@/lib/mock-data";

const panels = [
  { label: "Revenue", value: "$0", detail: "First sprint target: $100-$500", icon: CircleDollarSign },
  { label: "Agents", value: "5", detail: "1 blocked, 1 awaiting review", icon: Bot },
  { label: "Approvals", value: "2", detail: "Public/push actions need Sadie", icon: ShieldCheck },
  { label: "Activity", value: "Live", detail: "Event stream mock ready", icon: Activity },
];

export default function Home() {
  return (
    <main className="min-h-screen px-6 py-8 md:px-10">
      <section className="mx-auto max-w-7xl">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.07] p-6 shadow-2xl shadow-black/30 backdrop-blur md:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">Ari Mission Control</p>
          <div className="mt-4 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <h1 className="text-4xl font-black tracking-tight text-white md:text-6xl">
                A 2D command room for agent work.
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300 md:text-lg">
                See every agent as a character, what they are doing, where they are blocked, and what needs Sadie&apos;s approval. Revenue first, chaos last.
              </p>
            </div>
            <div className="rounded-3xl border border-cyan-300/20 bg-cyan-300/10 p-5 text-cyan-50">
              <p className="text-sm uppercase tracking-[0.25em] text-cyan-200">Today&apos;s operating rule</p>
              <p className="mt-3 text-2xl font-semibold">Bring the decision, not the homework packet.</p>
            </div>
          </div>
        </div>

        <section className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {panels.map((panel) => {
            const Icon = panel.icon;
            return (
              <article key={panel.label} className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
                <Icon className="h-6 w-6 text-cyan-200" />
                <p className="mt-4 text-sm text-slate-400">{panel.label}</p>
                <p className="mt-2 text-3xl font-bold text-white">{panel.value}</p>
                <p className="mt-2 text-sm text-slate-400">{panel.detail}</p>
              </article>
            );
          })}
        </section>

        <section className="mt-6 rounded-[2rem] border border-white/10 bg-slate-950/60 p-5 md:p-6">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Agent Workspace</p>
              <h2 className="mt-2 text-3xl font-bold text-white">The room where work becomes visible</h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-400">
              Static mock today. Live OpenClaw, GitHub, Drive, Etsy, Pinterest, and custom panels come next.
            </p>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {agents.map((agent) => (
              <AgentCard key={agent.name} agent={agent} />
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
