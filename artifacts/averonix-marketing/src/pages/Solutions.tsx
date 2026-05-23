export function Solutions() {
  return (
    <div className="pt-24 pb-32">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Built for teams that need to move fast.</h1>
          <p className="text-xl text-muted-foreground">
            Whether you're closing enterprise deals or entering regulated markets, Averonix provides the structured readiness you need.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="p-10 border border-border rounded-3xl bg-card shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-2xl font-bold mb-4">For B2B SaaS Startups</h3>
            <p className="text-muted-foreground mb-8">
              You need SOC 2 or ISO 27001 to close enterprise deals, but you don't have a dedicated GRC hire yet.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="mt-1 w-2 h-2 rounded-full bg-primary" />
                <span className="text-sm font-medium">Accelerate enterprise sales cycles</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 w-2 h-2 rounded-full bg-primary" />
                <span className="text-sm font-medium">Clear roadmaps for engineering teams</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 w-2 h-2 rounded-full bg-primary" />
                <span className="text-sm font-medium">Avoid expensive consultant retainer fees</span>
              </li>
            </ul>
          </div>

          <div className="p-10 border border-border rounded-3xl bg-card shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-2xl font-bold mb-4">For Regulated SMEs</h3>
            <p className="text-muted-foreground mb-8">
              Operating in healthcare, finance, or government contracting requires provable, ongoing compliance.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="mt-1 w-2 h-2 rounded-full bg-primary" />
                <span className="text-sm font-medium">Continuous control monitoring</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 w-2 h-2 rounded-full bg-primary" />
                <span className="text-sm font-medium">Centralized evidence collection</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 w-2 h-2 rounded-full bg-primary" />
                <span className="text-sm font-medium">Audit-ready reporting dashboards</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
