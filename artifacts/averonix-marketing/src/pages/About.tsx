import { Shield } from "lucide-react";

export function About() {
  return (
    <div className="pt-24 pb-32">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-3xl mx-auto text-center mb-24">
          <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center text-white mx-auto mb-8">
            <Shield className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Security shouldn't be a spreadsheet.</h1>
          <p className="text-xl text-muted-foreground">
            Averonix was founded to give engineering and security teams a professional, predictable way to manage their compliance posture.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24 max-w-5xl mx-auto">
          <div>
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              We believe that achieving compliance frameworks like ISO 27001 or SOC 2 shouldn't require massive consulting retainers or infinite networks of interconnected spreadsheets.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Averonix builds software that treats compliance as an engineering problem: define the state, identify the drift, create the tasks to remediate, and report on the progress.
            </p>
          </div>
          <div className="bg-zinc-100 dark:bg-zinc-900 rounded-3xl p-10 flex flex-col justify-center">
            <blockquote className="text-2xl font-medium leading-tight mb-8">
              "We built the tool we wished we had when we were taking our own startups through their first ISO 27001 audits."
            </blockquote>
            <div>
              <div className="font-bold">The Averonix Team</div>
              <div className="text-muted-foreground">Founders</div>
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto border-t border-border pt-24">
          <h2 className="text-3xl font-bold mb-12 text-center">Leadership</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="text-center">
                <div className="w-32 h-32 rounded-full bg-zinc-200 dark:bg-zinc-800 mx-auto mb-6"></div>
                <h3 className="text-xl font-bold mb-1">Team Member</h3>
                <p className="text-muted-foreground">Co-Founder & Executive</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
