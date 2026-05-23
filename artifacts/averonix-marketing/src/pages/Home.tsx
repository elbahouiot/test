import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, ShieldCheck, CheckCircle2, AlertCircle, FileText, Target, Activity } from "lucide-react";

export function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background pt-24 pb-32 lg:pt-36 lg:pb-40">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background -z-10" />
        
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 border border-primary/20">
                <ShieldCheck className="w-4 h-4" />
                <span>The compliance command center for SMEs</span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6 leading-tight">
                Compliance readiness, <span className="text-primary">simplified</span> for modern teams.
              </h1>
              <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
                Averonix helps teams assess framework readiness, track controls, identify evidence gaps, manage risks, and turn compliance work into clear remediation tasks.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/request-demo">
                  <Button size="lg" className="h-14 px-8 text-base rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-lg shadow-primary/25">
                    Request Demo
                  </Button>
                </Link>
                <Link href="/product">
                  <Button size="lg" variant="outline" className="h-14 px-8 text-base rounded-full font-medium group">
                    View product preview
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-xl border border-border/50 bg-card/50 backdrop-blur-xl shadow-2xl p-6 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
                
                <div className="space-y-6 relative z-10">
                  <div className="flex items-center justify-between pb-4 border-b border-border/50">
                    <h3 className="font-semibold text-lg flex items-center gap-2">
                      <Target className="w-5 h-5 text-primary" /> ISO 27001 Readiness
                    </h3>
                    <span className="text-2xl font-bold">78%</span>
                  </div>
                  
                  <div className="space-y-4">
                    {[
                      { label: "Access Control Policy", status: "Compliant", color: "text-emerald-500", bg: "bg-emerald-500/10" },
                      { label: "Network Security Gap", status: "Action Required", color: "text-amber-500", bg: "bg-amber-500/10" },
                      { label: "Vendor Risk Assessment", status: "In Progress", color: "text-blue-500", bg: "bg-blue-500/10" },
                    ].map((item, i) => (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 + (i * 0.1) }}
                        key={i} 
                        className="flex items-center justify-between p-3 rounded-lg bg-background/80 border border-border/50"
                      >
                        <span className="font-medium text-sm">{item.label}</span>
                        <span className={`text-xs font-medium px-2 py-1 rounded-md ${item.color} ${item.bg}`}>
                          {item.status}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                  
                  <div className="pt-4 border-t border-border/50">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 rounded-full bg-secondary overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: "78%" }}
                          transition={{ duration: 1, delay: 0.8 }}
                          className="h-full bg-primary" 
                        />
                      </div>
                      <span className="text-xs text-muted-foreground font-medium">12 Tasks Open</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 blur-3xl rounded-full pointer-events-none" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/10 blur-3xl rounded-full pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 bg-zinc-50 dark:bg-zinc-900 border-y border-border/50">
        <div className="container mx-auto px-6 md:px-12 text-center max-w-4xl">
          <h2 className="text-3xl lg:text-4xl font-bold mb-16">Compliance work is still too fragmented.</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-background rounded-2xl border border-border/50 shadow-sm text-center">
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-lg mb-3">Readiness is unclear</h3>
              <p className="text-muted-foreground text-sm">Teams struggle to understand where they stand against specific frameworks without expensive consultants.</p>
            </div>
            
            <div className="p-8 bg-background rounded-2xl border border-border/50 shadow-sm text-center">
              <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-lg mb-3">Evidence is scattered</h3>
              <p className="text-muted-foreground text-sm">Policies, logs, and screenshots are buried across Google Drive, Slack, and Jira tickets.</p>
            </div>
            
            <div className="p-8 bg-background rounded-2xl border border-border/50 shadow-sm text-center">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <Activity className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-lg mb-3">Risks are hard to track</h3>
              <p className="text-muted-foreground text-sm">Turning identified gaps into actionable remediation tasks usually requires managing massive, brittle spreadsheets.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features/Workflow Section */}
      <section className="py-32 bg-background">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">From assessment to action.</h2>
            <p className="text-lg text-muted-foreground">A unified platform that connects the dots between framework requirements and engineering tasks.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Assessment Engine", desc: "Answer simple questions to automatically generate your initial readiness score." },
              { title: "Control Tracking", desc: "Map your internal controls to framework requirements seamlessly." },
              { title: "Gap Detection", desc: "Identify missing policies and technical evidence automatically." },
              { title: "Risk Register", desc: "Quantify and track risks identified during your assessments." },
              { title: "Remediation Tasks", desc: "Convert gaps directly into actionable tasks for your engineering team." },
              { title: "Readiness Reports", desc: "Export board-ready reports summarizing your compliance posture." }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 border border-border/50 hover:border-primary/30 transition-colors group">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-xl mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-zinc-950 text-zinc-50">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-8">Built for teams preparing their first serious compliance program.</h2>
            <p className="text-xl text-zinc-400 mb-12">
              No inflated claims. No "official partnerships". Just precise, robust tools to get your organization ready for audit without the chaos of spreadsheets.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-t border-zinc-800">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">ISO 27001</div>
                <div className="text-sm text-zinc-500">Available Now</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-zinc-300 mb-2">SOC 2</div>
                <div className="text-sm text-zinc-500">Supported</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-zinc-300 mb-2">GDPR</div>
                <div className="text-sm text-zinc-500">Supported</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-zinc-300 mb-2">NIST CSF</div>
                <div className="text-sm text-zinc-500">Coming Soon</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-primary/5 border-t border-primary/10 text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold mb-6">Build your compliance command center with Averonix.</h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Stop managing security through spreadsheets. Start tracking readiness with precision.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/request-demo">
              <Button size="lg" className="h-14 px-8 text-base rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                Request Demo
              </Button>
            </Link>
            <Link href="/product">
              <Button size="lg" variant="outline" className="h-14 px-8 text-base rounded-full bg-background font-medium">
                View product preview
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
