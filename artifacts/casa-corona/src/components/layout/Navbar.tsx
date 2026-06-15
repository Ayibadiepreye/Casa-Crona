import { Link } from "wouter";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-background/80 backdrop-blur-md border-b shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
                <span className="text-primary-foreground font-serif font-bold text-xl leading-none">C</span>
              </div>
              <span className="font-serif font-bold text-xl tracking-tight text-foreground">Casa Corona</span>
            </Link>
            
            <div className="hidden md:flex items-center gap-6">
              <Link href="/browse" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">Browse</Link>
              <Link href="/about" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">About</Link>
              <Link href="/contact" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">Contact</Link>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <ThemeToggle />
            <Link href="/login" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">Log in</Link>
            <Button asChild className="rounded-full px-6">
              <Link href="/signup">List Your Business</Link>
            </Button>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <ThemeToggle />
            <button 
              className="text-foreground p-2"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              <div className="flex flex-col space-y-3">
                <Link href="/browse" className="block px-3 py-2 text-base font-medium rounded-md hover:bg-muted">Browse</Link>
                <Link href="/about" className="block px-3 py-2 text-base font-medium rounded-md hover:bg-muted">About</Link>
                <Link href="/contact" className="block px-3 py-2 text-base font-medium rounded-md hover:bg-muted">Contact</Link>
                <Link href="/login" className="block px-3 py-2 text-base font-medium rounded-md hover:bg-muted">Log in</Link>
              </div>
              <Button asChild className="w-full rounded-full">
                <Link href="/signup">List Your Business</Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
