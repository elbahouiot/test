import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Shield, Target, Database, Key, Users, AlertTriangle } from "lucide-react";

export function Product() {
  return (
    <div className="pt-24 pb-32">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-3xl mx-auto text-center mb-24">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">The definitive platform for compliance readiness.</h1>
          <p className="text-xl text-muted-foreground">
            Averonix provides a structured, predictable path from initial gap analysis to audit readiness.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
          <div>
            <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-6">
              <Target className="w-6 h-6" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Intelligent Gap Analysis</h2>
            <p className="text-muted-foreground text-lg mb-6">
              Stop guessing what you need. Our assessment engine translates complex framework requirements into plain language, identifying exactly what policies, processes, and technical controls you are missing.
            </p>
            <ul className="space-y-3">
              {['Automated scoring against ISO 27001', 'Plain-language requirement translation', 'Historical progress tracking'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-medium">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-zinc-100 dark:bg-zinc-900 rounded-2xl aspect-square border border-border/50 flex items-center justify-center p-8">
            <div className="w-full max-w-sm bg-background border border-border rounded-xl shadow-xl overflow-hidden">
              <div className="p-4 border-b border-border bg-muted/30">
                <div className="h-4 w-32 bg-zinc-200 dark:bg-zinc-800 rounded mb-2"></div>
                <div className="h-3 w-48 bg-zinc-100 dark:bg-zinc-800/50 rounded"></div>
              </div>
              <div className="p-4 space-y-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-4 h-4 rounded border border-border"></div>
                    <div className="flex-1 h-3 bg-zinc-100 dark:bg-zinc-800 rounded"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32 flex-row-reverse">
          <div className="order-2 md:order-1 bg-zinc-100 dark:bg-zinc-900 rounded-2xl aspect-square border border-border/50 flex items-center justify-center p-8">
             <div className="w-full max-w-sm bg-background border border-border rounded-xl shadow-xl overflow-hidden p-6 space-y-6">
                <div className="flex justify-between items-center">
                  <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-red-600">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold text-red-600 bg-red-100 dark:bg-red-900/30 px-2 py-1 rounded">HIGH RISK</span>
                </div>
                <div>
                  <div className="h-5 w-3/4 bg-zinc-200 dark:bg-zinc-800 rounded mb-3"></div>
                  <div className="h-3 w-full bg-zinc-100 dark:bg-zinc-800/50 rounded mb-2"></div>
                  <div className="h-3 w-5/6 bg-zinc-100 dark:bg-zinc-800/50 rounded"></div>
                </div>
             </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-6">
              <Database className="w-6 h-6" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Unified Risk Register</h2>
            <p className="text-muted-foreground text-lg mb-6">
              Ditch the spreadsheets. Log, assess, and track organizational risks in a centralized repository that links directly to your mitigating controls.
            </p>
            <ul className="space-y-3">
              {['Quantitative risk scoring', 'Control mapping', 'Treatment plan tracking'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-medium">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="text-center bg-primary/5 rounded-3xl p-12 border border-primary/10">
          <h2 className="text-3xl font-bold mb-6">Ready to see it in action?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            Get a personalized walkthrough of the Averonix platform and see how it can accelerate your compliance journey.
          </p>
          <Link href="/request-demo">
            <Button size="lg" className="h-14 px-8 text-base rounded-full bg-primary hover:bg-primary/90">
              Request Demo
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
