# Ari Mission Control

Ari Mission Control is a public, custom 2D visual dashboard for running an AI-agent business team.

## Vision

The dashboard should feel like a living workspace: agents appear as characters in a 2D operating room, each with real-time status, current task, blockers, health, and recent output. Sadie should be able to open one screen and immediately know what is happening, what is making money, what is blocked, and what needs her approval.

This starts as the operating layer for Ari and the Fit & Appy Labs agent team, but the architecture should support custom panels for revenue projects, trading bots, automations, integrations, dashboards, alerts, and future visual workflows.

## Core Ideas

- 2D visual agent workspace with characters, rooms, desks, and status states
- Real-time agent status: idle, working, blocked, needs review, done
- Agent cards with current task, owner, last update, links, and blockers
- Approval queue for anything public, paid, reputation-sensitive, or destructive
- Custom panels for Etsy, Pinterest, StormPak, BoardGen, trading bots, and integrations
- Event/activity feed so nothing falls through the cracks
- Revenue-first dashboard: money, launches, metrics, next action

## Initial Tech Direction

- Next.js + React + TypeScript
- Tailwind CSS
- React Flow for visual workspace prototyping
- Local-first data adapter at first, then OpenClaw/GitHub/Drive integrations

## Milestones

1. **Foundation**: clean app shell, visual direction, static mock data
2. **Agent Workspace MVP**: 2D agents, statuses, task cards, approval queue
3. **Mission Control Metrics**: revenue, launches, blockers, and daily report-out panel
4. **Integrations**: OpenClaw agent status, GitHub, Drive, Etsy/Pinterest data adapters
5. **Realtime Ops Layer**: live updates, notifications, activity stream, custom panels

## Development

```bash
npm install
npm run dev
```

Open <http://127.0.0.1:3030>.

## Operating Principle

Revenue first. Quality protects the bag. The dashboard should make the operator faster, calmer, and better informed.
