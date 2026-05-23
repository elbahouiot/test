import { Link } from "wouter";
import { Shield } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-zinc-950 text-zinc-400 py-16 border-t border-zinc-800">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6 text-zinc-100">
              <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center text-white">
                <Shield className="w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-tight">Averonix</span>
            </Link>
            <p className="text-sm text-zinc-500 max-w-xs">
              Compliance readiness, simplified for modern teams. Build your security command center with confidence.
            </p>
          </div>
          
          <div>
            <h4 className="text-zinc-100 font-semibold mb-4">Product</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/product" className="hover:text-primary transition-colors">Features</Link></li>
              <li><Link href="/solutions" className="hover:text-primary transition-colors">Solutions</Link></li>
              <li><Link href="/how-it-works" className="hover:text-primary transition-colors">How it works</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-zinc-100 font-semibold mb-4">Frameworks</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/frameworks" className="hover:text-primary transition-colors">ISO 27001</Link></li>
              <li><Link href="/frameworks" className="hover:text-primary transition-colors">SOC 2</Link></li>
              <li><Link href="/frameworks" className="hover:text-primary transition-colors">GDPR</Link></li>
              <li><Link href="/frameworks" className="hover:text-primary transition-colors">NIST CSF</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-zinc-100 font-semibold mb-4">Company</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/about" className="hover:text-primary transition-colors">About</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              <li><Link href="/request-demo" className="hover:text-primary transition-colors">Request Demo</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          <p>© {new Date().getFullYear()} Averonix. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-zinc-300">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-zinc-300">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
