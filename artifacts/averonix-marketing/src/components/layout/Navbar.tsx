import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/product", label: "Product" },
    { href: "/solutions", label: "Solutions" },
    { href: "/frameworks", label: "Frameworks" },
    { href: "/how-it-works", label: "How it works" },
    { href: "/about", label: "About" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        scrolled
          ? "bg-background/80 backdrop-blur-md border-border/50 py-3 shadow-sm"
          : "bg-transparent border-transparent py-5"
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <svg viewBox="0 0 88 100" width="26" height="30" xmlns="http://www.w3.org/2000/svg" fill="none" aria-label="Averonix icon">
            <path d="M44 6 L82 20 L82 60 Q82 80 44 94 Q6 80 6 60 L6 20 Z" fill="#C560CC"/>
            <g stroke="white" strokeWidth="6.5" strokeLinecap="round" fill="none">
              <polyline points="21,76 44,24 67,76" strokeLinejoin="miter" strokeMiterlimit="12"/>
              <line x1="31" y1="55" x2="57" y2="55"/>
            </g>
          </svg>
          <span className="font-bold text-xl tracking-tight">Averonix</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                location === link.href ? "text-primary" : "text-muted-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a href="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground hidden sm:block">
            Login
          </a>
          <Link href="/request-demo">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-full px-6">
              Request Demo
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
