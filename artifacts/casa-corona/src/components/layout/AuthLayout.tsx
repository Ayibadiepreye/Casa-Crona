import { ReactNode } from "react";
import { Link } from "wouter";
import { ThemeToggle } from "./ThemeToggle";
import { ArrowLeft } from "lucide-react";

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-[100dvh] flex flex-col overflow-hidden bg-background">
      {/* Brand gradient wash background */}
      <div className="absolute inset-0 bg-gradient-brand-soft pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(154,44,18,0.10),transparent_55%),radial-gradient(circle_at_bottom_right,rgba(200,169,81,0.10),transparent_60%)] pointer-events-none" />

      <div className="relative z-10 flex items-center justify-between px-4 sm:px-8 pt-4 sm:pt-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft size={16} />
          Back to home
        </Link>
        <ThemeToggle />
      </div>

      <div className="relative z-10 flex-1 flex flex-col justify-center items-center p-4 sm:p-8">
        <div className="w-full max-w-md">
          <div className="flex justify-center mb-8">
            <Link href="/" className="flex items-center gap-3 group">
              <img
                src="/logo.png"
                alt="Casa Corona"
                className="h-16 w-16 object-contain drop-shadow-md transition-transform group-hover:scale-105"
              />
              <span className="font-serif font-bold text-3xl tracking-tight text-foreground">
                Casa <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Corona</span>
              </span>
            </Link>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}