import { Shield, Lock, FileCheck, Globe, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export function Frameworks() {
  return (
    <div className="pt-24 pb-32">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">One platform, every framework you need.</h1>
          <p className="text-xl text-muted-foreground">
            Start with the frameworks required by your customers today, and expand effortlessly as your compliance needs grow.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24">
          <div className="p-10 border-2 border-primary/20 bg-primary/5 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
              <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">AVAILABLE NOW</span>
            </div>
            <div className="w-16 h-16 bg-background rounded-xl flex items-center justify-center mb-6 shadow-sm border border-border">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-3xl font-bold mb-4">ISO 27001</h2>
            <p className="text-lg text-muted-foreground mb-8">
              The international standard for information security management. Averonix provides a complete mapping of all 93 controls from the 2022 update.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span>Full Annex A control tracking</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span>Automated Statement of Applicability (SoA) generation</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span>Risk assessment methodology integration</span>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-1 gap-8">
            <div className="p-8 border border-border bg-card rounded-3xl flex gap-6 items-start">
              <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-900 rounded-lg flex items-center justify-center shrink-0 border border-border/50">
                <Lock className="w-6 h-6 text-zinc-600 dark:text-zinc-400" />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-bold">SOC 2</h3>
                  <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded">Supported</span>
                </div>
                <p className="text-muted-foreground">Trust Services Criteria mapping for Security, Availability, and Confidentiality.</p>
              </div>
            </div>
            
            <div className="p-8 border border-border bg-card rounded-3xl flex gap-6 items-start">
              <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-900 rounded-lg flex items-center justify-center shrink-0 border border-border/50">
                <Globe className="w-6 h-6 text-zinc-600 dark:text-zinc-400" />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-bold">GDPR</h3>
                  <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded">Supported</span>
                </div>
                <p className="text-muted-foreground">Privacy controls and data mapping to support European data protection regulations.</p>
              </div>
            </div>
            
            <div className="p-8 border border-border bg-card rounded-3xl flex gap-6 items-start">
              <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-900 rounded-lg flex items-center justify-center shrink-0 border border-border/50">
                <FileCheck className="w-6 h-6 text-zinc-600 dark:text-zinc-400" />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-bold">NIST CSF</h3>
                  <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded">Coming Soon</span>
                </div>
                <p className="text-muted-foreground">Identify, Protect, Detect, Respond, Recover framework integration.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center bg-zinc-950 text-zinc-50 rounded-3xl p-12">
          <h2 className="text-3xl font-bold mb-6">Need a specific framework?</h2>
          <p className="text-lg text-zinc-400 mb-8 max-w-xl mx-auto">
            We are constantly adding new frameworks including Moroccan Law 09-08 and ISO 27701. Contact our team to discuss your specific compliance requirements.
          </p>
          <Link href="/contact">
            <Button size="lg" className="h-14 px-8 text-base rounded-full bg-white text-zinc-950 hover:bg-zinc-200">
              Contact Sales
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
