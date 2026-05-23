import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function RequestDemo() {
  return (
    <div className="min-h-[calc(100vh-72px)] flex bg-zinc-50 dark:bg-zinc-950">
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md bg-card p-8 rounded-3xl shadow-sm border border-border">
          <h1 className="text-3xl font-bold mb-2">Request a demo</h1>
          <p className="text-muted-foreground mb-8">See how Averonix can streamline your compliance.</p>
          
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First name</Label>
                <Input id="firstName" placeholder="Jane" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last name</Label>
                <Input id="lastName" placeholder="Doe" />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Work email</Label>
              <Input id="email" type="email" placeholder="jane@company.com" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="company">Company</Label>
              <Input id="company" placeholder="Acme Inc." />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="role">Job title</Label>
              <Input id="role" placeholder="CISO / Head of Engineering" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="message">How can we help?</Label>
              <Textarea id="message" placeholder="Tell us about your current compliance goals..." className="h-24" />
            </div>
            
            <Button type="submit" className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-xl text-base">
              Submit Request
            </Button>
          </form>
        </div>
      </div>
      
      <div className="hidden lg:flex w-1/2 bg-zinc-950 text-zinc-50 p-16 flex-col justify-center relative overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[80%] h-[80%] bg-primary/20 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="max-w-lg z-10">
          <h2 className="text-4xl font-bold mb-8">Stop managing security through spreadsheets.</h2>
          
          <ul className="space-y-6 text-lg text-zinc-300">
            <li className="flex items-start gap-4">
              <div className="mt-1 w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              </div>
              <span>Automate gap analysis against ISO 27001 and other frameworks</span>
            </li>
            <li className="flex items-start gap-4">
              <div className="mt-1 w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              </div>
              <span>Map internal policies directly to specific framework controls</span>
            </li>
            <li className="flex items-start gap-4">
              <div className="mt-1 w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              </div>
              <span>Track risks, evidence, and remediation tasks in one unified platform</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
