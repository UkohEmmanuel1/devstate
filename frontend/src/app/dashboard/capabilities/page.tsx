"use client";

import { useMemo, useState } from "react";
import {
  Activity, Bot, Brain, Boxes, Cable, Cloud, Code2, Coins, GitBranch,
  KeyRound, Network, Play, Radio, Rocket, Search, Server, TerminalSquare,
  Workflow, type LucideIcon,
} from "lucide-react";

type Status = "Available foundation" | "Integration required" | "Planned";
type Feature = {
  id: number;
  name: string;
  group: string;
  description: string;
  status: Status;
  icon: LucideIcon;
  dependencies: string;
};

const features: Feature[] = [
  { id: 1, name: "DevState AI Agent", group: "AI intelligence", description: "Ask questions about your workspace and get contextual engineering guidance. Tool execution will require explicit permissions and approvals.", status: "Planned", icon: Bot, dependencies: "LLM provider, scoped tool registry" },
  { id: 2, name: "Repository Intelligence", group: "AI intelligence", description: "Analyse connected repositories for architecture, dependencies, test gaps and maintainability risks.", status: "Integration required", icon: GitBranch, dependencies: "GitHub App, analysis worker, optional LLM" },
  { id: 3, name: "Workflow Automation", group: "AI intelligence", description: "Build event-driven workflows for pull requests, deployments, alerts and scheduled maintenance.", status: "Planned", icon: Workflow, dependencies: "Queue worker, workflow definitions, provider webhooks" },
  { id: 4, name: "Developer Second Brain", group: "AI intelligence", description: "Keep project notes, decisions, snippets and documentation searchable in one private knowledge space.", status: "Planned", icon: Brain, dependencies: "Knowledge models, search and optional embeddings" },
  { id: 5, name: "Cloud Control Centre", group: "Infrastructure", description: "Bring service health and resource information from supported cloud providers into one view.", status: "Integration required", icon: Cloud, dependencies: "Provider OAuth/API credentials" },
  { id: 6, name: "Deployment Control", group: "Infrastructure", description: "Inspect deployment history and trigger supported deploy or rollback actions with audit trails.", status: "Integration required", icon: Rocket, dependencies: "Provider APIs, webhooks, approval policy" },
  { id: 7, name: "Cloud Cost Intelligence", group: "Infrastructure", description: "Track provider spend, budgets and forecasts without pretending to know costs unavailable from provider APIs.", status: "Integration required", icon: Coins, dependencies: "Billing APIs or user-entered cost data" },
  { id: 8, name: "Observability", group: "Infrastructure", description: "Unify uptime, latency, error rates and service metrics with alert history.", status: "Integration required", icon: Activity, dependencies: "Metrics/logging source and alert rules" },
  { id: 9, name: "Engineering Command Centre", group: "Engineering", description: "Coordinate projects, tasks, milestones and engineering activity across your workspace.", status: "Available foundation", icon: Boxes, dependencies: "Existing project and event APIs; task module to add" },
  { id: 10, name: "Remote Developer Terminal", group: "Developer tools", description: "A controlled interface for approved commands in isolated workspaces. Never execute arbitrary commands on the web server.", status: "Planned", icon: TerminalSquare, dependencies: "Isolated runner, ephemeral credentials, command policy" },
  { id: 11, name: "API Management Hub", group: "Developer tools", description: "Organise API environments, run health checks and inspect endpoint response times.", status: "Planned", icon: Cable, dependencies: "Encrypted environment storage, request runner" },
  { id: 12, name: "Secrets Vault", group: "Developer tools", description: "Store integration credentials with encryption, rotation metadata, least-privilege access and audit events.", status: "Planned", icon: KeyRound, dependencies: "KMS/envelope encryption and access policy" },
  { id: 13, name: "Multi-Agent Orchestration", group: "Advanced systems", description: "Coordinate research, coding, testing, DevOps and documentation agents through durable jobs and human approval gates.", status: "Planned", icon: Network, dependencies: "Agent runtime, queue, tool permissions and tracing" },
  { id: 14, name: "Personal Cloud Workspaces", group: "Advanced systems", description: "Provision isolated development environments and manage their lifecycle from DevState.", status: "Planned", icon: Server, dependencies: "Container/workspace provider and lifecycle API" },
  { id: 15, name: "Architecture Intelligence", group: "Advanced systems", description: "Map services, packages, dependencies and API relationships, then explain system structure.", status: "Planned", icon: Network, dependencies: "Repository indexing and graph storage" },
];

const groups = ["All modules", "AI intelligence", "Infrastructure", "Engineering", "Developer tools", "Advanced systems"];

function statusClass(status: Status) {
  if (status === "Available foundation") return "border-emerald-400/20 bg-emerald-400/10 text-emerald-300";
  if (status === "Integration required") return "border-amber-400/20 bg-amber-400/10 text-amber-300";
  return "border-slate-600 bg-slate-800/70 text-slate-300";
}

