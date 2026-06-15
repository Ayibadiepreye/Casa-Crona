import { ReactNode } from "react";
import { Link } from "wouter";
import { ThemeToggle } from "./ThemeToggle";

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-muted/30">
      <div className="absolute top-4 right-4 sm:top-8 sm:right-8">
        <ThemeToggle />
      </div>
      
      <div className="flex-1 flex flex-col justify-center items-center p-4 sm:p-8">
        <div className="w-full max-w-md">
          <div className="flex justify-center mb-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-sm flex items-center justify-center shadow-sm">
                <span className="text-primary-foreground font-serif font-bold text-2xl leading-none">C</span>
              </div>
              <span className="font-serif font-bold text-2xl tracking-tight text-foreground">Casa Corona</span>
            </Link>
          </div>
          
          {children}
        </div>
      </div>
    </div>
  );
}
