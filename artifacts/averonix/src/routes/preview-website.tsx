import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Shield, ArrowRight, ShieldCheck, FileSearch, AlertTriangle,
  CheckSquare, FileText, BarChart3, Check, ShieldHalf, Activity,
  Layers, Target, ChevronRight, TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/preview-website")({
  head: () => ({ meta: [{ title: "Averonix — Compliance readiness platform" }] }),
  component: PreviewWebsite,
});

const PREVIEW_STEPS = [
  { id: "overview",    caption: "Start with readiness overview.",            active: "Overview"    },
  { id: "assessment",  caption: "Answer assessment questions.",               active: "Frameworks"  },
  { id: "controls",    caption: "Assessment responses generate controls.",    active: "Controls"    },
  { id: "gaps",        caption: "Missing evidence becomes a gap.",            active: "Gaps"        },
  { id: "tasks",       caption: "Gaps become remediation tasks.",             active: "Tasks"       },
  { id: "reports",     caption: "Reports summarize readiness.",               active: "Reports"     },
];

const NAV_ITEMS = ["Overview", "Frameworks", "Controls", "Gaps", "Tasks", "Reports"];

function StatusBadge({ label, color }: { label: string; color: "green" | "amber" | "blue" | "red" }) {
  const colors = {
    green: "bg-emerald-100 text-emerald-700",
    amber: "bg-amber-100 text-amber-700",
    blue:  "bg-blue-100 text-blue-700",
    red:   "bg-red-100 text-red-700",
  };
  return (
    <span className={cn("px-1.5 py-0.5 rounded text-[7px] font-medium", colors[color])}>{label}</span>
  );
}

function ProgressBar({ value, color = "#C560CC" }: { value: number; color?: string }) {
  return (
    <div className="h-1 w-full rounded-full bg-zinc-200 overflow-hidden">
      <div className="h-full rounded-full" style={{ width: `${value}%`, backgroundColor: color }} />
    </div>
  );
}

