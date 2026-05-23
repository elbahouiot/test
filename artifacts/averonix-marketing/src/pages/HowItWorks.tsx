import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Select your framework",
      description: "Start by choosing the compliance framework your organization needs to achieve. We'll automatically load the necessary controls and requirements."
    },
    {
      number: "02",
      title: "Complete assessment questions",
      description: "Answer a series of plain-language questions about your current security posture. Our engine translates your answers into technical framework readiness."
    },
    {
      number: "03",
      title: "Review generated controls",
      description: "Averonix automatically maps your existing processes to the specific framework controls, showing you exactly what is compliant and what needs work."
    },
    {
      number: "04",
      title: "Resolve gaps and tasks",
      description: "Turn missing controls into actionable remediation tasks. Assign owners, set deadlines, and track progress all in one place."
    },
    {
      number: "05",
      title: "Export readiness reports",
      description: "Generate board-ready reports and auditor-friendly documentation that clearly demonstrate your compliance posture and the work you've done."
    }
  ];

  return (
    <div className="pt-24 pb-32">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-3xl mx-auto text-center mb-24">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">The clearest path to compliance.</h1>
          <p className="text-xl text-muted-foreground">
            A step-by-step workflow designed to eliminate confusion and turn abstract requirements into concrete engineering tasks.
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-32">
          <div className="space-y-12">
            {steps.map((step, i) => (
              <div key={i} className="flex flex-col md:flex-row gap-8 items-start relative">
                {/* Connector line */}
                {i !== steps.length - 1 && (
                  <div className="hidden md:block absolute left-8 top-20 bottom-0 w-px bg-border -bottom-12" />
                )}
                
                <div className="w-16 h-16 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-border flex items-center justify-center text-xl font-bold text-muted-foreground shrink-0 z-10 relative">
                  {step.number}
                </div>
                
                <div className="bg-card border border-border rounded-2xl p-8 flex-1 shadow-sm">
                  <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                  <p className="text-lg text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-3xl font-bold mb-8">Ready to start step one?</h2>
          <Link href="/request-demo">
            <Button size="lg" className="h-14 px-8 text-base rounded-full bg-primary hover:bg-primary/90 text-primary-foreground">
              Request a Demo
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
