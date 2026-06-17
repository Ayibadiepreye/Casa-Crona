import { Link } from "wouter";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="relative min-h-[80vh] flex items-center justify-center px-4 overflow-hidden">
      {/* Subtle gradient wash */}
      <div className="absolute inset-0 bg-gradient-brand-soft pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(154,44,18,0.06),transparent_60%)] pointer-events-none" />

      <div className="relative max-w-md w-full text-center bg-card/80 backdrop-blur-sm border rounded-2xl shadow-lg p-8">
        <div className="flex justify-center mb-5">
          <img src="/logo.png" alt="Casa Corona" className="h-16 w-16 object-contain" />
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-destructive/10 text-destructive text-xs font-medium mb-4">
          <AlertCircle className="w-3.5 h-3.5" />
          404 Error
        </div>

        <h1 className="text-3xl font-serif font-bold tracking-tight mb-2">
          Page not found
        </h1>
        <p className="text-muted-foreground mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <Button asChild className="w-full">
          <Link href="/">Back to Home</Link>
        </Button>
      </div>
    </div>
  );
}