export default function CapabilitiesPage() {
  const [group, setGroup] = useState("All modules");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<number | null>(null);
  const visible = useMemo(() => features.filter((feature) =>
    (group === "All modules" || feature.group === group) &&
    (feature.name + " " + feature.description).toLowerCase().includes(query.toLowerCase())
  ), [group, query]);
  const foundation = features.filter((feature) => feature.status === "Available foundation").length;
  const integrations = features.filter((feature) => feature.status === "Integration required").length;
  const planned = features.filter((feature) => feature.status === "Planned").length;
  const active = features.find((feature) => feature.id === selected);

  return (
    <main className="min-h-screen bg-[#0b1018] px-5 py-8 text-slate-100 md:px-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] tracking-[.24em] text-blue-300">DEVSTATE / ENGINEERING OS</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Capability centre<span className="text-blue-400">.</span></h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">A single control surface for your engineering environment. Connect providers and progressively activate each module.</p>
          </div>
          <a href="/dashboard" className="rounded-lg border border-slate-700 px-4 py-2 text-xs text-slate-300 hover:bg-white/5">← Dashboard</a>
        </header>

        <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { label: "FOUNDATION", value: foundation, note: "Existing platform foundations" },
            { label: "INTEGRATIONS", value: integrations, note: "Needs provider connections" },
            { label: "PLANNED MODULES", value: planned, note: "Requires implementation" },
          ].map((item) => <div key={item.label} className="rounded-xl border border-[#263342] bg-[#111923] p-5">
            <p className="font-mono text-[9px] tracking-widest text-slate-500">{item.label}</p>
            <p className="mt-3 text-3xl font-semibold">{item.value.toString().padStart(2, "0")}<span className="ml-2 text-xs font-normal text-slate-500">/ 15</span></p>
            <p className="mt-2 text-xs text-slate-500">{item.note}</p>
          </div>)}
        </section>

        <section className="flex flex-col gap-3 md:flex-row">
          <label className="flex flex-1 items-center gap-2 rounded-lg border border-[#2a3543] bg-[#111720] px-3">
            <Search size={15} className="text-slate-500" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search capabilities..." className="w-full bg-transparent py-3 text-xs outline-none placeholder:text-slate-600" />
          </label>
          <div className="flex flex-wrap gap-2">
            {groups.map((item) => <button key={item} onClick={() => setGroup(item)} className={"rounded-lg border px-3 py-2 text-[11px] " + (group === item ? "border-blue-400/50 bg-blue-400/10 text-blue-200" : "border-slate-700 text-slate-400 hover:bg-white/5")}>{item}</button>)}
          </div>
        </section>

        <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((feature) => {
            const Icon = feature.icon;
            return <button key={feature.id} onClick={() => setSelected(selected === feature.id ? null : feature.id)} className={"rounded-xl border bg-[#111923] p-5 text-left transition hover:-translate-y-0.5 hover:border-slate-500 " + (selected === feature.id ? "border-blue-400/60" : "border-[#263342]")}>
              <div className="flex items-start justify-between gap-3">
                <span className="grid size-10 place-items-center rounded-lg border border-[#304258] bg-[#17283b] text-blue-200"><Icon size={18}/></span>
                <span className={"rounded-full border px-2.5 py-1 font-mono text-[8px] " + statusClass(feature.status)}>{feature.status}</span>
              </div>
              <p className="mt-5 text-sm font-semibold">{String(feature.id).padStart(2, "0")} / {feature.name}</p>
              <p className="mt-2 min-h-12 text-xs leading-5 text-slate-400">{feature.description}</p>
              <p className="mt-4 text-[9px] font-mono uppercase tracking-widest text-slate-600">{feature.group}</p>
            </button>;
          })}
        </section>

        {visible.length === 0 && <p className="rounded-xl border border-dashed border-slate-700 p-10 text-center text-sm text-slate-500">No capabilities match that search.</p>}

        {active && <section className="rounded-xl border border-blue-400/30 bg-[#121e2b] p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div><p className="font-mono text-[9px] tracking-widest text-blue-300">MODULE DETAIL / {String(active.id).padStart(2, "0")}</p><h2 className="mt-2 text-lg font-semibold">{active.name}</h2></div>
            <button onClick={() => setSelected(null)} className="text-xs text-slate-400 hover:text-white">Close</button>
          </div>
          <p className="mt-3 text-sm text-slate-300">{active.description}</p>
          <p className="mt-4 text-[10px] font-mono uppercase tracking-widest text-slate-500">Dependencies</p>
          <p className="mt-2 text-xs text-slate-300">{active.dependencies}</p>
          <p className="mt-4 text-[10px] leading-5 text-slate-500">This catalogue reports implementation readiness honestly. A module marked integration required is not live until its provider credentials and backend integration are configured.</p>
        </section>}

        <footer className="border-t border-slate-800 pt-5 text-[10px] leading-5 text-slate-600">Security baseline: user-scoped data, least-privilege provider scopes, encrypted secrets, auditable actions, isolated execution and explicit approval for destructive operations.</footer>
      </div>
    </main>
  );
}
