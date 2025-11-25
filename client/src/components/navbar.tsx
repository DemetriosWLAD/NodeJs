import { Link } from "wouter";
import { Terminal, Box, Github, Command } from "lucide-react";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-primary/10 flex items-center justify-center rounded-md border border-primary/20 group-hover:border-primary/50 transition-colors">
              <Terminal className="w-4 h-4 text-primary" />
            </div>
            <span className="font-sans font-bold text-xl tracking-tight">Node<span className="text-muted-foreground">.js</span></span>
          </a>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">About</a>
          <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Download</a>
          <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Docs</a>
          <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Community</a>
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden md:flex items-center gap-2 px-3 py-1.5 text-xs font-mono text-muted-foreground border border-border rounded bg-secondary/50 hover:bg-secondary transition-colors">
            <Command className="w-3 h-3" />
            <span>npm install node</span>
          </button>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
            <Github className="w-5 h-5" />
          </a>
        </div>
      </div>
    </nav>
  );
}