function OverviewScreen() {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[9px] font-semibold text-zinc-800">Overview</span>
        <span className="text-[7px] text-zinc-400">Compliance Cloud</span>
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {[
          { label: "Readiness",   value: "58%",  color: "text-[#C560CC]" },
          { label: "Open gaps",   value: "42",   color: "text-amber-600" },
          { label: "Evidence",    value: "63%",  color: "text-blue-600"  },
          { label: "Trend",       value: "+6%",  color: "text-emerald-600" },
        ].map((s) => (
          <div key={s.label} className="rounded bg-white border border-zinc-200 p-1.5">
            <div className={cn("text-[11px] font-bold tabular-nums", s.color)}>{s.value}</div>
            <div className="text-[6px] text-zinc-400 uppercase tracking-wide mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>
      <div className="rounded bg-white border border-zinc-200 p-2">
        <div className="text-[8px] font-medium text-zinc-700 mb-2">Framework readiness</div>
        <div className="space-y-1.5">
          {[
            { name: "ISO 27001:2022", pct: 68 },
            { name: "GDPR",           pct: 41 },
            { name: "NIST CSF",       pct: 54 },
          ].map((f) => (
            <div key={f.name}>
              <div className="flex justify-between text-[7px] mb-0.5">
                <span className="text-zinc-600">{f.name}</span>
                <span className="font-medium text-zinc-800">{f.pct}%</span>
              </div>
              <ProgressBar value={f.pct} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AssessmentScreen() {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[9px] font-semibold text-zinc-800">ISO 27001 Assessment</span>
        <span className="text-[7px] text-[#C560CC] font-medium">68 / 106</span>
      </div>
      <div className="rounded bg-white border border-zinc-200 p-2">
        <div className="text-[7px] text-zinc-500 mb-1">Question 12 of 106</div>
        <div className="text-[8px] font-medium text-zinc-800 mb-2">Is access to sensitive systems controlled by a formal approval process?</div>
        <div className="space-y-1">
          {[
            { t: "Yes, fully implemented",  sel: true  },
            { t: "Partially implemented",   sel: false },
            { t: "Planned but not started", sel: false },
            { t: "Not applicable",          sel: false },
          ].map((o) => (
            <div key={o.t} className={cn("flex items-center gap-1.5 rounded px-1.5 py-1 text-[7px]", o.sel ? "bg-[#C560CC]/10 border border-[#C560CC]/30 text-[#C560CC] font-medium" : "border border-zinc-100 text-zinc-600")}>
              <div className={cn("w-2 h-2 rounded-full border shrink-0", o.sel ? "border-[#C560CC] bg-[#C560CC]" : "border-zinc-300")} />
              {o.t}
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-1">
        <ProgressBar value={64} />
        <span className="text-[7px] text-zinc-400 shrink-0">64%</span>
      </div>
    </div>
  );
}

function ControlsScreen() {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[9px] font-semibold text-zinc-800">Controls</span>
        <span className="text-[7px] text-zinc-400">106 total</span>
      </div>
      <div className="rounded bg-white border border-zinc-200 overflow-hidden">
        {[
          { id: "A.5.1",  name: "Information security policies",      status: "green" as const },
          { id: "A.6.1",  name: "Internal organisation",              status: "amber" as const },
          { id: "A.8.1",  name: "Responsibility for assets",          status: "green" as const },
          { id: "A.9.1",  name: "Business requirements of access",    status: "red"   as const },
          { id: "A.10.1", name: "Cryptographic controls",             status: "blue"  as const },
        ].map((c, i) => (
          <div key={c.id} className={cn("flex items-center gap-2 px-2 py-1.5 text-[7px] border-b border-zinc-100 last:border-0", i === 3 && "bg-[#C560CC]/5 border-l-2 border-l-[#C560CC]")}>
            <span className="font-mono text-[6px] text-zinc-400 w-8 shrink-0">{c.id}</span>
            <span className="flex-1 text-zinc-700 truncate">{c.name}</span>
            <StatusBadge label={c.status === "green" ? "Compliant" : c.status === "amber" ? "In progress" : c.status === "red" ? "Missing" : "Review"} color={c.status} />
          </div>
        ))}
      </div>
    </div>
  );
}

function GapsScreen() {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[9px] font-semibold text-zinc-800">Evidence Gaps</span>
        <span className="text-[7px] text-amber-600 font-medium">42 open</span>
      </div>
      <div className="rounded bg-white border border-zinc-200 overflow-hidden">
        {[
          { name: "Access control policy",     fw: "ISO 27001",  sev: "High"   },
          { name: "Encryption key management", fw: "ISO 27001",  sev: "High"   },
          { name: "Vendor risk assessment",     fw: "GDPR",       sev: "Medium" },
          { name: "Business continuity plan",   fw: "NIST CSF",   sev: "Low"    },
        ].map((g, i) => (
          <div key={g.name} className={cn("px-2 py-1.5 border-b border-zinc-100 last:border-0 text-[7px]", i === 0 && "bg-red-50 border-l-2 border-l-red-400")}>
            <div className="flex items-start justify-between gap-2">
              <span className="text-zinc-800 font-medium">{g.name}</span>
              <StatusBadge label={g.sev} color={g.sev === "High" ? "red" : g.sev === "Medium" ? "amber" : "blue"} />
            </div>
            <span className="text-[6px] text-zinc-400 mt-0.5 block">{g.fw} · Evidence missing</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TasksScreen() {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[9px] font-semibold text-zinc-800">Remediation Tasks</span>
        <span className="text-[7px] text-zinc-400">84 tasks</span>
      </div>
      <div className="rounded bg-white border border-zinc-200 overflow-hidden">
        {[
          { name: "Draft access control policy",    done: true,  pri: "High"   },
          { name: "Configure MFA on admin accounts", done: true,  pri: "High"   },
          { name: "Document encryption procedures",  done: false, pri: "Medium" },
          { name: "Conduct vendor risk review",      done: false, pri: "Medium" },
        ].map((t, i) => (
          <div key={t.name} className={cn("flex items-center gap-2 px-2 py-1.5 border-b border-zinc-100 last:border-0 text-[7px]", i === 2 && "bg-[#C560CC]/5 border-l-2 border-l-[#C560CC]")}>
            <div className={cn("w-3 h-3 rounded border flex items-center justify-center shrink-0", t.done ? "bg-emerald-500 border-emerald-500" : "border-zinc-300")}>
              {t.done && <Check className="w-2 h-2 text-white" />}
            </div>
            <span className={cn("flex-1 truncate", t.done && "line-through text-zinc-400")}>{t.name}</span>
            <StatusBadge label={t.pri} color={t.pri === "High" ? "red" : "amber"} />
          </div>
        ))}
      </div>
    </div>
  );
}

function ReportsScreen() {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[9px] font-semibold text-zinc-800">Readiness Report</span>
        <span className="text-[7px] text-[#C560CC] font-medium">ISO 27001:2022</span>
      </div>
      <div className="rounded bg-white border border-zinc-200 p-2 flex items-center gap-3">
        <div className="relative w-12 h-12 shrink-0">
          <svg viewBox="0 0 36 36" className="w-12 h-12 -rotate-90">
            <circle cx="18" cy="18" r="14" fill="none" stroke="#f4f4f5" strokeWidth="3.5" />
            <circle cx="18" cy="18" r="14" fill="none" stroke="#C560CC" strokeWidth="3.5" strokeDasharray={`${68 * 0.879} ${100 - 68 * 0.879}`} strokeLinecap="round" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[9px] font-bold text-zinc-800">68%</span>
          </div>
        </div>
        <div className="flex-1 space-y-1">
          <div className="text-[8px] font-medium text-zinc-800">Overall readiness score</div>
          <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-[6px] text-zinc-500">
            <span>✓ 72 controls met</span>
            <span>✗ 34 gaps open</span>
            <span>↑ +6% this month</span>
            <span>⚠ 12 high priority</span>
          </div>
        </div>
      </div>
      <div className="rounded bg-white border border-zinc-200 p-2">
        <div className="space-y-1">
          {[
            { name: "Access control",   pct: 82 },
            { name: "Cryptography",     pct: 55 },
            { name: "Physical security",pct: 90 },
          ].map((s) => (
            <div key={s.name}>
              <div className="flex justify-between text-[7px] mb-0.5">
                <span className="text-zinc-600">{s.name}</span>
                <span className="font-medium">{s.pct}%</span>
              </div>
              <ProgressBar value={s.pct} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AnimatedProductPreview() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setStep((s) => (s + 1) % PREVIEW_STEPS.length), 3200);
    return () => clearInterval(t);
  }, []);

  const current = PREVIEW_STEPS[step];

  return (
    <div className="rounded-xl overflow-hidden border border-zinc-200/80 shadow-2xl shadow-[#C560CC]/10 bg-white text-xs select-none">
      <div className="flex items-center gap-1.5 px-3 py-2 bg-zinc-100 border-b border-zinc-200">
        <div className="w-2.5 h-2.5 rounded-full bg-red-300" />
        <div className="w-2.5 h-2.5 rounded-full bg-amber-300" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-300" />
        <div className="mx-2 flex-1 h-4 rounded bg-zinc-200/70 flex items-center px-2">
          <span className="text-[8px] text-zinc-400">app.averonix.ma</span>
        </div>
      </div>

      <div className="flex h-64 overflow-hidden">
        <div className="w-24 shrink-0 bg-[#0E0818] flex flex-col">
          <div className="px-2 py-2 flex items-center gap-1.5 border-b border-white/10">
            <div className="w-4 h-4 rounded bg-[#C560CC] flex items-center justify-center shrink-0">
              <ShieldHalf className="w-2.5 h-2.5 text-white" />
            </div>
            <span className="text-white font-semibold text-[7px] leading-tight">Averonix</span>
          </div>
          <nav className="flex-1 px-1.5 py-2 space-y-0.5">
            {NAV_ITEMS.map((item) => (
              <motion.div
                key={item}
                animate={{ backgroundColor: current.active === item ? "#C560CC" : "transparent" }}
                className={cn("px-2 py-1 rounded text-[7px] font-medium transition-colors", current.active === item ? "text-white" : "text-[#9C8FA8]")}
              >
                {item}
              </motion.div>
            ))}
          </nav>
          <div className="px-2 py-2 border-t border-white/10 text-[6px] text-white/30">v1.0</div>
        </div>

        <div className="flex-1 bg-[#F8F6FF] overflow-hidden relative">
          <div className="absolute inset-0 p-2.5 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="h-full"
              >
                {current.id === "overview"   && <OverviewScreen />}
                {current.id === "assessment" && <AssessmentScreen />}
                {current.id === "controls"   && <ControlsScreen />}
                {current.id === "gaps"       && <GapsScreen />}
                {current.id === "tasks"      && <TasksScreen />}
                {current.id === "reports"    && <ReportsScreen />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="px-3 py-2 bg-zinc-950 flex items-center justify-between">
        <AnimatePresence mode="wait">
          <motion.p key={step} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-[9px] text-white/60">
            {current.caption}
          </motion.p>
        </AnimatePresence>
        <div className="flex gap-1">
          {PREVIEW_STEPS.map((_, i) => (
            <button key={i} onClick={() => setStep(i)} className={cn("w-1.5 h-1.5 rounded-full transition-all", i === step ? "bg-[#C560CC] w-3" : "bg-white/20")} />
          ))}
        </div>
      </div>
    </div>
  );
}

const FEATURES = [
  { icon: Target,       title: "ISO 27001 Assessment Engine",  desc: "Answer control questions and automatically generate a readiness score across all domains." },
  { icon: ShieldCheck,  title: "Control Readiness Tracking",   desc: "Map your internal controls to framework requirements and track implementation progress." },
  { icon: FileSearch,   title: "Evidence Gap Detection",       desc: "Surface missing policies, logs, and technical evidence automatically from your assessment." },
  { icon: AlertTriangle,title: "Risk Register",                desc: "Quantify and track identified risks with impact, likelihood, and owner assignment." },
  { icon: CheckSquare,  title: "Remediation Tasks",            desc: "Convert evidence gaps directly into actionable tasks for your engineering and security teams." },
  { icon: FileText,     title: "Readiness Reports",            desc: "Export board-ready summaries of your ISO 27001 compliance posture with trend data." },
];

function PreviewWebsite() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white text-zinc-900 antialiased">
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-100 bg-white/90 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-7 w-7 rounded-md bg-[#C560CC] flex items-center justify-center">
              <Shield className="h-4 w-4 text-white" />
            </div>
            <span className="font-semibold tracking-tight">Averonix</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm text-zinc-500">
            <button onClick={() => navigate({ to: "/frameworks" })} className="hover:text-zinc-900 transition-colors">Frameworks</button>
            <button onClick={() => navigate({ to: "/" })} className="hover:text-zinc-900 transition-colors">How it works</button>
            <Link to="/request-demo" className="hover:text-zinc-900 transition-colors">Request demo</Link>
          </div>

          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">Login</Link>
            <Link to="/request-demo">
              <Button size="sm" className="bg-[#C560CC] hover:bg-[#B04EC0] text-white rounded-full px-5 text-sm">
                Request demo
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <section className="pt-32 pb-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_70%_40%,#C560CC18,transparent)] pointer-events-none" />
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 bg-[#C560CC]/8 border border-[#C560CC]/20 rounded-full px-3 py-1 text-xs font-medium text-[#9B35A3] mb-6">
              <ShieldCheck className="w-3.5 h-3.5" />
              Compliance readiness platform
            </div>
            <h1 className="text-5xl font-bold tracking-tight leading-[1.08] mb-5 text-zinc-900">
              Build your compliance<br />
              <span className="text-[#C560CC]">command center</span><br />
              with Averonix.
            </h1>
            <p className="text-lg text-zinc-500 leading-relaxed mb-10 max-w-lg">
              Assess ISO 27001 readiness, track controls, identify evidence gaps, manage risks, and turn compliance work into clear remediation tasks.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/request-demo">
                <Button size="lg" className="bg-[#C560CC] hover:bg-[#B04EC0] text-white rounded-full px-8 h-12 font-medium shadow-lg shadow-[#C560CC]/20">
                  Request demo <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="rounded-full px-8 h-12 font-medium border-zinc-200" onClick={() => navigate({ to: "/" })}>
                View dashboard
              </Button>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>
            <div className="relative">
              <div className="absolute -inset-4 bg-[radial-gradient(ellipse_80%_80%_at_50%_50%,#C560CC18,transparent)] pointer-events-none" />
              <AnimatedProductPreview />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-zinc-50 border-y border-zinc-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-14">Compliance work is still too fragmented.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: AlertTriangle, title: "Readiness is unclear",        desc: "Teams don't know where they stand against specific frameworks without expensive consultants.", color: "text-red-500 bg-red-50" },
              { icon: FileSearch,    title: "Evidence is scattered",        desc: "Policies, logs, and screenshots are buried across Drive, Slack, email threads, and spreadsheets.", color: "text-amber-500 bg-amber-50" },
              { icon: Activity,      title: "Risks are hard to track",     desc: "Turning identified gaps into actionable tasks usually means managing massive, brittle spreadsheets.", color: "text-blue-500 bg-blue-50" },
            ].map((p) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-2xl border border-zinc-100 p-7 text-left"
              >
                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-5", p.color.split(" ")[1])}>
                  <p.icon className={cn("w-5 h-5", p.color.split(" ")[0])} />
                </div>
                <h3 className="font-semibold mb-2">{p.title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">From assessment to action.</h2>
          <p className="text-zinc-500 mb-14 max-w-xl mx-auto">A unified workflow that connects framework requirements directly to engineering tasks.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-0">
            {[
              { label: "Assessment",  icon: Target         },
              { label: "Controls",    icon: ShieldCheck    },
              { label: "Gaps",        icon: FileSearch     },
              { label: "Tasks",       icon: CheckSquare    },
              { label: "Reports",     icon: BarChart3      },
            ].map((step, i) => (
              <div key={step.label} className="flex items-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="flex flex-col items-center gap-2"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#C560CC]/8 border border-[#C560CC]/20 flex items-center justify-center">
                    <step.icon className="w-5 h-5 text-[#C560CC]" />
                  </div>
                  <span className="text-sm font-medium text-zinc-700">{step.label}</span>
                </motion.div>
                {i < 4 && <ChevronRight className="w-4 h-4 text-zinc-300 mx-1 sm:mx-2 shrink-0" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-zinc-50 border-y border-zinc-100 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-3">Everything you need for compliance readiness.</h2>
            <p className="text-zinc-500">Purpose-built tools for teams working toward their first serious compliance program.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.45 }}
                className="bg-white rounded-xl border border-zinc-100 p-6 hover:border-[#C560CC]/30 hover:shadow-sm transition-all"
              >
                <div className="w-9 h-9 rounded-lg bg-[#C560CC]/8 flex items-center justify-center mb-4">
                  <f.icon className="w-4.5 h-4.5 text-[#C560CC]" style={{ width: "18px", height: "18px" }} />
                </div>
                <h3 className="font-semibold mb-2 text-[15px]">{f.title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-5">Start building your compliance command center.</h2>
          <p className="text-zinc-500 mb-10 text-lg">No inflated promises. Precise tools to get your organization audit-ready.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/request-demo">
              <Button size="lg" className="bg-[#C560CC] hover:bg-[#B04EC0] text-white rounded-full px-10 h-12 font-medium shadow-lg shadow-[#C560CC]/20">
                Request demo <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="rounded-full px-10 h-12 font-medium border-zinc-200" onClick={() => navigate({ to: "/onboarding" })}>
              Explore workspace
            </Button>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-100 bg-zinc-950 text-zinc-400 py-12 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start justify-between gap-8">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded bg-[#C560CC] flex items-center justify-center">
              <Shield className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="text-white font-semibold text-sm">Averonix</span>
          </div>
          <div className="flex flex-wrap gap-6 text-sm">
            {[
              { label: "Frameworks",    to: "/frameworks"     },
              { label: "Request demo",  to: "/request-demo"   },
              { label: "Login",         to: "/login"          },
            ].map((l) => (
              <Link key={l.label} to={l.to as any} className="hover:text-zinc-200 transition-colors">{l.label}</Link>
            ))}
          </div>
          <p className="text-xs text-zinc-600">© {new Date().getFullYear()} Averonix. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
