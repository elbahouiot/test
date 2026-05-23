import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Shield } from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/demo-ready")({
  head: () => ({ meta: [{ title: "Workspace ready · Averonix" }] }),
  component: WorkspaceReady,
});

const CHECKLIST = [
  "Workspace prepared",
  "Frameworks selected",
  "Controls ready",
  "Evidence workflow ready",
  "Reports available",
];

function WorkspaceReady() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FCFAFF] p-6">
      <div className="w-full max-w-lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#C560CC] to-[#9B35A3] mb-5 shadow-lg shadow-[#C560CC]/30">
            <Shield className="h-7 w-7 text-white" />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">Your workspace is ready</h1>
          <p className="mt-2 text-sm text-muted-foreground max-w-sm mx-auto">
            We prepared a guided Averonix workspace to help you explore compliance readiness.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden"
        >
          <div className="p-6 border-b border-border">
            <div className="flex justify-between text-xs mb-2.5">
              <span className="text-muted-foreground">Provisioning workspace</span>
              <span className="font-semibold text-[var(--primary)] tabular-nums">100%</span>
            </div>
            <div className="h-1.5 rounded-full bg-[var(--primary-soft)] overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-[#C560CC] to-[#9B35A3]"
              />
            </div>
          </div>

          <div className="p-6 space-y-2">
            {CHECKLIST.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.1, duration: 0.35 }}
                className="flex items-center gap-3 rounded-lg border border-border bg-[var(--primary-ultra-soft)] px-3.5 py-2.5"
              >
                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--success)] text-white">
                  <Check className="h-3 w-3" />
                </div>
                <span className="text-sm">{item}</span>
              </motion.div>
            ))}
          </div>

          <div className="px-6 pb-6 grid grid-cols-4 gap-2.5">
            {[
              { l: "Frameworks", v: "4"   },
              { l: "Controls",   v: "125" },
              { l: "Gaps",       v: "42"  },
              { l: "Tasks",      v: "84"  },
            ].map((s) => (
              <div key={s.l} className="rounded-lg border border-border p-3 text-center">
                <div className="text-xl font-semibold text-[var(--primary)] tabular-nums">{s.v}</div>
                <div className="text-[9px] uppercase tracking-wider text-muted-foreground mt-0.5">{s.l}</div>
              </div>
            ))}
          </div>

          <div className="px-6 pb-6 flex gap-2.5">
            <Link to="/login" className="flex-1">
              <Button variant="outline" className="w-full">Back to login</Button>
            </Link>
            <Link to="/onboarding" className="flex-1">
              <Button className="w-full bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white">
                Start onboarding <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
